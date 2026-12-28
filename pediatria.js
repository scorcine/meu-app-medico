/* Aba Pediatria — atendimento dedicado, separado do fluxo adulto */

let pedHubBound = false;
let pedHubTab = 'inicio';
let pedHubEmergencyId = null;
let pedHubConditionId = null;
let pedHubPending = null;
let pedHubDoseFilter = '';
let pedHubConditionFilter = '';
let pedHubQueixa = '';
let pedHubNome = '';

function pedHubGetWeight () {
  const v = parseFloat(document.getElementById('ped-hub-peso')?.value);
  return Number.isFinite(v) && v > 0 ? v : NaN;
}

function pedHubGetAgeMonths () {
  const anosRaw = document.getElementById('ped-hub-idade-anos')?.value;
  const mesesRaw = document.getElementById('ped-hub-idade-meses')?.value;
  if ((anosRaw === '' || anosRaw == null) && (mesesRaw === '' || mesesRaw == null)) return null;
  const anos = parseFloat(anosRaw);
  const meses = parseFloat(mesesRaw);
  const a = Number.isFinite(anos) && anos >= 0 ? anos : 0;
  const m = Number.isFinite(meses) && meses >= 0 ? meses : 0;
  return Math.round(a * 12 + m);
}

function pedHubSyncCalcWeight () {
  const peso = pedHubGetWeight();
  const anos = document.getElementById('ped-hub-idade-anos')?.value;
  const meses = document.getElementById('ped-hub-idade-meses')?.value;
  const calcPeso = document.getElementById('ped-calc-peso');
  const calcAnos = document.getElementById('ped-calc-idade-anos');
  const calcMeses = document.getElementById('ped-calc-idade-meses');
  if (calcPeso && Number.isFinite(peso)) calcPeso.value = String(peso);
  if (calcAnos && anos !== undefined) calcAnos.value = anos;
  if (calcMeses && meses !== undefined) calcMeses.value = meses || '0';
  if (typeof pedCalcRun === 'function') pedCalcRun();
}

function pedHubGetNome () {
  const typed = document.getElementById('ped-hub-nome')?.value;
  if (typed != null && String(typed).trim()) return String(typed).trim();
  return (pedHubNome || '').trim();
}

function pedHubGetQueixa () {
  const typed = document.getElementById('ped-hub-queixa')?.value;
  if (typed != null) return String(typed).trim();
  return (pedHubQueixa || '').trim();
}

function pedHubPatientLine () {
  const peso = pedHubGetWeight();
  const idade = pedHubGetAgeMonths();
  const nome = pedHubGetNome();
  if (!Number.isFinite(peso) && idade == null) {
    return '<p class="muted">Informe o peso (e a idade, se souber) para calcular doses, sinais e faixa etária.</p>';
  }
  const parts = [];
  if (nome) parts.push('<strong>' + nome.replace(/</g, '&lt;') + '</strong>');
  if (Number.isFinite(peso)) parts.push('<strong>' + pedHubFmt(peso, 1) + ' kg</strong>');
  if (idade != null && typeof pedFmtAge === 'function') parts.push('<strong>' + pedFmtAge(idade) + '</strong>');
  const vitals = idade != null ? pedVitalsForAge(idade) : null;
  const hypo = idade != null ? pedHypotensionSbp(idade) : null;
  let extra = '';
  if (vitals) {
    extra = '<span class="ped-hub-chip">FC ' + vitals.fc + '</span>'
      + '<span class="ped-hub-chip">FR ' + vitals.fr + '</span>'
      + (hypo ? '<span class="ped-hub-chip ped-hub-chip--alert">Hipotensão PAS &lt; ' + hypo + '</span>' : '');
  }
  if (Number.isFinite(peso) && typeof broselowZoneFromWeight === 'function') {
    const zone = broselowZoneFromWeight(peso);
    if (zone) extra += '<span class="ped-hub-chip">Broselow ' + zone.label + ' (' + zone.kgRange + ' kg)</span>';
    else if (peso > 36) extra += '<span class="ped-hub-chip">Acima de 36 kg: conferir o teto da dose pediátrica</span>';
  }
  return '<div class="ped-hub-patient">' + parts.join(' · ') + extra + '</div>';
}

