/* Apresentações pediátricas vendidas no Brasil e prescrição calculada.
   Doses e concentrações vêm de bula ANVISA ou da referência já usada nesta aba.
   A faixa permitida aparece à parte. A quantidade grande e a linha escrita
   usam uma dose escolhida dentro dessa faixa. Tabela de bula é só referência. */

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
  { id: 'febre', label: 'Febre', aliases: ['febre', 'febril', 'temperatura', 'antitermico', 'antitérmico'], drugs: ['paracetamol', 'dipirona', 'ibuprofeno'], conditions: ['febre-sem-foco', 'gripe-resfriado', 'febre-lactente'] },
  { id: 'dor', label: 'Dor', aliases: ['dor', 'analgesia', 'cefaleia', 'dor de cabeca'], drugs: ['paracetamol', 'dipirona', 'ibuprofeno'], conditions: ['cefaleia'] },
  { id: 'dor-abdominal', label: 'Dor abdominal', aliases: ['dor abdominal', 'dor de barriga', 'dor na barriga', 'dor de abdomen', 'dor no abdomen', 'abdomen', 'abdominal', 'barriga', 'dor abdominal'], drugs: ['paracetamol', 'dipirona'], conditions: ['constipacao', 'itu', 'parasitoses', 'apendicite', 'abdome-agudo', 'diarreia', 'vomitos', 'invaginacao'] },
  { id: 'otite', label: 'Otite', aliases: ['otite', 'otalgia', 'ouvido', 'dor de ouvido', 'dor no ouvido', 'dor de orelha'], drugs: ['paracetamol', 'dipirona', 'ibuprofeno', 'amoxicilina', 'amox-clav'], conditions: ['otite-media', 'otite-externa', 'corpo-estranho-ouvido'] },
  { id: 'garganta', label: 'Dor de garganta', aliases: ['dor de garganta', 'garganta', 'faringite', 'amigdalite', 'odinofagia'], drugs: ['paracetamol', 'dipirona', 'ibuprofeno', 'amoxicilina', 'benzilpenicilina-benzatina'], conditions: ['faringoamigdalite'] },
  { id: 'tosse', label: 'Tosse ou chiado', aliases: ['tosse', 'chiado', 'sibilancia', 'asma', 'bronquite', 'tosse ou chiado'], drugs: ['salbutamol', 'prednisolona', 'paracetamol', 'dipirona'], conditions: ['asma-crise', 'bronquite-aguda', 'pneumonia'] },
  { id: 'diarreia', label: 'Diarreia', aliases: ['diarreia', 'gastroenterite'], drugs: ['zinco', 'ondansetrona', 'paracetamol'], conditions: ['diarreia'] },
  { id: 'vomito', label: 'Vômitos', aliases: ['vomito', 'vomitos', 'nausea'], drugs: ['ondansetrona', 'bromoprida', 'paracetamol'], conditions: ['vomitos'] },
  { id: 'alergia', label: 'Alergia ou coceira', aliases: ['alergia', 'urticaria', 'prurido', 'coceira', 'alergia ou coceira'], drugs: ['loratadina', 'desloratadina', 'hidroxizina', 'dexclorfeniramina'], conditions: ['alergia-urticaria'] },
  { id: 'convulsao', label: 'Convulsão', aliases: ['convulsao', 'crise convulsiva'], drugs: ['midazolam-im', 'diazepam', 'paracetamol', 'dipirona'], conditions: ['convulsao-febril', 'estado-mal'] }
];

/* Falas comuns que já apontam para uma ficha desta aba. Não criam dose nova. */
const PED_RX_EXTRA_WORDINGS = {
  'alergia-urticaria': ['coceira', 'mancha alergica', 'inchaco alergico'],
  'anafilaxia-doenca': ['choque alergico', 'reacao alergica grave'],
  'otite-externa': ['dor ao mexer na orelha', 'ouvido de nadador'],
  escabiose: ['coceira a noite', 'sarna'],
  pediculose: ['piolho na cabeca', 'lendeas'],
  impetigo: ['impigem', 'ferida com crosta', 'crosta de mel'],
  sinusite: ['sinusite', 'dor no rosto e secrecao'],
  pneumonia: ['respiracao rapida', 'pneumonia'],
  'asma-crise': ['chiado no peito', 'falta de ar com chiado'],
  'bronquiolite-doenca': ['bebe chiando', 'lactente chiando'],
  'crupe-doenca': ['tosse de cachorro', 'tosse rouca', 'tosse ladrante'],
  itu: ['dor ao urinar', 'xixi ardendo', 'ardencia ao urinar', 'infeccao de urina', 'infeccao urinaria'],
  pielonefrite: ['infeccao urinaria com febre', 'dor lombar e febre'],
  diarreia: ['fezes liquidas', 'intestino solto'],
  vomitos: ['enjoo', 'vomitando'],
  constipacao: ['prisao de ventre', 'intestino preso'],
  parasitoses: ['lombriga', 'bicha', 'lombrigas', 'coceira no anus', 'oxiurose'],
  'candidiase-oral': ['sapinho', 'placa branca na boca'],
  conjuntivite: ['olho vermelho', 'remela'],
  rinite: ['coriza', 'espirros', 'nariz escorrendo'],
  'gripe-resfriado': ['gripe', 'resfriado'],
  varicela: ['catapora'],
  mononucleose: ['amigdalite que nao melhora'],
  estomatite: ['afta', 'ferida na boca'],
  'convulsao-febril': ['convulsao com febre', 'crise com febre'],
  celulite: ['pele vermelha e quente', 'erisipela'],
  'abscesso-cutaneo': ['furunculo', 'abscesso'],
  'celulite-periorbitaria': ['olho inchado', 'palpebra inchada'],
  'dermatite-atopica': ['eczema', 'pele seca'],
  'dermatite-fraldas': ['assadura'],
  'mao-pe-boca': ['mao pe boca', 'bolha na mao e no pe'],
  'exantema-subito': ['roseola', 'febre que some e mancha'],
  escarlatina: ['lingua em framboesa'],
  kawasaki: ['febre por 5 dias', 'kawasaki'],
  coqueluche: ['tosse comprida', 'guincho'],
  meningite: ['rigidez de nuca', 'pescoco duro'],
  'cad-pediatrica': ['diabetes descompensado', 'cetoacidose'],
  escorpionismo: ['picada de escorpiao'],
  'acidente-ofidico': ['picada de cobra', 'picada de serpente'],
  intoxicacao: ['envenenamento', 'remedio ingerido', 'tomou remedio'],
  invaginacao: ['geleia de framboesa', 'dor em crise no lactente'],
  'escroto-agudo': ['dor no testiculo', 'dor testicular'],
  balanopostite: ['prepucio inchado'],
  'vulvovaginite-infantil': ['corrimento na menina', 'coceira genital'],
  epistaxe: ['nariz sangrando', 'sangramento do nariz'],
  cefaleia: ['dor de cabeca', 'enxaqueca'],
  queimadura: ['queimadura', 'agua quente'],
  mordedura: ['mordida', 'mordida de cachorro', 'mordida de gato'],
  'anemia-ferropriva': ['anemia', 'palidez'],
  'crise-falciforme': ['crise falciforme', 'dor falciforme'],
  'corpo-estranho-aereo': ['engasgo', 'engasgou'],
  hordeolo: ['tersol', 'tercol', 'virola'],
  'acidente-aranha': ['picada de aranha'],
  'corpo-estranho-nasal': ['objeto no nariz', 'corpo estranho no nariz'],
  'corpo-estranho-ouvido': ['objeto no ouvido', 'inseto no ouvido'],
  'corpo-estranho-ocular': ['cisco no olho'],
  'hernia-encarcerada': ['hernia', 'hernia presa'],
  'estenose-piloro': ['vomito em jato'],
  tinha: ['micose', 'tinha', 'impetigo no couro'],
  leptospirose: ['febre depois de enchente'],
  'bronquite-aguda': ['bronquite', 'tosse com chiado'],
  'colica-lactente': ['colica', 'colica do bebe', 'choro do bebe'],
  insolacao: ['insolacao', 'crianca no carro', 'muito calor'],
  'trauma-ocular': ['pancada no olho', 'olho roxo'],
  'sepse-neonatal': ['recem nascido toxemiado', 'sepse neonatal'],
  tuberculose: ['tuberculose', 'tosse ha muito tempo'],
  'neutropenia-febril': ['febre na quimioterapia', 'febre com cancer'],
  'emergencia-psiquiatrica': ['agitacao', 'ideacao suicida'],
  malaria: ['malaria', 'febre na amazonia'],
  'violencia-sexual': ['abuso sexual', 'violencia sexual'],
  'abscesso-dentario': ['dor de dente', 'dente inchado'],
  'paralisia-bell': ['paralisia de bell', 'paralisia facial', 'paralisia facial periferica', 'bell', 'boca torta', 'desvio de rima', 'nao fecha o olho'],
  'pcr-pediatrico': ['parada cardiaca', 'parada cardiorrespiratoria', 'pcr'],
  'bradicardia-ped': ['bradicardia', 'batimento lento'],
  'choque-ped': ['choque', 'sepse', 'choque septico'],
  'asma-grave': ['asma grave', 'broncoespasmo grave'],
  'hipoglicemia-ped': ['hipoglicemia', 'glicose baixa', 'acucar baixo'],
  'desidratacao-ped': ['desidratacao', 'desidratado'],
  'febre-lactente': ['febre no bebe', 'lactente febril', 'bebe com febre'],
  'via-aerea-ped': ['intubacao', 'sequencia rapida'],
  'tce-pecarn': ['trauma na cabeca', 'bateu a cabeca', 'tce'],
  'broselow-doses': ['broselow', 'fita de broselow']
};

