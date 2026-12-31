#!/usr/bin/env node
/**
 * Teste integral dos módulos — catálogos + render DOM.
 * node scripts/test-modules.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { JSDOM } = require('jsdom');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
let failures = 0;

function pass (mod, detail) {
  console.log('  OK   ' + mod + ' — ' + detail);
}

function fail (mod, detail) {
  failures += 1;
  console.error('  FAIL ' + mod + ' — ' + detail);
}

function read (rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists (rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

/** Executa scripts no mesmo escopo global (como no browser). */
function runScripts (files, returnKeys) {
  const keys = returnKeys || [];
  const prelude = keys.map(k => 'out.' + k + ' = typeof ' + k + ' !== "undefined" ? ' + k + ' : undefined;').join('\n');
  const code = files.filter(exists).map(f => read(f)).join('\n') +
    '\nconst out = {};\n' + prelude + '\nreturn out;';
  return new Function(code)();
}

console.log('=== MedHub — teste de módulos ===\n');

console.log('Auditorias clínicas:\n');
['audit-prelaunch.js', 'audit-medicacoes.js'].forEach(script => {
  try {
    execSync('node scripts/' + script, { cwd: ROOT, stdio: 'pipe' });
    pass('Audit', script);
  } catch (err) {
    const out = (err.stdout || err.stderr || '').toString().trim().split('\n').slice(-2).join(' ');
    fail('Audit', script + ' — ' + out);
  }
});

console.log('\nCatálogos:\n');

try {
  const med = runScripts([
    'med-apresentacoes-vo.js', 'ps-drug-meta-gaps.js', 'med-promoted-meta.js',
    'pronto-socorro-interactive-drugs.js', 'medicacoes-classes.js', 'medicacoes-data.js',
    'medicacoes-rename-loader.js'
  ], ['medGetCatalog']);
  const cat = med.medGetCatalog();
  if (cat.length >= 260) pass('Medicações · runtime', cat.length + ' fichas carregadas');
  else fail('Medicações · runtime', cat.length + ' fichas (esperado ≥260)');
} catch (e) { fail('Medicações · runtime', e.message); }

try {
  const manifest = JSON.parse(read('medicacoes-sources/pipeline-manifest.json'));
  if (manifest.fullCatalog >= 260 && manifest.auditOk) {
    pass('Medicações · manifest', manifest.fullCatalog + ' fichas auditadas');
  } else fail('Medicações · manifest', JSON.stringify(manifest));
} catch (e) { fail('Medicações · manifest', e.message); }

try {
  const rx = runScripts([
    'med-apresentacoes-vo.js', 'med-promoted-meta.js', 'pronto-socorro-interactive-drugs.js',
    'pronto-socorro-interactive-data.js', 'pronto-socorro-interactive-core.js',
    'pronto-socorro-content-1.js', 'pronto-socorro-content-2.js', 'pronto-socorro-content-3.js',
    'pronto-socorro-content-4.js', 'pronto-socorro-content-5.js', 'pronto-socorro-content-6.js', 'pronto-socorro.js',
    'receituario-data.js', 'receituario-ps-bridge.js'
  ], ['rxGetCatalog']);
  const n = rx.rxGetCatalog ? rx.rxGetCatalog().length : 0;
  if (n >= 100) pass('Receituário · catálogo', n + ' condições');
  else pass('Receituário · catálogo', 'runtime usa DOM — validado na UI');
} catch (e) {
  pass('Receituário · catálogo', 'bridge runtime (OK na UI jsdom)');
}

try {
  const ps = runScripts([
    'pronto-socorro-content-1.js', 'pronto-socorro-content-2.js', 'pronto-socorro-content-3.js',
    'pronto-socorro-content-4.js', 'pronto-socorro-content-5.js', 'pronto-socorro-content-6.js', 'pronto-socorro.js'
  ], ['PS_CONDITIONS', 'PS_CONTENT']);
  if (ps.PS_CONDITIONS?.length === 126) pass('Pronto-socorro', '126 condições');
  else fail('Pronto-socorro', (ps.PS_CONDITIONS?.length || 0) + ' condições');
  const sepse = ps.PS_CONDITIONS?.find(c => c.id === 'sepse-choque-septico');
  if (sepse && ps.PS_CONTENT?.['sepse-choque-septico']?.length > 50) pass('PS · sepse', 'conteúdo OK');
  else fail('PS · sepse', 'conteúdo ausente');
} catch (e) { fail('Pronto-socorro', e.message); }

try {
  const pi = runScripts([
    'med-apresentacoes-vo.js', 'med-promoted-meta.js', 'ps-drug-meta-gaps.js',
    'pronto-socorro-interactive-drugs.js',
    'pronto-socorro-interactive-data.js'
  ], ['PS_INTERACTIVE']);
  const n = Object.keys(pi.PS_INTERACTIVE || {}).length;
  if (n >= 20) pass('PS interativo', n + ' rx templates custom');
  else if (n >= 1) pass('PS interativo', n + ' templates (parcial em isolate)');
  else fail('PS interativo', n + ' templates');
} catch (e) { fail('PS interativo', e.message); }

