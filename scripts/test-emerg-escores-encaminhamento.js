#!/usr/bin/env node
/**
 * Guia de emergência: escore prioritário e encaminhamento clínico.
 * node scripts/test-emerg-escores-encaminhamento.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
let failures = 0;

function pass (detail) {
  console.log('  OK   ' + detail);
}

function fail (detail) {
  failures += 1;
  console.error('  FAIL ' + detail);
}

function buildUi () {
  const dom = new JSDOM(`<!doctype html><html><body>
    <section id="emerg-categories-view"><div id="emerg-topic-grid"></div></section>
    <section id="emerg-topic-view" hidden>
      <h2 id="emerg-topic-title"></h2>
      <button id="emerg-topic-back"></button>
      <div id="emerg-topic-content"></div>
    </section>
    <section id="section-novo-atendimento"></section>
  </body></html>`, { url: 'https://www.medhub.ia.br/app.html' });

  dom.window.Element.prototype.scrollIntoView = function () {};
  dom.window.showSection = function () {};
  dom.window.novoAtendimentoShowStep = function () {};
  dom.window.__confirmMessages = [];
  dom.window.__confirmResult = true;
  dom.window.confirm = function (message) {
    dom.window.__confirmMessages.push(message);
    return dom.window.__confirmResult;
  };
  dom.window.__printedDocuments = [];
  dom.window.open = function () {
    const printed = { html: '', printCalled: false };
    dom.window.__printedDocuments.push(printed);
    return {
      document: {
        write: html => { printed.html += html; },
        close: () => {}
      },
      focus: () => {},
      print: () => { printed.printCalled = true; }
    };
  };

  const sources = [
    'calculators-cardio.js',
    'calculators-risco.js',
    'calculators-urgencia.js',
    'calculators-neuro.js',
    'calculators-endocrino.js',
    'calculators-obstetricia.js'
  ].map(rel => fs.readFileSync(path.join(ROOT, rel), 'utf8'));

  sources.push(`
    var CALC_FORMS = Object.assign({},
      typeof CALC_CARDIO !== 'undefined' ? CALC_CARDIO : {},
      typeof CALC_RISCO !== 'undefined' ? CALC_RISCO : {},
      typeof CALC_URGENCIA !== 'undefined' ? CALC_URGENCIA : {},
      typeof CALC_NEURO !== 'undefined' ? CALC_NEURO : {},
      typeof CALC_ENDOCRINO !== 'undefined' ? CALC_ENDOCRINO : {},
      typeof CALC_OBSTETRICIA !== 'undefined' ? CALC_OBSTETRICIA : {}
    );
  `);
  sources.push(fs.readFileSync(path.join(ROOT, 'emergency-guide.js'), 'utf8'));

  const context = vm.createContext(dom.window);
  vm.runInContext(sources.join('\n'), context);
  return { dom, run: code => vm.runInContext(code, context) };
}

function pageTitles (ui) {
  return ui.run(`([...document.querySelectorAll('.emerg-protocol-page')].map(p => {
    const h4 = p.querySelector('h4');
    return h4 ? h4.textContent.trim() : (p.textContent.trim().slice(0, 40));
  }))`);
}

function finishProtocol (ui) {
  return ui.run(`(() => {
    const content = document.getElementById('emerg-topic-content');
    const next = content.querySelector('.emerg-page-next');
    const pages = content.querySelectorAll('.emerg-protocol-page').length;
    for (let i = 0; i < pages + 1; i++) next.click();
    const panel = document.querySelector('.emerg-protocol-next');
    return {
      title: document.getElementById('emerg-topic-title').textContent,
      panelHidden: panel ? panel.hidden : null,
      options: panel ? [...panel.querySelectorAll('[data-emerg-next]')].map(b => b.textContent.trim()) : [],
      classification: sessionStorage.getItem('medhub-chest-classification')
    };
  })()`);
}

function testScorePriorityChest () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('dor-inicial');
    const content = document.getElementById('emerg-topic-content');
    const pages = [...content.querySelectorAll('.emerg-protocol-page')];
    const heartPage = pages.findIndex(page => page.querySelector('form[data-emerg-calc="heart"]'));
    const aasPage = pages.findIndex(page => /acetilsalicílico|AAS/i.test(page.textContent));
    return {
      calcIds: [...content.querySelectorAll('form[data-emerg-calc]')].map(f => f.dataset.emergCalc),
      heartPage,
      aasPage,
      pages: pages.map(p => (p.querySelector('h4') || { textContent: 'Condutas iniciais' }).textContent.trim())
    };
  })()`);

  if (result.calcIds.includes('heart') && !result.calcIds.includes('grace') && !result.calcIds.includes('timi-ua')) {
    pass('Dor torácica prioriza HEART e não inventa GRACE/TIMI na triagem');
  } else {
    fail('Escores errados na dor torácica: ' + JSON.stringify(result.calcIds));
  }
  if (result.heartPage >= 0 && (result.aasPage < 0 || result.heartPage <= result.aasPage)) {
    pass('HEART aparece antes (ou junto) da conduta com AAS');
  } else {
    fail('HEART ainda vem depois da conduta: ' + JSON.stringify(result));
  }
}

function testScoreEarlyNstemiSepse () {
  const ui = buildUi();
  const nstemi = ui.run(`(() => {
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('nstemi-ua');
    const pages = [...document.querySelectorAll('.emerg-protocol-page')];
    const medsPage = pages.findIndex(p => /medicações agora|Se SCA \\(NSTEMI/i.test(p.textContent));
    const scorePage = pages.findIndex(p => p.querySelector('form[data-emerg-calc="grace"]'));
    return {
      calcIds: [...document.querySelectorAll('form[data-emerg-calc]')].map(f => f.dataset.emergCalc),
      scorePage,
      medsPage,
      medsOnFirst: /AAS|Ticagrelor|Enoxaparina/i.test(pages[0]?.textContent || '')
    };
  })()`);

  if (nstemi.calcIds.includes('grace') && !nstemi.calcIds.includes('timi-ua') &&
      nstemi.medsOnFirst && nstemi.medsPage >= 0 &&
      (nstemi.scorePage < 0 || nstemi.medsPage <= nstemi.scorePage)) {
    pass('NSTEMI mostra medicações na 1ª tela e GRACE depois (sem TIMI)');
  } else {
    fail('Ordem NSTEMI incorreta: ' + JSON.stringify(nstemi));
  }

  const sepse = ui.run(`(() => {
    showEmergenciaTopic('sepse');
    showEmergenciaProtocol('bundle-hora1');
    const pages = [...document.querySelectorAll('.emerg-protocol-page')];
    const scorePage = pages.findIndex(p => p.querySelector('form[data-emerg-calc="qsofa"]'));
    const bundlePage = pages.findIndex(p => /Bundle Hora-1/i.test(p.querySelector('h4')?.textContent || ''));
    return { scorePage, bundlePage, calcIds: [...document.querySelectorAll('form[data-emerg-calc]')].map(f => f.dataset.emergCalc) };
  })()`);

  if (sepse.calcIds.includes('qsofa') && sepse.calcIds.includes('sofa') &&
      sepse.scorePage >= 0 && sepse.scorePage < sepse.bundlePage) {
    pass('Sepse reconhece com qSOFA/SOFA antes do bundle');
  } else {
    fail('Ordem sepse incorreta: ' + JSON.stringify(sepse));
  }
}

function testNoInventedStemiTimi () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('stemi');
    return [...document.querySelectorAll('form[data-emerg-calc]')].map(f => f.dataset.emergCalc);
  })()`);
  if (!result.includes('timi-stemi')) {
    pass('STEMI não ganha TIMI inventado pelo texto ausente');
  } else {
    fail('TIMI STEMI ainda foi injetado: ' + JSON.stringify(result));
  }
}

function testStemiGuidedMedicationFlow () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    sessionStorage.setItem('medhub-new-encounter-draft', JSON.stringify({
      nome: 'Paciente teste', idade: '78 anos', queixas: ['Dor torácica']
    }));
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('stemi');
    const first = document.querySelector('.emerg-protocol-page')?.textContent || '';
    const medsNow = /Medicações agora|Dar agora/i.test(first) && /AAS/i.test(first) && /P2Y12/i.test(first);

    document.querySelector('[data-stemi-open="contra"]').click();
    const contraItems = document.querySelectorAll('.emerg-stemi-contra-list li').length;
    document.querySelector('[data-stemi-contra="clear"]').click();
    const fibrinolyticTrigger = document.querySelector('[data-stemi-open="fibrinolytic"]');
    const unlocked = fibrinolyticTrigger.getAttribute('aria-disabled') === 'false';

    fibrinolyticTrigger.click();
    const fibrinolyticPanel = document.querySelector('[data-stemi-panel="fibrinolytic"]');
    fibrinolyticPanel.querySelector('[data-stemi-weight]').value = '72';
    fibrinolyticPanel.querySelector('[data-stemi-fibrinolytic="tenecteplase"]').click();
    const tenecteplase = fibrinolyticPanel.querySelector('[data-stemi-result]').textContent;

    document.querySelector('[data-stemi-open="p2y12-pci"]').click();
    const pciPanel = document.querySelector('[data-stemi-panel="p2y12-pci"]');
    pciPanel.querySelector('[data-stemi-p2="ticagrelor"]').click();
    const ticagrelor = pciPanel.querySelector('[data-stemi-result]').textContent;

    document.querySelector('[data-stemi-open="p2y12-lysis"]').click();
    const lysisPanel = document.querySelector('[data-stemi-panel="p2y12-lysis"]');
    const lysisChoices = lysisPanel.querySelectorAll('[data-stemi-p2]').length;
    lysisPanel.querySelector('[data-stemi-p2="clopidogrel"]').click();
    const clopidogrel = lysisPanel.querySelector('[data-stemi-result]').textContent;

    return { medsNow, contraItems, unlocked, tenecteplase, ticagrelor, lysisChoices, clopidogrel };
  })()`);

  if (result.medsNow) {
    pass('STEMI mostra cartão de medicações na primeira tela');
  } else {
    fail('Cartão de medicações STEMI ausente na 1ª tela');
  }

  if (result.contraItems >= 8 && result.unlocked) {
    pass('STEMI exige revisão das contraindicações antes de liberar o fibrinolítico');
  } else {
    fail('Gate de contraindicações do STEMI falhou: ' + JSON.stringify(result));
  }
  if (/20 mg \(4 mL\)/i.test(result.tenecteplase) && /meia dose/i.test(result.tenecteplase)) {
    pass('Tenecteplase calcula dose e volume automaticamente por peso e idade');
  } else {
    fail('Cálculo da tenecteplase incorreto: ' + JSON.stringify(result.tenecteplase));
  }
  if (/180 mg/i.test(result.ticagrelor) && /não diluir/i.test(result.ticagrelor)) {
    pass('Escolha do P2Y12 para ICP mostra dose e preparo imediatamente');
  } else {
    fail('Dose do P2Y12 para ICP ausente: ' + JSON.stringify(result.ticagrelor));
  }
  if (result.lysisChoices === 1 && /75 mg VO agora, sem dose de ataque/i.test(result.clopidogrel)) {
    pass('Fibrinólise limita P2Y12 ao clopidogrel e ajusta a dose para >75 anos');
  } else {
    fail('P2Y12 da fibrinólise incorreto: ' + JSON.stringify(result));
  }
}

function testGraceStaysEarly () {
  const ui = buildUi();
  const nstemi = ui.run(`(() => {
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('nstemi-ua');
    const pages = [...document.querySelectorAll('.emerg-protocol-page')];
    return {
      gracePage: pages.findIndex(p => p.querySelector('form[data-emerg-calc="grace"]')),
      medsFirst: /medicações agora/i.test(pages[0]?.textContent || ''),
      total: pages.length
    };
  })()`);
  if (nstemi.medsFirst && nstemi.gracePage >= 0) {
    pass('NSTEMI prioriza medicações e mantém GRACE no fluxo (não como inventário solto)');
  } else {
    fail('GRACE/medicações NSTEMI incorretos: ' + JSON.stringify(nstemi));
  }

  const ecg = ui.run(`(() => {
    showEmergenciaProtocol('ecg-modelos');
    return [...document.querySelectorAll('form[data-emerg-calc]')].map(f => f.dataset.emergCalc);
  })()`);
  if (!ecg.includes('grace')) {
    pass('Revisão de ECG não pede GRACE de novo no fim do fluxo');
  } else {
    fail('GRACE reaparece na revisão de ECG: ' + JSON.stringify(ecg));
  }
}

function testClosureSummary () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    window.__savedEncounters = [];
    window.consultasRegisterEmergencyProtocol = async data => {
      window.__savedEncounters.push(data);
      return { ok: true, cloudSaved: true };
    };
    sessionStorage.setItem('medhub-new-encounter-draft', JSON.stringify({
      nome: 'Maria Teste', idade: '61 anos', sexo: 'Feminino', queixas: ['Dor torácica']
    }));
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('nstemi-ua');

    const content = document.getElementById('emerg-topic-content');
    const firstAction = content.querySelector('[data-emerg-action]');
    const acao = firstAction.textContent.replace(/\\s+/g, ' ').trim();
    firstAction.click();

    const next = content.querySelector('.emerg-page-next');
    const pages = content.querySelectorAll('.emerg-protocol-page').length;
    for (let i = 0; i < pages; i++) next.click();

    const closure = content.querySelector('.emerg-protocol-closure');
    const confirmacoes = [...closure.querySelectorAll('[data-emerg-closure]')].map(b => b.dataset.emergClosure);
    closure.querySelector('[data-emerg-closure="hemodinamica"]').click();
    window.__confirmResult = false;
    closure.querySelector('[data-emerg-summary]').click();
    const cancelou = closure.querySelector('[data-emerg-summary-out]').hidden &&
      !!sessionStorage.getItem('medhub-new-encounter-draft');
    window.__confirmResult = true;
    closure.querySelector('[data-emerg-summary]').click();

    const resumo = closure.querySelector('[data-emerg-summary-out]');
    return {
      closureVisible: !closure.hidden,
      confirmacoes,
      titulo: document.getElementById('emerg-topic-title').textContent,
      acao,
      resumo: resumo.textContent.replace(/\\s+/g, ' ').trim(),
      podeImprimir: !!resumo.querySelector('[data-emerg-print]'),
      podeCopiar: !!resumo.querySelector('[data-emerg-copy]'),
      proximoVisivel: !document.querySelector('.emerg-protocol-next').hidden,
      cancelou,
      atendimentoEncerrado: !sessionStorage.getItem('medhub-new-encounter-draft'),
      confirmacao: window.__confirmMessages[0] || '',
      salvo: window.__savedEncounters[0] || null
    };
  })()`);

  if (result.closureVisible && result.confirmacoes.join(',') === 'medicacao,hemodinamica,transferencia,reavaliacao') {
    pass('Concluir pede confirmação de medicação, hemodinâmica, transferência e reavaliação');
  } else {
    fail('Etapa de confirmação ausente: ' + JSON.stringify(result));
  }
  if (/Sem supra|NSTEMI/i.test(result.titulo) && !/ECG/i.test(result.titulo)) {
    pass('Concluir não pula sozinho para outro protocolo');
  } else {
    fail('Protocolo avançou sem confirmação: ' + JSON.stringify(result.titulo));
  }
  if (result.resumo.includes('Maria Teste') &&
      result.resumo.includes('Hemodinâmica acionada') &&
      result.resumo.includes(result.acao) &&
      result.podeImprimir && result.podeCopiar) {
    pass('Resumo final documenta paciente, condutas e confirmações com imprimir/copiar');
  } else {
    fail('Resumo final incompleto: ' + JSON.stringify(result));
  }
  if (result.proximoVisivel) {
    pass('Depois do resumo o próximo protocolo continua disponível como escolha');
  } else {
    fail('Encaminhamento desapareceu após o resumo: ' + JSON.stringify(result));
  }
  if (result.cancelou && result.atendimentoEncerrado &&
      /Tem certeza que quer finalizar/i.test(result.confirmacao) &&
      /Maria Teste/.test(result.confirmacao) && /Sem supra|NSTEMI/i.test(result.confirmacao)) {
    pass('Fechamento pede confirmação e remove o atendimento da lista de retomada');
  } else {
    fail('Confirmação de encerramento falhou: ' + JSON.stringify(result));
  }
  if (result.salvo?.pacienteNome === 'Maria Teste' && /Sem supra|NSTEMI/i.test(result.salvo.protocolo || '') && result.salvo.summaryText) {
    pass('Fechar protocolo grava o paciente em Atendimentos realizados');
  } else {
    fail('Atendimento não foi salvo na lista: ' + JSON.stringify(result.salvo));
  }
}

function testStemiReperfusionBeforeFinalize () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    window.medhubLoadUserProfile = () => ({
      rxDisplayName: 'Dra. Ana Médica',
      crmUf: 'SP',
      crmNumber: '123456'
    });
    sessionStorage.setItem('medhub-new-encounter-draft', JSON.stringify({
      nome: 'Paciente PDF',
      idade: '58',
      sexo: 'Masculino',
      alergias: 'Nega alergias',
      queixas: ['Dor torácica'],
      startedAt: '2026-08-15T20:00:00-03:00'
    }));
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('stemi');
    const content = document.getElementById('emerg-topic-content');
    const next = content.querySelector('.emerg-page-next');
    const pages = content.querySelectorAll('.emerg-protocol-page').length;
    for (let i = 0; i < pages; i++) next.click();

    content.querySelector('[data-emerg-summary]').click();
    const reperfusion = content.querySelector('[data-emerg-reperfusion]');
    const printBefore = !content.querySelector('.emerg-summary-actions').classList.contains('is-pending');
    reperfusion.querySelector('[data-emerg-reperfusion-open]').click();
    const criteria = reperfusion.querySelector('[data-emerg-reperfusion-panel]').textContent;
    reperfusion.querySelector('[data-emerg-reperfusion-value="failure"]').click();
    const finalizeVisible = !reperfusion.querySelector('[data-emerg-finalize]').hidden;
    reperfusion.querySelector('[data-emerg-finalize]').click();

    return {
      reperfusionVisible: !reperfusion.hidden,
      printBefore,
      criteria,
      finalizeVisible,
      finalized: !reperfusion.querySelector('[data-emerg-finalized-status]').hidden,
      summary: content.querySelector('[data-emerg-summary-out]').textContent,
      printAfter: !content.querySelector('.emerg-summary-actions').classList.contains('is-pending'),
      hasUnexpectedNext: !content.querySelector('.emerg-protocol-next').hidden,
      pdfCount: window.__printedDocuments.length,
      pdf: window.__printedDocuments[0] || null,
      atendimentoEncerrado: !sessionStorage.getItem('medhub-new-encounter-draft'),
      confirmacao: window.__confirmMessages[0] || ''
    };
  })()`);

  if (result.reperfusionVisible && !result.printBefore &&
      /redução ≥50%|reducao ≥50%/i.test(result.criteria) &&
      /ICP de resgate/i.test(result.criteria)) {
    pass('STEMI exige critérios de reperfusão antes de liberar impressão/finalização');
  } else {
    fail('Etapa de reperfusão incompleta: ' + JSON.stringify(result));
  }
  if (result.finalizeVisible && result.finalized && result.printAfter &&
      /falha ou suspeita de falha/i.test(result.summary)) {
    pass('Resultado da reperfusão entra no resumo e libera Finalizar protocolo');
  } else {
    fail('Finalização após reperfusão falhou: ' + JSON.stringify(result));
  }
  if (!result.hasUnexpectedNext) {
    pass('STEMI termina após reperfusão sem desviar para modelos de ECG');
  } else {
    fail('STEMI ainda oferece desvio indevido ao finalizar');
  }
  if (result.pdfCount === 1 && result.pdf?.printCalled &&
      result.pdf.html.includes('Paciente PDF') &&
      result.pdf.html.includes('Dra. Ana Médica') &&
      result.pdf.html.includes('CRM-SP 123456') &&
      result.pdf.html.includes('Data do atendimento') &&
      /doc-sign[\s\S]*Dra\. Ana Médica[\s\S]*CRM-SP 123456/i.test(result.pdf.html)) {
    pass('Finalizar STEMI abre PDF com paciente, médico, CRM e data do atendimento');
  } else {
    fail('PDF automático incompleto: ' + JSON.stringify(result.pdf));
  }
  if (result.atendimentoEncerrado &&
      /Tem certeza que quer finalizar/i.test(result.confirmacao) &&
      /Paciente PDF/.test(result.confirmacao) && /STEMI/i.test(result.confirmacao)) {
    pass('Finalizar STEMI confirma o paciente e encerra o atendimento em andamento');
  } else {
    fail('STEMI não encerrou o atendimento ativo: ' + JSON.stringify(result));
  }
}

function testBranchingHandoff () {
  const ui = buildUi();
  ui.run(`showEmergenciaTopic('sca'); showEmergenciaProtocol('dor-inicial');`);
  const finished = finishProtocol(ui);

  if (finished.panelHidden === false && finished.options.length === 3 &&
      finished.options.join(' | ').includes('STEMI') &&
      finished.options.join(' | ').includes('não cardíaca')) {
    pass('Concluir a dor torácica oferece STEMI, NSTEMI/AI ou baixo risco/não cardíaca');
  } else {
    fail('Encaminhamento após dor torácica falhou: ' + JSON.stringify(finished));
  }

  const navigated = ui.run(`(() => {
    document.querySelector('[data-emerg-next="0"]').click();
    return {
      title: document.getElementById('emerg-topic-title').textContent,
      classification: sessionStorage.getItem('medhub-chest-classification')
    };
  })()`);

  if (/STEMI/.test(navigated.title) && navigated.classification === 'stemi') {
    pass('Escolher STEMI grava a classificação e abre o protocolo');
  } else {
    fail('Ramo STEMI não abriu: ' + JSON.stringify(navigated));
  }
}

function testScaDirectBranchButtons () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('dor-inicial');
    const buttons = [...document.querySelectorAll('[data-sca-goto]')].map(btn => btn.dataset.scaGoto);
    const heartReady = !!document.querySelector('form[data-emerg-calc="heart"]');
    document.querySelector('[data-sca-goto="nstemi-ua"]').click();
    const content = document.getElementById('emerg-topic-content').textContent;
    return {
      buttons,
      heartReady,
      title: document.getElementById('emerg-topic-title').textContent,
      classification: sessionStorage.getItem('medhub-chest-classification'),
      hasTrop: /troponina/i.test(content),
      hasRuleOut: /Descarte seguro|sem indicação de cateterismo|sem cateterismo/i.test(content),
      hasDiscardBtn: !!document.querySelector('[data-sca-goto="nao-sca"]')
    };
  })()`);

  if (result.heartReady && result.buttons.join(',') === 'stemi,nstemi-ua,nao-sca') {
    pass('Entrada IAM mostra HEART e três ramos diretos');
  } else {
    fail('Botões diretos da entrada IAM ausentes: ' + JSON.stringify(result));
  }
  if (/investigar|descarte|NSTEMI/i.test(result.title) && result.classification === 'nstemi-ua' &&
      result.hasTrop && result.hasRuleOut && result.hasDiscardBtn) {
    pass('Um toque em sem supra abre investigação com descarte seguro (sem forçar cateterismo)');
  } else {
    fail('Ramo direto sem supra / descarte falhou: ' + JSON.stringify(result));
  }
}

function testNstemiRuleOutPath () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('sca');
    showEmergenciaProtocol('nstemi-ua');
    const content = document.getElementById('emerg-topic-content').textContent;
    const pages = [...document.querySelectorAll('.emerg-protocol-page')];
    const ruleOutPage = pages.findIndex(p => /Descarte seguro/i.test(p.textContent));
    const drugPage = pages.findIndex(p => /medicações agora|Se SCA \\(NSTEMI/i.test(p.textContent));
    document.querySelector('[data-sca-goto="nao-sca"]')?.click();
    return {
      ruleOutPage,
      drugPage,
      medsOnFirst: /AAS/i.test(pages[0]?.textContent || '') && /Ticagrelor|P2Y12/i.test(pages[0]?.textContent || ''),
      blocksCath: /não.*cateterismo|sem cateterismo|não indique cateterismo/i.test(content),
      needsScaForGrace: /somente.*NSTEMI|só se SCA|somente se NSTEMI/i.test(content),
      classification: sessionStorage.getItem('medhub-chest-classification')
    };
  })()`);

  if (result.medsOnFirst && result.ruleOutPage >= 0 && result.drugPage >= 0 &&
      result.blocksCath && result.needsScaForGrace) {
    pass('NSTEMI/sem supra mostra medicações na 1ª tela e mantém descarte sem forçar cateterismo');
  } else {
    fail('Descarte seguro no sem supra falhou: ' + JSON.stringify(result));
  }
  if (result.classification === 'nao-sca') {
    pass('Botão de descarte grava classificação sem IAM/cateterismo');
  } else {
    fail('Descarte não gravou nao-sca: ' + JSON.stringify(result));
  }
}

function testNoArrayFallbackAutoOpen () {
  const ui = buildUi();
  ui.run(`showEmergenciaTopic('sepse'); showEmergenciaProtocol('norepi-map');`);
  const finished = finishProtocol(ui);

  if (/Noradrenalina/i.test(finished.title) && (!finished.options || finished.options.length === 0)) {
    pass('Sem mapa clínico, concluir não abre o próximo protocolo do catálogo');
  } else {
    fail('Ainda há avanço automático por ordem: ' + JSON.stringify(finished));
  }
}

function testNoInventedScoresOnBls () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('parada-cardio');
    showEmergenciaProtocol('bls-adulto');
    return {
      calcIds: [...document.querySelectorAll('form[data-emerg-calc]')].map(f => f.dataset.emergCalc),
      scorePage: /Classificar com escores/.test(document.getElementById('emerg-topic-content').textContent)
    };
  })()`);

  if (!result.calcIds.length && !result.scorePage) {
    pass('Protocolo sem escore validado (BLS) não ganha calculadora inventada');
  } else {
    fail('BLS recebeu escore indevido: ' + JSON.stringify(result));
  }
}

function testReorderMtpTromboliseDka () {
  const ui = buildUi();

  const mtp = ui.run(`(() => {
    showEmergenciaTopic('trauma');
    showEmergenciaProtocol('mtp-transfusao');
    const pages = [...document.querySelectorAll('.emerg-protocol-page')];
    return {
      activate: pages.findIndex(p => /Quando acionar MTP/i.test(p.textContent)),
      txa: pages.findIndex(p => /Conduta após acionar/i.test(p.textContent))
    };
  })()`);
  if (mtp.activate >= 0 && mtp.activate < mtp.txa) pass('MTP aciona critérios antes de TXA/transfisão');
  else fail('MTP ainda trata antes de acionar: ' + JSON.stringify(mtp));

  const lise = ui.run(`(() => {
    showEmergenciaTopic('avc');
    showEmergenciaProtocol('trombolise');
    const first = document.querySelector('.emerg-protocol-page')?.textContent || '';
    const trigger = document.querySelector('[data-avc-open="contra"]');
    trigger.click();
    const absItems = document.querySelectorAll('[data-avc-panel="contra"] .emerg-stemi-contra-list li').length;
    document.querySelector('[data-avc-contra="clear"]').click();
    document.querySelector('[data-avc-weight]').value = '70';
    document.querySelector('[data-avc-calc-dose]').click();
    const doseOut = document.querySelector('[data-avc-dose-out]')?.textContent || '';
    return {
      absItems,
      opened: /Absolutas/i.test(document.querySelector('[data-avc-panel="contra"]').textContent),
      done: trigger.classList.contains('is-done'),
      doseOnFirst: /0,9 mg\\/kg|Alteplase — dose agora/i.test(first),
      doseOut
    };
  })()`);
  if (lise.opened && lise.absItems >= 8 && lise.done && lise.doseOnFirst &&
      /63 mg/i.test(lise.doseOut) && /6,3 mg/i.test(lise.doseOut)) {
    pass('Trombólise mostra dose na 1ª tela, ABS/REL e cálculo por peso');
  } else {
    fail('Quadro de contraindicações da trombólise falhou: ' + JSON.stringify(lise));
  }

  const dka = ui.run(`(() => {
    showEmergenciaTopic('reacoes-metabolicas');
    showEmergenciaProtocol('dka-hhs');
    const first = document.querySelector('.emerg-protocol-page:not([hidden])');
    const form = document.querySelector('form[data-emerg-calc="dka"]');
    if (form) {
      const set = (name, value) => {
        const el = form.elements[name] || form.querySelector('[name="' + name + '"]');
        if (el) el.value = value;
      };
      set('peso', '70');
      set('glic', '420');
      set('hco3', '10');
      set('na', '132');
      set('cl', '98');
      set('k', '4.1');
      set('ph', '7.12');
      const cet = form.elements.cetonas || form.querySelector('[name="cetonas"]');
      if (cet) cet.checked = true;
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
    const result = form?.parentElement?.querySelector('.calc-result')?.textContent || '';
    return {
      firstText: first?.textContent || '',
      hasCalc: !!form && /Glicemia|Peso/i.test(form.textContent),
      hasConduta: /Condutas agora|Insulina regular 0,1/i.test(first?.textContent || ''),
      hasDiff: /Cetoacidose vs hiperosmolar|Estado hiperglicêmico/i.test(document.getElementById('emerg-topic-content').textContent),
      result
    };
  })()`);
  if (dka.hasCalc && dka.hasConduta && /7 U\/h|7,0 U\/h/i.test(dka.result) && /1050|1400/.test(dka.result.replace(/\./g, ''))) {
    pass('DKA/HHS mostra cálculos e condutas na 1ª tela, com insulina e volume por peso');
  } else {
    fail('DKA/HHS sem cálculo/conduta na 1ª tela: ' + JSON.stringify(dka));
  }
}

function testAvcFastIntraHospital () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('avc');
    showEmergenciaProtocol('fast');
    const page = document.querySelector('.emerg-protocol-page');
    const text = page?.textContent || '';
    const steps = [...document.querySelectorAll('.emerg-flow-step')].map(node => node.textContent.replace(/\\s+/g, ' ').trim());
    const tcOptions = [...document.querySelectorAll('[data-avc-tc]')].map(btn => btn.dataset.avcTc);
    const openLiseBefore = !!document.querySelector('[data-avc-goto="trombolise"]');
    const nihssBefore = !!document.querySelector('[data-avc-nihss-form]');
    document.querySelector('[data-avc-tc="sem-sangramento"]').click();
    const form = document.querySelector('[data-avc-nihss-form]');
    form.querySelectorAll('select').forEach(sel => { sel.value = '0'; });
    form.querySelector('[name="face"]').value = '2';
    form.querySelector('[name="armL"]').value = '2';
    form.querySelector('[name="lang"]').value = '1';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    const nihssResult = document.querySelector('.emerg-avc-nihss-result')?.textContent || '';
    document.querySelector('[data-avc-goto="trombolise"]').click();
    const liseTitle = document.getElementById('emerg-topic-title').textContent;
    const doseVisible = /Alteplase — dose agora|0,9 mg\\/kg/i.test(document.getElementById('emerg-topic-content').textContent);

    return {
      text, steps, tcOptions, openLiseBefore, nihssBefore,
      nihssUnlocked: !!form, nihssResult, liseTitle, doseVisible
    };
  })()`);

  if (/Modo rápido|código AVC/i.test(result.text) &&
      !result.steps.some(step => /SAMU|Transporte direto ao centro/i.test(step))) {
    pass('Admissão AVC remove condutas pré-hospitalares (SAMU/transporte)');
  } else {
    fail('FAST ainda contém condutas pré-hospitalares: ' + JSON.stringify(result.steps));
  }
  if (result.tcOptions.includes('sem-sangramento') && result.nihssBefore && result.openLiseBefore) {
    pass('TC, NIHSS e atalho de trombólise aparecem na 1ª tela sem bloquear a dose');
  } else {
    fail('Atalhos da admissão AVC ausentes: ' + JSON.stringify(result));
  }
  if (/5\/42|Conduta aguda sugerida/i.test(result.nihssResult) &&
      /Trombólise/i.test(result.liseTitle) && result.doseVisible) {
    pass('Um toque abre trombólise com dose de alteplase visível');
  } else {
    fail('Fluxo admissão → trombólise/dose falhou: ' + JSON.stringify(result));
  }
}

function testAvcTromboliseGuidedFlow () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('avc');
    showEmergenciaProtocol('trombolise');

    const intro = document.querySelector('.emerg-protocol-page')?.textContent || '';
    const calcForms = [...document.querySelectorAll('form[data-emerg-calc="nihss"]')].length;
    const tcOptions = [...document.querySelectorAll('[data-avc-tc]')].map(btn => btn.dataset.avcTc);
    const doseCard = !!document.querySelector('[data-avc-calc-dose]');
    const formBeforeTc = !!document.querySelector('[data-avc-nihss-form]');

    document.querySelector('[data-avc-tc="sem-sangramento"]').click();
    const form = document.querySelector('[data-avc-nihss-form]');
    form.querySelectorAll('select').forEach(sel => { sel.value = '0'; });
    form.querySelector('[name="face"]').value = '2';
    form.querySelector('[name="armL"]').value = '2';
    form.querySelector('[name="lang"]').value = '1';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const nihssResult = document.querySelector('.emerg-avc-nihss-result')?.textContent || '';
    return { intro, calcForms, tcOptions, doseCard, formBeforeTc, nihssResult, hasForm: !!form };
  })()`);

  if (/Dose na 1ª tela|Alteplase — dose agora/i.test(result.intro) &&
      result.tcOptions.includes('sem-sangramento') && result.doseCard) {
    pass('Trombólise mostra dose de alteplase e TC na primeira tela');
  } else {
    fail('Trombólise sem dose/TC na 1ª tela: ' + JSON.stringify(result));
  }
  if (result.calcForms === 0) {
    pass('NIHSS não duplica calculadora solta — fica no passo interativo');
  } else {
    fail('Trombólise ainda injeta NIHSS duplicado: ' + JSON.stringify(result.calcForms));
  }
  if (result.formBeforeTc && result.hasForm && /NIHSS total/i.test(result.nihssResult) &&
      /Conduta aguda sugerida/i.test(result.nihssResult)) {
    pass('NIHSS fica disponível sem bloquear a dose e mostra conduta sugerida');
  } else {
    fail('NIHSS na trombólise falhou: ' + JSON.stringify(result));
  }
}

function testAvcClosureNotCardiac () {
  const ui = buildUi();
  const result = ui.run(`(() => {
    showEmergenciaTopic('avc');
    showEmergenciaProtocol('fast');
    const next = document.querySelector('.emerg-page-next');
    const pages = document.querySelectorAll('.emerg-protocol-page').length;
    for (let i = 0; i < pages; i++) next.click();
    const confirmacoes = [...document.querySelectorAll('[data-emerg-closure]')].map(btn => ({
      id: btn.dataset.emergClosure,
      text: btn.textContent.replace(/\\s+/g, ' ').trim()
    }));
    const nextLabels = [...document.querySelectorAll('.emerg-next-btn')].map(btn => btn.textContent.replace(/\\s+/g, ' ').trim());
    return { confirmacoes, nextLabels };
  })()`);

  if (result.confirmacoes.some(item => item.id === 'codigo-avc') &&
      !result.confirmacoes.some(item => item.id === 'hemodinamica' || /Cateterismo|ICP/i.test(item.text))) {
    pass('Fechamento do AVC não reutiliza cartões de hemodinâmica/ICP do IAM');
  } else {
    fail('Fechamento do AVC ainda copia o IAM: ' + JSON.stringify(result.confirmacoes));
  }
  if (!result.nextLabels.some(label => /TC sem sangramento \+ NIHSS/i.test(label))) {
    pass('Continuar o atendimento não repete TC/NIHSS já feitos na admissão');
  } else {
    fail('Próximo protocolo ainda repete TC/NIHSS: ' + JSON.stringify(result.nextLabels));
  }
}

console.log('=== MedHub — escores prioritários e encaminhamento clínico ===\n');
testScorePriorityChest();
testScoreEarlyNstemiSepse();
testNoInventedStemiTimi();
testStemiGuidedMedicationFlow();
testGraceStaysEarly();
testClosureSummary();
testStemiReperfusionBeforeFinalize();
testBranchingHandoff();
testScaDirectBranchButtons();
testNstemiRuleOutPath();
testNoArrayFallbackAutoOpen();
testNoInventedScoresOnBls();
testReorderMtpTromboliseDka();
testAvcFastIntraHospital();
testAvcTromboliseGuidedFlow();
testAvcClosureNotCardiac();
console.log('\n' + (failures ? `FALHAS: ${failures}` : 'TODOS OS TESTES PASSARAM'));
process.exit(failures ? 1 : 0);