const PED_RX_EMERGENCY_DOSES = {
  'pcr-pediatrico': ['adrenalina-pcr'],
  'bradicardia-ped': ['adrenalina-pcr', 'atropina'],
  'choque-ped': ['ceftriaxona-grave'],
  'anafilaxia-ped': ['adrenalina-anafilaxia'],
  'estado-mal': ['midazolam-im', 'midazolam-ev', 'diazepam', 'fenitoina'],
  'asma-grave': ['salbutamol', 'ipratropio', 'prednisolona', 'hidrocortisona', 'sulfato-mg'],
  crupe: ['dexametasona', 'adrenalina-nebulizada'],
  'hipoglicemia-ped': ['glicose-10', 'glucagon'],
  'desidratacao-ped': ['ondansetrona'],
  'via-aerea-ped': ['cetamina-sri', 'rocuronio', 'midazolam-ev']
};

/* Catálogo: uma entrada por apresentação confirmada. */
const PED_RX_CATALOG = {
  paracetamol: {
    doseKgLabel: '10–15 mg/kg/dose',
    interval: '4–6 h',
    maxDayLabel: '5 doses/dia · cerca de 50–75 mg/kg/dia · não passar de 75 mg/kg nem de 4.000 mg/dia',
    source: 'Bulas ANVISA de paracetamol gotas 200 mg/mL, suspensão 32 mg/mL e 100 mg/mL (padrão 01/02/2022) e Pratium 140 mg/mL.',
    notes: 'Abaixo de 11 kg ou 2 anos, a bula de uso leigo pede consulta médica — no plantão, calcular por peso. Não somar outro produto com paracetamol. Anvisa alerta para a troca entre 100 mg/mL e 32 mg/mL. A prescrição escrita usa 15 mg/kg, dentro da faixa 10–15 mg/kg. A tabela da bula fica só como referência.',
    forms: [
      { id: 'para-100', label: 'Suspensão bebê 100 mg/mL', brands: 'Tylenol Bebê, genéricos', route: 'VO', kind: 'ml', conc: 100, device: 'seringa dosadora', prefer: 'lactente', source: 'Bula Tylenol Bebê 100 mg/mL. A tabela da seringa (3–20 kg) é referência e fica em cerca de 12–13 mg/kg. A prescrição usa 15 mg/kg, dentro de 10–15 mg/kg.' },
      { id: 'para-32', label: 'Suspensão criança 32 mg/mL', brands: 'Tylenol Criança, genéricos', route: 'VO', kind: 'ml', conc: 32, device: 'copo-medida', prefer: 'crianca', minKg: 11, source: 'Bula Tylenol Criança 32 mg/mL. Tabela da bula, só referência: 11–15 kg = 5 mL; 16–21 kg = 7,5 mL; 22–26 kg = 10 mL; 27–31 kg = 12,5 mL; 32–43 kg = 15 mL. Abaixo de 11 kg a tabela da bula não começa. A prescrição usa 15 mg/kg.' },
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
    notes: 'Contraindicada abaixo de 3 meses ou abaixo de 5 kg. A prescrição escrita usa 10 mg/kg, conferida na faixa de peso da bula. A faixa da bula fica só como referência.',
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
      label: drug.concLabel + ' — informar a concentração preparada',
      route: (drug.routes || [])[0] || '',
      kind: 'ml',
      needsConc: true,
      source: drug.prep || 'A concentração final depende do frasco ou da reconstituição. Informe o mg/mL preparado para calcular o volume.'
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
      { id: 'nis-100', label: 'Suspensão 100.000 UI/mL', route: 'VO', kind: 'faixa', source: 'A dose desta aba é por faixa etária, em mL, não em mg/kg. Suspensão 100.000 UI/mL já citada nesta aba.' }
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
      { id: 'hix-2', label: 'Xarope 2 mg/mL', brands: 'Hixizine, genéricos', route: 'VO', kind: 'ml', conc: 2, minAgeMeses: 6, source: 'Bula Hixizine xarope 2 mg/mL: contraindicado abaixo de 6 meses. Bula: 0,7 mg/kg 3×/dia, máx. 2 mg/kg/dia até 40 kg. Esta aba prescreve 0,5 mg/kg, máx. 25 mg. A dose da bula fica só como referência.' }
    ], { minAgeMeses: 6, notes: 'A prescrição escrita usa 0,5 mg/kg desta aba. A bula Hixizine (0,7 mg/kg) aparece só como referência.' }),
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
    'prednisolona-bell': pedRxEntryFromDrug('prednisolona-bell', [
      { id: 'bell-pred-1', label: 'Solução oral 1 mg/mL', brands: 'Predsim, genéricos', route: 'VO', kind: 'ml', conc: 1, source: 'Bula Predsim 1 mg/mL: uso adulto e pediátrico. Máximo da bula 80 mg/dia.' },
      { id: 'bell-pred-3', label: 'Solução oral 3 mg/mL', brands: 'Prelone', route: 'VO', kind: 'ml', conc: 3, source: 'Bula Prelone 3 mg/mL: 1 mL = 3 mg. Crianças: dose inicial 0,14–2 mg/kg/dia. Máximo 80 mg/dia.' },
      { id: 'bell-pred-11', label: 'Gotas 11 mg/mL', brands: 'Prelone gotas, genéricos', route: 'VO', kind: 'gotas', conc: 11, mgPerDrop: 0.55, dropsPerMl: 20, source: 'Bula prednisolona gotas 11 mg/mL: 1 mL = 20 gotas, 1 gota = 0,55 mg. Dose média inicial 1 mg/kg/dia = 2 gotas/kg/dia. Máximo 80 mg/dia.' },
      { id: 'bell-pred-cp-5', label: 'Comprimido 5 mg', brands: 'Prelone', route: 'VO', kind: 'cp', strength: 5, source: 'Registro ANVISA Prelone: comprimido 5 mg.' },
      { id: 'bell-pred-cp-20', label: 'Comprimido 20 mg', brands: 'Prelone', route: 'VO', kind: 'cp', strength: 20, minKg: 15, source: 'Calculadora e registro ANVISA Prelone: comprimido 20 mg.' }
    ], { notes: 'Paralisia de Bell: a prescrição escrita usa 1 mg/kg uma vez ao dia, teto 60 mg, por 10 dias. A faixa da bula 0,14–2 mg/kg/dia fica só como referência. As gotas seguem 1 gota = 0,55 mg.' }),
    'azitromicina-pep': pedRxEntryFromDrug('azitromicina-pep', [
      { id: 'azi-pep-40', label: 'Suspensão 40 mg/mL', route: 'VO', kind: 'ml', conc: 40, source: 'Mesma suspensão 200 mg/5 mL da azitromicina.' },
      { id: 'azi-pep-500', label: 'Comprimido 500 mg', route: 'VO', kind: 'cp', strength: 500, minKg: 25, source: 'Comprimido já citado nesta linha de profilaxia.' }
    ]),
    clindamicina: pedRxEntryFromDrug('clindamicina', [
      { id: 'clinda-150', label: 'Solução injetável 150 mg/mL', route: 'EV', kind: 'ml', conc: 150, source: 'EV 150 mg/mL já listado nesta aba. Diluir antes de correr.' },
      { id: 'clinda-cp-300', label: 'Cápsula 300 mg', brands: 'Dalacin C, genéricos', route: 'VO', kind: 'cp', strength: 300, minAgeMeses: 96, source: 'Bula Dalacin C e genérico: cápsula 300 mg, uso adulto. Não recomendada para quem não engole cápsula. Abaixo disso, usar a via EV ou informar a concentração da solução oral do serviço.' },
      { id: 'clinda-vo-local', label: 'Solução oral — informar a concentração', route: 'VO', kind: 'ml', needsConc: true, source: 'Não há suspensão oral única confirmada nesta revisão. Se o serviço tiver solução oral, informar o mg/mL e calcular.' }
    ])
  };
}