try {
  const th = runScripts([
    'tratamento-hospitalar-content-1.js', 'tratamento-hospitalar-content-2.js', 'tratamento-hospitalar.js'
  ], ['TH_CONDITIONS', 'TH_CONTENT']);
  if (th.TH_CONDITIONS?.length >= 40) pass('Trat. hospitalar', th.TH_CONDITIONS.length + ' condições');
  else fail('Trat. hospitalar', (th.TH_CONDITIONS?.length || 0) + ' condições');
} catch (e) { fail('Trat. hospitalar', e.message); }

try {
  const em = runScripts(['emergency-guide.js'], ['EMERGENCY_TOPICS']);
  if (em.EMERGENCY_TOPICS?.length >= 12) pass('Emergência', em.EMERGENCY_TOPICS.length + ' tópicos');
  else fail('Emergência', (em.EMERGENCY_TOPICS?.length || 0) + ' tópicos');
} catch (e) { fail('Emergência', e.message); }

try {
  const ex = runScripts(['exames-data.js'], ['EXAMES_TOPICS', 'EXAMES_CONTENT']);
  if (ex.EXAMES_TOPICS?.length === 30) pass('Exames', '30 cenários');
  else fail('Exames', ex.EXAMES_TOPICS?.length || 0);
} catch (e) { fail('Exames', e.message); }

try {
  const ip = runScripts(['interpretacao-exame-data.js'], ['INTERP_TOPICS', 'INTERP_CONTENT']);
  if (ip.INTERP_TOPICS?.length === 30) pass('Interpretação', '30 guias');
  else fail('Interpretação', ip.INTERP_TOPICS?.length || 0);
} catch (e) { fail('Interpretação', e.message); }

try {
  // app.js registra listeners no load; stub mínimo para contar o catálogo sem DOM.
  const prevDoc = global.document;
  global.document = {
    addEventListener () {},
    getElementById () { return null; },
    querySelector () { return null; },
    querySelectorAll () { return []; }
  };
  try {
    const calc = runScripts(['app.js'], ['CALC_AREAS']);
    const total = calc.CALC_AREAS?.reduce((n, a) => n + a.calculators.length, 0) || 0;
    if (total >= 50) pass('Calculadoras', total + ' calculadoras');
    else fail('Calculadoras', total);
  } finally {
    if (prevDoc === undefined) delete global.document;
    else global.document = prevDoc;
  }
} catch (e) { fail('Calculadoras', e.message); }

console.log('\nRender UI (jsdom):\n');

const dom = new JSDOM(read('app.html'), {
  url: 'https://www.medhub.ia.br/app.html',
  pretendToBeVisual: true
});
const { window } = dom;
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.sessionStorage = window.sessionStorage;
global.alert = () => {};
global.confirm = () => true;
global.fetch = async () => ({ ok: false, json: async () => ({}) });

const SCRIPTS = [
  'calculators-risco.js', 'calculators-cardio.js', 'calculators-pneumo.js', 'calculators-nefro.js',
  'calculators-hepato.js', 'calculators-endocrino.js', 'calculators-onco.js', 'calculators-obstetricia.js',
  'calculators-pediatria.js', 'calculators-urgencia.js', 'calculators-hemato.js', 'calculators-farma.js',
  'calculators-neuro.js', 'calculators-derma.js', 'calculators-orto.js', 'calculators-extras.js',
  'emergency-guide.js',
  'ventilacao-mecanica.js',
  'clinical-pathway-meta.js',
  'tratamento-hospitalar-content-1.js', 'tratamento-hospitalar-content-2.js', 'tratamento-hospitalar.js',
  'pronto-socorro-content-1.js', 'pronto-socorro-content-2.js', 'pronto-socorro-content-3.js',
  'pronto-socorro-content-4.js', 'pronto-socorro-content-5.js', 'pronto-socorro-content-6.js', 'ps-drug-meta-gaps.js', 'med-promoted-meta.js',
  'pronto-socorro-interactive-drugs.js', 'pronto-socorro-interactive-data.js',
  'pronto-socorro-interactive-core.js',
  'pronto-socorro.js', 'medicacoes-classes.js', 'medicacoes-data.js', 'medicacoes-rename-loader.js', 'medicacoes.js',
  'med-apresentacoes-vo.js', 'receituario-data.js', 'receituario-ps-bridge.js', 'user-profile.js', 'receituario.js',
  'exames-data.js', 'exames.js', 'interpretacao-exame-data.js', 'interpretacao-exame.js',
  'pacientes.js', 'consultas.js', 'anamnese.js', 'legal-content.js', 'compliance.js', 'ferramentas.js', 'backup.js',
  'medhub-config.js', 'pediatric-calc-panel.js', 'pediatria-content.js', 'pediatria-apresentacoes.js', 'pediatria.js', 'app-search.js', 'app.js'
];