function pedHubRenderComplaintChips () {
  if (typeof PED_RX_COMPLAINTS === 'undefined') return '';
  const current = pedHubGetQueixa().toLowerCase();
  return `<div class="ped-hub-chips" role="group" aria-label="Queixas frequentes">
    ${PED_RX_COMPLAINTS.map(c => `
      <button type="button" class="ped-hub-chip-btn${current === c.label.toLowerCase() || current === c.id ? ' ped-hub-chip-btn--on' : ''}" data-ped-queixa="${c.label}">${c.label}</button>`).join('')}
  </div>`;
}

function pedHubRenderTreatmentOptions () {
  const peso = pedHubGetWeight();
  const idade = pedHubGetAgeMonths();
  const queixa = pedHubGetQueixa();
  if (!Number.isFinite(peso) || idade == null) {
    return '<p class="muted">Preencha peso e idade. A queixa (ou o nome do remédio, como paracetamol) mostra as opções adequadas a essa idade.</p>';
  }
  if (!queixa) {
    return '<p class="muted">Informe a queixa para ver o tratamento. Também pode escrever o nome do medicamento, por exemplo paracetamol.</p>' + pedHubRenderComplaintChips();
  }
  const ids = typeof pedRxDrugsForComplaint === 'function' ? pedRxDrugsForComplaint(queixa) : [];
  const visible = ids.filter(id => typeof pedRxDrugVisible !== 'function' || pedRxDrugVisible(id, idade, peso));
  const hidden = ids.filter(id => visible.indexOf(id) === -1);
  const complaint = typeof pedRxMatchComplaint === 'function' ? pedRxMatchComplaint(queixa) : null;
  const matchedId = complaint && complaint.id ? String(complaint.id) : '';
  const specificCard = matchedId.startsWith('cond:') || matchedId.startsWith('emerg:');
  const conditionIds = (complaint && complaint.conditions || []).filter(cid => {
    if (specificCard) return true;
    return typeof pedRxConditionFitsAge !== 'function' || pedRxConditionFitsAge(cid, idade);
  });
  const condLinks = conditionIds.map(cid => {
    const found = pedHubFindAssessmentItem(cid);
    if (!found) return '';
    if (found.kind === 'emerg') {
      return '<button type="button" class="ped-hub-dose-link" data-ped-open-hub-emerg="' + found.item.id + '">' + found.item.name + '</button>';
    }
    return '<button type="button" class="ped-hub-dose-link" data-ped-cond="' + found.item.id + '">' + found.item.name + '</button>';
  }).join('');
  const assessment = pedHubRenderComplaintAssessment(complaint, idade, conditionIds);
  if (!visible.length) {
    const noDrug = assessment
      ? '<p class="muted">Esta avaliação não indica medicamento de rotina nesta idade. A conduta está nos cartões acima.</p>'
      : '<p class="muted">Nenhuma opção de tratamento para esta queixa nesta idade. Tente o nome do medicamento ou abra Doenças.</p>';
    return pedHubRenderComplaintChips()
      + assessment
      + noDrug
      + (hidden.length ? '<p class="ped-calc-warn">Fora da faixa etária: ' + hidden.join(', ') + '.</p>' : '');
  }
  return `
    ${pedHubRenderComplaintChips()}
    ${assessment}
    <h3>Opções para esta idade</h3>
    <p class="muted">Apresentações conforme a idade: gotas ou suspensão bebê no lactente, suspensão criança no pré-escolar, comprimido a partir de 12 anos quando a bula permitir.</p>
    ${visible.map(id => pedRxRenderDrugBlock(id, peso, idade)).join('')}
    ${hidden.length ? '<p class="ped-calc-warn">Não entram nesta idade: ' + hidden.map(id => (typeof pedFindDrug === 'function' && pedFindDrug(id) ? pedFindDrug(id).name : id)).join(', ') + '.</p>' : ''}
    ${condLinks ? '<h4>Fichas da queixa</h4><div class="ped-hub-dose-links">' + condLinks + '</div>' : ''}`;
}