function pedRxOpenCatalog () {
  const ceftriEv = { id: 'ceftri-ev-100', label: 'EV por peso: 1 g com 9,4 mL de água (100 mg/mL)', route: 'EV', kind: 'ml', conc: 100, source: 'Bula ceftriaxona 1 g: para dose dependente do peso, adicionar 9,4 mL de água e obter cerca de 100 mg/mL. Reconstituir com 10 mL dá volume final perto de 10,7 mL; se o serviço fizer assim, informar a concentração.' };
  const ceftriIm = { id: 'ceftri-im-285', label: 'IM por peso: 1 g com 2,9 mL de lidocaína 1% (285 mg/mL)', route: 'IM', kind: 'ml', conc: 285, source: 'Bula ceftriaxona 1 g IM, tabela de dose por peso: 2,9 mL de lidocaína, volume aproximado 3,6 mL, 285 mg/mL. Lidocaína nunca por via EV.' };
  const ampi = { id: 'ampi-1g', label: 'Frasco 1 g reconstituído com 3 mL (volume final 3,4 mL, cerca de 294 mg/mL)', route: 'EV/IM', kind: 'ml', conc: 294, source: 'Bula ampicilina sódica 1 g: reconstituir com 3 mL, volume final 3,4 mL. 1000 mg / 3,4 mL ≈ 294 mg/mL. Se o frasco for de 500 mg, informar a concentração.' };
  const cefotax = { id: 'cefotax-1g', label: 'Frasco 1 g reconstituído com 4 mL (volume final 4,63 mL, 216 mg/mL)', route: 'EV/IM', kind: 'ml', conc: 216, source: 'Bula cefotaxima 1 g: 4 mL de água, volume final 4,63 mL, 216 mg/mL.' };
  const penCrist = { id: 'penc-5m', label: 'Frasco 5.000.000 UI com 10 mL (volume final 12 mL, cerca de 416.667 UI/mL)', route: 'EV/IM', kind: 'ui', uiPerMl: 5000000 / 12, source: 'Bula benzilpenicilina potássica 5.000.000 UI: 10 mL de água, volume final 12 mL. Para infusão, diluir depois até 50.000 UI/mL.' };
  const benz12 = { id: 'benz-1200', label: 'Suspensão 1.200.000 UI/4 mL (300.000 UI/mL)', brands: 'Benzetacil', route: 'IM', kind: 'ui', uiPerMl: 300000, source: 'Bula Benzetacil 1.200.000 UI: frasco com 4 mL, 300.000 UI/mL. Pronto para uso, só IM profundo.' };
  const genta = [
    { id: 'genta-20', label: 'Ampola 20 mg/mL', brands: 'Gentamicin, uso pediátrico', route: 'EV/IM', kind: 'ml', conc: 20, source: 'Bula Gentamicin: 20 mg/mL, ampola 1 mL, uso pediátrico.' },
    { id: 'genta-40', label: 'Ampola 40 mg/mL', brands: 'Gentamicin', route: 'EV/IM', kind: 'ml', conc: 40, source: 'Bula Gentamicin: 40 mg/mL (ampola 1 mL ou 80 mg/2 mL).' }
  ];
  return {
    hidrocortisona: pedRxEntryFromDrug('hidrocortisona', [
      { id: 'hidro-100', label: 'Frasco 100 mg reconstituído com 2 mL (50 mg/mL)', route: 'EV/IM', kind: 'ml', conc: 50, source: 'Bula succinato sódico de hidrocortisona 100 mg: reconstituir em 2 mL de água, 50 mg/mL.' },
      { id: 'hidro-500', label: 'Frasco 500 mg reconstituído com 4 mL (125 mg/mL)', route: 'EV/IM', kind: 'ml', conc: 125, source: 'Bula succinato sódico de hidrocortisona 500 mg: reconstituir em 4 mL de água, 125 mg/mL.' }
    ], { notes: 'A quantidade grande é a dose de asma desta aba (4 mg/kg). A dose de choque (2 mg/kg) fica na referência, não como segunda prescrição.' }),
    'ceftriaxona-grave': pedRxEntryFromDrug('ceftriaxona-grave', [ceftriEv, ceftriIm]),
    'ceftriaxona-meningite': pedRxEntryFromDrug('ceftriaxona-meningite', [ceftriEv, ceftriIm]),
    'ceftriaxona-pep': pedRxEntryFromDrug('ceftriaxona-pep', [Object.assign({}, ceftriIm, { id: 'ceftri-pep-im' })]),
    'benzilpenicilina-benzatina': pedRxEntryFromDrug('benzilpenicilina-benzatina', [benz12], { concUnit: 'UI/mL', notes: 'A quantidade grande é a dose de faringite pelo corte de 30 kg. A dose de sífilis fica na referência. O registro de referência Benzetacil 600.000 UI consta como cancelado; o volume sai do frasco 1.200.000 UI. Se o serviço tiver outro frasco, informar UI/mL.' }),
    'benzatina-pep': pedRxEntryFromDrug('benzatina-pep', [Object.assign({}, benz12, { id: 'benz-pep-1200' })], { concUnit: 'UI/mL' }),
    'penicilina-cristalina': pedRxEntryFromDrug('penicilina-cristalina', [penCrist], { concUnit: 'UI/mL', notes: 'A quantidade grande é a dose usual, 200.000 UI/kg/dia, dividida de 6/6 h. A dose de infecção grave fica na referência.' }),
    'penicilina-leptospirose': pedRxEntryFromDrug('penicilina-leptospirose', [Object.assign({}, penCrist, { id: 'penc-lepto' })], { concUnit: 'UI/mL', notes: 'A prescrição escrita usa 50.000 UI/kg/dia, piso da faixa 50.000–100.000. A faixa fica só como referência.' }),
    ampicilina: pedRxEntryFromDrug('ampicilina', [ampi], { notes: 'A quantidade grande é a dose usual, 50 mg/kg/dose. A dose de meningite fica na referência.' }),
    'ampicilina-neonatal-sepse': pedRxEntryFromDrug('ampicilina-neonatal-sepse', [Object.assign({}, ampi, { id: 'ampi-neo-sepse' })]),
    'ampicilina-neonatal-meningite': pedRxEntryFromDrug('ampicilina-neonatal-meningite', [Object.assign({}, ampi, { id: 'ampi-neo-men' })], { notes: 'Sem a idade em dias, a quantidade grande usa a dose de até 7 dias (100 mg/kg). A dose de 8–28 dias fica na referência.' }),
    oxacilina: pedRxEntryFromDrug('oxacilina', [
      { id: 'oxa-ev', label: 'Frasco 500 mg EV direto com 5 mL (cerca de 93 mg/mL)', route: 'EV', kind: 'ml', conc: 93.1, source: 'Bula oxacilina 500 mg: uso EV direto, adicionar 5 mL, volume aproximado 5,37 mL, cerca de 93 mg/mL. Depois diluir para infusão conforme a bula.' }
    ]),
    cefotaxima: pedRxEntryFromDrug('cefotaxima', [cefotax]),
    'cefotaxima-neonatal': pedRxEntryFromDrug('cefotaxima-neonatal', [Object.assign({}, cefotax, { id: 'cefotax-neo' })]),
    vancomicina: pedRxEntryFromDrug('vancomicina', [
      { id: 'vanco-50', label: 'Frasco 500 mg reconstituído com 10 mL (cerca de 50 mg/mL)', route: 'EV', kind: 'ml', conc: 50, source: 'Vancomicina 500 mg: reconstituir com 10 mL de água. Diluir depois até no máximo 5 mg/mL e infundir em pelo menos 60 min. O volume grande é o que se retira do frasco reconstituído, antes dessa diluição.' }
    ]),
    glucagon: pedRxEntryFromDrug('glucagon', [
      { id: 'gluca-1', label: 'Frasco 1 mg reconstituído com 1 mL (1 mg/mL)', brands: 'GlucaGen', route: 'IM', kind: 'ml', conc: 1, source: 'Bula GlucaGen: 1 mg reconstituído com 1 mL, solução de 1 mg/mL.' }
    ], { notes: 'Abaixo de 20 kg: 0,5 mg. De 20 a 25 kg a faixa é 0,5–1 mg; a prescrição escrita usa 0,5 mg. A partir de 25 kg: 1 mg.' }),
    permetrina: pedRxEntryFromDrug('permetrina', [
      { id: 'permet-5', label: 'Loção ou creme 5%', route: 'Tópico', kind: 'topico', source: 'Apresentação já citada nesta aba: permetrina 5%. Não é dose em mL por kg.' }
    ]),
    ivermectina: pedRxEntryFromDrug('ivermectina', [
      { id: 'iver-6', label: 'Comprimido 6 mg', route: 'VO', kind: 'cp', strength: 6, minKg: 15, source: 'Comprimido 6 mg já citado nesta aba. Abaixo de 15 kg, preferir permetrina.' }
    ]),
    cefazolina: pedRxEntryFromDrug('cefazolina', [
      { id: 'cefaz-ev', label: 'Frasco 1 g EV com 10 mL (volume final cerca de 10,6 mL, cerca de 94 mg/mL)', route: 'EV', kind: 'ml', conc: 94, source: 'Bula cefazolina 1 g EV: 10 mL de água, volume final cerca de 10,6 mL, cerca de 94 mg/mL.' },
      { id: 'cefaz-im', label: 'Frasco 1 g IM com 2,5 mL (cerca de 312,5 mg/mL)', route: 'IM', kind: 'ml', conc: 312.5, source: 'Bula cefazolina 1 g IM: 2,5 mL, volume final cerca de 3,2 mL, cerca de 312,5 mg/mL.' }
    ]),
    macrogol: pedRxEntryFromDrug('macrogol', [
      { id: 'macro-sache', label: 'Sachê Muvinlax com 13,125 g de macrogol 3350', brands: 'Muvinlax', route: 'VO', kind: 'sache', sacheG: 13.125, minAgeMeses: 84, source: 'Bula Muvinlax atual: envelope com 13,125 g de macrogol 3350, uso a partir de 7 anos. Dissolver em 125 mL. A dose desta aba é 0,4–0,8 g/kg/dia na manutenção.' },
      { id: 'macro-sol', label: 'Solução oral 0,5 g/mL', brands: 'PEG-Lax', route: 'VO', kind: 'ml', conc: 500, minAgeMeses: 24, source: 'Bula PEG-Lax (macrogol 4000): 0,5 g/mL, acima de 2 anos. A bula traz 1,4 mL/kg/dia; esta aba usa a faixa 0,4–0,8 g/kg/dia.' }
    ], { notes: 'Manutenção: a prescrição escrita usa 0,6 g/kg/dia, dentro de 0,4–0,8 g/kg/dia. A faixa e a desimpactação ficam na referência.' }),
    'carvao-ativado': pedRxEntryFromDrug('carvao-ativado', [
      { id: 'carvao-local', label: 'Suspensão — informar a concentração em mg/mL', route: 'VO/SNG', kind: 'ml', needsConc: true, source: 'A concentração da suspensão muda com o frasco. Informar o mg/mL para converter 1 g/kg em volume. Só com via aérea protegida.' }
    ]),
    'insulina-regular': pedRxEntryFromDrug('insulina-regular', [
      { id: 'ins-1', label: 'Diluição usual 1 U/mL', route: 'EV', kind: 'ui', uiPerMl: 1, source: 'Diluição usual já citada nesta aba: 1 U/mL. Sem bolus na criança.' }
    ], { concUnit: 'U/mL', notes: 'A faixa é 0,05–0,1 U/kg/h. A prescrição escrita usa 0,1 U/kg/h, dentro da faixa. Se o pH estiver acima de 7,15, o protocolo considera 0,05.' }),
    'imunoglobulina-iv': pedRxEntryFromDrug('imunoglobulina-iv', [
      { id: 'igiv-local', label: 'Imunoglobulina EV — informar a concentração em mg/mL', route: 'EV', kind: 'ml', needsConc: true, source: 'A concentração muda com o produto (há apresentações a 5% e a 10%). Informar o mg/mL do frasco para calcular o volume de 2 g/kg.' }
    ]),
    'aas-kawasaki': pedRxEntryFromDrug('aas-kawasaki', [
      { id: 'aas-100', label: 'Comprimido 100 mg', brands: 'AAS Infantil', route: 'VO', kind: 'cp', strength: 100, source: 'Bula AAS Infantil: comprimido 100 mg. A posologia por idade dessa bula é de dor e febre e não serve para Kawasaki. Aqui a dose é a desta aba, só na doença de Kawasaki.' }
    ], { notes: 'Fase aguda: a prescrição escrita usa 80 mg/kg/dia, piso da faixa 80–100. Não usar AAS para febre comum.' }),
    mupirocina: pedRxEntryFromDrug('mupirocina', [
      { id: 'mupi-2', label: 'Pomada 2%', route: 'Tópico', kind: 'topico', source: 'Pomada 2% já citada nesta aba. Camada fina, 3 vezes ao dia.' }
    ]),
    'hidrocortisona-topica': pedRxEntryFromDrug('hidrocortisona-topica', [
      { id: 'hidro-top-1', label: 'Creme 1%', route: 'Tópico', kind: 'topico', source: 'Creme 1% já citado nesta aba. Camada fina, curso curto.' }
    ]),
    griseofulvina: pedRxEntryFromDrug('griseofulvina', [
      { id: 'griseo-local', label: 'Suspensão ou comprimido — informar mg/mL ou usar o comprimido do serviço', route: 'VO', kind: 'ml', needsConc: true, source: 'Não confirmei nesta revisão uma suspensão brasileira única. Informar a concentração do frasco para converter a dose diária.' }
    ], { notes: 'A faixa desta aba é 20–25 mg/kg/dia. A prescrição escrita usa 20 mg/kg/dia, o piso da faixa.' }),
    terbinafina: pedRxEntryFromDrug('terbinafina', [
      { id: 'terb-250', label: 'Comprimido 250 mg', route: 'VO', kind: 'cp', strength: 250, minKg: 10, source: 'Comprimido 250 mg já citado nesta aba. Faixas: 10–20 kg 62,5 mg; 20–40 kg 125 mg; acima de 40 kg 250 mg.' }
    ]),
    'gentamicina-neonatal': pedRxEntryFromDrug('gentamicina-neonatal', genta.map(f => Object.assign({}, f, { id: f.id + '-neo' }))),
    gentamicina: pedRxEntryFromDrug('gentamicina', genta),
    'glicose-neonatal': pedRxEntryFromDrug('glicose-neonatal', [
      { id: 'g10-neo', label: 'Glicose 10% (100 mg/mL)', route: 'EV', kind: 'ml', conc: 100, source: 'Glicose 10% já citada nesta aba. A dose neonatal é 2 mL/kg.' }
    ]),
    'rhz-pediatrico': pedRxEntryFromDrug('rhz-pediatrico', [
      { id: 'rhz-7550150', label: 'Comprimido dispersível RHZ 75/50/150 mg', route: 'VO', kind: 'cp', strength: 75, source: 'Ministério da Saúde: RHZ dispersível 75/50/150 mg, quantidade de comprimidos pela faixa de peso já descrita nesta aba.' }
    ]),
    cefepima: pedRxEntryFromDrug('cefepima', [
      { id: 'cefep-ev', label: 'Frasco 1 g EV com 10 mL (volume final 11,4 mL, 90 mg/mL)', route: 'EV', kind: 'ml', conc: 90, source: 'Bula cefepima 1 g EV: 10 mL, volume final 11,4 mL, 90 mg/mL. Diluir depois para infusão.' }
    ]),
    'piperacilina-tazobactam': pedRxEntryFromDrug('piperacilina-tazobactam', [
      { id: 'pip-tazo', label: 'Frasco 4 g + 0,5 g com 20 mL (volume final cerca de 23 mL, cerca de 174 mg/mL de piperacilina)', route: 'EV', kind: 'ml', conc: 174, source: 'Bula Tazocin 4,5 g: reconstituir com 20 mL, volume final aproximado 23 mL. 4.000 mg de piperacilina / 23 mL ≈ 174 mg/mL. A dose é pelo componente piperacilina.' }
    ]),
    artesunato: pedRxEntryFromDrug('artesunato', [
      { id: 'arte-ev', label: 'Frasco 60 mg preparado para EV (10 mg/mL)', route: 'EV', kind: 'ml', conc: 10, source: 'Preparo do artesunato 60 mg usado no Brasil: 1 mL de bicarbonato e depois 5 mL de SF para via EV, 6 mL a 10 mg/mL. Não fazer infusão.' },
      { id: 'arte-im', label: 'Frasco 60 mg preparado para IM (20 mg/mL)', route: 'IM', kind: 'ml', conc: 20, source: 'Mesmo frasco: após o bicarbonato, 2 mL de SF para via IM, 3 mL a 20 mg/mL.' }
    ]),
    cloroquina: pedRxEntryFromDrug('cloroquina', [
      { id: 'cq-150', label: 'Comprimido 150 mg de cloroquina base', brands: 'Farmanguinhos', route: 'VO', kind: 'cp', strength: 150, minKg: 10, source: 'Comprimido de 150 mg de cloroquina base, apresentação do tratamento de malária no Brasil. Abaixo de 10 kg não usar cloroquina.' }
    ], { notes: 'A quantidade grande é a dose do dia 1 (10 mg/kg). As doses dos dias 2 e 3 ficam na referência.' }),
    primaquina: pedRxEntryFromDrug('primaquina', [
      { id: 'prim-5', label: 'Comprimido 5 mg', route: 'VO', kind: 'cp', strength: 5, minKg: 5, source: 'Comprimido 5 mg já citado nesta aba.' },
      { id: 'prim-15', label: 'Comprimido 15 mg', route: 'VO', kind: 'cp', strength: 15, minKg: 5, source: 'Comprimido 15 mg já citado nesta aba.' }
    ]),
    dolutegravir: pedRxEntryFromDrug('dolutegravir', [
      { id: 'dtg-5', label: 'Comprimido dispersível 5 mg', route: 'VO', kind: 'cp', strength: 5, source: 'Comprimido dispersível 5 mg, faixa de peso do PCDT já descrita nesta aba.' },
      { id: 'dtg-50', label: 'Comprimido 50 mg', route: 'VO', kind: 'cp', strength: 50, minKg: 20, minAgeMeses: 72, source: 'Comprimido 50 mg se tiver 6 anos ou mais e pelo menos 20 kg, conforme a faixa desta aba.' }
    ]),
    'metronidazol-pep': pedRxEntryFromDrug('metronidazol-pep', [
      { id: 'metro-pep-40', label: 'Suspensão 40 mg/mL', route: 'VO', kind: 'ml', conc: 40, source: 'Mesma suspensão 40 mg/mL já usada no metronidazol desta aba.' }
    ]),
    'vitamina-a': pedRxEntryFromDrug('vitamina-a', [
      { id: 'vita-100', label: 'Cápsula 100.000 UI', route: 'VO', kind: 'faixa', source: 'Cápsula 100.000 UI citada na Nota Técnica 02/2025 do Ministério da Saúde. Não partir a cápsula abaixo de 6 meses.' },
      { id: 'vita-200', label: 'Cápsula 200.000 UI', route: 'VO', kind: 'faixa', source: 'Cápsula 200.000 UI citada na Nota Técnica 02/2025, para a dose a partir de 12 meses.' }
    ], { notes: 'A dose do sarampo é por idade, em duas tomadas. Não é mg/kg.' })
  };
}

