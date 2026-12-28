/* Apresentações pediátricas vendidas no Brasil e prescrição calculada.
   Doses e concentrações vêm de bula ANVISA ou da referência já usada nesta aba.
   Se a fonte traz faixa, a tela mostra a faixa — não um número inventado. */

function pedRxFmt (n, dec) {
  if (typeof pedHubFmt === 'function') return pedHubFmt(n, dec);
  if (!Number.isFinite(n)) return '—';
  return Number(n.toFixed(dec)).toString().replace('.', ',');
}

function pedRxEsc (text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const PED_RX_COMPLAINTS = [
  { id: 'febre', label: 'Febre', aliases: 'febre febril temperatura antitermico antitérmico', drugs: ['paracetamol', 'dipirona', 'ibuprofeno'], conditions: ['febre-sem-foco', 'gripe-resfriado', 'febre-lactente'] },
  { id: 'dor', label: 'Dor', aliases: 'dor analgesia cefaleia otalgia', drugs: ['paracetamol', 'dipirona', 'ibuprofeno'], conditions: ['cefaleia', 'otite-media'] },
  { id: 'otite', label: 'Otite', aliases: 'otite otalgia ouvido', drugs: ['paracetamol', 'dipirona', 'ibuprofeno', 'amoxicilina', 'amox-clav'], conditions: ['otite-media'] },
  { id: 'garganta', label: 'Dor de garganta', aliases: 'garganta faringite amigdalite odinofagia', drugs: ['paracetamol', 'dipirona', 'ibuprofeno', 'amoxicilina', 'benzilpenicilina-benzatina'], conditions: ['faringoamigdalite'] },
  { id: 'tosse', label: 'Tosse ou chiado', aliases: 'tosse chiado sibilancia asma bronquite', drugs: ['salbutamol', 'prednisolona', 'paracetamol', 'dipirona'], conditions: ['asma-crise', 'bronquite-aguda', 'pneumonia'] },
  { id: 'diarreia', label: 'Diarreia', aliases: 'diarreia gastroenterite', drugs: ['zinco', 'ondansetrona', 'paracetamol'], conditions: ['diarreia'] },
  { id: 'vomito', label: 'Vômitos', aliases: 'vomito vomitos nausea', drugs: ['ondansetrona', 'bromoprida', 'paracetamol'], conditions: ['vomitos'] },
  { id: 'alergia', label: 'Alergia ou coceira', aliases: 'alergia urticaria prurido coceira', drugs: ['loratadina', 'desloratadina', 'hidroxizina', 'dexclorfeniramina'], conditions: ['alergia-urticaria'] },
  { id: 'convulsao', label: 'Convulsão', aliases: 'convulsao crise convulsiva', drugs: ['midazolam-im', 'diazepam', 'paracetamol', 'dipirona'], conditions: ['convulsao-febril'] }
];

/* Catálogo: uma entrada por apresentação confirmada. */
const PED_RX_CATALOG = {
  paracetamol: {
    doseKgLabel: '10–15 mg/kg/dose',
    interval: '4–6 h',
    maxDayLabel: '5 doses/dia · cerca de 50–75 mg/kg/dia · não passar de 75 mg/kg nem de 4.000 mg/dia',
    source: 'Bulas ANVISA de paracetamol gotas 200 mg/mL, suspensão 32 mg/mL e 100 mg/mL (padrão 01/02/2022) e Pratium 140 mg/mL.',
    notes: 'Abaixo de 11 kg ou 2 anos, a bula de uso leigo pede consulta médica — no plantão, calcular por peso. Não somar outro produto com paracetamol. Anvisa alerta para a troca entre 100 mg/mL e 32 mg/mL.',
    forms: [
      { id: 'para-100', label: 'Suspensão bebê 100 mg/mL', brands: 'Tylenol Bebê, genéricos', route: 'VO', kind: 'ml', conc: 100, device: 'seringa dosadora', prefer: 'lactente', source: 'Bula Tylenol Bebê 100 mg/mL. A tabela da seringa (3–20 kg) fica em cerca de 12–13 mg/kg; a dose de plantão usa 10–15 mg/kg.' },
      { id: 'para-32', label: 'Suspensão criança 32 mg/mL', brands: 'Tylenol Criança, genéricos', route: 'VO', kind: 'ml', conc: 32, device: 'copo-medida', prefer: 'crianca', minKg: 11, source: 'Bula Tylenol Criança 32 mg/mL. Tabela da bula: 11–15 kg = 5 mL; 16–21 kg = 7,5 mL; 22–26 kg = 10 mL; 27–31 kg = 12,5 mL; 32–43 kg = 15 mL. Essa tabela fica perto de 11–15 mg/kg. Abaixo de 11 kg a tabela da bula não começa.' },
      { id: 'para-gotas-200', label: 'Solução gotas 200 mg/mL', brands: 'Tylenol Gotas, genéricos', route: 'VO', kind: 'gotas', conc: 200, mgPerDropLow: 12.5, mgPerDropHigh: 14.2, dropsPerKg: 1, maxDrops: 35, maxAgeMesesDrops: 143, source: 'Bula padrão ANVISA 200 mg/mL: 1 mL = 14–16 gotas (12,5–14,2 mg/gota). Criança < 12 anos: 1 gota/kg, máx. 35 gotas/dose.' },
      { id: 'para-pratium', label: 'Suspensão gotas 140 mg/mL', brands: 'Pratium', route: 'VO', kind: 'gotas', conc: 140, mgPerDrop: 14, dropsPerMl: 10, dropsPerKg: 1, maxDrops: 35, source: 'Bula Pratium: 1 mL = 10 gotas, 1 gota = 14 mg. Criança: 1 gota/kg, máx. 35 gotas/dose.' },
      { id: 'para-cp-500', label: 'Comprimido 500 mg', brands: 'Tylenol 500 mg, genéricos', route: 'VO', kind: 'cp', strength: 500, minAgeMeses: 144, source: 'Bula Tylenol 500/750 mg: uso adulto e pediátrico acima de 12 anos. Contraindicado abaixo de 12 anos. Não partir o revestido.' },
      { id: 'para-cp-750', label: 'Comprimido 750 mg', brands: 'Tylenol 750 mg, genéricos', route: 'VO', kind: 'cp', strength: 750, minAgeMeses: 144, source: 'Bula Tylenol 750 mg: 1 comprimido, 3–5 vezes/dia, acima de 12 anos. Máx. 1.000 mg/dose e 4.000 mg/dia.' },
      { id: 'para-ev', label: 'Solução para infusão 10 mg/mL', brands: 'Halexminophen', route: 'EV', kind: 'ml', conc: 10, minAgeMeses: 144, minKg: 33, source: 'Bula Halexminophen: não recomendado abaixo de 12 anos ou < 33 kg. Acima de 12 anos e 33–50 kg: 15 mg/kg (1,5 mL/kg) 6/6 h, máx. 60 mg/kg/dia.' }
    ]
  },
  dipirona: {
    doseKgLabel: 'bula por faixa de peso (cerca de 10–15 mg/kg)',
    interval: '6/6 h',
    maxDayLabel: '4 tomadas/dia, conforme a faixa de peso da bula',
    source: 'Bulas Novalgina gotas 500 mg/mL e solução oral 50 mg/mL (Anvisa).',
    notes: 'Contraindicada abaixo de 3 meses ou abaixo de 5 kg. A calculadora antiga usava 10 mg/kg; a bula traz faixa por peso — as duas aparecem.',
    forms: [
      { id: 'dip-gotas', label: 'Gotas 500 mg/mL', brands: 'Novalgina Gotas, genéricos', route: 'VO', kind: 'dip-gotas', conc: 500, dropsPerMl: 20, mgPerDrop: 25, minAgeMeses: 3, minKg: 5, source: 'Bula Novalgina Gotas: 1 mL = 20 gotas, 1 gota = 25 mg.' },
      { id: 'dip-sol', label: 'Solução oral 50 mg/mL', brands: 'Novalgina Infantil, genéricos', route: 'VO', kind: 'dip-sol', conc: 50, minAgeMeses: 3, minKg: 5, source: 'Bula Novalgina solução oral 50 mg/mL.' },
      { id: 'dip-cp-500', label: 'Comprimido 500 mg', brands: 'Novalgina, genéricos', route: 'VO', kind: 'cp', strength: 500, minAgeMeses: 180, source: 'Bula Novalgina comprimido 500 mg (Anvisa 16/01/2026): uso adulto e pediátrico acima de 15 anos. Não recomendado abaixo de 15 anos. 1 a 2 comprimidos até 4 vezes/dia.' },
      { id: 'dip-cp-1g', label: 'Comprimido 1 g', brands: 'Novalgina 1 g, genéricos', route: 'VO', kind: 'cp', strength: 1000, minAgeMeses: 180, source: 'Bula Novalgina comprimido 1 g: uso adulto e pediátrico acima de 15 anos. ½ a 1 comprimido até 4 vezes/dia.' },
      { id: 'dip-ev', label: 'Solução injetável 500 mg/mL', brands: 'Novalgina injetável, genéricos', route: 'EV', kind: 'ml', conc: 500, minAgeMeses: 3, source: 'Ampola 500 mg/mL já usada nesta aba. EV lento.' }
    ]
  },
  ibuprofeno: {
    doseKgLabel: '5–10 mg/kg/dose (febre) · Alivium gotas 1–2 gotas/kg',
    interval: '6–8 h',
    maxDayLabel: '40 mg/kg/dia · < 12 anos, gotas 50 mg/mL: máx. 200 mg/dose e 800 mg/dia',
    source: 'Bulas Alivium gotas 50 e 100 mg/mL, Alivium suspensão 30 mg/mL e ibuprofeno 20 mg/mL (Dalsy/Buprovil).',
    notes: 'Contraindicado abaixo de 6 meses. Evitar em desidratação, varicela e até excluir dengue. Abaixo de 2 anos, uso sob orientação médica.',
    minAgeMeses: 6,
    forms: [
      { id: 'ibu-20', label: 'Suspensão 20 mg/mL (100 mg/5 mL)', brands: 'Dalsy, Buprovil, genéricos', route: 'VO', kind: 'ml', conc: 20, minAgeMeses: 6, source: 'Bula Dalsy 20 mg/mL: uso acima de 6 meses; dose diária 20–30 mg/kg em tomadas. Tabela por faixa de peso na bula.' },
      { id: 'ibu-30', label: 'Suspensão 30 mg/mL', brands: 'Alivium suspensão', route: 'VO', kind: 'ml', conc: 30, minAgeMeses: 6, source: 'Bula Alivium 30 mg/mL: quadro por peso, máx. 7 mL/dose.' },
      { id: 'ibu-gotas-50', label: 'Gotas 50 mg/mL', brands: 'Alivium gotas 50 mg/mL', route: 'VO', kind: 'gotas', conc: 50, mgPerDrop: 5, dropsPerMl: 10, dropsPerKgLow: 1, dropsPerKgHigh: 2, maxDrops: 40, minAgeMeses: 6, source: 'Bula Alivium 50 mg/mL: 1 mL = 10 gotas, 1 gota = 5 mg. 1–2 gotas/kg, máx. 40 gotas/dose.' },
      { id: 'ibu-gotas-100', label: 'Gotas 100 mg/mL', brands: 'Alivium gotas 100 mg/mL', route: 'VO', kind: 'gotas', conc: 100, mgPerDrop: 10, dropsPerMl: 10, dropsPerKg: 1, maxDrops: 20, minAgeMeses: 6, source: 'Bula Alivium 100 mg/mL: 1 gota = 10 mg. 1 gota/kg, máx. 20 gotas/dose.' },
      { id: 'ibu-cp-200', label: 'Comprimido 200 mg', brands: 'genéricos', route: 'VO', kind: 'cp', strength: 200, minAgeMeses: 144, source: 'Comprimido: preferir a partir de 12 anos, quando a dose se aproxima da apresentação.' },
      { id: 'ibu-cp-400', label: 'Comprimido 400 mg', brands: 'Dalsy 400 mg', route: 'VO', kind: 'cp', strength: 400, minAgeMeses: 144, source: 'Bula Dalsy 400 mg: uso adulto e pediátrico acima de 12 anos.' }
    ]
  }
};

const PED_DIPIRONA_BANDS = [
  { minKg: 5, maxKg: 8, gotasLow: 2, gotasHigh: 5, mlLow: 1.25, mlHigh: 2.5, mgLow: 50, mgHigh: 125, dayGotas: 20, dayMl: 10, dayMg: 500 },
  { minKg: 9, maxKg: 15, gotasLow: 3, gotasHigh: 10, mlLow: 2.5, mlHigh: 5, mgLow: 75, mgHigh: 250, dayGotas: 40, dayMl: 20, dayMg: 1000 },
  { minKg: 16, maxKg: 23, gotasLow: 5, gotasHigh: 15, mlLow: 3.75, mlHigh: 7.5, mgLow: 125, mgHigh: 375, dayGotas: 60, dayMl: 30, dayMg: 1500 },
  { minKg: 24, maxKg: 30, gotasLow: 8, gotasHigh: 20, mlLow: 5, mlHigh: 10, mgLow: 200, mgHigh: 500, dayGotas: 80, dayMl: 40, dayMg: 2000 },
  { minKg: 31, maxKg: 45, gotasLow: 10, gotasHigh: 30, mlLow: 7.5, mlHigh: 15, mgLow: 250, mgHigh: 750, dayGotas: 120, dayMl: 60, dayMg: 3000 },
  { minKg: 46, maxKg: 53, gotasLow: 15, gotasHigh: 35, mlLow: 8.75, mlHigh: 17.5, mgLow: 375, mgHigh: 875, dayGotas: 140, dayMl: 70, dayMg: 3500 }
];

const PED_PARA_32_TABLE = [
  { minKg: 11, maxKg: 15, ml: 5 },
  { minKg: 16, maxKg: 21, ml: 7.5 },
  { minKg: 22, maxKg: 26, ml: 10 },
  { minKg: 27, maxKg: 31, ml: 12.5 },
  { minKg: 32, maxKg: 43, ml: 15 }
];

const PED_PARA_100_TABLE = {
  3: 0.4, 4: 0.5, 5: 0.6, 6: 0.8, 7: 0.9, 8: 1.0, 9: 1.1, 10: 1.3,
  11: 1.4, 12: 1.5, 13: 1.6, 14: 1.8, 15: 1.9, 16: 2.0, 17: 2.1, 18: 2.3, 19: 2.4, 20: 2.5
};

function pedRxFindDrug (id) {
  if (typeof pedFindDrug === 'function') return pedFindDrug(id);
  if (typeof PED_IV_ORAL_DRUGS !== 'undefined') return PED_IV_ORAL_DRUGS.find(d => d.id === id) || null;
  return null;
}

function pedRxAgeBand (idadeMeses) {
  if (idadeMeses == null) return 'indefinida';
  if (idadeMeses < 1) return 'neonato';
  if (idadeMeses < 24) return 'lactente';
  if (idadeMeses < 144) return 'crianca';
  return 'adolescente';
}

function pedRxParseConc (label) {
  const all = pedRxParseAllConc(label);
  return all.length ? all[0] : null;
}

function pedRxParseAllConc (label) {
  const text = String(label || '');
  const re = /(\d+(?:[.,]\d+)?)\s*mg\s*\/\s*mL/gi;
  const out = [];
  let m;
  while ((m = re.exec(text))) {
    const n = parseFloat(m[1].replace(',', '.'));
    if (Number.isFinite(n) && out.indexOf(n) === -1) out.push(n);
  }
  return out;
}

function pedRxFallbackForms (drug) {
  if (!drug) return [];
  const concs = pedRxParseAllConc(drug.concLabel);
  const forms = concs.map((conc, i) => ({
    id: drug.id + '-calc-' + i,
    label: concs.length === 1 ? drug.concLabel : (conc + ' mg/mL'),
    route: (drug.routes || ['VO'])[0],
    kind: 'ml',
    conc,
    source: 'Concentração já descrita nesta aba. Confirmar o frasco local.'
  }));
  if (!forms.length && drug.concLabel) {
    forms.push({
      id: drug.id + '-local',
      label: drug.concLabel,
      route: (drug.routes || [])[0] || '',
      kind: 'texto',
      source: drug.prep || 'Apresentação local — a concentração final depende do frasco ou da reconstituição.'
    });
  }
  return forms;
}

function pedRxOralAntibioticCatalog () {
  return {
    amoxicilina: {
      doseKgLabel: 'calculadora: 50 mg/kg/dia · bula 400 mg/5 mL: 25 ou 45 mg/kg/dia',
      interval: '8/8 h na calculadora · 12/12 h na suspensão 400 mg/5 mL',
      maxDayLabel: '3.000 mg/dia nesta aba',
      source: 'Calculadora pediátrica do MedHub e bulas de amoxicilina 250, 400 e 500 mg/5 mL.',
      notes: 'Abaixo de 2 meses a suspensão 400 mg/5 mL não tem posologia na bula. Otite e infecção mais grave costumam usar a faixa alta.',
      forms: [
        { id: 'amox-25', label: 'Suspensão 125 mg/5 mL (25 mg/mL)', route: 'VO', kind: 'ml', conc: 25, source: 'Já listada na calculadora pediátrica.' },
        { id: 'amox-50', label: 'Suspensão 250 mg/5 mL (50 mg/mL)', route: 'VO', kind: 'ml', conc: 50, source: 'Bula amoxicilina 250 mg/5 mL.' },
        { id: 'amox-80', label: 'Suspensão 400 mg/5 mL (80 mg/mL)', route: 'VO', kind: 'ml', conc: 80, minAgeMeses: 2, maxAgeMeses: 143, source: 'Bula amoxicilina 400 mg/5 mL: uso pediátrico de 2 meses a 12 anos. 25 mg/kg/dia ou 45 mg/kg/dia, 2 vezes/dia.' },
        { id: 'amox-100', label: 'Suspensão 500 mg/5 mL (100 mg/mL)', route: 'VO', kind: 'ml', conc: 100, source: 'Bula amoxicilina 500 mg/5 mL.' },
        { id: 'amox-cp-500', label: 'Cápsula/comprimido 500 mg', route: 'VO', kind: 'cp', strength: 500, minKg: 18, source: 'Já listado na calculadora a partir de 18 kg, se a criança engole.' }
      ]
    },
    'amox-clav': {
      doseKgLabel: 'calculadora: 45 mg/kg/dia de amoxicilina · bula Clavulin: 20–40 ou 40–60 mg/kg/dia',
      interval: '8/8 h na 250 mg/5 mL · 12/12 h na BD 400 mg/5 mL',
      maxDayLabel: '3.000 mg/dia de amoxicilina nesta aba',
      source: 'Calculadora MedHub e bulas Clavulin 250+62,5 mg/5 mL e Clavulin BD 400+57 mg/5 mL.',
      notes: 'Não usar abaixo de 2 meses. Dose pelo componente amoxicilina.',
      forms: [
        { id: 'clav-50', label: 'Suspensão 250+62,5 mg/5 mL (50 mg/mL de amoxicilina)', route: 'VO', kind: 'ml', conc: 50, minAgeMeses: 2, source: 'Bula Clavulin: acima de 2 meses.' },
        { id: 'clav-80', label: 'Suspensão BD 400+57 mg/5 mL (80 mg/mL de amoxicilina)', route: 'VO', kind: 'ml', conc: 80, minAgeMeses: 2, source: 'Bula Clavulin BD 400 mg + 57 mg/5 mL.' },
        { id: 'clav-40', label: 'Suspensão BD 200+28,5 mg/5 mL (40 mg/mL de amoxicilina)', route: 'VO', kind: 'ml', conc: 40, minAgeMeses: 2, source: 'Bula Clavulin BD 200 mg + 28,5 mg/5 mL.' },
        { id: 'clav-cp-875', label: 'Comprimido 875+125 mg', route: 'VO', kind: 'cp', strength: 875, minKg: 25, source: 'Já listado na calculadora a partir de 25 kg.' }
      ]
    },
    azitromicina: {
      doseKgLabel: '10 mg/kg no dia 1 · 5 mg/kg/dia nos dias 2–5',
      interval: '24/24 h',
      maxDayLabel: '500 mg/dia · tratamento total máx. 1.500 mg na criança',
      source: 'Calculadora MedHub e bula da suspensão 200 mg/5 mL.',
      forms: [
        { id: 'azi-40', label: 'Suspensão 200 mg/5 mL (40 mg/mL) · frascos 600 mg, 900 mg ou 1.500 mg', route: 'VO', kind: 'ml', conc: 40, source: 'Bula azitromicina suspensão: 5 mL = 200 mg após reconstituição.' },
        { id: 'azi-cp-500', label: 'Comprimido 500 mg', route: 'VO', kind: 'cp', strength: 500, minKg: 25, source: 'Calculadora: comprimido a partir de 25 kg.' }
      ]
    },
    cefalexina: {
      doseKgLabel: '50 mg/kg/dia',
      interval: '6/6 h',
      maxDayLabel: '3.000 mg/dia',
      source: 'Calculadora pediátrica. Confirmar a concentração da suspensão local.',
      forms: [
        { id: 'cef-50', label: 'Suspensão 250 mg/5 mL (50 mg/mL)', route: 'VO', kind: 'ml', conc: 50, source: 'Bula cefalexina 250 mg/5 mL (EMS/Eurofarma): 50 mg/mL. Crianças: 25–50 mg/kg/dia; otite 75–100 mg/kg/dia em 4 doses.' },
        { id: 'cef-100', label: 'Suspensão 500 mg/5 mL (100 mg/mL)', brands: 'Keflex', route: 'VO', kind: 'ml', conc: 100, source: 'Bula Keflex líquido 500 mg/5 mL: 100 mg/mL. Uso adulto e pediátrico. Não trocar o volume da 250 mg/5 mL.' },
        { id: 'cef-cp-500', label: 'Comprimido/cápsula 500 mg', route: 'VO', kind: 'cp', strength: 500, minKg: 20, source: 'Calculadora: comprimido a partir de 20 kg, se a criança engole.' }
      ]
    }
  };
}

function pedRxEntryFromDrug (drugId, forms, extra) {
  const drug = pedRxFindDrug(drugId);
  return Object.assign({
    doseKgLabel: drug ? drug.doseLabel : '',
    interval: drug ? drug.freq : '',
    maxDayLabel: drug ? drug.maxLabel : '',
    source: drug ? (drug.prep || 'Referência já usada nesta aba.') : '',
    notes: '',
    forms
  }, extra || {});
}

function pedRxRemainingCatalog () {
  return {
    ondansetrona: pedRxEntryFromDrug('ondansetrona', [
      { id: 'ond-ev', label: 'Ampola 4 mg/2 mL (2 mg/mL)', route: 'EV/IM', kind: 'ml', conc: 2, source: 'Calculadora pediátrica: ampola 4 mg/2 mL.' },
      { id: 'ond-vo', label: 'Solução oral 4 mg/5 mL (0,8 mg/mL)', route: 'VO', kind: 'ml', conc: 0.8, source: 'Calculadora pediátrica: solução oral 4 mg/5 mL.' },
      { id: 'ond-cp-4', label: 'Comprimido 4 mg', route: 'VO', kind: 'cp', strength: 4, minKg: 27, source: 'Calculadora: comprimido 4 mg se a dose calculada ≥ 3,5 mg e peso ≥ 27 kg.' },
      { id: 'ond-cp-8', label: 'Comprimido 8 mg', route: 'VO', kind: 'cp', strength: 8, minKg: 40, source: 'Calculadora: comprimido 8 mg se a dose calculada ≥ 7 mg e peso ≥ 40 kg.' }
    ]),
    prednisolona: pedRxEntryFromDrug('prednisolona', [
      { id: 'pred-1', label: 'Solução oral 1 mg/mL', brands: 'Predsim, genéricos', route: 'VO', kind: 'ml', conc: 1, source: 'Bula Predsim 1 mg/mL: uso adulto e pediátrico.' },
      { id: 'pred-3', label: 'Solução oral 3 mg/mL', brands: 'Prelone', route: 'VO', kind: 'ml', conc: 3, source: 'Bula Prelone 3 mg/mL: 1 mL = 3 mg. Crianças: dose inicial 0,14–2 mg/kg/dia.' },
      { id: 'pred-11', label: 'Gotas 11 mg/mL', brands: 'Prelone gotas, genéricos', route: 'VO', kind: 'gotas', conc: 11, mgPerDrop: 0.55, dropsPerMl: 20, source: 'Bula prednisolona gotas 11 mg/mL: 1 mL = 20 gotas, 1 gota = 0,55 mg. Dose média inicial 1 mg/kg/dia = 2 gotas/kg/dia. Máximo 80 mg/dia.' },
      { id: 'pred-cp-5', label: 'Comprimido 5 mg', brands: 'Prelone', route: 'VO', kind: 'cp', strength: 5, source: 'Registro ANVISA Prelone: comprimido 5 mg.' },
      { id: 'pred-cp-20', label: 'Comprimido 20 mg', brands: 'Prelone', route: 'VO', kind: 'cp', strength: 20, minKg: 15, source: 'Calculadora e registro ANVISA Prelone: comprimido 20 mg.' }
    ], { notes: 'A calculadora desta aba usa 1 mg/kg (teto 60 mg). A bula permite 0,14–2 mg/kg/dia conforme a doença. As gotas seguem a conversão da bula, não um arredondamento inventado.' }),
    dexametasona: pedRxEntryFromDrug('dexametasona', [
      { id: 'dexa-4', label: 'Ampola 4 mg/mL — VO diluída ou IM', route: 'VO/IM', kind: 'ml', conc: 4, source: 'Calculadora: ampola 4 mg/mL. Crupe 0,6 mg/kg, máx. 16 mg.' },
      { id: 'dexa-cp-4', label: 'Comprimido 4 mg', route: 'VO', kind: 'cp', strength: 4, minKg: 12, source: 'Calculadora: comprimido 4 mg a partir de 12 kg, se a dose couber.' }
    ]),
    'dexametasona-meningite': pedRxEntryFromDrug('dexametasona-meningite', [
      { id: 'dexa-men-4', label: 'Ampola 4 mg/mL', route: 'EV', kind: 'ml', conc: 4, source: 'Mesma ampola 4 mg/mL já usada nesta aba para a dose de meningite.' }
    ]),
    salbutamol: pedRxEntryFromDrug('salbutamol', [
      { id: 'salb-5', label: 'Solução para nebulização 5 mg/mL', route: 'Inalação', kind: 'ml', conc: 5, source: 'Calculadora: 0,5 mL = 2,5 mg se < 15 kg; completar com SF 3 mL.' }
    ]),
    claritromicina: pedRxEntryFromDrug('claritromicina', [
      { id: 'cla-25', label: 'Suspensão 125 mg/5 mL (25 mg/mL)', brands: 'Klaricid, genéricos', route: 'VO', kind: 'ml', conc: 25, minAgeMeses: 6, source: 'Bula Klaricid: suspensão 25 mg/mL, uso pediátrico acima de 6 meses. 7,5 mg/kg/dose 12/12 h, máx. 500 mg.' },
      { id: 'cla-50', label: 'Suspensão 250 mg/5 mL (50 mg/mL)', brands: 'Klaricid, genéricos', route: 'VO', kind: 'ml', conc: 50, minAgeMeses: 6, source: 'Bula Klaricid: suspensão 50 mg/mL. O volume é metade do da 25 mg/mL.' }
    ], { minAgeMeses: 6 }),
    cefuroxima: pedRxEntryFromDrug('cefuroxima', [
      { id: 'cefuro-50', label: 'Suspensão 250 mg/5 mL (50 mg/mL)', route: 'VO', kind: 'ml', conc: 50, source: 'Concentração já listada nesta aba: 250 mg/5 mL.' }
    ]),
    'smx-tmp': pedRxEntryFromDrug('smx-tmp', [
      { id: 'smx-8', label: 'Suspensão 200+40 mg/5 mL (8 mg TMP/mL)', route: 'VO', kind: 'ml', conc: 8, source: 'Suspensão já listada nesta aba. A dose é pelo trimetoprima.' }
    ], { notes: 'Não calcular pelo sulfametoxazol. Neonato: evitar, como já descrito nesta aba.' }),
    'smx-tmp-pcp': pedRxEntryFromDrug('smx-tmp-pcp', [
      { id: 'smx-pcp-8', label: 'Suspensão 200+40 mg/5 mL (8 mg TMP/mL)', route: 'VO', kind: 'ml', conc: 8, source: 'Mesma suspensão 8 mg TMP/mL da linha de pneumocistose.' }
    ]),
    metronidazol: pedRxEntryFromDrug('metronidazol', [
      { id: 'metro-40', label: 'Suspensão 40 mg/mL', route: 'VO', kind: 'ml', conc: 40, source: 'Suspensão 40 mg/mL já listada nesta aba.' },
      { id: 'metro-5', label: 'Solução EV 5 mg/mL', route: 'EV', kind: 'ml', conc: 5, source: 'EV 5 mg/mL já listado nesta aba. Correr conforme bula.' }
    ], { notes: 'A dose muda com a indicação (anaeróbio, giárdia ou ameba). A tela mostra as três contas desta aba.' }),
    aciclovir: pedRxEntryFromDrug('aciclovir', [
      { id: 'aci-40', label: 'Suspensão 200 mg/5 mL (40 mg/mL)', route: 'VO', kind: 'ml', conc: 40, source: 'Suspensão brasileira 40 mg/mL já listada nesta aba. Não usar a concentração europeia 200 mg/5 mL como se fosse outra coisa: 200 mg/5 mL = 40 mg/mL.' }
    ]),
    oseltamivir: pedRxEntryFromDrug('oseltamivir', [
      { id: 'osel-6', label: 'Suspensão reconstituída 6 mg/mL', route: 'VO', kind: 'ml', conc: 6, source: 'Suspensão 6 mg/mL após reconstituição, já listada nesta aba. Dose por faixa de peso a partir de 12 meses.' },
      { id: 'osel-cp-75', label: 'Cápsula 75 mg', route: 'VO', kind: 'cp', strength: 75, minKg: 40, source: 'Faixa desta aba: acima de 40 kg, 75 mg.' }
    ]),
    albendazol: pedRxEntryFromDrug('albendazol', [
      { id: 'alb-40', label: 'Suspensão 40 mg/mL', route: 'VO', kind: 'ml', conc: 40, minAgeMeses: 12, source: 'Suspensão 40 mg/mL já listada nesta aba. 200 mg = 5 mL; 400 mg = 10 mL.' },
      { id: 'alb-cp-400', label: 'Comprimido 400 mg', route: 'VO', kind: 'cp', strength: 400, minAgeMeses: 24, source: 'Comprimido 400 mg. De 1 a 2 anos a dose desta aba é 200 mg — preferir suspensão.' }
    ]),
    mebendazol: pedRxEntryFromDrug('mebendazol', [
      { id: 'meb-20', label: 'Suspensão 20 mg/mL', route: 'VO', kind: 'ml', conc: 20, source: 'Suspensão 20 mg/mL já listada nesta aba.' },
      { id: 'meb-cp-100', label: 'Comprimido 100 mg', route: 'VO', kind: 'cp', strength: 100, source: 'Comprimido 100 mg já listado nesta aba.' }
    ]),
    secnidazol: pedRxEntryFromDrug('secnidazol', [
      { id: 'sec-30', label: 'Suspensão 30 mg/mL', route: 'VO', kind: 'ml', conc: 30, source: 'Suspensão 30 mg/mL já listada nesta aba.' }
    ]),
    nistatina: pedRxEntryFromDrug('nistatina', [
      { id: 'nis-100', label: 'Suspensão 100.000 UI/mL', route: 'VO', kind: 'texto', source: 'A dose desta aba é por faixa etária, em mL, não em mg/kg.' }
    ]),
    loratadina: pedRxEntryFromDrug('loratadina', [
      { id: 'lora-1', label: 'Xarope 1 mg/mL', route: 'VO', kind: 'ml', conc: 1, minAgeMeses: 24, source: 'Bula loratadina xarope 1 mg/mL: acima de 2 anos. < 30 kg: 5 mL (5 mg) 1×/dia; ≥ 30 kg ou > 12 anos: 10 mL (10 mg).' },
      { id: 'lora-cp-10', label: 'Comprimido 10 mg', route: 'VO', kind: 'cp', strength: 10, minAgeMeses: 144, minKg: 30, source: 'Comprimido 10 mg: adulto e criança a partir de 12 anos, na dose da bula do xarope para ≥ 30 kg.' }
    ], { minAgeMeses: 24 }),
    desloratadina: pedRxEntryFromDrug('desloratadina', [
      { id: 'deslo-05', label: 'Xarope 0,5 mg/mL', route: 'VO', kind: 'ml', conc: 0.5, minAgeMeses: 6, source: 'Bula desloratadina xarope 0,5 mg/mL: acima de 6 meses. 6–11 meses 2 mL; 1–5 anos 2,5 mL; 6–11 anos 5 mL; ≥ 12 anos 10 mL.' }
    ], { minAgeMeses: 6 }),
    dexclorfeniramina: pedRxEntryFromDrug('dexclorfeniramina', [
      { id: 'dexcl-04', label: 'Xarope 0,4 mg/mL', route: 'VO', kind: 'ml', conc: 0.4, minAgeMeses: 24, source: 'Bula dexclorfeniramina xarope 0,4 mg/mL: contraindicado abaixo de 2 anos. A dose desta aba é 0,05 mg/kg, máx. 2 mg.' }
    ], { minAgeMeses: 24 }),
    hidroxizina: pedRxEntryFromDrug('hidroxizina', [
      { id: 'hix-2', label: 'Xarope 2 mg/mL', brands: 'Hixizine, genéricos', route: 'VO', kind: 'ml', conc: 2, minAgeMeses: 6, source: 'Bula Hixizine xarope 2 mg/mL: contraindicado abaixo de 6 meses. Bula: 0,7 mg/kg 3×/dia, máx. 2 mg/kg/dia até 40 kg. Esta aba usa 0,5 mg/kg, máx. 25 mg — as duas doses aparecem.' }
    ], { minAgeMeses: 6, notes: 'A calculadora/aba usa 0,5 mg/kg. A bula Hixizine usa 0,7 mg/kg 8/8 h. Confirmar qual regra o serviço adota.' }),
    bromoprida: pedRxEntryFromDrug('bromoprida', [
      { id: 'bromo-4', label: 'Gotas 4 mg/mL (1 gota ≈ 0,17 mg)', route: 'VO', kind: 'gotas', conc: 4, mgPerDrop: 0.17, dropsPerMl: 24, minAgeMeses: 12, source: 'Apresentação já listada nesta aba: 24 gotas = 1 mL. Bula: acima de 1 ano, 1–2 gotas/kg 3×/dia.' }
    ], { minAgeMeses: 12 }),
    metoclopramida: pedRxEntryFromDrug('metoclopramida', [
      { id: 'meto-1', label: 'Solução oral 1 mg/mL', route: 'VO', kind: 'ml', conc: 1, source: 'Solução 1 mg/mL já listada nesta aba.' },
      { id: 'meto-5', label: 'Ampola 5 mg/mL', route: 'EV', kind: 'ml', conc: 5, source: 'EV 5 mg/mL já listado nesta aba.' }
    ]),
    dimenidrinato: pedRxEntryFromDrug('dimenidrinato', [
      { id: 'dimen-25', label: 'Gotas 25 mg/mL + piridoxina 5 mg/mL', brands: 'Dramin B6, genéricos', route: 'VO', kind: 'gotas', conc: 25, mgPerDrop: 1.25, dropsPerMl: 20, dropsPerKg: 1, minAgeMeses: 24, source: 'Bula Dramin B6 gotas: 1 mL = 20 gotas, 1 gota = 1,25 mg. A partir de 2 anos: 1 gota/kg. 2–6 anos máx. 75 mg/dia; 6–12 anos máx. 150 mg/dia.' },
      { id: 'dimen-50', label: 'Ampola 50 mg/mL', route: 'EV/IM', kind: 'ml', conc: 50, source: 'EV/IM 50 mg/mL já listado nesta aba.' },
      { id: 'dimen-cp-50', label: 'Comprimido 50 mg', brands: 'Dramin B6', route: 'VO', kind: 'cp', strength: 50, minAgeMeses: 144, source: 'Bula Dramin B6 comprimido: contraindicado abaixo de 12 anos.' }
    ]),
    escopolamina: pedRxEntryFromDrug('escopolamina', [
      { id: 'esco-10', label: 'Gotas 10 mg/mL (1 gota = 0,5 mg)', brands: 'Buscopan', route: 'VO', kind: 'gotas', conc: 10, mgPerDrop: 0.5, dropsPerMl: 20, source: 'Bula já resumida nesta aba: 20 gotas = 1 mL. A dose depende da faixa etária.' },
      { id: 'esco-20', label: 'Ampola 20 mg/mL', route: 'EV', kind: 'ml', conc: 20, source: 'Ampola 20 mg/mL já listada nesta aba.' }
    ]),
    zinco: pedRxEntryFromDrug('zinco', [
      { id: 'zn-4', label: 'Solução oral 4 mg/mL de zinco elementar', brands: 'Unizinco', route: 'VO', kind: 'ml', conc: 4, source: 'Bula Unizinco 4 mg/mL (17,6 mg/mL de sulfato): até 6 meses 2,5 mL (10 mg)/dia; acima de 6 meses 5 mL (20 mg)/dia, por 10–14 dias. Ministério da Saúde: mesma dose até menores de 5 anos.' }
    ], { notes: 'Outros frascos podem ter outra concentração. Se o mg/mL for diferente, informar no campo de concentração.' }),
    'sulfato-ferroso': pedRxEntryFromDrug('sulfato-ferroso', [
      { id: 'fe-25', label: 'Solução oral 25 mg/mL de ferro elementar', brands: 'FURP, Anemifer e genéricos', route: 'VO', kind: 'ml', conc: 25, source: 'Bulas brasileiras: 25 mg de ferro elementar/mL. FURP: 1 mL ≈ 25 gotas, 1 gota = 1 mg. Anemifer: 1 mL ≈ 35 gotas, 1 gota ≈ 0,71 mg. A gota muda com o frasco.' },
      { id: 'fe-cp-40', label: 'Comprimido 40 mg de ferro elementar', brands: 'FURP', route: 'VO', kind: 'cp', strength: 40, minAgeMeses: 84, source: 'Bula FURP: comprimido 40 mg, uso pediátrico acima de 7 anos.' }
    ], { notes: 'Dose desta aba: 3 mg/kg/dia de ferro elementar na criança; adolescente 65 mg/dia. Converter gotas só depois de ler o frasco.' }),
    lactulose: pedRxEntryFromDrug('lactulose', [
      { id: 'lact-667', label: 'Xarope 667 mg/mL', route: 'VO', kind: 'ml', conc: 667, source: 'Xarope 667 mg/mL já listado nesta aba. A dose é em mL/kg, não em mg.' }
    ]),
    ipratropio: pedRxEntryFromDrug('ipratropio', [
      { id: 'ipra-025', label: 'Solução 0,25 mg/mL', route: 'Inalação', kind: 'ml', conc: 0.25, source: '250 mcg = 1 mL; 500 mcg = 2 mL. Completar com SF.' }
    ]),
    prednisona: pedRxEntryFromDrug('prednisona', [
      { id: 'predn-5', label: 'Comprimido 5 mg', route: 'VO', kind: 'cp', strength: 5, source: 'Comprimido 5 mg já listado nesta aba.' },
      { id: 'predn-20', label: 'Comprimido 20 mg', route: 'VO', kind: 'cp', strength: 20, source: 'Comprimido 20 mg já listado nesta aba.' }
    ]),
    'azitromicina-pep': pedRxEntryFromDrug('azitromicina-pep', [
      { id: 'azi-pep-40', label: 'Suspensão 40 mg/mL', route: 'VO', kind: 'ml', conc: 40, source: 'Mesma suspensão 200 mg/5 mL da azitromicina.' },
      { id: 'azi-pep-500', label: 'Comprimido 500 mg', route: 'VO', kind: 'cp', strength: 500, minKg: 25, source: 'Comprimido já citado nesta linha de profilaxia.' }
    ]),
    clindamicina: pedRxEntryFromDrug('clindamicina', [
      { id: 'clinda-150', label: 'Solução injetável 150 mg/mL', route: 'EV', kind: 'ml', conc: 150, source: 'EV 150 mg/mL já listado nesta aba. A apresentação oral depende do serviço — não há suspensão única confirmada aqui.' }
    ])
  };
}

function pedRxEnsureCatalog () {
  const extra = Object.assign({}, pedRxOralAntibioticCatalog(), pedRxRemainingCatalog());
  Object.keys(extra).forEach(id => {
    if (!PED_RX_CATALOG[id]) PED_RX_CATALOG[id] = extra[id];
  });
}

function pedRxCatalogEntry (drugId) {
  pedRxEnsureCatalog();
  if (PED_RX_CATALOG[drugId]) return PED_RX_CATALOG[drugId];
  const drug = pedRxFindDrug(drugId);
  if (!drug) return null;
  return {
    doseKgLabel: drug.doseLabel,
    interval: drug.freq,
    maxDayLabel: drug.maxLabel,
    source: drug.prep || 'Referência já usada nesta aba.',
    notes: '',
    forms: pedRxFallbackForms(drug)
  };
}

function pedRxFormAllowed (form, peso, idadeMeses) {
  if (!form) return { ok: false, reason: 'apresentação ausente' };
  if (form.minAgeMeses != null && idadeMeses != null && idadeMeses < form.minAgeMeses) {
    return { ok: false, reason: 'não indicada abaixo de ' + form.minAgeMeses + ' meses' };
  }
  if (form.maxAgeMeses != null && idadeMeses != null && idadeMeses > form.maxAgeMeses) {
    return { ok: false, reason: 'bula desta apresentação vai até ' + form.maxAgeMeses + ' meses' };
  }
  if (form.minKg != null && Number.isFinite(peso) && peso < form.minKg) {
    return { ok: false, reason: 'não indicada abaixo de ' + form.minKg + ' kg' };
  }
  return { ok: true, reason: '' };
}

function pedRxDipBand (peso) {
  if (!Number.isFinite(peso)) return null;
  return PED_DIPIRONA_BANDS.find(b => peso >= b.minKg && peso <= b.maxKg) || null;
}

function pedRxParaDose (peso, idadeMeses) {
  const low = 10 * peso;
  const high = 15 * peso;
  let mg = high;
  if (idadeMeses != null && idadeMeses >= 144) mg = Math.min(Math.max(high, 500), 1000);
  const dayCap = Math.min(75 * peso, 4000);
  return { low, high, mg, dayCap, dayLow: Math.min(50 * peso, dayCap), dayHigh: dayCap };
}

function pedRxCalcForm (drugId, form, peso, idadeMeses, chosenConc) {
  const allow = pedRxFormAllowed(form, peso, idadeMeses);
  const conc = Number.isFinite(chosenConc) && chosenConc > 0 ? chosenConc : form.conc;
  const out = {
    form,
    allowed: allow.ok,
    reason: allow.reason,
    amountText: '',
    rxText: '',
    mgText: '',
    extra: ''
  };
  if (!Number.isFinite(peso) || peso <= 0) {
    out.amountText = 'Informe o peso';
    return out;
  }
  if (!allow.ok) {
    out.amountText = 'Não usar nesta idade/peso';
    out.rxText = form.label + ' — ' + allow.reason + '.';
    return out;
  }

  if (drugId === 'paracetamol') {
    const dose = pedRxParaDose(peso, idadeMeses);
    out.mgText = pedRxFmt(dose.low, 0) + '–' + pedRxFmt(dose.high, 0) + ' mg/dose (10–15 mg/kg)';
    if (form.kind === 'gotas') {
      const drops = Math.min(form.maxDrops || 35, Math.max(1, Math.round((form.dropsPerKg || 1) * peso)));
      let mgApprox;
      if (form.mgPerDrop) mgApprox = drops * form.mgPerDrop;
      else mgApprox = drops * ((form.mgPerDropLow + form.mgPerDropHigh) / 2);
      out.amountText = drops + ' gotas';
      const mgRange = form.mgPerDrop
        ? pedRxFmt(drops * form.mgPerDrop, 0) + ' mg'
        : pedRxFmt(drops * form.mgPerDropLow, 0) + '–' + pedRxFmt(drops * form.mgPerDropHigh, 0) + ' mg';
      out.rxText = 'Paracetamol ' + form.label + ' — ' + drops + ' gotas VO (' + mgRange + '), de 4/4 h ou 6/6 h, se febre ou dor. Máximo ' + (form.maxDrops || 35) + ' gotas/dose e 5 doses/dia. Não passar de ' + pedRxFmt(dose.dayCap, 0) + ' mg/dia.';
      if (idadeMeses != null && idadeMeses >= 144) {
        out.extra = 'Acima de 12 anos a bula das gotas 200 mg/mL usa 40–70/75 gotas, máx. 1.000 mg/dose.';
      }
      return out;
    }
    if (form.kind === 'ml' && conc) {
      const mlLow = dose.low / conc;
      const mlHigh = dose.high / conc;
      const ml = dose.mg / conc;
      out.amountText = pedRxFmt(mlLow, 1) + '–' + pedRxFmt(mlHigh, 1) + ' mL';
      out.rxText = 'Paracetamol ' + form.label + ' — ' + pedRxFmt(ml, 1) + ' mL VO (15 mg/kg = ' + pedRxFmt(dose.mg, 0) + ' mg), de 4/4 h ou 6/6 h, se febre ou dor. Faixa 10–15 mg/kg = ' + pedRxFmt(mlLow, 1) + '–' + pedRxFmt(mlHigh, 1) + ' mL. Máximo 5 doses/dia e ' + pedRxFmt(dose.dayCap, 0) + ' mg/dia.';
      if (form.id === 'para-32') {
        const row = PED_PARA_32_TABLE.find(r => peso >= r.minKg && peso <= r.maxKg);
        if (row) out.extra = 'Tabela da bula Tylenol Criança para este peso: ' + pedRxFmt(row.ml, 1) + ' mL. A conta por 15 mg/kg pode diferir um pouco da tabela do copo-medida.';
        else if (peso > 43) out.extra = 'A tabela da bula Tylenol Criança vai até 43 kg (15 mL). Acima disso, usar a conta por mg/kg e não passar do máximo diário, ou preferir comprimido a partir de 12 anos.';
      }
      if (form.id === 'para-100') {
        const kg = Math.round(peso);
        if (PED_PARA_100_TABLE[kg]) out.extra = 'Tabela da seringa Tylenol Bebê para ' + kg + ' kg: ' + pedRxFmt(PED_PARA_100_TABLE[kg], 1) + ' mL (cerca de 12–13 mg/kg).';
        else if (peso > 20) out.extra = 'A tabela da seringa Tylenol Bebê vai até 20 kg. Acima disso, a conta por 10–15 mg/kg continua valendo; em criança maior a suspensão 32 mg/mL costuma ser a apresentação da bula.';
      }
      if (form.id === 'para-ev') {
        out.rxText = 'Paracetamol 10 mg/mL EV — ' + pedRxFmt(dose.mg, 0) + ' mg (' + pedRxFmt(dose.mg / 10, 1) + ' mL) em 15 min, 6/6 h. Máximo 60 mg/kg/dia se 33–50 kg.';
        out.amountText = pedRxFmt(dose.mg / 10, 1) + ' mL EV';
      }
      return out;
    }
    if (form.kind === 'cp') {
      const n = dose.mg >= form.strength * 0.9 ? 1 : null;
      if (!n) {
        out.allowed = false;
        out.amountText = 'Dose calculada menor que o comprimido';
        out.rxText = form.label + ' — a dose por kg fica abaixo deste comprimido. Preferir solução.';
        return out;
      }
      out.amountText = n + ' comprimido de ' + form.strength + ' mg';
      out.rxText = 'Paracetamol ' + form.strength + ' mg — 1 comprimido VO de 4/4 h ou 6/6 h, se febre ou dor. Máximo 4.000 mg/dia. Comprimido revestido: não partir.';
      return out;
    }
  }

  if (drugId === 'dipirona') {
    const band = pedRxDipBand(peso);
    const mgKg = Math.min(10 * peso, 1000);
    if (form.kind === 'dip-gotas' && band) {
      out.mgText = band.mgLow + '–' + band.mgHigh + ' mg/dose (bula)';
      out.amountText = band.gotasLow + '–' + band.gotasHigh + ' gotas';
      out.rxText = 'Dipirona gotas 500 mg/mL — ' + band.gotasLow + ' a ' + band.gotasHigh + ' gotas VO 6/6 h (' + band.mgLow + '–' + band.mgHigh + ' mg). Máximo ' + band.dayGotas + ' gotas/dia (' + band.dayMg + ' mg). 1 gota = 25 mg.';
      out.extra = 'Conta de 10 mg/kg desta aba: ' + pedRxFmt(mgKg, 0) + ' mg ≈ ' + Math.max(1, Math.round(mgKg / 25)) + ' gotas, dentro ou perto da faixa da bula.';
      return out;
    }
    if (form.kind === 'dip-sol' && band) {
      out.mgText = band.mgLow + '–' + band.mgHigh + ' mg/dose (bula)';
      out.amountText = pedRxFmt(band.mlLow, 2) + '–' + pedRxFmt(band.mlHigh, 1) + ' mL';
      out.rxText = 'Dipirona solução 50 mg/mL — ' + pedRxFmt(band.mlLow, 2) + ' a ' + pedRxFmt(band.mlHigh, 1) + ' mL VO 6/6 h (' + band.mgLow + '–' + band.mgHigh + ' mg). Máximo ' + pedRxFmt(band.dayMl, 0) + ' mL/dia (' + band.dayMg + ' mg).';
      out.extra = 'Conta de 10 mg/kg: ' + pedRxFmt(mgKg, 0) + ' mg = ' + pedRxFmt(mgKg / 50, 1) + ' mL.';
      return out;
    }
    if (form.kind === 'ml' && conc) {
      out.amountText = pedRxFmt(mgKg / conc, 2) + ' mL';
      out.mgText = pedRxFmt(mgKg, 0) + ' mg (10 mg/kg)';
      out.rxText = 'Dipirona ' + form.label + ' — ' + pedRxFmt(mgKg, 0) + ' mg (' + pedRxFmt(mgKg / conc, 2) + ' mL) ' + form.route + ' 6/6 h, EV lento se injetável. Máximo 1.000 mg/dose.';
      return out;
    }
    if (form.kind === 'cp') {
      out.amountText = '1 comprimido de ' + form.strength + ' mg';
      out.rxText = 'Dipirona ' + form.strength + ' mg — 1 comprimido VO 6/6 h, se dor ou febre.';
      return out;
    }
    if (!band) {
      out.allowed = false;
      out.amountText = 'Fora da faixa da bula (5–53 kg) ou peso não informado';
      return out;
    }
  }

  if (drugId === 'ibuprofeno') {
    const mgLow = 5 * peso;
    const mgHigh = Math.min(10 * peso, 400);
    out.mgText = pedRxFmt(mgLow, 0) + '–' + pedRxFmt(mgHigh, 0) + ' mg/dose (5–10 mg/kg)';
    if (form.kind === 'gotas') {
      let dropsLow;
      let dropsHigh;
      if (form.dropsPerKgHigh) {
        dropsLow = Math.min(form.maxDrops, Math.max(1, Math.round(form.dropsPerKgLow * peso)));
        dropsHigh = Math.min(form.maxDrops, Math.max(dropsLow, Math.round(form.dropsPerKgHigh * peso)));
      } else {
        dropsLow = dropsHigh = Math.min(form.maxDrops, Math.max(1, Math.round((form.dropsPerKg || 1) * peso)));
      }
      out.amountText = dropsLow === dropsHigh ? dropsLow + ' gotas' : dropsLow + '–' + dropsHigh + ' gotas';
      out.rxText = 'Ibuprofeno ' + form.label + ' — ' + out.amountText + ' VO 6/8 h. 1 gota = ' + form.mgPerDrop + ' mg. Máximo ' + form.maxDrops + ' gotas/dose.';
      return out;
    }
    if (form.kind === 'ml' && conc) {
      out.amountText = pedRxFmt(mgLow / conc, 1) + '–' + pedRxFmt(mgHigh / conc, 1) + ' mL';
      out.rxText = 'Ibuprofeno ' + form.label + ' — ' + pedRxFmt(mgHigh / conc, 1) + ' mL VO (10 mg/kg = ' + pedRxFmt(mgHigh, 0) + ' mg), 6/8 h. Faixa 5–10 mg/kg = ' + out.amountText + '.';
      return out;
    }
    if (form.kind === 'cp') {
      out.amountText = '1 comprimido de ' + form.strength + ' mg';
      out.rxText = 'Ibuprofeno ' + form.strength + ' mg — 1 comprimido VO 8/8 h, acima de 12 anos, se a dose por kg couber.';
      return out;
    }
  }

  const drug = pedRxFindDrug(drugId);
  const calc = drug && typeof drug.calc === 'function' ? drug.calc(peso) : null;
  const doseIsMg = !!(calc && /\bmg\b/i.test(calc.doseText || ''));
  let mg = null;
  if (doseIsMg) {
    const range = String(calc.doseText).match(/(\d+(?:[.,]\d+)?)\s*[–-]\s*(\d+(?:[.,]\d+)?)\s*mg/);
    const single = String(calc.doseText).match(/(\d+(?:[.,]\d+)?)/);
    if (range) mg = parseFloat(range[2].replace(',', '.'));
    else if (single) mg = parseFloat(single[1].replace(',', '.'));
  }
  if (drugId === 'hidroxizina' && Number.isFinite(peso)) {
    const appMg = Math.min(0.5 * peso, 25);
    const bulaMg = 0.7 * peso;
    out.mgText = pedRxFmt(appMg, 1) + ' mg nesta aba (0,5 mg/kg) · bula Hixizine ' + pedRxFmt(bulaMg, 1) + ' mg (0,7 mg/kg)';
    if (form.kind === 'ml' && conc) {
      out.amountText = pedRxFmt(appMg / conc, 1) + ' mL (aba) · ' + pedRxFmt(bulaMg / conc, 1) + ' mL (bula)';
      out.rxText = 'Hidroxizina xarope 2 mg/mL — ' + pedRxFmt(appMg / conc, 1) + ' mL VO pela regra desta aba, ou ' + pedRxFmt(bulaMg / conc, 1) + ' mL pela bula 0,7 mg/kg. Intervalo 6–8 h. Máximo da bula: 2 mg/kg/dia até 40 kg.';
      return out;
    }
  }
  if (drugId === 'sulfato-ferroso' && form.id === 'fe-25' && Number.isFinite(peso)) {
    const mgFe = 3 * peso;
    out.mgText = pedRxFmt(mgFe, 0) + ' mg/dia de ferro elementar (3 mg/kg)';
    out.amountText = pedRxFmt(mgFe / 25, 1) + ' mL · ' + pedRxFmt(mgFe, 0) + ' gotas se 1 mg/gota (FURP) · ' + Math.round(mgFe / 0.71) + ' gotas se ≈ 0,71 mg/gota (Anemifer)';
    out.rxText = 'Sulfato ferroso 25 mg/mL — ' + out.amountText + ', 1 vez ao dia. Confirmar no frasco quantas gotas cabem em 1 mL antes de prescrever gotas.';
    return out;
  }
  if (drugId === 'zinco' && form.kind === 'ml' && conc) {
    const idade = idadeMeses;
    if (idade != null && idade > 60) {
      out.allowed = false;
      out.amountText = 'Não é rotina acima de 5 anos';
      out.rxText = 'Zinco — manter SRO. Acima de 5 anos não entra no plano de diarreia desta aba.';
      return out;
    }
    const mgZn = idade != null ? (idade <= 6 ? 10 : 20) : (peso < 8 ? 10 : 20);
    out.mgText = mgZn + ' mg/dia de zinco elementar';
    out.amountText = pedRxFmt(mgZn / conc, 1) + ' mL';
    out.rxText = 'Zinco ' + form.label + ' — ' + out.amountText + ' VO 1 vez ao dia por 10–14 dias, junto com SRO.';
    return out;
  }
  if (drugId === 'prednisolona' && form.kind === 'gotas' && Number.isFinite(peso)) {
    const mg = Math.min(1 * peso, 60);
    const drops = Math.max(1, Math.round(mg / form.mgPerDrop));
    out.mgText = pedRxFmt(mg, 1) + ' mg (1 mg/kg desta aba) · faixa da bula 0,14–2 mg/kg/dia';
    out.amountText = drops + ' gotas';
    out.rxText = 'Prednisolona gotas 11 mg/mL — ' + drops + ' gotas (1 gota = 0,55 mg) para ' + pedRxFmt(mg, 1) + ' mg. Dose média da bula: 2 gotas/kg/dia. Máximo 80 mg/dia.';
    return out;
  }
  if (form.kind === 'gotas' && form.dropsPerKg && Number.isFinite(peso)) {
    const drops = Math.max(1, Math.round(form.dropsPerKg * peso));
    out.amountText = drops + ' gotas';
    out.mgText = form.mgPerDrop ? pedRxFmt(drops * form.mgPerDrop, 2) + ' mg' : '';
    out.rxText = (drug ? drug.name : drugId) + ' ' + form.label + ' — ' + drops + ' gotas ' + (form.route || 'VO') + ', ' + (drug ? drug.freq : '') + '.';
    return out;
  }
  if (form.kind === 'gotas' && form.mgPerDrop && doseIsMg && Number.isFinite(mg)) {
    const drops = Math.max(1, Math.round(mg / form.mgPerDrop));
    out.mgText = calc.doseText;
    out.amountText = drops + ' gotas';
    out.rxText = (drug ? drug.name : drugId) + ' ' + form.label + ' — ' + drops + ' gotas (' + calc.doseText + '), ' + (drug ? drug.freq : '') + '.';
    return out;
  }
  if (form.kind === 'ml' && conc && doseIsMg && Number.isFinite(mg)) {
    out.mgText = calc.doseText;
    out.amountText = pedRxFmt(mg / conc, 1) + ' mL';
    out.rxText = (drug ? drug.name : drugId) + ' ' + form.label + ' — ' + calc.doseText + ' = ' + out.amountText + ' ' + (form.route || '') + ', ' + (drug ? drug.freq : '') + '.';
    if (calc.volumeText) out.extra = calc.volumeText;
    return out;
  }
  if (form.kind === 'cp' && doseIsMg && Number.isFinite(mg) && mg >= form.strength * 0.8) {
    const n = Math.max(1, Math.round(mg / form.strength));
    out.amountText = n + ' × ' + form.strength + ' mg';
    out.rxText = (drug ? drug.name : drugId) + ' ' + form.strength + ' mg — ' + n + ' comprimido(s), ' + (drug ? drug.freq : '') + '.';
    return out;
  }
  if (form.kind === 'cp' && doseIsMg && Number.isFinite(mg)) {
    out.allowed = false;
    out.amountText = 'Dose calculada menor que o comprimido';
    out.rxText = form.label + ' — a dose fica abaixo deste comprimido. Preferir a apresentação líquida.';
    return out;
  }
  out.mgText = calc ? calc.doseText : '';
  out.amountText = calc ? calc.volumeText : (form.label || '');
  out.rxText = (drug ? drug.name + ' — ' : '') + (calc ? calc.doseText + '. ' + calc.volumeText : form.label) + (drug && drug.freq ? ' · ' + drug.freq : '');
  if (form.kind === 'texto') out.extra = form.source;
  return out;
}

function pedRxPreferredFormId (entry, idadeMeses, peso) {
  const band = pedRxAgeBand(idadeMeses);
  const forms = (entry.forms || []).filter(f => pedRxFormAllowed(f, peso, idadeMeses).ok);
  if (!forms.length) return null;
  if (band === 'lactente' || band === 'neonato') {
    const baby = forms.find(f => f.prefer === 'lactente' || /100 mg\/mL|gotas/i.test(f.label));
    if (baby) return baby.id;
  }
  if (band === 'crianca') {
    const child = forms.find(f => f.prefer === 'crianca' || /32 mg\/mL/.test(f.label));
    if (child) return child.id;
  }
  if (band === 'adolescente') {
    const tablet = forms.find(f => f.kind === 'cp');
    if (tablet) return tablet.id;
  }
  return forms[0].id;
}

function pedRxMatchComplaint (queixa) {
  const q = String(queixa || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (!q) return null;
  return PED_RX_COMPLAINTS.find(c => {
    const hay = (c.id + ' ' + c.label + ' ' + c.aliases).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return hay.includes(q) || q.split(/\s+/).some(tok => tok.length >= 3 && hay.includes(tok));
  }) || null;
}

function pedRxDrugsForComplaint (queixa) {
  const hit = pedRxMatchComplaint(queixa);
  if (hit) return hit.drugs.slice();
  const q = String(queixa || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (!q) return [];
  if (typeof PED_IV_ORAL_DRUGS === 'undefined') return [];
  return PED_IV_ORAL_DRUGS.filter(d => (d.name + ' ' + d.id).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q)).map(d => d.id);
}

function pedRxDrugVisible (drugId, idadeMeses, peso) {
  const entry = pedRxCatalogEntry(drugId);
  if (!entry) return false;
  if (entry.minAgeMeses != null && idadeMeses != null && idadeMeses < entry.minAgeMeses) return false;
  const forms = entry.forms || [];
  if (!forms.length) return true;
  return forms.some(f => pedRxFormAllowed(f, peso, idadeMeses).ok);
}

let pedHubRxFormChoice = {};
let pedHubRxCustomConc = {};

function pedRxRenderDrugBlock (drugId, peso, idadeMeses) {
  const drug = pedRxFindDrug(drugId);
  const entry = pedRxCatalogEntry(drugId);
  if (!entry) return '';
  const name = drug ? drug.name : drugId;
  const ageBlock = entry.minAgeMeses != null && idadeMeses != null && idadeMeses < entry.minAgeMeses;
  const preferred = pedHubRxFormChoice[drugId] || pedRxPreferredFormId(entry, idadeMeses, peso);
  const custom = pedHubRxCustomConc[drugId];
  const formsHtml = (entry.forms || []).map(form => {
    const chosen = preferred === form.id;
    const calc = pedRxCalcForm(drugId, form, peso, idadeMeses, chosen ? custom : null);
    const blocked = !calc.allowed;
    return `<article class="ped-rx-form${chosen ? ' ped-rx-form--pick' : ''}${blocked ? ' ped-rx-form--block' : ''}" data-ped-rx-form="${pedRxEsc(form.id)}">
      <header>
        <label>
          <input type="radio" name="ped-rx-${pedRxEsc(drugId)}" value="${pedRxEsc(form.id)}" ${chosen ? 'checked' : ''} data-ped-rx-pick="${pedRxEsc(drugId)}">
          <strong>${pedRxEsc(form.label)}</strong>
        </label>
        <span class="muted">${pedRxEsc(form.route || '')}${form.brands ? ' · ' + pedRxEsc(form.brands) : ''}</span>
      </header>
      <p class="ped-rx-amount">${pedRxEsc(calc.amountText)}</p>
      ${calc.mgText ? '<p>' + pedRxEsc(calc.mgText) + '</p>' : ''}
      <p class="ped-rx-line">${pedRxEsc(calc.rxText)}</p>
      ${calc.extra ? '<p class="muted">' + pedRxEsc(calc.extra) + '</p>' : ''}
      <p class="ped-rx-source muted">${pedRxEsc(form.source || entry.source)}</p>
    </article>`;
  }).join('');

  return `<section class="ped-rx-drug" data-ped-rx-drug="${pedRxEsc(drugId)}">
    <h3>${pedRxEsc(name)}</h3>
    ${ageBlock ? '<p class="ped-calc-warn">Nesta idade este fármaco não entra de rotina.</p>' : ''}
    <p><strong>Dose:</strong> ${pedRxEsc(entry.doseKgLabel)} · <strong>Intervalo:</strong> ${pedRxEsc(entry.interval)} · <strong>Máximo:</strong> ${pedRxEsc(entry.maxDayLabel)}</p>
    ${entry.notes ? '<p class="muted">' + pedRxEsc(entry.notes) + '</p>' : ''}
    <div class="ped-rx-conc-row">
      <label for="ped-rx-conc-${pedRxEsc(drugId)}">Se o frasco tiver outra concentração (mg/mL)</label>
      <input id="ped-rx-conc-${pedRxEsc(drugId)}" data-ped-rx-conc="${pedRxEsc(drugId)}" type="number" min="0.1" step="0.1" placeholder="mg/mL" value="${custom ? pedRxEsc(String(custom)) : ''}">
    </div>
    <div class="ped-rx-forms">${formsHtml || '<p class="muted">Sem apresentação cadastrada.</p>'}</div>
    <p class="calc-note">${pedRxEsc(entry.source)}</p>
  </section>`;
}

function pedRxMissingPresentationIds () {
  if (typeof PED_IV_ORAL_DRUGS === 'undefined') return [];
  pedRxEnsureCatalog();
  return PED_IV_ORAL_DRUGS.filter(drug => {
    const entry = PED_RX_CATALOG[drug.id];
    if (entry && (entry.forms || []).some(f => f.kind === 'ml' || f.kind === 'gotas' || f.kind === 'cp' || f.kind === 'dip-gotas' || f.kind === 'dip-sol')) return false;
    if (entry && (entry.forms || []).some(f => f.kind === 'texto' && /UI\/mL|mL/.test(f.label || ''))) return false;
    const conc = pedRxParseConc(drug.concLabel);
    return !conc;
  }).map(d => d.id);
}