function pedHubFindAssessmentItem (id) {
  if (typeof PED_CONDITIONS !== 'undefined') {
    const condition = PED_CONDITIONS.find(item => item.id === id);
    if (condition) return { kind: 'cond', item: condition };
  }
  if (typeof PED_EMERGENCIES !== 'undefined') {
    const emergency = PED_EMERGENCIES.find(item => item.id === id);
    if (emergency) return { kind: 'emerg', item: emergency };
  }
  return null;
}

function pedHubRenderComplaintAssessment (complaint, idade, conditionIds) {
  if (!complaint) return '';
  const found = (conditionIds || []).map(pedHubFindAssessmentItem).filter(Boolean);
  if (!found.length) return '';
  const idadeTxt = idade != null && typeof pedFmtAge === 'function' ? pedFmtAge(idade) : '';
  return `
    <section class="ped-hub-assessment">
      <h3>Avaliação: ${pedRxEsc(complaint.label)}</h3>
      <p class="muted">${idadeTxt ? 'Conduta para ' + idadeTxt + '. ' : ''}A queixa digitada abre a avaliação desta idade e as prescrições que cabem nela, com uma quantidade por apresentação.</p>
      ${found.map(entry => {
        const item = entry.item;
        if (entry.kind === 'emerg') {
          const conduct = typeof pedEmergencyHtml === 'function' ? pedEmergencyHtml(item) : ('<p>' + (item.summary || '') + '</p>');
          return `
            <article class="ped-hub-assessment-card">
              <h4>${item.icon || ''} ${item.name}</h4>
              <p>${item.summary || ''}</p>
              <div class="emerg-content ped-hub-emerg-content">${conduct}</div>
              <button type="button" class="ped-hub-dose-link" data-ped-open-hub-emerg="${item.id}">Abrir emergência de ${item.name}</button>
            </article>`;
        }
        return `
        <article class="ped-hub-assessment-card">
          <h4>${item.icon || ''} ${item.name}</h4>
          <p>${item.summary}</p>
          <ol class="emerg-steps">${(item.steps || []).map(step => '<li>' + step + '</li>').join('')}</ol>
          <button type="button" class="ped-hub-dose-link" data-ped-cond="${item.id}">Abrir ficha de ${item.name}</button>
        </article>`;
      }).join('')}
    </section>`;
}

function pedHubRenderHome () {
  const cards = [
    { tab: 'emergencias', icon: '🚨', title: 'Emergências', desc: 'PCR, choque, anafilaxia, convulsão, asma, crupe, bronquiolite, via aérea.' },
    { tab: 'doencas', icon: '🩺', title: 'Doenças comuns', desc: 'Alergia, otite, escabiose, meningite, cetoacidose e as outras condições do plantão.' },
    { tab: 'doses', icon: '💊', title: 'Doses por kg', desc: 'Antibióticos, sintomáticos, via oral e endovenosa, máximo e preparo.' },
    { tab: 'calculadora', icon: '🧮', title: 'Calculadora', desc: 'A mesma calculadora pediátrica: medicamentos, mg/kg, hidratação e emergência.' },
    { tab: 'sinais', icon: '❤️', title: 'Sinais e peso', desc: 'Faixas de FC/FR/PA, hipotensão e estimativa de peso pela idade.' }
  ];
  return `
    <p class="ped-hub-lead">Atendimento de plantão: nome, peso, idade e queixa. Em seguida aparecem as opções de tratamento adequadas à idade, com concentração, dose por kg, quantidade, intervalo e máximo diário.</p>
    ${pedHubPatientLine()}
    ${pedHubRenderTreatmentOptions()}
    <h3 class="ped-hub-more">Outras áreas da pediatria</h3>
    <div class="ped-hub-grid">
      ${cards.map(c => `
        <button type="button" class="ped-hub-card" data-ped-hub-tab="${c.tab}">
          <span class="ped-hub-card-icon" aria-hidden="true">${c.icon}</span>
          <strong>${c.title}</strong>
          <span class="muted">${c.desc}</span>
        </button>`).join('')}
    </div>
    <p class="calc-note">Ferramenta educacional. Confirme bula, protocolo institucional e peso antes de administrar. Doses comuns e de PCR reutilizam a calculadora e o guia já existentes no MedHub.</p>`;
}