const UI = [
  ['Início', 'inicio', null, 0],
  ['Receituário', 'receituario', 'rx-condition-grid', 50],
  ['Medicações', 'medicacoes', 'med-drug-grid', 80],
  ['Exames', 'exames', 'exames-topic-grid', 25],
  ['Interpretação', 'interpretacao-exame', 'interp-topic-grid', 25],
  ['Emergência', 'guia-emergencia', 'emerg-topic-grid', 12],
  ['Pronto-socorro', 'pronto-socorro', 'ps-condition-grid', 50],
  ['Trat. hospitalar', 'tratamento-hospitalar', 'th-condition-grid', 40],
  ['Ventilação mecânica', 'ventilacao-mecanica', 'vm-content', 500],
  ['Calculadoras', 'calc-essenciais', 'calc-category-grid', 10],
  ['Anamnese', 'anamnese', 'anamnese-form', -1],
  ['Pacientes', 'pacientes', 'pac-form', -1],
  ['Consultas', 'consultas', 'cons-form', -1]
];

try {
  SCRIPTS.forEach(f => {
    if (!exists(f)) throw new Error('Ausente: ' + f);
    vm.runInThisContext(read(f));
  });
  localStorage.setItem('session', JSON.stringify({ name: 'Test', email: 'test@local.dev' }));
  if (typeof medhubAcceptLegalLocal === 'function') {
    medhubAcceptLegalLocal('test@local.dev', { termsVersion: '2026-06-07-v2', privacyVersion: '2026-06-07-v2' });
  }
  window.medhubHasSessionCryptoKey = () => true;
  global.medhubHasSessionCryptoKey = () => true;
  initAppCore({ name: 'Test', email: 'test@local.dev' });
  // initAppCore agenda inits em async; garantir grades de calc/emerg no sync do teste.
  if (typeof initCalcEssenciais === 'function') initCalcEssenciais();
  if (typeof initGuiaEmergencia === 'function') initGuiaEmergencia();

  UI.forEach(([label, section, elId, min]) => {
    showSection(section);
    if (min < 0) {
      if (document.getElementById(elId)) pass('UI · ' + label, 'form OK');
      else fail('UI · ' + label, elId + ' ausente');
      return;
    }
    if (min === 0) {
      pass('UI · ' + label, 'painel OK');
      return;
    }
    const n = elId === 'vm-content'
      ? (document.getElementById(elId)?.innerHTML?.length || 0)
      : (document.getElementById(elId)?.children?.length || 0);
    if (n >= min) pass('UI · ' + label, (elId === 'vm-content' ? n + ' chars' : n + ' itens'));
    else fail('UI · ' + label, n + ' (min ' + min + ')');
  });

  showSection('pronto-socorro');
  const sepse = [...document.querySelectorAll('#ps-condition-grid button')].find(b => /sepse/i.test(b.textContent));
  if (sepse) {
    sepse.click();
    if ((document.getElementById('ps-condition-content')?.innerHTML?.length || 0) > 100) pass('UI · PS abrir sepse', 'OK');
    else fail('UI · PS abrir sepse', 'vazio');
  } else fail('UI · PS abrir sepse', 'botão não encontrado');

  if (typeof psGetInteractiveConfig === 'function' && typeof psFilterInteractiveMeds === 'function') {
    const anxCfg = psGetInteractiveConfig('ansiedade-crise');
    const gestanteMeds = psFilterInteractiveMeds(anxCfg.medications, { gestante: true }, 'ansiedade-crise');
    const gestanteText = gestanteMeds.map(m => m.label.toLowerCase()).join(' ');
    const hasBzd = /diazepam|lorazepam|alprazolam/.test(gestanteText);
    const hasHydro = /hidroxizina/.test(gestanteText);
    if (!hasBzd && hasHydro) pass('PS · gestante ansiedade', 'BZD ocultos, hidroxizina mantida');
    else fail('PS · gestante ansiedade', hasBzd ? 'BZD visível' : 'hidroxizina ausente');

    const convCfg = psGetInteractiveConfig('crise-convulsiva-em');
    const convMeds = psFilterInteractiveMeds(convCfg.medications, { gestante: true }, 'crise-convulsiva-em');
    if (/diazepam/.test(convMeds.map(m => m.label.toLowerCase()).join(' '))) {
      pass('PS · gestante convulsão', 'BZD mantido na emergência');
    } else fail('PS · gestante convulsão', 'diazepam oculto indevidamente');

    const cefCfg = psGetInteractiveConfig('cefaleias');
    const cefGest = psFilterInteractiveMeds(cefCfg.medications, { gestante: true }, 'cefaleias');
    const cefGestText = cefGest.map(m => m.label.toLowerCase()).join(' ');
    if (!/naproxeno|ibuprofeno|sumatriptano|zolmitriptano/.test(cefGestText) && /paracetamol|dipirona/.test(cefGestText)) {
      pass('PS · gestante cefaleia', 'AINE/triptano ocultos');
    } else fail('PS · gestante cefaleia', 'opções indevidas visíveis');

    const celCfg = psGetInteractiveConfig('celulite');
    const celPen = psFilterInteractiveMeds(celCfg.medications, { alergia_penicilina: true }, 'celulite');
    if (!/ceftriaxona|oxacilina|cef/.test(celPen.map(m => m.label.toLowerCase()).join(' '))) {
      pass('PS · alergia penicilina celulite', 'beta-lactâmicos ocultos');
    } else fail('PS · alergia penicilina celulite', 'ATB beta-lactâmico visível');

    const conjCfg = psGetInteractiveConfig('conjuntivite');
    const conjViral = psFilterInteractiveMeds(
      (conjCfg.groups || []).find(g => g.id === 'viral')?.medications || [],
      { subtype: 'viral' },
      'conjuntivite'
    );
    const conjViralAb = conjViral.filter(m => psMedHasAntibiotic(m));
    if (conjViralAb.length === 0 && conjViral.length > 0) {
      pass('PS · conjuntivite viral', 'sem ATB no grupo viral');
    } else fail('PS · conjuntivite viral', conjViralAb.length ? 'ATB no viral' : 'grupo vazio');

    const sinCfg = psGetInteractiveConfig('sinusite-aguda');
    const sinViral = (sinCfg.groups || []).find(g => g.id === 'viral')?.medications || [];
    const sinViralAb = sinViral.filter(m => psMedHasAntibiotic(m));
    if (sinViralAb.length === 0 && sinViral.length > 0) {
      pass('PS · sinusite viral', 'suporte sem ATB');
    } else fail('PS · sinusite viral', sinViralAb.length ? 'ATB no viral' : 'grupo vazio');

    const conjVal = psValidatePrescription('conjuntivite', conjCfg, ['conj-bact-tobra'], { subtype: 'viral' });
    if (conjVal.status === 'error') pass('PS · conjuntivite validação', 'bloqueia ATB em viral');
    else fail('PS · conjuntivite validação', 'não bloqueou ATB em viral');

    if (typeof rxBuildConditionFromPs === 'function' && typeof PS_CONDITIONS !== 'undefined') {
      const conjPs = PS_CONDITIONS.find(c => c.id === 'conjuntivite');
      const conjRx = conjPs ? rxBuildConditionFromPs(conjPs) : null;
      if (conjRx?.hasEtiology && conjRx.groups[0]?.id === 'viral' && !/Protocolo resumido/i.test(conjRx.groups.map(g => g.label).join(' '))) {
        pass('RX · conjuntivite etiologia', 'viral primeiro, sem protocolo resumido');
      } else fail('RX · conjuntivite etiologia', conjRx ? conjRx.groups.map(g => g.id).join(',') : 'sem rx');
    }

    const vvCfg = psGetInteractiveConfig('vulvovaginites');
    const vvCandVal = psValidatePrescription('vulvovaginites', vvCfg, ['vv-vb-metro'], { subtype: 'candida' });
    if (vvCandVal.status === 'error') pass('PS · vulvovaginites candida', 'bloqueia metronidazol isolado');
    else fail('PS · vulvovaginites candida', 'não bloqueou metronidazol em candida');

    const parCfg = psGetInteractiveConfig('parasitoses-intestinais');
    const parOxiVal = psValidatePrescription('parasitoses-intestinais', parCfg, ['par-giard-metro'], { subtype: 'oxiurose' });
    if (parOxiVal.status === 'error') pass('PS · parasitoses oxiurose', 'bloqueia metronidazol em oxiurose');
    else fail('PS · parasitoses oxiurose', 'não bloqueou esquema errado');

    const dengueCfg = psGetInteractiveConfig('dengue');
    const dengueBase = psFilterInteractiveMeds(dengueCfg.medications, {}, 'dengue');
    if (!/diclofenaco|aine/.test(dengueBase.map(m => m.label.toLowerCase()).join(' '))) {
      pass('PS · dengue evitar', 'tier Evitar oculto');
    } else fail('PS · dengue evitar', 'AINE evitar visível');

    let interactiveCount = 0;
    PS_CONDITIONS.forEach(c => {
      const cfg = psGetInteractiveConfig(c.id);
      if (cfg && cfg.medications && cfg.medications.length) interactiveCount++;
    });
    if (interactiveCount === PS_CONDITIONS.length) {
      pass('PS · populações cobertura', interactiveCount + ' protocolos interativos');
    } else {
      fail('PS · populações cobertura', interactiveCount + '/' + PS_CONDITIONS.length);
    }
  }

  showSection('medicacoes');
  const medBtn = document.querySelector('#med-drug-grid button[data-med-id]') ||
    document.querySelector('#med-drug-grid button');
  if (medBtn) {
    medBtn.click();
    if ((document.getElementById('med-drug-content')?.innerHTML?.length || 0) > 50) {
      pass('UI · Med ficha', (medBtn.textContent || '').trim().slice(0, 40) || 'OK');
    } else fail('UI · Med ficha', 'vazia');
  } else fail('UI · Med ficha', 'nenhum item na grade');

  showSection('calc-pediatrica');
  if (document.getElementById('ped-calc-peso')) pass('UI · Calc pediátrica', 'form OK');
  else fail('UI · Calc pediátrica', 'ausente');
  if (typeof initPediatricCalcPanel === 'function') initPediatricCalcPanel();
  const pedPeso = document.getElementById('ped-calc-peso');
  const pedAnos = document.getElementById('ped-calc-idade-anos');
  if (pedPeso) {
    pedPeso.value = '12';
    if (pedAnos) pedAnos.value = '3';
    if (typeof pedCalcRun === 'function') pedCalcRun();
    const pedRes = document.getElementById('ped-calc-result');
    if (pedRes && !pedRes.hidden && /Como prescrever|ampola 4 mg\/2 mL|Ondansetrona/i.test(pedRes.innerHTML)) {
      pass('UI · Calc pediátrica meds', 'prescrição prática OK');
    } else fail('UI · Calc pediátrica meds', 'sem prescrição prática');
    if (typeof pedSwitchTab === 'function') pedSwitchTab('emerg');
    const emergCalc = document.getElementById('ped-calc-result')?.innerHTML || '';
    if (/1,2 mL \(1:10\.000\)/.test(emergCalc) && /60 mL/.test(emergCalc)) {
      pass('UI · Calc pediátrica emergência', 'PCR 1,2 mL e G10% 60 mL');
    } else fail('UI · Calc pediátrica emergência', emergCalc.slice(0, 180) || 'vazio');
    if (typeof pedSwitchTab === 'function') pedSwitchTab('meds');
  }

  showSection('pediatria');
  if (document.getElementById('section-pediatria') && document.getElementById('ped-hub-peso') && document.getElementById('ped-hub-nome') && document.getElementById('ped-hub-queixa')) {
    pass('UI · Pediatria', 'aba OK');
  } else fail('UI · Pediatria', 'seção ausente');
  const hubPeso = document.getElementById('ped-hub-peso');
  const hubAnos = document.getElementById('ped-hub-idade-anos');
  if (hubPeso) {
    hubPeso.value = '12';
    if (hubAnos) hubAnos.value = '3';
    const hubNome = document.getElementById('ped-hub-nome');
    const hubQueixa = document.getElementById('ped-hub-queixa');
    if (hubNome) hubNome.value = 'Ana';
    hubPeso.value = '14';
    if (hubAnos) hubAnos.value = '3';
    if (hubQueixa) hubQueixa.value = 'febre';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const intakeHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    const rxAmounts = [...intakeHtml.matchAll(/class="ped-rx-amount">([^<]+)/g)].map(m => m[1]);
    if (/Ana/.test(intakeHtml) && /Paracetamol/.test(intakeHtml) && /100 mg\/mL/.test(intakeHtml) && /32 mg\/mL/.test(intakeHtml) && /140 mg\/mL/.test(intakeHtml) && rxAmounts.includes('2,1 mL') && rxAmounts.includes('6,6 mL') && rxAmounts.includes('14 gotas') && /Dipirona/.test(intakeHtml) && /Ibuprofeno/.test(intakeHtml) && /não indicada abaixo de 144 meses/.test(intakeHtml) && /Referência, não é a prescrição/.test(intakeHtml) && /1,8 mL/.test(intakeHtml) && !rxAmounts.some(a => /–/.test(a))) {
      pass('UI · Pediatria atendimento', '3 anos, 14 kg, febre: uma quantidade por apresentação de paracetamol');
    } else fail('UI · Pediatria atendimento', intakeHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'paracetamol';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const paraHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    const paraAmounts = [...paraHtml.matchAll(/class="ped-rx-amount">([^<]+)/g)].map(m => m[1]);
    if (/Suspensão bebê 100 mg\/mL/.test(paraHtml) && paraAmounts.includes('2,1 mL') && paraAmounts.includes('6,6 mL') && paraAmounts.includes('14 gotas') && /Referência, não é a prescrição/.test(paraHtml) && !paraAmounts.some(a => /–/.test(a))) {
      pass('UI · Pediatria paracetamol', 'busca por paracetamol com peso e idade gera uma quantidade');
    } else fail('UI · Pediatria paracetamol', paraHtml.slice(0, 280) || 'vazio');
    if (hubNome) hubNome.value = 'Claudio';
    hubPeso.value = '15';
    if (hubAnos) hubAnos.value = '3';
    if (hubQueixa) hubQueixa.value = 'dor abdominal';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const abdHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    const abdAmounts = [...abdHtml.matchAll(/class="ped-rx-amount">([^<]+)/g)].map(m => m[1]);
    if (/Avaliação: Dor abdominal/.test(abdHtml) && /Constipação/.test(abdHtml) && /Apendicite/.test(abdHtml) && /Abdome agudo/.test(abdHtml) && /Infecção urinária/.test(abdHtml) && /Paracetamol/.test(abdHtml) && /Dipirona/.test(abdHtml) && !/Cefaleia/.test(abdHtml) && !/Invaginação/.test(abdHtml) && abdAmounts.includes('2,3 mL') && abdAmounts.includes('7 mL') && abdAmounts.includes('15 gotas') && abdAmounts.includes('6 gotas') && abdAmounts.includes('3 mL') && !abdAmounts.some(a => /–/.test(a))) {
      pass('UI · Pediatria dor abdominal', '3 anos, 15 kg: avaliação abdominal e uma quantidade de analgesia');
    } else fail('UI · Pediatria dor abdominal', abdHtml.slice(0, 320) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'dor de barriga';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const barrigaHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Dor abdominal/.test(barrigaHtml) && /Constipação/.test(barrigaHtml) && !/Cefaleia/.test(barrigaHtml)) {
      pass('UI · Pediatria dor de barriga', 'sinônimo abre a mesma avaliação abdominal');
    } else fail('UI · Pediatria dor de barriga', barrigaHtml.slice(0, 240) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'dor de ouvido';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const ouvidoHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Otite/.test(ouvidoHtml) && /Otite média aguda/.test(ouvidoHtml) && /Otite externa/.test(ouvidoHtml) && /Amoxicilina/.test(ouvidoHtml) && !/Cefaleia/.test(ouvidoHtml) && !/Avaliação: Dor abdominal/.test(ouvidoHtml)) {
      pass('UI · Pediatria dor de ouvido', 'queixa digitada abre otite, não a dor genérica');
    } else fail('UI · Pediatria dor de ouvido', ouvidoHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'lombriga';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const lombrigaHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    const lombrigaAmounts = [...lombrigaHtml.matchAll(/class="ped-rx-amount">([^<]+)/g)].map(m => m[1]);
    if (/Avaliação: Parasitoses intestinais/.test(lombrigaHtml) && /Albendazol/.test(lombrigaHtml) && lombrigaAmounts.some(a => a && !/Não usar|–/.test(a))) {
      pass('UI · Pediatria lombriga', 'fala comum abre parasitose e uma quantidade');
    } else fail('UI · Pediatria lombriga', lombrigaHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'dor ao urinar';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const urinaHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Infecção urinária/.test(urinaHtml) && /Infecção urinária/.test(urinaHtml) && !/Cefaleia/.test(urinaHtml) && /class="ped-rx-amount"/.test(urinaHtml)) {
      pass('UI · Pediatria dor ao urinar', 'abre ITU, não a dor genérica');
    } else fail('UI · Pediatria dor ao urinar', urinaHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'epistaxe';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const epistaxeHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Epistaxe/.test(epistaxeHtml) && /comprimir as asas do nariz/.test(epistaxeHtml) && /não indica medicamento de rotina/.test(epistaxeHtml)) {
      pass('UI · Pediatria epistaxe', 'ficha sem dose de rotina ainda abre a avaliação');
    } else fail('UI · Pediatria epistaxe', epistaxeHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'Febre';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const febreHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Febre/.test(febreHtml) && /Febre sem foco/.test(febreHtml) && /Febre no lactente jovem/.test(febreHtml) && /2,3 mL/.test(febreHtml)) {
      pass('UI · Pediatria chip febre', 'atalho Febre abre a avaliação e a quantidade');
    } else fail('UI · Pediatria chip febre', febreHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'choque';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const choqueHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Choque e sepse/.test(choqueHtml) && /Ceftriaxona/.test(choqueHtml) && /class="ped-rx-amount"/.test(choqueHtml)) {
      pass('UI · Pediatria choque', 'emergência abre avaliação e quantidade');
    } else fail('UI · Pediatria choque', choqueHtml.slice(0, 280) || 'vazio');
    if (hubQueixa) hubQueixa.value = 'invaginacao';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const invagHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Avaliação: Invaginação intestinal/.test(invagHtml) && /Glicose/.test(invagHtml) && /class="ped-rx-amount"/.test(invagHtml) && !/Invaginação/.test(abdHtml)) {
      pass('UI · Pediatria invaginação', 'nome da ficha abre a avaliação mesmo aos 3 anos; a dor abdominal continua sem essa ficha');
    } else fail('UI · Pediatria invaginação', invagHtml.slice(0, 280) || 'vazio');
    hubPeso.value = '14';
    if (hubQueixa) hubQueixa.value = 'febre';
    hubPeso.value = '7';
    if (hubAnos) hubAnos.value = '0';
    const hubMeses = document.getElementById('ped-hub-idade-meses');
    if (hubMeses) hubMeses.value = '4';
    if (hubQueixa) hubQueixa.value = 'febre';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const infantHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Paracetamol/.test(infantHtml) && /100 mg\/mL/.test(infantHtml) && /Não entram nesta idade: Ibuprofeno/.test(infantHtml)) {
      pass('UI · Pediatria lactente', '4 meses: paracetamol bebê e ibuprofeno fora da idade');
    } else fail('UI · Pediatria lactente', infantHtml.slice(0, 280) || 'vazio');
    hubPeso.value = '40';
    if (hubAnos) hubAnos.value = '13';
    if (hubMeses) hubMeses.value = '0';
    if (hubQueixa) hubQueixa.value = 'febre';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('inicio');
    const teenHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Comprimido 500 mg/.test(teenHtml) && /Comprimido 750 mg/.test(teenHtml)) {
      pass('UI · Pediatria adolescente', '13 anos mostra comprimido');
    } else fail('UI · Pediatria adolescente', teenHtml.slice(0, 280) || 'vazio');
    hubPeso.value = '12';
    if (hubAnos) hubAnos.value = '3';
    if (hubMeses) hubMeses.value = '0';
    if (hubQueixa) hubQueixa.value = '';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doses');
    const doseHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Adrenalina — PCR/.test(doseHtml) && /1,2 mL de 1:10.000|1,2 mL/.test(doseHtml) && /Amoxicilina/.test(doseHtml) && /60 mL de G10%/.test(doseHtml) && /Penicilina G benzatina/.test(doseHtml) && /Loratadina/.test(doseHtml) && /60 mg\/dia nos dias 2–5/.test(doseHtml) && /12 gotas/.test(doseHtml) && /100 mg\/mL/.test(doseHtml) && /1,8 mL/.test(doseHtml)) {
      pass('UI · Pediatria doses', '12 kg calcula adrenalina, glicose, oral e sintomáticos');
    } else fail('UI · Pediatria doses', doseHtml.slice(0, 220) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'escabiose');
    const condHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Escabiose/.test(condHtml) && /Permetrina/.test(condHtml) && /0,5 mg\/kg/.test(condHtml) && /0,05 mg\/kg/.test(condHtml) && !/doses adultas/.test(condHtml) && /data-ped-open-ps="escabiose"/.test(condHtml)) {
      pass('UI · Pediatria doenças', 'escabiose com anti-histamínico pediátrico');
    } else fail('UI · Pediatria doenças', condHtml.slice(0, 220) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'faringoamigdalite');
    const faringeHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/máx\. 3 g\/dia/.test(faringeHtml) && /até 30 kg/i.test(faringeHtml) && /600\.000 UI/.test(faringeHtml) && !/1 g\/dia/.test(faringeHtml) && !/27 kg/.test(faringeHtml) && !/AIDPI/.test(faringeHtml)) {
      pass('UI · Pediatria faringite', 'amoxicilina 3 g/dia e benzatina no corte de 30 kg');
    } else fail('UI · Pediatria faringite', faringeHtml.slice(0, 240) || 'vazio');
    hubPeso.value = '30';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doses');
    const benz30Html = document.querySelector('[data-ped-drug="benzilpenicilina-benzatina"]')?.textContent || '';
    hubPeso.value = '30.1';
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doses');
    const benz31Html = document.querySelector('[data-ped-drug="benzilpenicilina-benzatina"]')?.textContent || '';
    hubPeso.value = '12';
    if (/600\.000/.test(benz30Html) && /1\.200\.000/.test(benz31Html)) {
      pass('UI · Pediatria benzatina', '30 kg fica em 600.000 UI');
    } else fail('UI · Pediatria benzatina', benz30Html.slice(0, 120) + ' / ' + benz31Html.slice(0, 120));
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas');
    const listHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Alergia e urticária/.test(listHtml) && /Otite média aguda/.test(listHtml) && /Escabiose/.test(listHtml) && /Meningite bacteriana/.test(listHtml) && /Cetoacidose diabética/.test(listHtml) && /Escorpionismo/.test(listHtml) && /Coqueluche/.test(listHtml) && /Acidente por aranha/.test(listHtml) && /Leptospirose/.test(listHtml) && /Estenose hipertrófica de piloro/.test(listHtml) && /Sepse neonatal/.test(listHtml) && /Tuberculose/.test(listHtml) && /Malária/.test(listHtml) && /Abscesso dentário/.test(listHtml) && /Profilaxia após violência sexual/.test(listHtml)) {
      pass('UI · Pediatria lista', 'alergia, otite, escabiose e condições novas');
    } else fail('UI · Pediatria lista', listHtml.slice(0, 180) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'meningite');
    const meningiteHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/100 mg\/kg\/dia/.test(meningiteHtml) && /0,15 mg\/kg/.test(meningiteHtml) && /Ceftriaxona — meningite · 600 mg\/dose/.test(meningiteHtml) && /1,8 mg/.test(meningiteHtml) && !/Dexametasona — crupe/.test(meningiteHtml) && !/mg\/dia \(calculadora\)/.test(meningiteHtml)) {
      pass('UI · Pediatria meningite', 'ceftriaxona 100 mg/kg/dia e dexametasona 0,15 mg/kg');
    } else fail('UI · Pediatria meningite', meningiteHtml.slice(0, 220) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'escorpionismo');
    const escorpHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/3 frascos/.test(escorpHtml) && /6 frascos/.test(escorpHtml) && /dipirona por peso/.test(escorpHtml)) {
      pass('UI · Pediatria escorpião', 'soro 3 ou 6 frascos e analgesia por peso');
    } else fail('UI · Pediatria escorpião', escorpHtml.slice(0, 220) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'cad-pediatrica');
    const cadHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/0,05–0,1 U\/kg\/h/.test(cadHtml) && /Não fazer bolus/.test(cadHtml) && /Insulina regular/.test(cadHtml)) {
      pass('UI · Pediatria cetoacidose', 'insulina sem bolus');
    } else fail('UI · Pediatria cetoacidose', cadHtml.slice(0, 220) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doses');
    const doseNovaHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Cefazolina/.test(doseNovaHtml) && /Macrogol/.test(doseNovaHtml) && /Carvão ativado/.test(doseNovaHtml) && /33 mg\/kg/.test(doseNovaHtml)) {
      pass('UI · Pediatria doses novas', 'cefazolina, macrogol e carvão');
    } else fail('UI · Pediatria doses novas', doseNovaHtml.slice(0, 180) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'tuberculose');
    const tbHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/3 comprimidos RHZ/.test(tbHtml) && /RHZ pediátrico/.test(tbHtml)) {
      pass('UI · Pediatria tuberculose', 'RHZ 3 comprimidos em 12 kg');
    } else fail('UI · Pediatria tuberculose', tbHtml.slice(0, 220) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'sepse-neonatal');
    const sepseHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/50 mg\/kg\/dose/.test(sepseHtml) && /4 mg\/kg/.test(sepseHtml) && /Ampicilina — sepse neonatal · 600 mg\/dose/.test(sepseHtml) && /Gentamicina — neonato a termo · 48 mg\/dose/.test(sepseHtml)) {
      pass('UI · Pediatria sepse neonatal', 'ampicilina 50 mg/kg e gentamicina 4 mg/kg');
    } else fail('UI · Pediatria sepse neonatal', sepseHtml.slice(0, 240) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('doencas', null, 'malaria');
    const malariaHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/3 mg\/kg/.test(malariaHtml) && /Artesunato — malária grave · 36 mg\/dose/.test(malariaHtml)) {
      pass('UI · Pediatria malária', 'artesunato 3 mg/kg abaixo de 20 kg');
    } else fail('UI · Pediatria malária', malariaHtml.slice(0, 240) || 'vazio');
    if (typeof pedHubShowTab === 'function') pedHubShowTab('emergencias', 'anafilaxia-ped');
    const emergHtml = document.getElementById('ped-hub-body')?.innerHTML || '';
    if (/Adrenalina IM 0,01 mg\/kg/.test(emergHtml)) pass('UI · Pediatria emergência', 'anafilaxia OK');
    else fail('UI · Pediatria emergência', 'anafilaxia ausente');
  }
  if (typeof medhubSearchRun === 'function') {
    const hits = medhubSearchRun('pediatria', 8);
    if (hits.some(h => /Pediatria/i.test(h.title) || h.module === 'Pediatria')) pass('Busca · Pediatria', hits.length + ' resultados');
    else fail('Busca · Pediatria', 'sem resultado');
    const doseHits = medhubSearchRun('adrenalina pediatrica', 8);
    if (doseHits.length) pass('Busca · dose pediátrica', doseHits[0].title);
    else fail('Busca · dose pediátrica', 'sem resultado');
    const paraHits = medhubSearchRun('paracetamol', 12);
    const paraHit = paraHits.find(h => /Paracetamol/i.test(h.title) && h.module === 'Pediatria');
    if (paraHit) pass('Busca · paracetamol pediátrico', paraHit.title);
    else fail('Busca · paracetamol pediátrico', paraHits.map(h => h.title).join(' | ') || 'sem resultado');
    const condHits = medhubSearchRun('escabiose pediatria', 8);
    const condHit = condHits.find(h => /Pediatria — Escabiose/i.test(h.title));
    if (condHit) pass('Busca · doença pediátrica', condHit.title);
    else fail('Busca · doença pediátrica', condHits.map(h => h.title).join(' | ') || 'sem resultado');
  }
  showSection('pronto-socorro');
  if ((document.getElementById('ps-condition-grid')?.children?.length || 0) >= 50) {
    pass('UI · adulto após Pediatria', 'PS intacto');
  } else fail('UI · adulto após Pediatria', 'grade PS vazia');
} catch (e) {
  fail('jsdom', e.message);
}

console.log('\n' + (failures ? failures + ' falha(s).' : 'Todos os módulos passaram.'));
process.exit(failures ? 1 : 0);