function pedRxEnsureCatalog () {
  const extra = Object.assign({}, pedRxOralAntibioticCatalog(), pedRxRemainingCatalog(), pedRxOpenCatalog());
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

function pedRxChosenConc (form, chosenConc) {
  if (Number.isFinite(chosenConc) && chosenConc > 0) return chosenConc;
  if (form && Number.isFinite(form.conc) && form.conc > 0) return form.conc;
  if (form && Number.isFinite(form.uiPerMl) && form.uiPerMl > 0) return form.uiPerMl;
  return null;
}

function pedRxParseMgChoice (doseText) {
  const text = String(doseText || '');
  const range = text.match(/(\d+(?:[.,]\d+)?)\s*[–-]\s*(\d+(?:[.,]\d+)?)\s*mg/);
  if (range) {
    return {
      mg: parseFloat(range[1].replace(',', '.')),
      band: range[1].replace('.', ',') + '–' + range[2].replace('.', ',') + ' mg'
    };
  }
  const single = text.match(/(\d+(?:[.,]\d+)?)\s*mg/);
  if (single) return { mg: parseFloat(single[1].replace(',', '.')), band: '' };
  return { mg: null, band: '' };
}

function pedRxFillMl (out, form, mg, conc, route, freq, name) {
  const ml = mg / conc;
  out.amountText = pedRxFmt(ml, ml < 1 ? 2 : 1) + ' mL';
  out.mgText = (out.mgText ? out.mgText + ' · ' : '') + pedRxFmt(mg, mg < 10 ? 1 : 0) + ' mg';
  out.rxText = name + ' ' + form.label + ' — ' + out.amountText + ' ' + (route || form.route || 'VO') + (freq ? ', ' + freq : '') + ' (' + pedRxFmt(mg, mg < 10 ? 1 : 0) + ' mg).';
}

function pedRxCalcForm (drugId, form, peso, idadeMeses, chosenConc) {
  const allow = pedRxFormAllowed(form, peso, idadeMeses);
  const conc = pedRxChosenConc(form, chosenConc);
  const out = {
    form,
    allowed: allow.ok,
    reason: allow.reason,
    amountText: '',
    rxText: '',
    mgText: '',
    bandText: '',
    refText: '',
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
  if ((form.kind === 'ml' || form.kind === 'ui') && !conc) {
    out.amountText = 'Informe a concentração preparada';
    out.rxText = form.label + ' — sem a concentração não há volume para prescrever.';
    return out;
  }

  if (drugId === 'paracetamol') {
    const dose = pedRxParaDose(peso, idadeMeses);
    out.bandText = 'Faixa permitida: 10–15 mg/kg = ' + pedRxFmt(dose.low, 0) + '–' + pedRxFmt(dose.high, 0) + ' mg/dose. A prescrição usa 15 mg/kg.';
    out.mgText = pedRxFmt(dose.mg, 0) + ' mg/dose (15 mg/kg)';
    if (form.kind === 'gotas') {
      const drops = Math.min(form.maxDrops || 35, Math.max(1, Math.round((form.dropsPerKg || 1) * peso)));
      out.amountText = drops + ' gotas';
      const mgRange = form.mgPerDrop
        ? pedRxFmt(drops * form.mgPerDrop, 0) + ' mg'
        : pedRxFmt(drops * form.mgPerDropLow, 0) + '–' + pedRxFmt(drops * form.mgPerDropHigh, 0) + ' mg';
      out.mgText = mgRange + ' nestas ' + drops + ' gotas';
      out.bandText = 'Regra da bula: 1 gota/kg, máximo ' + (form.maxDrops || 35) + ' gotas. Faixa de paracetamol 10–15 mg/kg = ' + pedRxFmt(dose.low, 0) + '–' + pedRxFmt(dose.high, 0) + ' mg.';
      out.rxText = 'Paracetamol ' + form.label + ' — ' + drops + ' gotas VO (' + mgRange + '), de 4/4 h ou 6/6 h, se febre ou dor. Máximo ' + (form.maxDrops || 35) + ' gotas/dose e 5 doses/dia. Não passar de ' + pedRxFmt(dose.dayCap, 0) + ' mg/dia.';
      if (idadeMeses != null && idadeMeses >= 144) {
        out.refText = 'Acima de 12 anos a bula das gotas 200 mg/mL usa 40–70/75 gotas, máx. 1.000 mg/dose. Isso não é a prescrição desta idade se o comprimido estiver liberado.';
      }
      return out;
    }
    if (form.kind === 'ml' && conc) {
      const ml = dose.mg / conc;
      out.amountText = pedRxFmt(ml, 1) + ' mL';
      out.bandText = 'Faixa permitida: 10–15 mg/kg = ' + pedRxFmt(dose.low / conc, 1) + '–' + pedRxFmt(dose.high / conc, 1) + ' mL (' + pedRxFmt(dose.low, 0) + '–' + pedRxFmt(dose.high, 0) + ' mg). A prescrição usa 15 mg/kg.';
      out.rxText = 'Paracetamol ' + form.label + ' — ' + out.amountText + ' VO (15 mg/kg = ' + pedRxFmt(dose.mg, 0) + ' mg), de 4/4 h ou 6/6 h, se febre ou dor. Máximo 5 doses/dia e ' + pedRxFmt(dose.dayCap, 0) + ' mg/dia.';
      if (form.id === 'para-32') {
        const row = PED_PARA_32_TABLE.find(r => peso >= r.minKg && peso <= r.maxKg);
        if (row) out.refText = 'Tabela da bula Tylenol Criança para este peso: ' + pedRxFmt(row.ml, 1) + ' mL. Não usar este volume no lugar da prescrição por peso.';
        else if (peso > 43) out.refText = 'A tabela da bula Tylenol Criança vai até 43 kg (15 mL). Acima disso, manter a conta por mg/kg.';
      }
      if (form.id === 'para-100') {
        const kg = Math.round(peso);
        if (PED_PARA_100_TABLE[kg]) out.refText = 'Tabela da seringa Tylenol Bebê para ' + kg + ' kg: ' + pedRxFmt(PED_PARA_100_TABLE[kg], 1) + ' mL (cerca de 12–13 mg/kg). Não usar este volume no lugar da prescrição por peso.';
        else if (peso > 20) out.refText = 'A tabela da seringa Tylenol Bebê vai até 20 kg. Acima disso, a conta por peso continua valendo.';
      }
      if (form.id === 'para-ev') {
        out.rxText = 'Paracetamol 10 mg/mL EV — ' + out.amountText + ' (' + pedRxFmt(dose.mg, 0) + ' mg) em 15 min, 6/6 h. Máximo 60 mg/kg/dia se 33–50 kg.';
        out.amountText = pedRxFmt(dose.mg / conc, 1) + ' mL';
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
    let mgKg = Math.min(10 * peso, 1000);
    if (band) mgKg = Math.min(band.mgHigh, Math.max(band.mgLow, mgKg));
    if (form.kind === 'dip-gotas' && band) {
      const drops = Math.min(band.gotasHigh, Math.max(band.gotasLow, Math.round(mgKg / 25)));
      const mg = drops * 25;
      out.bandText = 'Faixa da bula para este peso: ' + band.gotasLow + '–' + band.gotasHigh + ' gotas (' + band.mgLow + '–' + band.mgHigh + ' mg). A prescrição usa 10 mg/kg, dentro da faixa.';
      out.mgText = mg + ' mg (' + drops + ' gotas × 25 mg)';
      out.amountText = drops + ' gotas';
      out.rxText = 'Dipirona gotas 500 mg/mL — ' + drops + ' gotas VO 6/6 h (' + mg + ' mg). Máximo ' + band.dayGotas + ' gotas/dia (' + band.dayMg + ' mg). 1 gota = 25 mg.';
      out.refText = 'A faixa ' + band.gotasLow + '–' + band.gotasHigh + ' gotas é o limite da bula, não a quantidade a escrever.';
      return out;
    }
    if (form.kind === 'dip-sol' && band) {
      const ml = mgKg / 50;
      out.bandText = 'Faixa da bula para este peso: ' + pedRxFmt(band.mlLow, 2) + '–' + pedRxFmt(band.mlHigh, 1) + ' mL (' + band.mgLow + '–' + band.mgHigh + ' mg). A prescrição usa 10 mg/kg, dentro da faixa.';
      out.mgText = pedRxFmt(mgKg, 0) + ' mg (10 mg/kg)';
      out.amountText = pedRxFmt(ml, 1) + ' mL';
      out.rxText = 'Dipirona solução 50 mg/mL — ' + out.amountText + ' VO 6/6 h (' + pedRxFmt(mgKg, 0) + ' mg). Máximo ' + pedRxFmt(band.dayMl, 0) + ' mL/dia (' + band.dayMg + ' mg).';
      out.refText = 'A faixa de volume da bula é o limite, não a quantidade a escrever.';
      return out;
    }
    if (form.kind === 'ml' && conc) {
      out.bandText = 'Faixa desta aba: cerca de 10–15 mg/kg. A prescrição usa 10 mg/kg.';
      out.amountText = pedRxFmt(mgKg / conc, 2) + ' mL';
      out.mgText = pedRxFmt(mgKg, 0) + ' mg (10 mg/kg)';
      out.rxText = 'Dipirona ' + form.label + ' — ' + out.amountText + ' (' + pedRxFmt(mgKg, 0) + ' mg) ' + form.route + ' 6/6 h, EV lento se injetável. Máximo 1.000 mg/dose.';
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
    out.bandText = 'Faixa permitida: 5–10 mg/kg = ' + pedRxFmt(mgLow, 0) + '–' + pedRxFmt(mgHigh, 0) + ' mg/dose. A prescrição usa 10 mg/kg.';
    out.mgText = pedRxFmt(mgHigh, 0) + ' mg/dose (10 mg/kg)';
    if (form.kind === 'gotas') {
      const perKg = form.dropsPerKgHigh || form.dropsPerKg || 1;
      const drops = Math.min(form.maxDrops, Math.max(1, Math.round(perKg * peso)));
      out.amountText = drops + ' gotas';
      out.mgText = pedRxFmt(drops * form.mgPerDrop, 0) + ' mg nestas gotas';
      if (form.dropsPerKgHigh) {
        const dropsLow = Math.min(form.maxDrops, Math.max(1, Math.round(form.dropsPerKgLow * peso)));
        out.bandText = 'Faixa da bula: 1–2 gotas/kg = ' + dropsLow + '–' + drops + ' gotas. A prescrição usa 2 gotas/kg (10 mg/kg).';
      }
      out.rxText = 'Ibuprofeno ' + form.label + ' — ' + drops + ' gotas VO 6/8 h. 1 gota = ' + form.mgPerDrop + ' mg. Máximo ' + form.maxDrops + ' gotas/dose.';
      return out;
    }
    if (form.kind === 'ml' && conc) {
      out.amountText = pedRxFmt(mgHigh / conc, 1) + ' mL';
      out.bandText = 'Faixa permitida: 5–10 mg/kg = ' + pedRxFmt(mgLow / conc, 1) + '–' + pedRxFmt(mgHigh / conc, 1) + ' mL. A prescrição usa 10 mg/kg.';
      out.rxText = 'Ibuprofeno ' + form.label + ' — ' + out.amountText + ' VO (10 mg/kg = ' + pedRxFmt(mgHigh, 0) + ' mg), 6/8 h.';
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
  const drugName = drug ? drug.name : drugId;
  const freq = drug ? drug.freq : '';

  if (drugId === 'vitamina-a') {
    if (idadeMeses == null) {
      out.amountText = 'Informe a idade';
      out.rxText = 'Vitamina A — a dose do sarampo é por idade, não pelo peso.';
      return out;
    }
    let ui = 200000;
    let faixa = 'a partir de 12 meses';
    if (idadeMeses < 6) {
      ui = 50000;
      faixa = 'abaixo de 6 meses';
    } else if (idadeMeses < 12) {
      ui = 100000;
      faixa = 'de 6 a 11 meses';
    }
    out.bandText = 'Faixa: ' + faixa + '. Repetir a mesma dose no dia seguinte.';
    out.mgText = ui.toLocaleString('pt-BR') + ' UI';
    if (idadeMeses < 6) {
      out.amountText = '50.000 UI — não partir a cápsula';
      out.rxText = 'Vitamina A — 50.000 UI VO no dia da suspeita e de novo no dia seguinte. Nota Técnica 02/2025: não partir a cápsula abaixo de 6 meses; usar a apresentação que o serviço tiver para essa dose.';
      return out;
    }
    if (form.id === 'vita-200') {
      if (ui !== 200000) {
        out.allowed = false;
        out.amountText = 'Usar a cápsula de 100.000 UI nesta idade';
        out.rxText = 'Vitamina A — nesta idade a dose é 100.000 UI, não a cápsula de 200.000 UI.';
        return out;
      }
      out.amountText = '1 cápsula';
      out.rxText = 'Vitamina A cápsula 200.000 UI — 1 cápsula VO no dia da suspeita e 1 cápsula no dia seguinte.';
      return out;
    }
    if (ui === 100000) {
      out.amountText = '1 cápsula';
      out.rxText = 'Vitamina A cápsula 100.000 UI — 1 cápsula VO no dia da suspeita e 1 cápsula no dia seguinte.';
      return out;
    }
    out.amountText = '2 cápsulas';
    out.rxText = 'Vitamina A cápsula 100.000 UI — 2 cápsulas VO no dia da suspeita e 2 cápsulas no dia seguinte, para 200.000 UI.';
    return out;
  }

  if (drugId === 'nistatina' && calc) {
    out.amountText = calc.doseText || calc.volumeText;
    out.rxText = 'Nistatina suspensão 100.000 UI/mL — ' + out.amountText + ', ' + freq + '.';
    if (calc.volumeText && calc.volumeText !== out.amountText) out.refText = calc.volumeText;
    return out;
  }

  if (form.kind === 'topico') {
    out.amountText = calc ? calc.doseText : 'aplicar camada fina';
    out.rxText = drugName + ' ' + form.label + ' — ' + out.amountText + ', ' + freq + '.';
    if (calc && calc.volumeText) out.refText = calc.volumeText;
    return out;
  }

  if (drugId === 'hidrocortisona' && conc) {
    const asma = Math.min(4 * peso, 100);
    const choque = Math.min(2 * peso, 100);
    out.bandText = 'Asma desta aba: 4 mg/kg, máx. 100 mg. Choque: 2 mg/kg, máx. 100 mg.';
    pedRxFillMl(out, form, asma, conc, form.route, 'dose de asma', drugName);
    out.refText = 'Dose de choque, se for essa a indicação: ' + pedRxFmt(choque, 0) + ' mg = ' + pedRxFmt(choque / conc, 2) + ' mL. Não escrever as duas.';
    return out;
  }
  if ((drugId === 'ceftriaxona-grave' || drugId === 'ceftriaxona-meningite' || drugId === 'ceftriaxona-pep' || drugId === 'ampicilina' || drugId === 'ampicilina-neonatal-sepse' || drugId === 'oxacilina' || drugId === 'cefotaxima' || drugId === 'cefotaxima-neonatal' || drugId === 'vancomicina' || drugId === 'cefazolina' || drugId === 'cefepima' || drugId === 'piperacilina-tazobactam' || drugId === 'artesunato' || drugId === 'gentamicina' || drugId === 'gentamicina-neonatal' || drugId === 'metronidazol-pep') && form.kind === 'ml' && conc) {
    let mg = null;
    if (drugId === 'ceftriaxona-grave') {
      const found = typeof pedCommonMedDose === 'function' ? pedCommonMedDose(peso, 'ceftriaxona') : null;
      mg = found && found.calc ? found.calc.dose : Math.min(50 * peso, 2000);
    }
    else if (drugId === 'ceftriaxona-meningite') mg = Math.min(50 * peso, 2000);
    else if (drugId === 'ceftriaxona-pep') mg = peso < 45 ? 125 : 500;
    else if (drugId === 'ampicilina') mg = Math.min(50 * peso, 2000);
    else if (drugId === 'ampicilina-neonatal-sepse') mg = 50 * peso;
    else if (drugId === 'artesunato') mg = (peso < 20 ? 3 : 2.4) * peso;
    else if (drugId === 'piperacilina-tazobactam') mg = Math.min(100 * peso, 4000);
    else if (drugId === 'metronidazol-pep') mg = (peso < 45 ? Math.min(15 * peso, 2000) : 2000) / 3;
    else {
      const parsed = pedRxParseMgChoice(calc && calc.doseText);
      mg = parsed.mg;
      if (parsed.band) out.bandText = 'Faixa: ' + parsed.band + '. A prescrição usa ' + pedRxFmt(mg, 0) + ' mg.';
    }
    if (drugId === 'ceftriaxona-grave') out.bandText = 'Esta linha usa 50 mg/kg/dia da calculadora, máx. 2 g. Meningite é outra linha.';
    if (drugId === 'ceftriaxona-meningite') out.bandText = 'Meningite: 50 mg/kg/dose, máx. 2.000 mg/dose.';
    if (drugId === 'ampicilina') out.refText = 'Meningite, se for essa a indicação: ' + pedRxFmt(Math.min(100 * peso, 2000), 0) + ' mg/dose. Não escrever as duas.';
    if (drugId === 'vancomicina') out.refText = 'Depois de retirar este volume, diluir até no máximo 5 mg/mL e infundir em pelo menos 60 min.';
    if (Number.isFinite(mg)) {
      pedRxFillMl(out, form, mg, conc, form.route, freq, drugName);
      return out;
    }
  }
  if (drugId === 'ampicilina-neonatal-meningite' && conc) {
    const early = 100 * peso;
    const late = 75 * peso;
    pedRxFillMl(out, form, early, conc, 'EV', 'se ≤ 7 dias, 8/8 h', drugName);
    out.refText = 'De 8 a 28 dias: ' + pedRxFmt(late, 0) + ' mg = ' + pedRxFmt(late / conc, 2) + ' mL, 6/6 h. Confirmar a idade em dias antes de trocar.';
    return out;
  }
  if ((drugId === 'penicilina-cristalina' || drugId === 'penicilina-leptospirose' || drugId === 'benzilpenicilina-benzatina' || drugId === 'benzatina-pep') && form.kind === 'ui' && conc) {
    let ui = null;
    let unit = 'UI';
    if (drugId === 'penicilina-cristalina') {
      const daily = Math.min(200000 * peso, 24000000);
      ui = Math.min(daily / 6, 4000000);
      out.bandText = 'Dose usual: 200.000 UI/kg/dia. A prescrição divide em 6 tomadas (6/6 h).';
      out.refText = 'Infecção grave ou meningite: até ' + pedRxFmt(Math.min(400000 * peso, 24000000), 0) + ' UI/dia. Não escrever as duas. Diluir a infusão até 50.000 UI/mL.';
    } else if (drugId === 'penicilina-leptospirose') {
      const daily = 50000 * peso;
      ui = daily / 6;
      out.bandText = 'Faixa: 50.000–100.000 UI/kg/dia. A prescrição usa 50.000 UI/kg/dia, dividida em 6 tomadas.';
    } else if (drugId === 'benzilpenicilina-benzatina') {
      ui = peso <= 30 ? 600000 : 1200000;
      out.refText = 'Sífilis, se for essa a indicação: ' + pedRxFmt(Math.min(50000 * peso, 2400000), 0) + ' UI. Não escrever as duas. Só IM profundo.';
    } else {
      ui = peso < 45 ? Math.min(50000 * peso, 2400000) : 2400000;
    }
    const ml = ui / conc;
    out.amountText = pedRxFmt(ml, 2) + ' mL';
    out.mgText = pedRxFmt(ui, 0) + ' ' + unit;
    out.rxText = drugName + ' ' + form.label + ' — ' + out.amountText + ' IM/EV conforme a via (' + out.mgText + '), ' + freq + '.';
    if (drugId.indexOf('benz') === 0 || drugId.indexOf('benzatina') !== -1) {
      out.rxText = drugName + ' — ' + out.amountText + ' IM profundo (' + out.mgText + '), ' + freq + '. Nunca EV.';
    }
    return out;
  }
  if (drugId === 'glucagon' && conc) {
    const mg = peso < 25 ? 0.5 : 1;
    if (peso >= 20 && peso < 25) out.bandText = 'Faixa de 20 a 25 kg: 0,5–1 mg. A prescrição usa 0,5 mg.';
    pedRxFillMl(out, form, mg, conc, 'IM', 'pode repetir se o protocolo local pedir', drugName);
    return out;
  }
  if (drugId === 'glicose-neonatal') {
    out.amountText = pedRxFmt(2 * peso, 1) + ' mL';
    out.rxText = 'Glicose 10% — ' + out.amountText + ' EV (2 mL/kg). Nova glicemia em 15–30 min.';
    return out;
  }
  if (drugId === 'insulina-regular' && conc) {
    const low = 0.05 * peso;
    const high = 0.1 * peso;
    out.bandText = 'Faixa: 0,05–0,1 U/kg/h = ' + pedRxFmt(low, 2) + '–' + pedRxFmt(high, 2) + ' U/h. A prescrição usa 0,1 U/kg/h. Sem bolus.';
    out.amountText = pedRxFmt(high / conc, 2) + ' mL/h';
    out.mgText = pedRxFmt(high, 2) + ' U/h';
    out.rxText = 'Insulina regular — ' + out.mgText + ' em BIC (' + out.amountText + ' se 1 U/mL). Sem bolus.';
    return out;
  }
  if (drugId === 'lactulose' && conc) {
    const daily = Math.min(1 * peso, 60);
    out.bandText = 'Faixa: 1–3 mL/kg/dia, máx. 60 mL/dia. A prescrição começa em 1 mL/kg/dia e ajusta até fezes pastosas.';
    out.amountText = pedRxFmt(daily / 2, 1) + ' mL';
    out.rxText = 'Lactulose 667 mg/mL — ' + out.amountText + ' VO 12/12 h (' + pedRxFmt(daily, 1) + ' mL/dia).';
    return out;
  }
  if (drugId === 'macrogol') {
    const g = 0.6 * peso;
    out.bandText = 'Manutenção desta aba: 0,4–0,8 g/kg/dia. A prescrição usa 0,6 g/kg/dia.';
    out.refText = 'Desimpactação desta aba: 1–1,5 g/kg/dia por até 6 dias. Não misturar com a dose de manutenção.';
    if (form.kind === 'sache') {
      const frac = g / form.sacheG;
      out.amountText = pedRxFmt(g, 1) + ' g';
      out.mgText = pedRxFmt(frac, 2) + ' sachê de 13,125 g';
      out.rxText = 'Macrogol — ' + out.amountText + '/dia (' + out.mgText + '), dissolvido, 1 vez ao dia na manutenção.';
      return out;
    }
    if (form.kind === 'ml' && conc) {
      out.amountText = pedRxFmt(g / (conc / 1000), 1) + ' mL';
      out.mgText = pedRxFmt(g, 1) + ' g/dia';
      out.rxText = 'Macrogol 0,5 g/mL — ' + out.amountText + ' VO 1 vez ao dia (' + out.mgText + ').';
      out.refText = (out.refText ? out.refText + ' ' : '') + 'A bula do PEG-Lax traz 1,4 mL/kg/dia; esta prescrição segue a faixa em g/kg desta aba.';
      return out;
    }
  }
  if ((drugId === 'carvao-ativado' || drugId === 'imunoglobulina-iv' || drugId === 'griseofulvina') && form.kind === 'ml' && conc) {
    let mg = null;
    if (drugId === 'carvao-ativado') mg = Math.min(peso, 50) * 1000;
    if (drugId === 'imunoglobulina-iv') mg = 2 * peso * 1000;
    if (drugId === 'griseofulvina') {
      mg = Math.min(20 * peso, 1000);
      out.bandText = 'Faixa: 20–25 mg/kg/dia, máx. 1.000 mg. A prescrição usa 20 mg/kg/dia.';
    }
    if (Number.isFinite(mg)) {
      pedRxFillMl(out, form, mg, conc, form.route, freq, drugName);
      return out;
    }
  }
  if (drugId === 'aas-kawasaki' && form.kind === 'cp') {
    const daily = 80 * peso;
    const per = daily / 4;
    out.bandText = 'Fase aguda: 80–100 mg/kg/dia. A prescrição usa 80 mg/kg/dia, dividida de 6/6 h. Só na doença de Kawasaki.';
    out.amountText = pedRxFmt(per, 0) + ' mg';
    out.mgText = pedRxFmt(daily, 0) + ' mg/dia';
    out.rxText = 'Ácido acetilsalicílico — ' + out.amountText + ' VO 6/6 h (' + out.mgText + ') na fase aguda de Kawasaki. Comprimido 100 mg: fracionar só se o serviço orientar.';
    out.refText = 'Depois da fase aguda, 3–5 mg/kg/dia. A posologia por idade da bula do AAS Infantil não é esta indicação.';
    return out;
  }
  if (drugId === 'rhz-pediatrico') {
    if (peso < 4) {
      out.amountText = 'doses separadas';
      out.rxText = calc ? calc.doseText + '. ' + calc.volumeText : form.label;
      return out;
    }
    let tabs = 4;
    if (peso < 8) tabs = 1;
    else if (peso < 12) tabs = 2;
    else if (peso < 16) tabs = 3;
    else if (peso >= 25) {
      out.amountText = 'esquema do adolescente';
      out.rxText = 'A partir de 25 kg, seguir RHZE do adolescente, não esta contagem.';
      return out;
    }
    out.amountText = tabs + ' comprimido' + (tabs > 1 ? 's' : '');
    out.rxText = 'RHZ 75/50/150 mg — ' + out.amountText + ' VO 1 vez ao dia, fase intensiva.';
    return out;
  }
  if (drugId === 'cloroquina' && form.kind === 'cp') {
    if (peso < 10) {
      out.allowed = false;
      out.amountText = 'Não usar abaixo de 10 kg';
      return out;
    }
    const day1 = 10 * peso;
    out.amountText = pedRxFmt(day1, 0) + ' mg';
    out.mgText = 'dia 1 · cloroquina base';
    out.rxText = 'Cloroquina — ' + out.amountText + ' VO no dia 1 (10 mg/kg de base). Comprimido 150 mg.';
    out.refText = 'Dias 2 e 3: ' + pedRxFmt(7.5 * peso, 0) + ' mg/dia (7,5 mg/kg). Conferir G6PD no vivax. A tabela por faixa de peso do Ministério da Saúde é referência, não uma segunda dose.';
    return out;
  }
  if (drugId === 'primaquina' && form.kind === 'cp') {
    if (peso < 5) {
      out.allowed = false;
      out.amountText = 'Não usar abaixo de 5 kg';
      return out;
    }
    const mg = 0.5 * peso;
    out.amountText = pedRxFmt(mg, 1) + ' mg';
    out.rxText = 'Primaquina — ' + out.amountText + ' VO (' + form.label + '). Frequência conforme a espécie. Conferir G6PD no vivax.';
    return out;
  }
  if (drugId === 'dolutegravir') {
    out.amountText = calc ? calc.doseText : form.label;
    out.rxText = 'Dolutegravir — ' + (calc ? calc.doseText + '. ' + calc.volumeText : form.label) + '.';
    return out;
  }
  if (drugId === 'ivermectina') {
    if (peso < 15) {
      out.allowed = false;
      out.amountText = 'Não usar abaixo de 15 kg';
      out.rxText = 'Preferir permetrina.';
      return out;
    }
    const mg = 0.2 * peso;
    out.amountText = pedRxFmt(mg, 1) + ' mg';
    out.rxText = 'Ivermectina — ' + out.amountText + ' VO (0,2 mg/kg). Comprimido 6 mg. Repetir em 7–14 dias.';
    return out;
  }
  if (drugId === 'terbinafina') {
    out.amountText = calc ? calc.doseText : form.label;
    out.rxText = 'Terbinafina — ' + (calc ? calc.doseText : '') + ', comprimido 250 mg, 1 vez ao dia.';
    return out;
  }

  const doseIsMg = !!(calc && /\bmg\b/i.test(calc.doseText || ''));
  const parsedMg = doseIsMg ? pedRxParseMgChoice(calc.doseText) : { mg: null, band: '' };
  const mg = parsedMg.mg;
  if (parsedMg.band) out.bandText = 'Faixa: ' + parsedMg.band + '. A prescrição usa ' + pedRxFmt(mg, mg < 10 ? 1 : 0) + ' mg, o piso da faixa.';
  if (drugId === 'hidroxizina' && Number.isFinite(peso)) {
    const appMg = Math.min(0.5 * peso, 25);
    const bulaMg = 0.7 * peso;
    out.bandText = 'Faixa desta aba: 0,5 mg/kg, máx. 25 mg. A prescrição usa essa dose.';
    out.mgText = pedRxFmt(appMg, 1) + ' mg (0,5 mg/kg)';
    if (form.kind === 'ml' && conc) {
      out.amountText = pedRxFmt(appMg / conc, 1) + ' mL';
      out.rxText = 'Hidroxizina xarope 2 mg/mL — ' + out.amountText + ' VO (0,5 mg/kg = ' + pedRxFmt(appMg, 1) + ' mg), 6/8 h. Máximo 25 mg/dose.';
      out.refText = 'Bula Hixizine: 0,7 mg/kg = ' + pedRxFmt(bulaMg, 1) + ' mg (' + pedRxFmt(bulaMg / conc, 1) + ' mL), 8/8 h, máx. 2 mg/kg/dia até 40 kg. Não escrever os dois volumes.';
      return out;
    }
  }
  if (drugId === 'sulfato-ferroso' && form.id === 'fe-25' && Number.isFinite(peso)) {
    const mgFe = 3 * peso;
    out.bandText = 'Dose desta aba: 3 mg/kg/dia de ferro elementar.';
    out.mgText = pedRxFmt(mgFe, 0) + ' mg/dia de ferro elementar (3 mg/kg)';
    out.amountText = pedRxFmt(mgFe / 25, 1) + ' mL';
    out.rxText = 'Sulfato ferroso 25 mg/mL — ' + out.amountText + ' VO, 1 vez ao dia (' + pedRxFmt(mgFe, 0) + ' mg de ferro elementar).';
    out.refText = 'Gotas só depois de ler o frasco: ' + pedRxFmt(mgFe, 0) + ' gotas se 1 mg/gota (FURP), ou cerca de ' + Math.round(mgFe / 0.71) + ' gotas se ≈ 0,71 mg/gota (Anemifer). A gota não é a prescrição enquanto o frasco não estiver confirmado.';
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
  if ((drugId === 'prednisolona' || drugId === 'prednisolona-bell') && form.kind === 'gotas' && Number.isFinite(peso)) {
    const mg = Math.min(1 * peso, 60);
    const drops = Math.max(1, Math.round(mg / form.mgPerDrop));
    out.mgText = pedRxFmt(mg, 1) + ' mg (1 mg/kg desta aba) · faixa da bula 0,14–2 mg/kg/dia';
    out.amountText = drops + ' gotas';
    if (drugId === 'prednisolona-bell') {
      out.rxText = 'Prednisolona gotas 11 mg/mL — ' + drops + ' gotas (1 gota = 0,55 mg) VO 1 vez ao dia pela manhã, por 10 dias, para ' + pedRxFmt(mg, 1) + ' mg (1 mg/kg). Máximo desta ficha 60 mg/dia; bula 80 mg/dia.';
      out.refText = 'Dose média da bula: 2 gotas/kg/dia. A tabela em gotas/kg é referência; a quantidade a escrever é a de cima.';
      return out;
    }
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
    out.mgText = pedRxFmt(mg, mg < 10 ? 1 : 0) + ' mg';
    out.amountText = pedRxFmt(mg / conc, 1) + ' mL';
    out.rxText = (drug ? drug.name : drugId) + ' ' + form.label + ' — ' + out.amountText + ' ' + (form.route || '') + ' (' + out.mgText + '), ' + (drug ? drug.freq : '') + '.';
    if (calc.doseText && calc.doseText !== out.mgText) out.refText = 'Texto da dose nesta aba: ' + calc.doseText + '. A quantidade a escrever é a de cima.';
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
  if (calc && calc.doseText && !/[–-]/.test(calc.doseText)) {
    out.amountText = calc.doseText;
    out.rxText = (drug ? drug.name + ' — ' : '') + calc.doseText + (drug && drug.freq ? ' · ' + drug.freq : '') + '.';
    if (calc.volumeText) out.refText = calc.volumeText;
    return out;
  }
  out.mgText = calc ? calc.doseText : '';
  out.amountText = calc ? calc.doseText : (form.label || '');
  out.rxText = (drug ? drug.name + ' — ' : '') + (calc ? calc.doseText : form.label) + (drug && drug.freq ? ' · ' + drug.freq : '');
  if (calc && calc.volumeText) out.refText = calc.volumeText;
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

function pedRxNormComplaint (text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function pedRxComplaintPhrases (complaint) {
  const aliases = Array.isArray(complaint.aliases)
    ? complaint.aliases
    : String(complaint.aliases || '').split(/\s+/).filter(Boolean);
  return [complaint.id, complaint.label].concat(aliases).map(pedRxNormComplaint).filter(Boolean);
}

function pedRxPhraseScore (query, phrase) {
  if (!query || !phrase) return 0;
  if (query === phrase) return 1000 + phrase.length;
  const paddedQuery = ' ' + query + ' ';
  const paddedPhrase = ' ' + phrase + ' ';
  if (paddedQuery.includes(paddedPhrase)) return 500 + phrase.length * 10;
  if (query.length >= 4 && phrase.startsWith(query)) return 220 + query.length;
  if (query.length >= 4 && phrase.split(' ').some(word => word.startsWith(query))) return 180 + query.length;
  return 0;
}

function pedRxConditionFitsAge (conditionId, idadeMeses) {
  if (idadeMeses == null) return true;
  if (conditionId === 'invaginacao') return idadeMeses < 36;
  if (conditionId === 'febre-lactente') return idadeMeses <= 36;
  return true;
}

function pedRxGroupComplaint (id, label, conditions, drugs) {
  return { id: id, label: label, drugs: drugs || [], conditions: conditions };
}

function pedRxSpecialComplaint (q) {
  if (q === 'manchas' || q === 'mancha' || q === 'exantema' || q === 'manchas na pele' || q === 'manchas pelo corpo') {
    return pedRxGroupComplaint('grupo-manchas', 'Manchas e exantemas', [
      'sarampo', 'rubeola', 'varicela', 'zika', 'dengue', 'chikungunya',
      'exantema-subito', 'mao-pe-boca', 'escarlatina', 'kawasaki',
      'henoch-schonlein', 'alergia-urticaria'
    ]);
  }
  if (q === 'desidratacao' || q === 'desidratado' || q === 'crianca desidratada') {
    return {
      id: 'emerg:desidratacao-ped',
      label: 'Desidratação e hidratação',
      drugs: (PED_RX_EMERGENCY_DOSES['desidratacao-ped'] || []).slice(),
      conditions: ['desidratacao-ped']
    };
  }
  if (/(^| )(pilha|bateria|caustico|soda caustica|produto de limpeza)( |$)/.test(q) ||
      q.indexOf('ingestao de corpo estranho') !== -1 ||
      q.indexOf('corpo estranho digestivo') !== -1 ||
      q.indexOf('engoliu pilha') !== -1 ||
      q.indexOf('engoliu corpo estranho') !== -1) {
    return {
      id: 'cond:corpo-estranho-digestivo',
      label: 'Ingestão de corpo estranho, pilha ou cáustico',
      drugs: ['paracetamol', 'dipirona'],
      conditions: ['corpo-estranho-digestivo']
    };
  }
  if (q === 'trauma' || q === 'queda' || q === 'caiu' || q === 'trauma pediatrico') {
    return pedRxGroupComplaint('grupo-trauma', 'Trauma e queda', [
      'tce-pecarn', 'trauma-ocular', 'pronacao-dolorosa', 'crianca-que-manca'
    ], ['paracetamol', 'dipirona']);
  }
  if (q === 'ictericia' || q === 'pele amarela' || q === 'olho amarelo') {
    return {
      id: 'cond:ictericia',
      label: 'Icterícia fora do período neonatal',
      drugs: ['paracetamol'],
      conditions: ['ictericia']
    };
  }
  return null;
}

function pedRxMatchComplaint (queixa) {
  const q = pedRxNormComplaint(queixa);
  if (!q) return null;
  const special = pedRxSpecialComplaint(q);
  if (special) return special;
  let best = null;
  let bestScore = 0;
  PED_RX_COMPLAINTS.forEach(complaint => {
    pedRxComplaintPhrases(complaint).forEach(phrase => {
      const score = pedRxPhraseScore(q, phrase);
      if (score > bestScore) {
        bestScore = score;
        best = complaint;
      }
    });
  });
  const consider = (phrases, candidate) => {
    phrases.map(pedRxNormComplaint).filter(Boolean).forEach(phrase => {
      const score = pedRxPhraseScore(q, phrase);
      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    });
  };
  if (typeof PED_CONDITIONS !== 'undefined') {
    PED_CONDITIONS.forEach(item => {
      consider(
        [item.id, item.name].concat(item.aliases || [], PED_RX_EXTRA_WORDINGS[item.id] || []),
        {
          id: 'cond:' + item.id,
          label: item.name,
          drugs: (item.doses || []).slice(),
          conditions: [item.id]
        }
      );
    });
  }
  if (typeof PED_EMERGENCIES !== 'undefined') {
    PED_EMERGENCIES.forEach(item => {
      consider(
        [item.id, item.name].concat(item.aliases || [], PED_RX_EXTRA_WORDINGS[item.id] || []),
        {
          id: 'emerg:' + item.id,
          label: item.name,
          drugs: (PED_RX_EMERGENCY_DOSES[item.id] || []).slice(),
          conditions: [item.id]
        }
      );
    });
  }
  if (q === 'paralisia' && best && String(best.id || '').indexOf('paralisia-bell') !== -1) return null;
  return bestScore > 0 ? best : null;
}

function pedRxDrugsForComplaint (queixa) {
  const hit = pedRxMatchComplaint(queixa);
  if (hit) return hit.drugs.slice();
  const q = pedRxNormComplaint(queixa);
  if (!q) return [];
  if (typeof PED_IV_ORAL_DRUGS === 'undefined') return [];
  return PED_IV_ORAL_DRUGS.filter(d => pedRxNormComplaint(d.name + ' ' + d.id).includes(q)).map(d => d.id);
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
      ${calc.bandText ? '<p class="ped-rx-band">' + pedRxEsc(calc.bandText) + '</p>' : ''}
      <p class="ped-rx-line">${pedRxEsc(calc.rxText)}</p>
      ${calc.refText ? '<p class="ped-rx-ref"><strong>Referência, não é a prescrição.</strong> ' + pedRxEsc(calc.refText) + '</p>' : ''}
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
      <label for="ped-rx-conc-${pedRxEsc(drugId)}">Se a preparação tiver outra concentração (${pedRxEsc(entry.concUnit || 'mg/mL')})</label>
      <input id="ped-rx-conc-${pedRxEsc(drugId)}" data-ped-rx-conc="${pedRxEsc(drugId)}" type="number" min="0.1" step="0.1" placeholder="${pedRxEsc(entry.concUnit || 'mg/mL')}" value="${custom ? pedRxEsc(String(custom)) : ''}">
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
    if (entry && (entry.forms || []).some(f => f.kind === 'ml' || f.kind === 'gotas' || f.kind === 'cp' || f.kind === 'dip-gotas' || f.kind === 'dip-sol' || f.kind === 'ui' || f.kind === 'topico' || f.kind === 'sache' || f.kind === 'faixa' || f.needsConc)) return false;
    const conc = pedRxParseConc(drug.concLabel);
    return !conc;
  }).map(d => d.id);
}