function pedHubRenderEmergencies () {
  if (pedHubEmergencyId) {
    const item = PED_EMERGENCIES.find(e => e.id === pedHubEmergencyId);
    if (!item) {
      pedHubEmergencyId = null;
    } else {
      return `
        <button type="button" class="btn-back" id="ped-hub-emerg-back">← Voltar às emergências</button>
        <h3>${item.icon} ${item.name}</h3>
        ${pedHubPatientLine()}
        <div class="emerg-content ped-hub-emerg-content">${pedEmergencyHtml(item)}</div>`;
    }
  }
  return `
    ${pedHubPatientLine()}
    <p class="muted">Toque no quadro para o passo a passo de plantão. PCR, bronquiolite, PALS e Broselow reutilizam o guia já publicado.</p>
    <div class="ped-hub-grid">
      ${PED_EMERGENCIES.map(em => `
        <button type="button" class="ped-hub-card" data-ped-emerg="${em.id}">
          <span class="ped-hub-card-icon" aria-hidden="true">${em.icon}</span>
          <strong>${em.name}</strong>
          <span class="muted">${em.summary}</span>
        </button>`).join('')}
    </div>`;
}

function pedHubDoseRow (drug, peso) {
  const hasPeso = Number.isFinite(peso);
  const calc = hasPeso && typeof drug.calc === 'function' ? drug.calc(peso) : null;
  const idade = pedHubGetAgeMonths();
  const rx = hasPeso && typeof pedRxRenderDrugBlock === 'function'
    ? '<div class="ped-hub-rx-inline">' + pedRxRenderDrugBlock(drug.id, peso, idade) + '</div>'
    : '';
  return `<tr data-ped-drug="${drug.id}">
    <td><strong>${drug.name}</strong><br><span class="muted">${(drug.routes || []).join(' · ')}</span></td>
    <td>${drug.doseLabel}<br><span class="muted">${drug.maxLabel}</span></td>
    <td>${hasPeso && calc ? '<strong>' + calc.doseText + '</strong><br>' + calc.volumeText : '<span class="muted">Informe o peso</span>'}${rx}</td>
    <td>${drug.concLabel}<br><span class="muted">${drug.freq}</span><br><span class="ped-hub-prep">${drug.prep}</span></td>
  </tr>`;
}

function pedHubRenderDoses () {
  const peso = pedHubGetWeight();
  const filter = (pedHubDoseFilter || '').toLowerCase().trim();
  const groups = [
    { id: 'emergencia', title: 'Emergência — EV / IO / IM / inalação' },
    { id: 'antibiotico', title: 'Antibióticos, antivirais e antiparasitários' },
    { id: 'sintomatico', title: 'Sintomáticos e tópicos' }
  ];
  const tables = groups.map(g => {
    const rows = PED_IV_ORAL_DRUGS
      .filter(d => d.group === g.id)
      .filter(d => !filter || (d.name + ' ' + d.doseLabel + ' ' + d.prep + ' ' + (d.concLabel || '')).toLowerCase().includes(filter))
      .map(d => pedHubDoseRow(d, peso))
      .join('');
    if (!rows) return '';
    return `<h3>${g.title}</h3>
      <div class="ped-hub-table-wrap">
        <table class="emerg-table ped-hub-dose-table">
          <tr><th>Medicamento</th><th>Dose / kg e máximo</th><th>Para este peso</th><th>Concentração e preparo</th></tr>
          ${rows}
        </table>
      </div>`;
  }).join('');

  return `
    ${pedHubPatientLine()}
    <label for="ped-hub-dose-filter">Filtrar medicamento</label>
    <input id="ped-hub-dose-filter" type="search" placeholder="Ex.: paracetamol, amoxicilina, adrenalina" value="${pedHubDoseFilter.replace(/"/g, '&quot;')}">
    ${tables || '<p class="muted">Nenhum medicamento neste filtro.</p>'}
    <p class="calc-note">Doses comuns (amoxicilina, dipirona, paracetamol, midazolam 0,2 mg/kg, fenitoína, ceftriaxona 50 mg/kg) vêm da calculadora pediátrica. PCR/Broselow vêm da tabela já existente. Antibióticos e sintomáticos novos seguem bula ou referência pediátrica usual e não copiam a dose adulta do catálogo. Confirme apresentação local.</p>`;
}

function pedHubConditionDoseButtons (item, peso) {
  return (item.doses || []).map(id => {
    const drug = typeof pedFindDrug === 'function' ? pedFindDrug(id) : null;
    if (!drug) return '';
    let extra = '';
    if (Number.isFinite(peso) && typeof drug.calc === 'function') {
      const calc = drug.calc(peso);
      if (calc && calc.doseText) extra = ' · ' + calc.doseText;
    }
    return '<button type="button" class="ped-hub-dose-link" data-ped-dose="' + drug.id + '">' + drug.name + extra + '</button>';
  }).join('');
}

function pedHubRenderConditions () {
  const peso = pedHubGetWeight();
  if (pedHubConditionId) {
    const item = PED_CONDITIONS.find(c => c.id === pedHubConditionId);
    if (!item) {
      pedHubConditionId = null;
    } else {
      const actions = [];
      if (item.emergencyId) {
        actions.push('<button type="button" class="btn" data-ped-open-hub-emerg="' + item.emergencyId + '">Abrir emergência pediátrica</button>');
      }
      if (item.psId) {
        actions.push('<button type="button" class="btn-outline" data-ped-open-ps="' + item.psId + '">Abrir protocolo do Pronto-socorro</button>');
      }
      return `
        <button type="button" class="btn-back" id="ped-hub-cond-back">← Voltar às doenças</button>
        <h3>${item.icon} ${item.name}</h3>
        ${pedHubPatientLine()}
        <p>${item.summary}</p>
        <ol class="emerg-steps">${(item.steps || []).map(step => '<li>' + step + '</li>').join('')}</ol>
        <h4>Doses por peso</h4>
        <div class="ped-hub-dose-links">${pedHubConditionDoseButtons(item, peso) || '<span class="muted">Sem fármaco específico nesta ficha.</span>'}</div>
        <div class="ped-hub-condition-actions">${actions.join('')}</div>
        <p class="emerg-note">${item.note || ''} Nesta aba, a dose da criança é a dose por kg.</p>`;
    }
  }
  const filter = (pedHubConditionFilter || '').toLowerCase().trim();
  const cards = PED_CONDITIONS
    .filter(item => !filter || (item.name + ' ' + item.summary + ' ' + (item.aliases || []).join(' ')).toLowerCase().includes(filter))
    .map(item => `
      <button type="button" class="ped-hub-card" data-ped-cond="${item.id}">
        <span class="ped-hub-card-icon" aria-hidden="true">${item.icon}</span>
        <strong>${item.name}</strong>
        <span class="muted">${item.summary}</span>
      </button>`).join('');
  return `
    ${pedHubPatientLine()}
    <p class="muted">Doenças frequentes do plantão pediátrico. Cada ficha traz a conduta prática e o atalho para a dose por kg. Protocolos já existentes no Pronto-socorro e nas emergências são reaproveitados.</p>
    <label for="ped-hub-cond-filter">Filtrar doença</label>
    <input id="ped-hub-cond-filter" type="search" placeholder="Ex.: alergia, otite, escabiose" value="${pedHubConditionFilter.replace(/"/g, '&quot;')}">
    <div class="ped-hub-grid">${cards || '<p class="muted">Nenhuma doença neste filtro.</p>'}</div>`;
}

function pedHubRenderCalcLink () {
  return `
    ${pedHubPatientLine()}
    <p>A calculadora abaixo é a mesma do menu <strong>Calculadora pediátrica</strong>: medicamentos comuns, dose mg/kg, hidratação OMS e emergência/Broselow.</p>
    <button type="button" class="btn" id="ped-hub-open-calc">Abrir calculadora em tela cheia</button>`;
}

function pedHubRenderVitals () {
  const idade = pedHubGetAgeMonths();
  const peso = pedHubGetWeight();
  const current = idade != null ? pedVitalsForAge(idade) : null;
  const estimate = idade != null ? pedEstimateWeightKg(idade) : NaN;
  const rows = PED_VITALS.map(v => `
    <tr class="${current && current.id === v.id ? 'ped-hub-row-active' : ''}">
      <td><strong>${v.faixa}</strong></td>
      <td>${v.fc}</td>
      <td>${v.fr}</td>
      <td>${v.pas}/${v.pad}</td>
      <td>${v.hipotensao}</td>
    </tr>`).join('');

  let estimateHtml = '<p class="muted">Informe a idade para estimar o peso (APLS: lactente (meses+9)/2 · 1–5 a: 2×idade+8 · 6–12 a: 3×idade+7).</p>';
  if (Number.isFinite(estimate)) {
    estimateHtml = `<p><strong>Peso estimado pela idade:</strong> ${pedHubFmt(estimate, 1)} kg
      ${Number.isFinite(peso) ? ' · peso informado ' + pedHubFmt(peso, 1) + ' kg' : ''}
      <button type="button" class="btn-outline" id="ped-hub-use-estimate">Usar peso estimado</button></p>
      <p class="muted">Estimativa só se não houver balança nem fita. Obesidade e desnutrição afastam a fórmula.</p>`;
  }

  const hypo = idade != null ? pedHypotensionSbp(idade) : null;

  return `
    ${pedHubPatientLine()}
    ${estimateHtml}
    ${hypo ? '<p><strong>Limiar de hipotensão nesta idade:</strong> PAS &lt; ' + hypo + ' mmHg (PALS).</p>' : ''}
    <div class="ped-hub-table-wrap">
      <table class="emerg-table">
        <tr><th>Faixa</th><th>FC acordado</th><th>FR</th><th>PA (PAS/PAD)</th><th>Hipotensão</th></tr>
        ${rows}
      </table>
    </div>
    <p class="calc-note">Faixas AHA/PALS 2020. FC de sono é menor. PA assume estatura no percentil 50. SpO₂ usual ≥ 95%; na bronquiolite o protocolo aceita meta ≥ 90–94% conforme o score já existente.</p>
    <h3>Scores pediátricos já no MedHub</h3>
    <div class="ped-hub-score-actions">
      <button type="button" class="btn-outline" data-ped-open-calc="silverman">Silverman-Anderson</button>
      <button type="button" class="btn-outline" data-ped-open-calc="downes">Downes</button>
      <button type="button" class="btn-outline" data-ped-open-calc="bronquiolite-score">Score de bronquiolite</button>
      <button type="button" class="btn-outline" data-ped-open-calc="rochester-yos">Rochester e YOS</button>
      <button type="button" class="btn-outline" data-ped-open-calc="pcr-ped">PCR — doses</button>
      <button type="button" class="btn-outline" data-ped-open-calc="broselow-doses">Broselow</button>
      <button type="button" class="btn-outline" data-ped-open-calc="parkland-ped">Parkland pediátrico</button>
    </div>`;
}

function pedHubRenderTab () {
  const body = document.getElementById('ped-hub-body');
  if (!body) return;
  document.querySelectorAll('[data-ped-hub-tab]').forEach(btn => {
    const on = btn.dataset.pedHubTab === pedHubTab;
    btn.classList.toggle('ped-calc-tab--active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });

  const calcSlot = document.getElementById('ped-hub-calc-slot');
  const calcHome = document.getElementById('ped-calc-home');
  const calcWrap = document.getElementById('ped-calc-wrap');

  if (pedHubTab === 'calculadora') {
    body.innerHTML = pedHubRenderCalcLink();
    if (calcSlot && calcWrap) calcSlot.appendChild(calcWrap);
    if (typeof initPediatricCalcPanel === 'function') initPediatricCalcPanel();
    pedHubSyncCalcWeight();
  } else {
    if (calcHome && calcWrap && calcWrap.parentElement !== calcHome) calcHome.appendChild(calcWrap);
    if (pedHubTab === 'inicio') body.innerHTML = pedHubRenderHome();
    else if (pedHubTab === 'emergencias') body.innerHTML = pedHubRenderEmergencies();
    else if (pedHubTab === 'doencas') body.innerHTML = pedHubRenderConditions();
    else if (pedHubTab === 'doses') body.innerHTML = pedHubRenderDoses();
    else if (pedHubTab === 'sinais') body.innerHTML = pedHubRenderVitals();
    else body.innerHTML = pedHubRenderHome();
  }

  pedHubBindBody();
  if (typeof initEmergCalcForms === 'function') {
    initEmergCalcForms(body);
  }
}

function pedHubOpenCalcTool (calcId) {
  if (typeof showSection === 'function') showSection('calc-essenciais');
  if (typeof showCalcArea === 'function') showCalcArea('pediatria');
  if (typeof showCalcTool === 'function') showCalcTool(calcId);
}

function pedHubBindBody () {
  const body = document.getElementById('ped-hub-body');
  if (!body) return;

  body.querySelectorAll('[data-ped-hub-tab]').forEach(btn => {
    btn.addEventListener('click', () => pedHubShowTab(btn.dataset.pedHubTab));
  });
  body.querySelectorAll('[data-ped-emerg]').forEach(btn => {
    btn.addEventListener('click', () => {
      pedHubEmergencyId = btn.dataset.pedEmerg;
      pedHubShowTab('emergencias');
    });
  });
  document.getElementById('ped-hub-emerg-back')?.addEventListener('click', () => {
    pedHubEmergencyId = null;
    pedHubRenderTab();
  });
  body.querySelectorAll('[data-ped-cond]').forEach(btn => {
    btn.addEventListener('click', () => {
      pedHubShowTab('doencas', null, btn.dataset.pedCond);
    });
  });
  document.getElementById('ped-hub-cond-back')?.addEventListener('click', () => {
    pedHubConditionId = null;
    pedHubRenderTab();
  });
  document.getElementById('ped-hub-cond-filter')?.addEventListener('input', event => {
    pedHubConditionFilter = event.target.value || '';
    const keep = pedHubConditionFilter;
    pedHubRenderTab();
    const again = document.getElementById('ped-hub-cond-filter');
    if (again) {
      again.value = keep;
      again.focus();
      again.setSelectionRange(keep.length, keep.length);
    }
  });
  body.querySelectorAll('[data-ped-dose]').forEach(btn => {
    btn.addEventListener('click', () => pediatriaOpen({ tab: 'doses', drugId: btn.dataset.pedDose }));
  });
  body.querySelectorAll('[data-ped-open-hub-emerg]').forEach(btn => {
    btn.addEventListener('click', () => pedHubShowTab('emergencias', btn.dataset.pedOpenHubEmerg));
  });
  body.querySelectorAll('[data-ped-open-ps]').forEach(btn => {
    btn.addEventListener('click', () => {
      const psId = btn.dataset.pedOpenPs;
      if (typeof medhubCanAccessSection === 'function' && !medhubCanAccessSection('pronto-socorro')) return;
      if (typeof showSection === 'function') showSection('pronto-socorro');
      if (typeof showProntoSocorroCondition === 'function') showProntoSocorroCondition(psId);
    });
  });
  document.getElementById('ped-hub-dose-filter')?.addEventListener('input', event => {
    pedHubDoseFilter = event.target.value || '';
    const keep = pedHubDoseFilter;
    pedHubRenderTab();
    const again = document.getElementById('ped-hub-dose-filter');
    if (again) {
      again.value = keep;
      again.focus();
      again.setSelectionRange(keep.length, keep.length);
    }
  });
  document.getElementById('ped-hub-open-calc')?.addEventListener('click', () => {
    pedHubSyncCalcWeight();
    if (typeof showSection === 'function') showSection('calc-pediatrica');
  });
  document.getElementById('ped-hub-use-estimate')?.addEventListener('click', () => {
    const idade = pedHubGetAgeMonths();
    const estimate = pedEstimateWeightKg(idade);
    const input = document.getElementById('ped-hub-peso');
    if (input && Number.isFinite(estimate)) {
      input.value = String(Number(estimate.toFixed(1)));
      pedHubRenderTab();
    }
  });
  body.querySelectorAll('[data-ped-open-calc]').forEach(btn => {
    btn.addEventListener('click', () => pedHubOpenCalcTool(btn.dataset.pedOpenCalc));
  });
  body.querySelectorAll('[data-ped-queixa]').forEach(btn => {
    btn.addEventListener('click', () => {
      pedHubQueixa = btn.dataset.pedQueixa || '';
      const input = document.getElementById('ped-hub-queixa');
      if (input) input.value = pedHubQueixa;
      pedHubRenderTab();
    });
  });
  body.querySelectorAll('[data-ped-rx-pick]').forEach(input => {
    input.addEventListener('change', () => {
      pedHubRxFormChoice[input.dataset.pedRxPick] = input.value;
      pedHubRenderTab();
    });
  });
  body.querySelectorAll('[data-ped-rx-conc]').forEach(input => {
    input.addEventListener('change', () => {
      const id = input.dataset.pedRxConc;
      const n = parseFloat(input.value);
      if (Number.isFinite(n) && n > 0) pedHubRxCustomConc[id] = n;
      else delete pedHubRxCustomConc[id];
      pedHubRenderTab();
    });
  });
  body.querySelectorAll('[data-ped-open-emerg]').forEach(btn => {
    btn.addEventListener('click', () => {
      const topic = btn.dataset.pedOpenEmerg;
      const protocol = btn.dataset.pedOpenProtocol;
      if (typeof showSection === 'function') showSection('guia-emergencia');
      if (typeof showEmergenciaTopic === 'function') showEmergenciaTopic(topic);
      if (protocol && typeof showEmergenciaProtocol === 'function') showEmergenciaProtocol(protocol);
    });
  });
}

function pedHubShowTab (tabId, emergencyId, conditionId) {
  pedHubTab = tabId || 'inicio';
  if (tabId === 'emergencias') pedHubEmergencyId = emergencyId || pedHubEmergencyId;
  else pedHubEmergencyId = null;
  if (emergencyId && tabId === 'emergencias') pedHubEmergencyId = emergencyId;
  if (tabId === 'doencas') pedHubConditionId = conditionId || null;
  else pedHubConditionId = null;
  pedHubRenderTab();
}

function pediatriaOpen (opts) {
  const options = opts || {};
  if (typeof showSection === 'function') showSection('pediatria');
  if (options.peso && document.getElementById('ped-hub-peso')) {
    document.getElementById('ped-hub-peso').value = String(options.peso);
  }
  if (options.conditionId) {
    pedHubShowTab('doencas', null, options.conditionId);
    return;
  }
  if (options.drugId) {
    const drug = typeof pedFindDrug === 'function' ? pedFindDrug(options.drugId) : null;
    pedHubQueixa = drug ? drug.name : options.drugId;
    const queixaInput = document.getElementById('ped-hub-queixa');
    if (queixaInput) queixaInput.value = pedHubQueixa;
    pedHubShowTab('inicio');
    const block = document.querySelector('[data-ped-rx-drug="' + options.drugId + '"]');
    block?.scrollIntoView({ block: 'center' });
    return;
  }
  pedHubShowTab(options.tab || 'inicio', options.emergencyId || null);
}

function initPediatria () {
  const wrap = document.getElementById('ped-hub-wrap');
  if (!wrap) return;

  if (!pedHubBound) {
    pedHubBound = true;
    wrap.querySelectorAll('.ped-hub-tabs [data-ped-hub-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        pedHubEmergencyId = null;
        pedHubConditionId = null;
        pedHubShowTab(btn.dataset.pedHubTab);
      });
    });
    ['ped-hub-peso', 'ped-hub-idade-anos', 'ped-hub-idade-meses', 'ped-hub-nome', 'ped-hub-queixa'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => {
        if (id === 'ped-hub-nome') pedHubNome = document.getElementById('ped-hub-nome')?.value || '';
        if (id === 'ped-hub-queixa') pedHubQueixa = document.getElementById('ped-hub-queixa')?.value || '';
        if (pedHubTab === 'calculadora') pedHubSyncCalcWeight();
        pedHubRenderTab();
      });
    });
    document.querySelectorAll('[data-section="pediatria"]').forEach(btn => {
      if (btn.classList.contains('sidebar-link') || btn.dataset.pedHubBound) return;
      btn.dataset.pedHubBound = '1';
      btn.addEventListener('click', () => {
        if (typeof showSection === 'function') showSection('pediatria');
      });
    });
  }

  if (pedHubPending) {
    const pending = pedHubPending;
    pedHubPending = null;
    pediatriaOpen(pending);
    return;
  }
  pedHubRenderTab();
}

function pediatriaQueueOpen (opts) {
  pedHubPending = opts || {};
}
