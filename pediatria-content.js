/* Pediatria — conteúdo de plantão (doses reutilizam calculadora e guia existentes) */

const PED_HUB_TABS = [
  { id: 'inicio', label: 'Atendimento' },
  { id: 'emergencias', label: 'Emergências' },
  { id: 'doencas', label: 'Doenças' },
  { id: 'doses', label: 'Doses / kg' },
  { id: 'calculadora', label: 'Calculadora' },
  { id: 'sinais', label: 'Sinais e peso' }
];

const PED_VITALS = [
  { id: 'neonato', faixa: 'Neonato (0–28 dias)', minMeses: 0, maxMeses: 0, fc: '100–205', fr: '30–53', pas: '67–84', pad: '35–53', hipotensao: 'PAS < 60' },
  { id: 'lactente', faixa: 'Lactente (1–12 meses)', minMeses: 1, maxMeses: 12, fc: '100–180', fr: '30–53', pas: '72–104', pad: '37–56', hipotensao: 'PAS < 70' },
  { id: 'toddler', faixa: '1–2 anos', minMeses: 13, maxMeses: 35, fc: '98–140', fr: '22–37', pas: '86–106', pad: '42–63', hipotensao: 'PAS < 70 + (2 × idade)' },
  { id: 'preescolar', faixa: 'Pré-escolar (3–5 anos)', minMeses: 36, maxMeses: 71, fc: '80–120', fr: '20–28', pas: '89–112', pad: '46–72', hipotensao: 'PAS < 70 + (2 × idade)' },
  { id: 'escolar', faixa: 'Escolar (6–11 anos)', minMeses: 72, maxMeses: 143, fc: '75–118', fr: '18–25', pas: '97–120', pad: '57–80', hipotensao: '6–9 a: 70+2×idade · ≥10 a: PAS < 90' },
  { id: 'adolescente', faixa: 'Adolescente (≥ 12 anos)', minMeses: 144, maxMeses: 216, fc: '60–100', fr: '12–20', pas: '110–131', pad: '64–83', hipotensao: 'PAS < 90' }
];

function pedHubFmt (n, dec) {
  if (typeof pedFmt === 'function') return pedFmt(n, dec);
  if (!Number.isFinite(n)) return '—';
  return Number(n.toFixed(dec)).toString().replace('.', ',');
}

function pedHubClamp (value, min, max) {
  let n = value;
  if (min != null && n < min) n = min;
  if (max != null && n > max) n = max;
  return n;
}

function pedEstimateWeightKg (idadeMeses) {
  if (!Number.isFinite(idadeMeses) || idadeMeses < 0) return NaN;
  if (idadeMeses < 12) return (idadeMeses + 9) / 2;
  const anos = idadeMeses / 12;
  if (anos <= 5) return (2 * anos) + 8;
  if (anos <= 14) return (3 * anos) + 7;
  return NaN;
}

function pedHypotensionSbp (idadeMeses) {
  if (!Number.isFinite(idadeMeses) || idadeMeses < 0) return null;
  if (idadeMeses < 1) return 60;
  if (idadeMeses < 12) return 70;
  const anos = idadeMeses / 12;
  if (anos < 10) return 70 + (2 * Math.floor(anos));
  return 90;
}

function pedVitalsForAge (idadeMeses) {
  if (!Number.isFinite(idadeMeses) || idadeMeses < 0) return null;
  if (idadeMeses < 1) return PED_VITALS[0];
  return PED_VITALS.find(row => idadeMeses >= row.minMeses && idadeMeses <= row.maxMeses) || PED_VITALS[PED_VITALS.length - 1];
}

function pedFindCommonMed (id) {
  if (typeof PED_COMMON_MEDS === 'undefined') return null;
  return PED_COMMON_MEDS.find(d => d.id === id) || null;
}

function pedCommonMedDose (peso, id) {
  const drug = pedFindCommonMed(id);
  if (!drug || !Number.isFinite(peso) || peso <= 0) return null;
  if (typeof pedCalcDose === 'function') return { drug, calc: pedCalcDose(peso, drug) };
  const raw = peso * drug.dosePerKg;
  let dose = raw;
  if (drug.maxDaily) dose = Math.min(dose, drug.maxDaily);
  else if (drug.maxDose) dose = Math.min(dose, drug.maxDose);
  return { drug, calc: { raw, dose, capped: dose < raw, perDose: drug.daily && drug.perDoseDiv ? dose / drug.perDoseDiv : null } };
}

const PED_IV_ORAL_DRUGS = [
  {
    id: 'adrenalina-pcr',
    name: 'Adrenalina — PCR',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '0,01 mg/kg (10 mcg/kg)',
    maxLabel: '1 mg/dose',
    concLabel: '1:10.000 (0,1 mg/mL)',
    freq: 'a cada 3–5 min',
    source: 'broselow',
    broselowName: 'Adrenalina (PCR)',
    prep: 'Usar 1:10.000. Volume = 0,1 mL/kg. Sem acesso: via ET 0,1 mg/kg da 1:1.000.',
    calc (peso) {
      const mg = pedHubClamp(0.01 * peso, null, 1);
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 0.1, 1) + ' mL de 1:10.000' };
    }
  },
  {
    id: 'adrenalina-anafilaxia',
    name: 'Adrenalina — anafilaxia',
    group: 'emergencia',
    routes: ['IM'],
    doseLabel: '0,01 mg/kg',
    maxLabel: '0,5 mg/dose (mesmo máximo da calculadora)',
    concLabel: '1:1.000 (1 mg/mL)',
    freq: 'repetir 5–15 min se necessário',
    source: 'common',
    commonId: 'adrenalina',
    prep: 'Coxa anterolateral. NÃO usar 1:10.000 IM. Volume IM = 0,01 mL/kg da 1:1.000.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'adrenalina');
      const mg = found ? found.calc.dose : pedHubClamp(0.01 * peso, null, 0.5);
      return { doseText: pedHubFmt(mg, 2) + ' mg IM', volumeText: pedHubFmt(mg, 2) + ' mL de 1:1.000' };
    }
  },
  {
    id: 'amiodarona',
    name: 'Amiodarona — FV/TV sem pulso',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '5 mg/kg',
    maxLabel: '300 mg/dose',
    concLabel: '50 mg/mL (ampola usual)',
    freq: 'pode repetir; cumulativo conforme PALS',
    source: 'broselow',
    broselowName: 'Amiodarona',
    prep: 'Bolus na PCR. Diluir conforme protocolo institucional se houver pulso (correr em 20–60 min).',
    calc (peso) {
      const mg = pedHubClamp(5 * peso, null, 300);
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 50, 2) + ' mL (50 mg/mL)' };
    }
  },
  {
    id: 'adenosina-1',
    name: 'Adenosina — 1ª dose',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '0,1 mg/kg',
    maxLabel: '6 mg (referência PALS; a calculadora Broselow usa o peso)',
    concLabel: '3 mg/mL',
    freq: 'bolus rápido + flush',
    source: 'broselow',
    broselowName: 'Adenosina 1ª dose',
    prep: 'Acesso proximal, bolus o mais rápido possível, seguido de flush de SF.',
    calc (peso) {
      const mg = 0.1 * peso;
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 3, 2) + ' mL (3 mg/mL)' };
    }
  },
  {
    id: 'atropina',
    name: 'Atropina — bradicardia',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '0,02 mg/kg',
    maxLabel: 'mín. 0,1 mg · máx. 0,5 mg (criança)',
    concLabel: '0,25 mg/mL ou 0,5 mg/mL',
    freq: 'pode repetir 1 vez',
    source: 'broselow',
    broselowName: 'Atropina',
    prep: 'Dose mínima 0,1 mg para evitar bradicardia paradoxal. Confirmar concentração da ampola.',
    calc (peso) {
      const mg = pedHubClamp(0.02 * peso, 0.1, 0.5);
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: 'conforme concentração da ampola' };
    }
  },
  {
    id: 'glicose-10',
    name: 'Glicose 10% — hipoglicemia',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '5 mL/kg (0,5 g/kg)',
    maxLabel: 'reavaliar glicemia em 15 min',
    concLabel: 'Glicose 10% (100 mg/mL)',
    freq: 'repetir se persistir',
    source: 'broselow',
    broselowName: 'Glicose 10%',
    prep: 'Preferir G10% em lactentes. G25% e G50% são hiperosmolares — diluir se só houver G50%.',
    calc (peso) {
      const ml = 5 * peso;
      return { doseText: pedHubFmt(0.5 * peso, 1) + ' g', volumeText: pedHubFmt(ml, 0) + ' mL de G10%' };
    }
  },
  {
    id: 'midazolam-im',
    name: 'Midazolam — convulsão sem acesso',
    group: 'emergencia',
    routes: ['IM', 'bucal', 'IN'],
    doseLabel: '0,2 mg/kg',
    maxLabel: '10 mg/dose',
    concLabel: '5 mg/mL (ampola)',
    freq: 'repetir 1 vez após 5–10 min se ainda convulsionando',
    source: 'common',
    commonId: 'midazolam',
    prep: 'Ampola 5 mg/mL. Volume = dose (mg) ÷ 5. Via bucal/IN se IM não for possível.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'midazolam');
      const mg = found ? found.calc.dose : pedHubClamp(0.2 * peso, null, 10);
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 5, 2) + ' mL (5 mg/mL)' };
    }
  },
  {
    id: 'midazolam-ev',
    name: 'Midazolam — EV (sedação / convulsão)',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '0,1 mg/kg',
    maxLabel: 'conforme protocolo local',
    concLabel: '5 mg/mL; diluir para titular',
    freq: 'titular; risco de apneia',
    source: 'broselow',
    broselowName: 'Midazolam',
    prep: 'A calculadora Broselow usa 0,1 mg/kg EV. Ter bolsa-válvula-máscara pronta.',
    calc (peso) {
      const mg = 0.1 * peso;
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 5, 2) + ' mL (5 mg/mL)' };
    }
  },
  {
    id: 'diazepam',
    name: 'Diazepam — convulsão',
    group: 'emergencia',
    routes: ['EV', 'VR'],
    doseLabel: 'EV 0,2–0,3 mg/kg · VR 0,5 mg/kg',
    maxLabel: 'EV 10 mg · VR 20 mg',
    concLabel: '5 mg/mL',
    freq: 'pode repetir 1 vez',
    source: 'hub',
    prep: 'EV lento. Via retal com a própria ampola EV se não houver gel retal.',
    calc (peso) {
      const ev = pedHubClamp(0.3 * peso, null, 10);
      const vr = pedHubClamp(0.5 * peso, null, 20);
      return {
        doseText: 'EV ' + pedHubFmt(ev, 1) + ' mg · VR ' + pedHubFmt(vr, 1) + ' mg',
        volumeText: 'EV ' + pedHubFmt(ev / 5, 2) + ' mL · VR ' + pedHubFmt(vr / 5, 2) + ' mL (5 mg/mL)'
      };
    }
  },
  {
    id: 'fenitoina',
    name: 'Fenitoína — estado de mal (2ª linha)',
    group: 'emergencia',
    routes: ['EV'],
    doseLabel: '20 mg/kg',
    maxLabel: '1.500 mg (calculadora) · muitas bulas 1.000 mg',
    concLabel: '50 mg/mL',
    freq: 'ataque EV lento',
    source: 'common',
    commonId: 'fenitoina',
    prep: 'Diluir em SF 0,9% (não em glicosado). Velocidade máx. ~1 mg/kg/min; a calculadora cita 50 mg/min. Monitorar ritmo e PA.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'fenitoina');
      const mg = found ? found.calc.dose : pedHubClamp(20 * peso, null, 1500);
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 50, 1) + ' mL (50 mg/mL), depois diluir' };
    }
  },
  {
    id: 'fenobarbital',
    name: 'Fenobarbital — estado de mal',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '20 mg/kg',
    maxLabel: '1.000 mg',
    concLabel: '100 mg/mL (ampola usual)',
    freq: 'correr em ~20 min',
    source: 'hub',
    prep: 'Útil no lactente pequeno. Depressão respiratória, sobretudo após benzodiazepínico.',
    calc (peso) {
      const mg = pedHubClamp(20 * peso, null, 1000);
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 100, 1) + ' mL (100 mg/mL)' };
    }
  },
  {
    id: 'cetamina-sri',
    name: 'Cetamina — indução SRI',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '1–2 mg/kg EV',
    maxLabel: '100 mg usual na indução',
    concLabel: '50 mg/mL',
    freq: 'dose única de indução',
    source: 'hub',
    prep: 'Preferir se choque, asma ou instabilidade. IM 4–5 mg/kg se sem acesso. É indução, não manutenção. Depois da intubação, a manutenção segue as doses por kg desta aba.',
    calc (peso) {
      const low = Math.min(1 * peso, 100);
      const high = Math.min(2 * peso, 100);
      return {
        doseText: pedHubFmt(low, 0) + '–' + pedHubFmt(high, 0) + ' mg EV',
        volumeText: pedHubFmt(low / 50, 2) + '–' + pedHubFmt(high / 50, 2) + ' mL (50 mg/mL)'
      };
    }
  },
  {
    id: 'rocuronio',
    name: 'Rocurônio — SRI',
    group: 'emergencia',
    routes: ['EV', 'IO'],
    doseLabel: '1–1,2 mg/kg',
    maxLabel: '100 mg usual',
    concLabel: '10 mg/mL',
    freq: 'dose única',
    source: 'hub',
    prep: 'Duração 30–40 min. Ter via aérea de resgate. Succinilcolina 1–2 mg/kg (máx. 150 mg) é alternativa se não houver contraindicação.',
    calc (peso) {
      const mg = Math.min(1.2 * peso, 100);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: pedHubFmt(mg / 10, 2) + ' mL (10 mg/mL)' };
    }
  },
  {
    id: 'sulfato-mg',
    name: 'Sulfato de magnésio — asma grave',
    group: 'emergencia',
    routes: ['EV'],
    doseLabel: '25–50 mg/kg',
    maxLabel: '2 g',
    concLabel: 'MgSO₄ 10% = 100 mg/mL; 50% = 500 mg/mL',
    freq: 'correr em 20 min',
    source: 'hub',
    prep: 'Diluir em SF. Pode causar hipotensão — ter bolus de 20 mL/kg pronto. Confirmar a concentração do frasco.',
    calc (peso) {
      const mg = Math.min(50 * peso, 2000);
      return { doseText: pedHubFmt(mg, 0) + ' mg (50 mg/kg, teto 2 g)', volumeText: pedHubFmt(mg / 100, 1) + ' mL se 10% (100 mg/mL)' };
    }
  },
  {
    id: 'hidrocortisona',
    name: 'Hidrocortisona — asma / anafilaxia / choque',
    group: 'emergencia',
    routes: ['EV', 'IM'],
    doseLabel: '4 mg/kg (asma) · choque 2 mg/kg',
    maxLabel: '100 mg usual no choque (PALS)',
    concLabel: 'frasco 100 mg ou 500 mg — reconstituir conforme bula',
    freq: '6/6 h na asma se internar',
    source: 'hub',
    prep: 'Reconstituir o frasco com o diluente da bula e calcular o volume pela concentração final.',
    calc (peso) {
      const asma = Math.min(4 * peso, 100);
      const choque = Math.min(2 * peso, 100);
      return { doseText: 'Asma ' + pedHubFmt(asma, 0) + ' mg · choque ' + pedHubFmt(choque, 0) + ' mg', volumeText: 'conforme reconstituição' };
    }
  },
  {
    id: 'ceftriaxona-grave',
    name: 'Ceftriaxona — infecção grave',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '50 mg/kg (calculadora) · 100 mg/kg se meningite/sepse',
    maxLabel: '2 g/dia na calculadora · até 4 g/dia em meningite (protocolo local)',
    concLabel: 'EV 100 mg/mL · IM 285 mg/mL após reconstituição por peso',
    freq: '1×/dia ou 12/12 h se dose alta',
    source: 'common',
    commonId: 'ceftriaxona',
    prep: 'A calculadora usa 50 mg/kg/dia (máx. 2 g). Esta linha não é a da meningite. RN: cautela com hiperbilirrubinemia e cálcio EV.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'ceftriaxona');
      const daily = found ? found.calc.dose : Math.min(50 * peso, 2000);
      return {
        doseText: pedHubFmt(daily, 0) + ' mg/dia',
        volumeText: 'reconstituição institucional'
      };
    }
  },
  {
    id: 'ceftriaxona-meningite',
    name: 'Ceftriaxona — meningite',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '50 mg/kg/dose · 100 mg/kg/dia',
    maxLabel: '2.000 mg/dose · 4.000 mg/dia',
    concLabel: 'EV 100 mg/mL · IM 285 mg/mL após reconstituição por peso',
    freq: '12/12 h',
    source: 'hub',
    prep: 'Meningite bacteriana na criança: 50 mg/kg/dose 12/12 h, máx. 2 g/dose e 4 g/dia. Não usar a dose de 50 mg/kg/dia da calculadora. RN: esquema da unidade.',
    calc (peso) {
      const dose = Math.min(50 * peso, 2000);
      return { doseText: pedHubFmt(dose, 0) + ' mg/dose', volumeText: '12/12 h · máx. 4 g/dia · reconstituição institucional' };
    }
  },
  {
    id: 'ondansetrona',
    name: 'Ondansetrona',
    group: 'sintomatico',
    routes: ['EV', 'VO'],
    doseLabel: '0,15 mg/kg',
    maxLabel: '8 mg/dose',
    concLabel: 'EV 2 mg/mL · VO 0,8 mg/mL',
    freq: '8/8 h',
    source: 'common',
    commonId: 'ondansetrona',
    prep: 'Mesma regra da calculadora: ampola 4 mg/2 mL; solução oral 4 mg/5 mL.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'ondansetrona');
      const mg = found ? found.calc.dose : Math.min(0.15 * peso, 8);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: 'EV ' + pedHubFmt(mg / 2, 1) + ' mL · VO ' + pedHubFmt(mg / 0.8, 1) + ' mL' };
    }
  },
  {
    id: 'dipirona',
    name: 'Dipirona',
    group: 'sintomatico',
    routes: ['VO', 'EV'],
    doseLabel: '10 mg/kg (faixa 10–15 mg/kg)',
    maxLabel: '1.000 mg/dose',
    concLabel: 'gotas 500 mg/mL · suspensão 50 mg/mL · EV 500 mg/mL',
    freq: '6/6 h',
    source: 'common',
    commonId: 'dipirona',
    prep: 'EV lento. RN: evitar. Mesmas apresentações da calculadora.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'dipirona');
      const mg = found ? found.calc.dose : Math.min(10 * peso, 1000);
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: 'suspensão ' + pedHubFmt(mg / 50, 1) + ' mL (50 mg/mL) · gotas ' + Math.max(1, Math.round(mg / 25)) + ' · EV ' + pedHubFmt(mg / 500, 2) + ' mL (500 mg/mL)' };
    }
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    group: 'sintomatico',
    routes: ['VO', 'EV'],
    doseLabel: '10–15 mg/kg',
    maxLabel: '5 doses/dia · cerca de 50–75 mg/kg/dia · máx. 1.000 mg/dose acima de 12 anos',
    concLabel: '100 mg/mL · 32 mg/mL · gotas 200 mg/mL · Pratium 140 mg/mL',
    freq: '4–6 h',
    source: 'common',
    commonId: 'paracetamol',
    prep: 'Bula: 10–15 mg/kg/dose. Suspensão bebê 100 mg/mL, suspensão criança 32 mg/mL, gotas 200 mg/mL (1 gota/kg, máx. 35) e Pratium 140 mg/mL. Comprimido só acima de 12 anos.',
    calc (peso) {
      const mgLow = 10 * peso;
      const mg = 15 * peso;
      const drops = Math.min(35, Math.max(1, Math.round(peso)));
      return {
        doseText: pedHubFmt(mgLow, 0) + '–' + pedHubFmt(mg, 0) + ' mg',
        volumeText: pedHubFmt(mg / 100, 1) + ' mL da suspensão 100 mg/mL · ' + pedHubFmt(mg / 32, 1) + ' mL da 32 mg/mL · ' + drops + ' gotas (200 mg/mL ou Pratium, 1 gota/kg)'
      };
    }
  },
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '10 mg/kg',
    maxLabel: '400 mg/dose · 40 mg/kg/dia',
    concLabel: '20 mg/mL · 30 mg/mL · gotas 50 mg/mL · gotas 100 mg/mL',
    freq: '6/8 h',
    source: 'common',
    commonId: 'ibuprofeno',
    prep: 'Evitar < 6 meses, desidratação, varicela e dengue. Mesma regra da calculadora.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'ibuprofeno');
      const mg = found ? found.calc.dose : Math.min(10 * peso, 400);
      const drops50 = Math.min(40, Math.max(1, Math.round(peso)));
      const drops100 = Math.min(20, Math.max(1, Math.round(peso)));
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 20, 1) + ' mL (20 mg/mL) · ' + pedHubFmt(mg / 30, 1) + ' mL (30 mg/mL) · ' + drops50 + '–' + Math.min(40, drops50 * 2) + ' gotas 50 mg/mL · ' + drops100 + ' gotas 100 mg/mL' };
    }
  },
  {
    id: 'amoxicilina',
    name: 'Amoxicilina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '50 mg/kg/dia',
    maxLabel: '3.000 mg/dia',
    concLabel: '25 mg/mL · 50 mg/mL · 80 mg/mL · 100 mg/mL',
    freq: '8/8 h',
    source: 'common',
    commonId: 'amoxicilina',
    prep: 'Dividir a dose diária da calculadora em 3 tomadas. Preferir suspensão. Teto de 3.000 mg/dia, o mesmo da calculadora pediátrica, da otite e da faringite nesta aba.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'amoxicilina');
      const daily = found ? found.calc.dose : Math.min(50 * peso, 3000);
      const per = found && found.calc.perDose ? found.calc.perDose : daily / 3;
      return { doseText: pedHubFmt(per, 0) + ' mg/dose (' + pedHubFmt(daily, 0) + ' mg/dia)', volumeText: pedHubFmt(per / 50, 1) + ' mL se 250 mg/5 mL' };
    }
  },
  {
    id: 'amox-clav',
    name: 'Amoxicilina + clavulanato',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '45 mg/kg/dia (amoxicilina)',
    maxLabel: '3.000 mg/dia',
    concLabel: '40 mg/mL · 50 mg/mL · 80 mg/mL de amoxicilina',
    freq: '12/12 h',
    source: 'common',
    commonId: 'amox_clav',
    prep: 'Usar o componente amoxicilina, como na calculadora.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'amox_clav');
      const daily = found ? found.calc.dose : Math.min(45 * peso, 3000);
      const per = found && found.calc.perDose ? found.calc.perDose : daily / 2;
      return { doseText: pedHubFmt(per, 0) + ' mg/dose', volumeText: pedHubFmt(per / 50, 1) + ' mL da suspensão 400 mg/5 mL' };
    }
  },
  {
    id: 'azitromicina',
    name: 'Azitromicina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '10 mg/kg no dia 1',
    maxLabel: '500 mg',
    concLabel: '40 mg/mL (200 mg/5 mL)',
    freq: '24/24 h · dias 2–5: 5 mg/kg',
    source: 'common',
    commonId: 'azitro',
    prep: 'Dia 1 conforme calculadora; dias 2–5 metade da dose/kg.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'azitro');
      const mg = found ? found.calc.dose : Math.min(10 * peso, 500);
      const d25 = Math.min(5 * peso, 250);
      return { doseText: pedHubFmt(mg, 0) + ' mg no dia 1 · ' + pedHubFmt(d25, 0) + ' mg/dia nos dias 2–5', volumeText: 'dia 1: ' + pedHubFmt(mg / 40, 1) + ' mL · dias 2–5: ' + pedHubFmt(d25 / 40, 1) + ' mL (40 mg/mL)' };
    }
  },
  {
    id: 'cefalexina',
    name: 'Cefalexina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '50 mg/kg/dia',
    maxLabel: '3.000 mg/dia',
    concLabel: '50 mg/mL (250 mg/5 mL) · 100 mg/mL (500 mg/5 mL)',
    freq: '6/6 h',
    source: 'common',
    commonId: 'cefalexina',
    prep: 'Mesma posologia da calculadora. Keflex 500 mg/5 mL é 100 mg/mL — não usar o volume da 250 mg/5 mL.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'cefalexina');
      const daily = found ? found.calc.dose : Math.min(50 * peso, 3000);
      const per = found && found.calc.perDose ? found.calc.perDose : daily / 4;
      return { doseText: pedHubFmt(per, 0) + ' mg/dose', volumeText: pedHubFmt(per / 50, 1) + ' mL (50 mg/mL)' };
    }
  },
  {
    id: 'prednisolona',
    name: 'Prednisolona',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '1 mg/kg (faixa 1–2 mg/kg/dia)',
    maxLabel: '60 mg',
    concLabel: '1 mg/mL · 3 mg/mL · gotas 11 mg/mL',
    freq: '12/24 h',
    source: 'common',
    commonId: 'prednisolona',
    prep: 'Asma: muitos serviços usam 1–2 mg/kg/dia. A calculadora aplica 1 mg/kg com teto 60 mg.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'prednisolona');
      const mg = found ? found.calc.dose : Math.min(1 * peso, 60);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: pedHubFmt(mg / 3, 1) + ' mL (3 mg/mL)' };
    }
  },
  {
    id: 'dexametasona',
    name: 'Dexametasona — crupe',
    group: 'sintomatico',
    routes: ['VO', 'IM'],
    doseLabel: '0,6 mg/kg',
    maxLabel: '16 mg',
    concLabel: '4 mg/mL',
    freq: 'dose única (pode repetir 12/12 h)',
    source: 'common',
    commonId: 'dexametasona',
    prep: 'Ampola 4 mg/mL por VO diluída ou IM. Mesma dose da calculadora. Esta linha é a do crupe, 0,6 mg/kg.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'dexametasona');
      const mg = found ? found.calc.dose : Math.min(0.6 * peso, 16);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: pedHubFmt(mg / 4, 2) + ' mL (4 mg/mL)' };
    }
  },
  {
    id: 'dexametasona-meningite',
    name: 'Dexametasona — meningite',
    group: 'sintomatico',
    routes: ['EV'],
    doseLabel: '0,15 mg/kg/dose',
    maxLabel: '10 mg/dose · não usar a dose de 0,6 mg/kg do crupe',
    concLabel: '4 mg/mL',
    freq: '6/6 h por 2–4 dias',
    source: 'hub',
    prep: 'Meningite bacteriana: 0,15 mg/kg/dose 6/6 h, máx. 10 mg/dose, antes ou junto da primeira dose de antibiótico. Não usar a dose de crupe.',
    calc (peso) {
      const mg = Math.min(0.15 * peso, 10);
      return { doseText: pedHubFmt(mg, 1) + ' mg/dose', volumeText: pedHubFmt(mg / 4, 2) + ' mL (4 mg/mL) EV' };
    }
  },
  {
    id: 'salbutamol',
    name: 'Salbutamol nebulização',
    group: 'sintomatico',
    routes: ['Inalação'],
    doseLabel: '0,15 mg/kg · < 15 kg: 2,5 mg fixos',
    maxLabel: '5 mg',
    concLabel: 'solução 5 mg/mL',
    freq: '20/20 min se grave',
    source: 'common',
    commonId: 'salbutamol',
    prep: '0,5 mL da solução 5 mg/mL = 2,5 mg. Completar com SF 3 mL. Mesma regra da calculadora.',
    calc (peso) {
      if (peso < 15) return { doseText: '2,5 mg (fixo < 15 kg)', volumeText: '0,5 mL + SF 3 mL' };
      const mg = Math.min(0.15 * peso, 5);
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 5, 2) + ' mL + SF 3 mL' };
    }
  },
  {
    id: 'benzilpenicilina-benzatina',
    name: 'Penicilina G benzatina',
    group: 'antibiotico',
    routes: ['IM'],
    doseLabel: 'faringite: faixa de peso · sífilis 50.000 UI/kg',
    maxLabel: 'faringite 1.200.000 UI · sífilis 2.400.000 UI',
    concLabel: 'frasco 600.000 UI ou 1.200.000 UI',
    freq: 'dose única na faringite',
    source: 'hub',
    prep: 'IM profunda. Não usar benzatina por via EV. Corte ANVISA de 30 kg: até 30 kg, inclusive, 600.000 UI; acima de 30 kg, 1.200.000 UI. Observar 30 min pelo risco de anafilaxia.',
    calc (peso) {
      const far = peso <= 30 ? 600000 : 1200000;
      const sif = Math.min(50000 * peso, 2400000);
      return { doseText: 'Faringite ' + (far === 600000 ? '600.000' : '1.200.000') + ' UI (corte ANVISA 30 kg) · sífilis ' + pedHubFmt(sif, 0) + ' UI', volumeText: 'volume conforme reconstituição do frasco' };
    }
  },
  {
    id: 'penicilina-cristalina',
    name: 'Penicilina G cristalina',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '200.000 UI/kg/dia · grave 400.000 UI/kg/dia',
    maxLabel: '4.000.000 UI/dose',
    concLabel: 'reconstituir o frasco; concentração final varia',
    freq: '4/4 h ou 6/6 h',
    source: 'hub',
    prep: 'Dose usual 200.000 UI/kg/dia. Meningite e infecção grave: 400.000 UI/kg/dia. Dividir em 4–6 tomadas.',
    calc (peso) {
      const usual = Math.min(200000 * peso, 24000000);
      const grave = Math.min(400000 * peso, 24000000);
      return { doseText: pedHubFmt(usual, 0) + ' UI/dia · grave até ' + pedHubFmt(grave, 0) + ' UI/dia', volumeText: 'diluir conforme reconstituição' };
    }
  },
  {
    id: 'ampicilina',
    name: 'Ampicilina',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '50 mg/kg/dose · meningite 100 mg/kg/dose',
    maxLabel: '2.000 mg/dose',
    concLabel: 'reconstituir 1 g conforme bula',
    freq: '6/6 h · meningite 4/4–6/6 h',
    source: 'hub',
    prep: 'Usual 50 mg/kg/dose 6/6 h. Meningite: 400 mg/kg/dia. Evitar se mononucleose, como a amoxicilina.',
    calc (peso) {
      const dose = Math.min(50 * peso, 2000);
      const mening = Math.min(100 * peso, 2000);
      return { doseText: pedHubFmt(dose, 0) + ' mg/dose · meningite ' + pedHubFmt(mening, 0) + ' mg/dose', volumeText: 'reconstituição institucional' };
    }
  },
  {
    id: 'oxacilina',
    name: 'Oxacilina',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '50 mg/kg/dose',
    maxLabel: '2.000 mg/dose · 12 g/dia',
    concLabel: 'reconstituir conforme bula',
    freq: '6/6 h',
    source: 'hub',
    prep: 'Infecção estafilocócica sensível. Correr EV conforme diluição institucional.',
    calc (peso) {
      const dose = Math.min(50 * peso, 2000);
      return { doseText: pedHubFmt(dose, 0) + ' mg/dose', volumeText: 'reconstituição institucional' };
    }
  },
  {
    id: 'cefuroxima',
    name: 'Cefuroxima',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '15 mg/kg/dose · faringite 10 mg/kg/dose',
    maxLabel: '500 mg/dose · 1.000 mg/dia na otite',
    concLabel: 'suspensão 50 mg/mL (250 mg/5 mL)',
    freq: '12/12 h',
    source: 'hub',
    prep: 'Otite, sinusite e pele: 15 mg/kg 12/12 h. Faringite: 10 mg/kg 12/12 h, máx. 500 mg/dia. ≥ 3 meses.',
    calc (peso) {
      const otite = Math.min(15 * peso, 500);
      const faringe = Math.min(10 * peso, 250);
      return { doseText: 'Otite ' + pedHubFmt(otite, 0) + ' mg/dose · faringite ' + pedHubFmt(faringe, 0) + ' mg/dose', volumeText: 'otite ' + pedHubFmt(otite / 50, 1) + ' mL · faringite ' + pedHubFmt(faringe / 50, 1) + ' mL' };
    }
  },
  {
    id: 'cefotaxima',
    name: 'Cefotaxima',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '50 mg/kg/dose · meningite 50 mg/kg/dose 6/6 h',
    maxLabel: '2.000 mg/dose',
    concLabel: 'reconstituir conforme bula',
    freq: '8/8 h · meningite 6/6 h',
    source: 'hub',
    prep: '150 mg/kg/dia usual. Meningite: 50 mg/kg/dose 6/6 h, 200–300 mg/kg/dia conforme o serviço. Não é esquema de UTI neonatal.',
    calc (peso) {
      const dose = Math.min(50 * peso, 2000);
      return { doseText: pedHubFmt(dose, 0) + ' mg/dose', volumeText: 'reconstituição institucional' };
    }
  },
  {
    id: 'gentamicina',
    name: 'Gentamicina',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '7 mg/kg/dia em dose única diária',
    maxLabel: 'monitorar nível sérico',
    concLabel: '20 mg/mL · 40 mg/mL',
    freq: '24/24 h se ≥ 3 meses',
    source: 'hub',
    prep: 'Não usar dose única diária como esquema neonatal. Ajustar se função renal alterada. Confirmar a concentração da ampola.',
    calc (peso) {
      const mg = 7 * peso;
      return { doseText: pedHubFmt(mg, 0) + ' mg/dia', volumeText: 'volume conforme a concentração da ampola' };
    }
  },
  {
    id: 'amicacina',
    name: 'Amicacina',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '15 mg/kg/dia',
    maxLabel: '1.500 mg/dia',
    concLabel: 'ampola usual 250 mg/mL ou 50 mg/mL — conferir',
    freq: '24/24 h',
    source: 'hub',
    prep: 'Monitorar nível e função renal. Confirmar a concentração da ampola antes do volume.',
    calc (peso) {
      const mg = Math.min(15 * peso, 1500);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dia', volumeText: 'volume conforme a concentração da ampola' };
    }
  },
  {
    id: 'smx-tmp',
    name: 'Sulfametoxazol + trimetoprima',
    group: 'antibiotico',
    routes: ['VO', 'EV'],
    doseLabel: '5 mg/kg/dose de trimetoprima',
    maxLabel: '160 mg de TMP/dose',
    concLabel: 'suspensão 40 mg TMP/5 mL (8 mg TMP/mL)',
    freq: '12/12 h',
    source: 'hub',
    prep: 'A dose é pelo componente trimetoprima. Evitar em neonato e deficiência de G6PD. Infecção grave usa intervalo menor.',
    calc (peso) {
      const tmp = Math.min(5 * peso, 160);
      return { doseText: pedHubFmt(tmp, 0) + ' mg de TMP/dose', volumeText: pedHubFmt(tmp / 8, 1) + ' mL da suspensão' };
    }
  },
  {
    id: 'nitrofurantoina',
    name: 'Nitrofurantoína',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '1,5 mg/kg/dose (6 mg/kg/dia)',
    maxLabel: '100 mg/dose',
    concLabel: 'suspensão 5 mg/mL quando disponível',
    freq: '6/6 h',
    source: 'hub',
    prep: 'Só ITU baixa. Não usar em pielonefrite, < 1 mês ou TFG baixa. Cápsula 100 mg se a dose calculada se aproximar.',
    calc (peso) {
      const mg = Math.min(1.5 * peso, 100);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: pedHubFmt(mg / 5, 1) + ' mL se suspensão 5 mg/mL' };
    }
  },
  {
    id: 'metronidazol',
    name: 'Metronidazol',
    group: 'antibiotico',
    routes: ['VO', 'EV'],
    doseLabel: 'anaeróbio 10 mg/kg/dose · giárdia 5 mg/kg/dose · ameba 12–17 mg/kg/dose',
    maxLabel: 'anaeróbio 500 mg · ameba 750 mg/dose',
    concLabel: 'suspensão 40 mg/mL · EV 5 mg/mL',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Anaeróbios: 10 mg/kg/dose 8/8 h. Giardíase: 15 mg/kg/dia 8/8 h por 5 dias. Amebíase: 35–50 mg/kg/dia 8/8 h por 7–10 dias, máx. 750 mg/dose. EV correr conforme bula.',
    calc (peso) {
      const ana = Math.min(10 * peso, 500);
      const gia = Math.min(5 * peso, 250);
      const ameba = Math.min((50 / 3) * peso, 750);
      return {
        doseText: 'Anaeróbio ' + pedHubFmt(ana, 0) + ' mg · giárdia ' + pedHubFmt(gia, 0) + ' mg · ameba até ' + pedHubFmt(ameba, 0) + ' mg',
        volumeText: 'VO anaeróbio ' + pedHubFmt(ana / 40, 1) + ' mL · giárdia ' + pedHubFmt(gia / 40, 1) + ' mL (40 mg/mL)'
      };
    }
  },
  {
    id: 'claritromicina',
    name: 'Claritromicina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '7,5 mg/kg/dose',
    maxLabel: '500 mg/dose',
    concLabel: 'suspensão 25 mg/mL ou 50 mg/mL',
    freq: '12/12 h',
    source: 'hub',
    prep: 'Alternativa em alergia. Confirmar a concentração da suspensão disponível.',
    calc (peso) {
      const mg = Math.min(7.5 * peso, 500);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: pedHubFmt(mg / 25, 1) + ' mL se 25 mg/mL · ' + pedHubFmt(mg / 50, 1) + ' mL se 50 mg/mL' };
    }
  },
  {
    id: 'clindamicina',
    name: 'Clindamicina',
    group: 'antibiotico',
    routes: ['VO', 'EV'],
    doseLabel: '10 mg/kg/dose',
    maxLabel: '600 mg/dose',
    concLabel: 'EV 150 mg/mL · cápsula 300 mg · solução oral: informar mg/mL',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Pele, partes moles e alergia imediata a penicilina. Diluir a apresentação EV.',
    calc (peso) {
      const mg = Math.min(10 * peso, 600);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: 'EV ' + pedHubFmt(mg / 150, 2) + ' mL (150 mg/mL), depois diluir' };
    }
  },
  {
    id: 'vancomicina',
    name: 'Vancomicina',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '15 mg/kg/dose',
    maxLabel: '1.000 mg/dose inicial',
    concLabel: 'reconstituir e diluir; infusão ≥ 60 min',
    freq: '6/6 h se ≥ 3 meses',
    source: 'hub',
    prep: 'Dose inicial. Ajustar por nível sérico e função renal. Neonato tem esquema próprio, fora desta tabela.',
    calc (peso) {
      const mg = Math.min(15 * peso, 1000);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: 'reconstituição e diluição institucional' };
    }
  },
  {
    id: 'aciclovir',
    name: 'Aciclovir',
    group: 'antibiotico',
    routes: ['VO', 'EV'],
    doseLabel: 'VO 20 mg/kg/dose · EV 10 mg/kg/dose',
    maxLabel: 'VO 800 mg/dose',
    concLabel: 'suspensão 40 mg/mL · EV após diluição',
    freq: 'VO 4×/dia · EV 8/8 h',
    source: 'hub',
    prep: 'Varicela VO. Encefalite e neonato usam 20 mg/kg EV e não entram como rotina desta tabela. Hidratar.',
    calc (peso) {
      const vo = Math.min(20 * peso, 800);
      const ev = 10 * peso;
      return { doseText: 'VO ' + pedHubFmt(vo, 0) + ' mg/dose · EV ' + pedHubFmt(ev, 0) + ' mg/dose', volumeText: 'VO ' + pedHubFmt(vo / 40, 1) + ' mL (40 mg/mL)' };
    }
  },
  {
    id: 'oseltamivir',
    name: 'Oseltamivir',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: 'faixa de peso após 12 meses · lactente por kg',
    maxLabel: '75 mg/dose',
    concLabel: 'suspensão 6 mg/mL quando reconstituída',
    freq: '12/12 h por 5 dias no tratamento',
    source: 'hub',
    prep: 'A partir de 12 meses: até 15 kg, 30 mg; acima de 15 kg até 23 kg, 45 mg; acima de 23 kg até 40 kg, 60 mg; acima de 40 kg, 75 mg. De 1 a 8 meses: 3 mg/kg. De 9 a 11 meses: 3,5 mg/kg.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      let mg;
      if (idade != null && idade < 9) mg = 3 * peso;
      else if (idade != null && idade < 12) mg = 3.5 * peso;
      else if (peso <= 15) mg = 30;
      else if (peso <= 23) mg = 45;
      else if (peso <= 40) mg = 60;
      else mg = 75;
      mg = Math.min(mg, 75);
      return { doseText: pedHubFmt(mg, 1) + ' mg/dose', volumeText: pedHubFmt(mg / 6, 1) + ' mL se suspensão 6 mg/mL' };
    }
  },
  {
    id: 'albendazol',
    name: 'Albendazol',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '200 mg se 1–2 anos · 400 mg se ≥ 2 anos',
    maxLabel: '400 mg/dose',
    concLabel: 'comprimido 400 mg · suspensão 40 mg/mL',
    freq: 'dose única; oxiúro repetir em 14 dias',
    source: 'hub',
    prep: 'Helmintos comuns. < 1 ano só com orientação. Suspensão facilita a dose de 200 mg.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      if (idade != null && idade < 12) return { doseText: 'não usar de rotina < 1 ano', volumeText: 'orientação especializada' };
      const mg = (idade != null && idade < 24) || (idade == null && peso < 10) ? 200 : 400;
      return { doseText: mg + ' mg', volumeText: pedHubFmt(mg / 40, 1) + ' mL se 40 mg/mL' };
    }
  },
  {
    id: 'mebendazol',
    name: 'Mebendazol',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '100 mg/dose · 50 mg se < 10 kg',
    maxLabel: '100 mg/dose',
    concLabel: 'comprimido 100 mg · suspensão 20 mg/mL',
    freq: '12/12 h por 3 dias',
    source: 'hub',
    prep: 'Oxiúro: 100 mg dose única e repetir em 2 semanas. < 1 ano: evitar de rotina.',
    calc (peso) {
      const mg = peso < 10 ? 50 : 100;
      return { doseText: mg + ' mg/dose', volumeText: pedHubFmt(mg / 20, 1) + ' mL se 20 mg/mL' };
    }
  },
  {
    id: 'secnidazol',
    name: 'Secnidazol',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '30 mg/kg',
    maxLabel: '2.000 mg',
    concLabel: 'suspensão 30 mg/mL',
    freq: 'dose única',
    source: 'hub',
    prep: 'Giardíase e amebíase intestinal. Confirmar idade mínima da apresentação local.',
    calc (peso) {
      const mg = Math.min(30 * peso, 2000);
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 30, 1) + ' mL (30 mg/mL)' };
    }
  },
  {
    id: 'nistatina',
    name: 'Nistatina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: 'faixa etária, não mg/kg',
    maxLabel: 'lactente 2 mL · criança 4–6 mL',
    concLabel: 'suspensão 100.000 UI/mL',
    freq: '6/6 h',
    source: 'hub',
    prep: 'Candidíase oral. Pincelar a mucosa e o restante pode ser deglutido. Manter alguns dias após sumir a placa.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      let ml = 4;
      if (idade != null && idade < 1) ml = 1;
      else if (idade != null && idade < 12) ml = 2;
      else if (idade == null && peso < 10) ml = 2;
      return { doseText: ml + ' mL/dose', volumeText: ml + ' mL da suspensão 100.000 UI/mL' };
    }
  },
  {
    id: 'loratadina',
    name: 'Loratadina',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '5 mg se < 30 kg · 10 mg se ≥ 30 kg',
    maxLabel: '10 mg/dia',
    concLabel: 'xarope 1 mg/mL',
    freq: '1×/dia',
    source: 'hub',
    prep: '≥ 2 anos. Preferir em alergia quando a sedação atrapalha.',
    calc (peso) {
      const mg = peso < 30 ? 5 : 10;
      return { doseText: mg + ' mg', volumeText: mg + ' mL do xarope 1 mg/mL' };
    }
  },
  {
    id: 'desloratadina',
    name: 'Desloratadina',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: 'faixa etária',
    maxLabel: '5 mg/dia',
    concLabel: 'xarope 0,5 mg/mL',
    freq: '1×/dia',
    source: 'hub',
    prep: '6–11 meses 1 mg; 1–5 anos 1,25 mg; 6–11 anos 2,5 mg; ≥ 12 anos 5 mg.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      let mg = 5;
      if (idade != null && idade < 6) return { doseText: 'idade abaixo da faixa usual', volumeText: 'não calcular de rotina' };
      if (idade != null && idade < 12) mg = 1;
      else if (idade != null && idade < 72) mg = 1.25;
      else if (idade != null && idade < 144) mg = 2.5;
      else if (idade == null) mg = peso < 20 ? 1.25 : (peso < 40 ? 2.5 : 5);
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 0.5, 1) + ' mL (0,5 mg/mL)' };
    }
  },
  {
    id: 'dexclorfeniramina',
    name: 'Dexclorfeniramina',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '0,05 mg/kg/dose',
    maxLabel: '2 mg/dose',
    concLabel: 'xarope 0,4 mg/mL',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Anti-histamínico da anafilaxia e da urticária. Não substitui adrenalina. Evitar em neonato. Sedação.',
    calc (peso) {
      const mg = Math.min(0.05 * peso, 2);
      return { doseText: pedHubFmt(mg, 2) + ' mg', volumeText: pedHubFmt(mg / 0.4, 1) + ' mL (0,4 mg/mL)' };
    }
  },
  {
    id: 'hidroxizina',
    name: 'Hidroxizina',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '0,5 mg/kg/dose',
    maxLabel: '25 mg/dose',
    concLabel: 'xarope 2 mg/mL',
    freq: '6/8 h se prurido',
    source: 'hub',
    prep: 'Prurido e urticária. Sedação. Cautela se QT longo. Dose pediátrica: 0,5 mg/kg, máx. 25 mg.',
    calc (peso) {
      const mg = Math.min(0.5 * peso, 25);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: pedHubFmt(mg / 2, 1) + ' mL (2 mg/mL)' };
    }
  },
  {
    id: 'bromoprida',
    name: 'Bromoprida',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '1–2 gotas/kg/dose · 0,5–1 mg/kg/dia',
    maxLabel: 'contraindicada < 1 ano',
    concLabel: 'gotas 4 mg/mL · 24 gotas = 1 mL · 1 gota ≈ 0,17 mg',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Bula: acima de 1 ano, 1 a 2 gotas/kg 3×/dia. Risco extrapiramidal. Preferir ondansetrona quando indicada. Insuficiência renal: começar com metade da dose.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      if (idade != null && idade < 12) return { doseText: 'contraindicada < 1 ano', volumeText: 'preferir ondansetrona se indicada' };
      const low = Math.max(1, Math.round(peso));
      const high = Math.max(low, Math.round(2 * peso));
      return { doseText: low + '–' + high + ' gotas/dose (' + pedHubFmt(low * 0.17, 2) + '–' + pedHubFmt(high * 0.17, 2) + ' mg)', volumeText: low + '–' + high + ' gotas da solução 4 mg/mL' };
    }
  },
  {
    id: 'metoclopramida',
    name: 'Metoclopramida',
    group: 'sintomatico',
    routes: ['VO', 'EV'],
    doseLabel: '0,1 mg/kg/dose',
    maxLabel: '10 mg/dose',
    concLabel: 'solução oral 1 mg/mL · EV 5 mg/mL',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Evitar uso rotineiro em criança pelo risco extrapiramidal. Não ultrapassar 0,5 mg/kg/dia.',
    calc (peso) {
      const mg = Math.min(0.1 * peso, 10);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: 'VO ' + pedHubFmt(mg / 1, 1) + ' mL · EV ' + pedHubFmt(mg / 5, 2) + ' mL' };
    }
  },
  {
    id: 'dimenidrinato',
    name: 'Dimenidrinato',
    group: 'sintomatico',
    routes: ['VO', 'EV', 'IM'],
    doseLabel: '1,25 mg/kg/dose',
    maxLabel: '50 mg/dose',
    concLabel: 'gotas 25 mg/mL · EV/IM 50 mg/mL',
    freq: '6/8 h',
    source: 'hub',
    prep: 'Náusea e vômito. Sedação. Confirmar gotas/mL do frasco local antes de converter.',
    calc (peso) {
      const mg = Math.min(1.25 * peso, 50);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: 'EV/IM ' + pedHubFmt(mg / 50, 2) + ' mL (50 mg/mL)' };
    }
  },
  {
    id: 'escopolamina',
    name: 'Escopolamina (butilescopolamina)',
    group: 'sintomatico',
    routes: ['VO', 'EV'],
    doseLabel: 'faixa etária da bula · 1–6 anos 0,3–0,5 mg/kg/dose',
    maxLabel: 'EV < 12 anos: 1,5 mg/kg/dia',
    concLabel: 'gotas 10 mg/mL · 20 gotas = 1 mL · 1 gota = 0,5 mg · ampola 20 mg/mL',
    freq: '3×/dia até 6 anos · 3–5×/dia acima de 6 anos',
    source: 'hub',
    prep: 'Bula Buscopan gotas: até 3 meses 1,5 mg/kg/dose; 3–11 meses 0,7 mg/kg/dose; 1–6 anos 0,3–0,5 mg/kg/dose; > 6 anos 10–20 mg. Injetável < 12 anos, casos graves: 0,3–0,6 mg/kg. Anticolinérgico. Não usar de rotina na diarreia aguda.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      if (idade == null) return { doseText: 'informe a idade', volumeText: 'a dose da bula depende da faixa etária' };
      let mg;
      let note;
      if (idade <= 3) { mg = 1.5 * peso; note = 'até 3 meses'; }
      else if (idade < 12) { mg = 0.7 * peso; note = '3–11 meses'; }
      else if (idade < 72) { mg = 0.3 * peso; note = '1–6 anos, início da faixa 0,3–0,5 mg/kg'; }
      else { mg = 10; note = '> 6 anos, 10–20 mg'; }
      const drops = Math.max(1, Math.round(mg / 0.5));
      return { doseText: pedHubFmt(mg, 1) + ' mg/dose (' + note + ')', volumeText: drops + ' gotas · ' + pedHubFmt(mg / 10, 2) + ' mL' };
    }
  },
  {
    id: 'zinco',
    name: 'Zinco — diarreia',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '10 mg/dia até 6 meses · 20 mg/dia de 6 meses a 5 anos',
    maxLabel: '20 mg/dia',
    concLabel: '4 mg/mL de zinco elementar',
    freq: '1×/dia por 10–14 dias',
    source: 'hub',
    prep: 'Ministério da Saúde, junto com SRO. Não substitui hidratação. Acima de 5 anos não é rotina do plano de diarreia.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      if (idade != null && idade > 60) return { doseText: 'não rotina > 5 anos', volumeText: 'manter SRO' };
      const mg = idade != null ? (idade <= 6 ? 10 : 20) : (peso < 8 ? 10 : 20);
      return { doseText: mg + ' mg/dia', volumeText: 'volume conforme a solução disponível' };
    }
  },
  {
    id: 'ipratropio',
    name: 'Ipratrópio nebulização',
    group: 'sintomatico',
    routes: ['Inalação'],
    doseLabel: '250 mcg · 500 mcg se ≥ 12 anos ou ≥ 20 kg',
    maxLabel: '500 mcg/dose',
    concLabel: 'solução 0,25 mg/mL',
    freq: '20/20 min nas primeiras doses se grave',
    source: 'hub',
    prep: 'Associar ao salbutamol na asma moderada-grave. 250 mcg = 1 mL; 500 mcg = 2 mL. Completar com SF.',
    calc (peso) {
      const idade = typeof pedHubGetAgeMonths === 'function' ? pedHubGetAgeMonths() : null;
      const high = (idade != null && idade >= 144) || peso >= 20;
      const mcg = high ? 500 : 250;
      return { doseText: mcg + ' mcg', volumeText: pedHubFmt(mcg / 250, 0) + ' mL (0,25 mg/mL) + SF' };
    }
  },
  {
    id: 'prednisona',
    name: 'Prednisona',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '1 mg/kg (faixa 1–2 mg/kg/dia)',
    maxLabel: '60 mg',
    concLabel: 'comprimido 5 mg ou 20 mg',
    freq: '1×/dia ou 12/12 h',
    source: 'hub',
    prep: 'Distinta da prednisolona: prednisona é comprimido; prednisolona é a solução da calculadora. Dose em mg é equivalente. Mesmo teto de 60 mg da prednisolona.',
    calc (peso) {
      const mg = Math.min(1 * peso, 60);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: 'comprimido 5 mg ou 20 mg, conforme a dose' };
    }
  },
  {
    id: 'prednisolona-bell',
    name: 'Prednisolona — paralisia de Bell',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '1 mg/kg/dia',
    maxLabel: '60 mg/dia (a bula limita 80 mg/dia)',
    concLabel: '1 mg/mL · 3 mg/mL · gotas 11 mg/mL · comprimido 5 mg ou 20 mg',
    freq: '1 vez ao dia, pela manhã, por 10 dias',
    source: 'hub',
    prep: 'Sociedade Brasileira de Otologia (2023): prednisona ou prednisolona 1 mg/kg por 10 dias na criança, se o corticoide for usado. Iniciar de preferência em até 72 h. A evidência pediátrica é limitada. Teto desta ficha 60 mg, abaixo do máximo de 80 mg/dia da bula. Não usar a frequência 12/24 h da asma.',
    calc (peso) {
      const mg = Math.min(1 * peso, 60);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: pedHubFmt(mg / 3, 1) + ' mL (3 mg/mL)' };
    }
  },
  {
    id: 'adrenalina-nebulizada',
    name: 'Adrenalina nebulizada — crupe',
    group: 'emergencia',
    routes: ['Inalação'],
    doseLabel: '0,5 mL/kg da 1:1.000',
    maxLabel: '5 mL',
    concLabel: '1:1.000 (1 mg/mL)',
    freq: 'pode repetir; observar rebote 2–3 h',
    source: 'hub',
    prep: 'Mesma dose do fluxo de crupe. Não substitui dexametasona. Não usar 1:10.000 para nebulizar.',
    calc (peso) {
      const ml = Math.min(0.5 * peso, 5);
      return { doseText: pedHubFmt(ml, 1) + ' mL', volumeText: pedHubFmt(ml, 1) + ' mL de adrenalina 1:1.000' };
    }
  },
  {
    id: 'glucagon',
    name: 'Glucagon — hipoglicemia sem acesso',
    group: 'emergencia',
    routes: ['IM'],
    doseLabel: '0,5 mg se < 20 kg · 1 mg se ≥ 25 kg',
    maxLabel: '1 mg',
    concLabel: 'frasco 1 mg reconstituído conforme bula',
    freq: 'pode repetir se protocolo local',
    source: 'hub',
    prep: 'Mesma regra do fluxo de hipoglicemia: abaixo de 20 kg, 0,5 mg; de 20 a 25 kg, 0,5–1 mg; a partir de 25 kg, 1 mg. Se consciente, preferir glicose oral. Com acesso, G10% 5 mL/kg.',
    calc (peso) {
      if (peso < 20) return { doseText: '0,5 mg IM', volumeText: 'reconstituir o frasco de 1 mg' };
      if (peso < 25) return { doseText: '0,5–1 mg IM conforme protocolo', volumeText: 'reconstituir o frasco de 1 mg' };
      return { doseText: '1 mg IM', volumeText: 'reconstituir o frasco de 1 mg' };
    }
  },
  {
    id: 'permetrina',
    name: 'Permetrina 5% — escabiose',
    group: 'sintomatico',
    routes: ['Tópico'],
    doseLabel: 'aplicação corporal, não mg/kg',
    maxLabel: 'repetir em 7 dias',
    concLabel: 'loção ou creme 5%',
    freq: 'deixar 8–14 h',
    source: 'hub',
    prep: 'Pescoço aos pés; em lactente incluir couro cabeludo e face, sem olhos e boca. Tratar contactantes. Texto completo no PS de escabiose.',
    calc () {
      return { doseText: 'aplicar em toda a pele indicada', volumeText: 'não é dose por kg' };
    }
  },
  {
    id: 'ivermectina',
    name: 'Ivermectina — escabiose',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '200 mcg/kg (0,2 mg/kg)',
    maxLabel: 'evitar < 15 kg',
    concLabel: 'comprimido 6 mg',
    freq: 'repetir em 7–14 dias',
    source: 'hub',
    prep: 'Alternativa se falha tópica ou forma crostosa, como no PS. < 15 kg: preferir permetrina ou enxofre.',
    calc (peso) {
      if (peso < 15) return { doseText: 'não usar < 15 kg', volumeText: 'preferir permetrina' };
      const mg = 0.2 * peso;
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: 'comprimido 6 mg, arredondar conforme bula' };
    }
  },
  {
    id: 'cefazolina',
    name: 'Cefazolina',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '33 mg/kg/dose',
    maxLabel: '2.000 mg/dose',
    concLabel: 'reconstituir conforme bula',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Celulite e infecção de pele que precisa de via venosa. 33 mg/kg/dose 8/8 h, máx. 2 g/dose. Via oral, quando couber: cefalexina 50 mg/kg/dia, a mesma da calculadora.',
    calc (peso) {
      const mg = Math.min(33 * peso, 2000);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: 'EV 8/8 h; volume conforme reconstituição' };
    }
  },
  {
    id: 'lactulose',
    name: 'Lactulose',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '1–3 mL/kg/dia',
    maxLabel: '60 mL/dia',
    concLabel: 'xarope 667 mg/mL',
    freq: '12/12 h',
    source: 'hub',
    prep: 'Constipação quando o polietilenoglicol não estiver disponível. 1–3 mL/kg/dia, máx. 60 mL/dia. Ajustar até fezes pastosas.',
    calc (peso) {
      const low = Math.min(1 * peso, 60);
      const high = Math.min(3 * peso, 60);
      return { doseText: pedHubFmt(low, 1) + '–' + pedHubFmt(high, 1) + ' mL/dia', volumeText: 'dividir 12/12 h; xarope 667 mg/mL' };
    }
  },
  {
    id: 'macrogol',
    name: 'Macrogol (polietilenoglicol)',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: 'manutenção 0,4–0,8 g/kg/dia · desimpactação 1–1,5 g/kg/dia',
    maxLabel: 'desimpactação por até 6 dias',
    concLabel: 'sachê conforme apresentação',
    freq: '1–2 vezes ao dia',
    source: 'hub',
    prep: 'Laxante de primeira linha na constipação funcional. Manutenção 0,4–0,8 g/kg/dia. Desimpactação 1–1,5 g/kg/dia por até 6 dias.',
    calc (peso) {
      return {
        doseText: 'Manutenção ' + pedHubFmt(0.4 * peso, 1) + '–' + pedHubFmt(0.8 * peso, 1) + ' g/dia · desimpactação ' + pedHubFmt(peso, 1) + '–' + pedHubFmt(1.5 * peso, 1) + ' g/dia',
        volumeText: 'dissolver o sachê conforme a apresentação'
      };
    }
  },
  {
    id: 'sulfato-ferroso',
    name: 'Sulfato ferroso',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '3 mg/kg/dia de ferro elementar',
    maxLabel: 'adolescente: 65 mg/dia',
    concLabel: '25 mg/mL de ferro elementar · gotas conforme o frasco',
    freq: '1 vez ao dia',
    source: 'hub',
    prep: 'AAP 2026: criança, sulfato ferroso 3 mg/kg/dia de ferro elementar, uma vez ao dia. Adolescente: 65 mg/dia. Longe do leite. Reavaliar hemoglobina. A gota muda com a concentração do frasco.',
    calc (peso) {
      const child = 3 * peso;
      return { doseText: pedHubFmt(child, 0) + ' mg/dia de ferro elementar', volumeText: 'adolescente: 65 mg/dia · converter pela concentração do frasco' };
    }
  },
  {
    id: 'carvao-ativado',
    name: 'Carvão ativado',
    group: 'sintomatico',
    routes: ['VO', 'SNG'],
    doseLabel: '1 g/kg',
    maxLabel: '50 g',
    concLabel: 'suspensão conforme apresentação',
    freq: 'dose única se indicado',
    source: 'hub',
    prep: 'Só com via aérea protegida, ingestão recente e indicação toxicológica. 1 g/kg até a dose adulta de 50 g. Não usar em corrosivo, hidrocarboneto ou obstrução.',
    calc (peso) {
      const g = Math.min(peso, 50);
      return { doseText: pedHubFmt(g, 0) + ' g', volumeText: '1 g/kg, máx. 50 g; via aérea protegida' };
    }
  },
  {
    id: 'insulina-regular',
    name: 'Insulina regular — cetoacidose',
    group: 'emergencia',
    routes: ['EV'],
    doseLabel: '0,05–0,1 U/kg/h',
    maxLabel: 'sem bolus na criança',
    concLabel: 'diluição usual 1 U/mL',
    freq: 'BIC contínua',
    source: 'hub',
    prep: 'ISPAD 2022: começar 1 h depois do soro, sem bolus. 0,05 U/kg/h pode ser considerada se pH > 7,15. Não iniciar se potássio baixo.',
    calc (peso) {
      return { doseText: pedHubFmt(0.05 * peso, 2) + '–' + pedHubFmt(0.1 * peso, 2) + ' U/h', volumeText: 'BIC; sem bolus de insulina' };
    }
  },
  {
    id: 'imunoglobulina-iv',
    name: 'Imunoglobulina EV — Kawasaki',
    group: 'emergencia',
    routes: ['EV'],
    doseLabel: '2 g/kg',
    maxLabel: 'dose única',
    concLabel: 'conforme apresentação',
    freq: 'infusão única',
    source: 'hub',
    prep: 'Doença de Kawasaki: 2 g/kg em dose única, junto com ácido acetilsalicílico na fase aguda. Velocidade conforme bula e serviço.',
    calc (peso) {
      return { doseText: pedHubFmt(2 * peso, 1) + ' g', volumeText: 'infusão EV única; velocidade conforme bula' };
    }
  },
  {
    id: 'aas-kawasaki',
    name: 'Ácido acetilsalicílico — Kawasaki',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '80–100 mg/kg/dia na fase aguda',
    maxLabel: 'só nesta indicação',
    concLabel: 'comprimido conforme apresentação',
    freq: '6/6 h na fase aguda',
    source: 'hub',
    prep: 'Usar só na doença de Kawasaki, não para febre comum. Fase aguda 80–100 mg/kg/dia 6/6 h. Depois, 3–5 mg/kg/dia.',
    calc (peso) {
      return { doseText: pedHubFmt(80 * peso, 0) + '–' + pedHubFmt(100 * peso, 0) + ' mg/dia', volumeText: 'fase aguda, dividir 6/6 h; depois 3–5 mg/kg/dia' };
    }
  },
  {
    id: 'mupirocina',
    name: 'Mupirocina 2%',
    group: 'sintomatico',
    routes: ['tópico'],
    doseLabel: 'camada fina na lesão',
    maxLabel: '3 vezes ao dia',
    concLabel: 'pomada 2%',
    freq: '8/8 h por 5–7 dias',
    source: 'hub',
    prep: 'Impetigo com poucas lesões e ferida superficial. Não substitui antibiótico se houver celulite extensa ou febre.',
    calc () {
      return { doseText: 'aplicar camada fina', volumeText: '3 vezes ao dia por 5–7 dias' };
    }
  },
  {
    id: 'hidrocortisona-topica',
    name: 'Hidrocortisona tópica 1%',
    group: 'sintomatico',
    routes: ['tópico'],
    doseLabel: 'camada fina na área afetada',
    maxLabel: 'curso curto',
    concLabel: 'creme 1%',
    freq: '1–2 vezes ao dia',
    source: 'hub',
    prep: 'Dermatite atópica leve em área limitada. Evitar face e uso prolongado sem reavaliação. Não é a hidrocortisona venosa da asma.',
    calc () {
      return { doseText: 'aplicar camada fina', volumeText: '1–2 vezes ao dia, curso curto' };
    }
  },
  {
    id: 'penicilina-leptospirose',
    name: 'Penicilina G cristalina — leptospirose',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '50.000–100.000 UI/kg/dia',
    maxLabel: 'não usar a dose de 200.000–400.000 UI/kg da tabela geral',
    concLabel: 'reconstituir o frasco; concentração final varia',
    freq: '4–6 tomadas ao dia',
    source: 'hub',
    prep: 'Leptospirose hospitalar na criança, Ministério da Saúde: 50.000–100.000 UI/kg/dia EV. Esta linha não é a dose usual nem a de meningite.',
    calc (peso) {
      const low = 50000 * peso;
      const high = 100000 * peso;
      return { doseText: pedHubFmt(low, 0) + '–' + pedHubFmt(high, 0) + ' UI/dia', volumeText: 'dividir em 4–6 tomadas; diluir conforme reconstituição' };
    }
  },
  {
    id: 'griseofulvina',
    name: 'Griseofulvina microsize',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '20–25 mg/kg/dia',
    maxLabel: '1.000 mg/dia',
    concLabel: 'suspensão ou comprimido conforme apresentação',
    freq: '1 vez ao dia, com alimento gorduroso',
    source: 'hub',
    prep: 'Tinha do couro cabeludo: 20–25 mg/kg/dia da forma microsize, máx. 1 g/dia, por pelo menos 6 semanas. A forma ultramicrosize é outra dose.',
    calc (peso) {
      const low = Math.min(20 * peso, 1000);
      const high = Math.min(25 * peso, 1000);
      return { doseText: pedHubFmt(low, 0) + '–' + pedHubFmt(high, 0) + ' mg/dia', volumeText: '1 vez ao dia, com alimento gorduroso' };
    }
  },
  {
    id: 'terbinafina',
    name: 'Terbinafina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '10–20 kg: 62,5 mg · 20–40 kg: 125 mg · > 40 kg: 250 mg',
    maxLabel: '250 mg/dia',
    concLabel: 'comprimido 250 mg',
    freq: '1 vez ao dia',
    source: 'hub',
    prep: 'Tinha do couro cabeludo por Trichophyton. Abaixo de 10 kg, confirmar com dermatologia. Tinha de pele costuma ser só tópica.',
    calc (peso) {
      let mg = 250;
      if (peso < 10) return { doseText: 'abaixo de 10 kg: confirmar dose', volumeText: 'comprimido 250 mg' };
      if (peso < 20) mg = 62.5;
      else if (peso <= 40) mg = 125;
      return { doseText: pedHubFmt(mg, 1) + ' mg/dia', volumeText: 'comprimido 250 mg, fracionar conforme a faixa' };
    }
  },
  {
    id: 'ampicilina-neonatal-sepse',
    name: 'Ampicilina — sepse neonatal',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '50 mg/kg/dose · termo: 8/8 h',
    maxLabel: 'não usar a dose de meningite nem a da criança maior',
    concLabel: 'reconstituir conforme bula',
    freq: 'termo 8/8 h · prematuro: intervalo da unidade',
    source: 'hub',
    prep: 'Sepse no termo, inclusive depois da primeira semana: ampicilina 50 mg/kg/dose 8/8 h com gentamicina. Prematuro tem intervalo próprio da unidade. Não é o esquema da criança maior.',
    calc (peso) {
      const mg = 50 * peso;
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: 'termo: 8/8 h; prematuro: intervalo da unidade' };
    }
  },
  {
    id: 'ampicilina-neonatal-meningite',
    name: 'Ampicilina — meningite neonatal',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '≤ 7 dias: 100 mg/kg/dose · 8–28 dias: 75 mg/kg/dose',
    maxLabel: 'cerca de 300 mg/kg/dia',
    concLabel: 'reconstituir conforme bula',
    freq: '≤ 7 dias 8/8 h · 8–28 dias 6/6 h',
    source: 'hub',
    prep: 'Meningite neonatal: dose meningítica de ampicilina, com gentamicina e, se houver gram-negativo, cefotaxima. Não usar a dose de sepse nem a da criança maior.',
    calc (peso) {
      return {
        doseText: '≤ 7 dias ' + pedHubFmt(100 * peso, 0) + ' mg/dose · 8–28 dias ' + pedHubFmt(75 * peso, 0) + ' mg/dose',
        volumeText: '≤ 7 dias 8/8 h · 8–28 dias 6/6 h'
      };
    }
  },
  {
    id: 'gentamicina-neonatal',
    name: 'Gentamicina — neonato a termo',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '4 mg/kg/dose',
    maxLabel: 'nível sérico · prematuro tem outro intervalo',
    concLabel: 'conferir a concentração da ampola',
    freq: '24/24 h no termo',
    source: 'hub',
    prep: 'Termo ≥ 35 semanas: 4 mg/kg/dose 24/24 h. Não usar a dose única de 7 mg/kg da criança maior. Prematuro: esquema da unidade e nível.',
    calc (peso) {
      const mg = 4 * peso;
      return { doseText: pedHubFmt(mg, 1) + ' mg/dose', volumeText: 'termo: 24/24 h; volume conforme a ampola' };
    }
  },
  {
    id: 'cefotaxima-neonatal',
    name: 'Cefotaxima — neonato',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '50 mg/kg/dose',
    maxLabel: 'intervalo muda com a idade',
    concLabel: 'reconstituir conforme bula',
    freq: '≤ 7 dias 12/12 h · 8–28 dias 8/8 h',
    source: 'hub',
    prep: 'Neonato: 50 mg/kg/dose. Até 7 dias, 12/12 h; de 8 a 28 dias, 8/8 h. Preferir cefotaxima à ceftriaxona no neonato.',
    calc (peso) {
      const mg = 50 * peso;
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: '≤ 7 dias 12/12 h · 8–28 dias 8/8 h' };
    }
  },
  {
    id: 'glicose-neonatal',
    name: 'Glicose 10% — hipoglicemia neonatal',
    group: 'emergencia',
    routes: ['EV'],
    doseLabel: '2 mL/kg de G10%',
    maxLabel: 'não usar o bolus de 5 mL/kg da criança maior sem reavaliar',
    concLabel: 'Glicose 10%',
    freq: 'repetir glicemia em 15–30 min',
    source: 'hub',
    prep: 'Hipoglicemia neonatal sintomática: 2 mL/kg de glicose 10% EV e nova glicemia. Depois, infusão conforme o serviço. A linha de 5 mL/kg é da criança maior.',
    calc (peso) {
      return { doseText: pedHubFmt(2 * peso, 1) + ' mL de G10%', volumeText: 'nova glicemia em 15–30 min' };
    }
  },
  {
    id: 'rhz-pediatrico',
    name: 'RHZ pediátrico — tuberculose',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: 'RHZ 75/50/150 mg por faixa de peso',
    maxLabel: 'abaixo de 4 kg: doses separadas',
    concLabel: 'comprimido dispersível',
    freq: '1 vez ao dia, 2 meses na fase intensiva',
    source: 'hub',
    prep: 'Ministério da Saúde, menor de 10 anos e abaixo de 25 kg: 4–7 kg 1 comprimido; 8–11 kg 2; 12–15 kg 3; 16–24 kg 4. Na manutenção, o RH 75/50 mg usa a mesma quantidade de comprimidos. Abaixo de 4 kg: rifampicina 15 mg/kg, isoniazida 10 mg/kg e pirazinamida 35 mg/kg.',
    calc (peso) {
      if (peso < 4) {
        return { doseText: 'R ' + pedHubFmt(15 * peso, 0) + ' mg · H ' + pedHubFmt(10 * peso, 0) + ' mg · Z ' + pedHubFmt(35 * peso, 0) + ' mg/dia', volumeText: 'medicamentos separados, não a dose fixa' };
      }
      let tabs = 0;
      if (peso < 8) tabs = 1;
      else if (peso < 12) tabs = 2;
      else if (peso < 16) tabs = 3;
      else if (peso < 25) tabs = 4;
      if (!tabs) return { doseText: '≥ 25 kg: doses individualizadas ou RHZE do adolescente', volumeText: 'seguir a faixa do Ministério da Saúde' };
      return { doseText: tabs + ' comprimido' + (tabs > 1 ? 's' : '') + ' RHZ/dia', volumeText: 'dispersível 75/50/150 mg, fase intensiva' };
    }
  },
  {
    id: 'cefepima',
    name: 'Cefepima — neutropenia febril',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '50 mg/kg/dose',
    maxLabel: '2.000 mg/dose',
    concLabel: 'reconstituir conforme bula',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Neutropenia febril: 50 mg/kg/dose 8/8 h, máx. 2 g/dose. Dar o antibiótico na primeira hora. Não é a ceftriaxona da pneumonia.',
    calc (peso) {
      const mg = Math.min(50 * peso, 2000);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: 'EV 8/8 h' };
    }
  },
  {
    id: 'piperacilina-tazobactam',
    name: 'Piperacilina-tazobactam',
    group: 'antibiotico',
    routes: ['EV'],
    doseLabel: '100 mg/kg/dose de piperacilina',
    maxLabel: '4.000 mg/dose',
    concLabel: 'reconstituir conforme bula',
    freq: '6/6 h ou 8/8 h',
    source: 'hub',
    prep: 'Neutropenia febril: 100 mg/kg/dose do componente piperacilina, máx. 4 g/dose. Cobre anaeróbio; a cefepima pode precisar de metronidazol se houver mucosite grave.',
    calc (peso) {
      const mg = Math.min(100 * peso, 4000);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose de piperacilina', volumeText: 'EV 6/6–8/8 h' };
    }
  },
  {
    id: 'artesunato',
    name: 'Artesunato — malária grave',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '< 20 kg: 3 mg/kg/dose · ≥ 20 kg: 2,4 mg/kg/dose',
    maxLabel: '0, 12 e 24 h, no mínimo',
    concLabel: 'reconstituir conforme bula',
    freq: '0, 12 e 24 h',
    source: 'hub',
    prep: 'Malária grave, Ministério da Saúde: abaixo de 20 kg, 3 mg/kg/dose; a partir de 20 kg, 2,4 mg/kg/dose, em 0, 12 e 24 h, até aceitar via oral.',
    calc (peso) {
      const mgkg = peso < 20 ? 3 : 2.4;
      return { doseText: pedHubFmt(mgkg * peso, 1) + ' mg/dose', volumeText: 'EV ou IM em 0, 12 e 24 h' };
    }
  },
  {
    id: 'cloroquina',
    name: 'Cloroquina — malária vivax',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: 'dia 1: 10 mg/kg · dias 2 e 3: 7,5 mg/kg',
    maxLabel: 'dose em cloroquina base',
    concLabel: 'comprimido conforme apresentação',
    freq: '1 vez ao dia por 3 dias',
    source: 'hub',
    prep: 'P. vivax, Ministério da Saúde: cloroquina base 10 mg/kg no dia 1 e 7,5 mg/kg nos dias 2 e 3. Converter pela apresentação. Cura radical depende de G6PD.',
    calc (peso) {
      if (peso < 10) {
        return { doseText: 'abaixo de 10 kg: não usar cloroquina', volumeText: 'usar ASMQ ou AL da tabela do guia' };
      }
      return { doseText: 'Dia 1: ' + pedHubFmt(10 * peso, 0) + ' mg · dias 2–3: ' + pedHubFmt(7.5 * peso, 0) + ' mg', volumeText: 'cloroquina base; não usar abaixo de 1 ano' };
    }
  },
  {
    id: 'primaquina',
    name: 'Primaquina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: 'vivax: 0,5 mg/kg/dia · falciparum: 0,5 mg/kg dose única',
    maxLabel: 'não usar abaixo de 6 meses no falciparum',
    concLabel: 'comprimido 5 mg ou 15 mg',
    freq: 'conforme a espécie e o G6PD',
    source: 'hub',
    prep: 'Vivax com G6PD intermediária, ou abaixo de 2 anos e 10 kg: primaquina 0,5 mg/kg/dia por 7 dias. G6PD baixa: primaquina semanal, não este esquema. Falciparum: 0,5 mg/kg em dose única no dia 1. Não usar abaixo de 6 meses nem abaixo de 5 kg.',
    calc (peso) {
      if (peso < 5) return { doseText: 'abaixo de 5 kg: não usar primaquina', volumeText: 'também não usar abaixo de 6 meses' };
      return { doseText: pedHubFmt(0.5 * peso, 1) + ' mg', volumeText: 'frequência conforme a espécie; conferir G6PD no vivax' };
    }
  },
  {
    id: 'dolutegravir',
    name: 'Dolutegravir',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: 'faixa de peso do PCDT',
    maxLabel: '50 mg a partir de 20 kg e 6 anos',
    concLabel: '5 mg dispersível ou 50 mg',
    freq: '1 vez ao dia',
    source: 'hub',
    prep: 'PCDT: 3 a menos de 6 kg, 5 mg; 6 a menos de 10 kg, 10 mg até 6 meses ou 15 mg depois; 10 a menos de 14 kg, 20 mg; 14 a menos de 20 kg, 25 mg; a partir de 20 kg, 30 mg dispersível, ou 50 mg se tiver 6 anos ou mais. Abaixo de 4 semanas ou 3 kg: esquema do recém-nascido.',
    calc (peso) {
      if (peso < 3) return { doseText: 'abaixo de 3 kg: esquema neonatal', volumeText: 'não usar dolutegravir dispersível' };
      if (peso < 6) return { doseText: '5 mg/dia', volumeText: '1 comprimido dispersível de 5 mg' };
      if (peso < 10) return { doseText: '10 mg/dia até 6 meses · 15 mg/dia depois', volumeText: 'comprimido dispersível de 5 mg' };
      if (peso < 14) return { doseText: '20 mg/dia', volumeText: '4 comprimidos dispersíveis de 5 mg' };
      if (peso < 20) return { doseText: '25 mg/dia', volumeText: '5 comprimidos dispersíveis de 5 mg' };
      return { doseText: '30 mg/dia dispersível · 50 mg se ≥ 6 anos', volumeText: '6 comprimidos de 5 mg, ou 1 comprimido de 50 mg' };
    }
  },
  {
    id: 'ceftriaxona-pep',
    name: 'Ceftriaxona — profilaxia IST',
    group: 'antibiotico',
    routes: ['IM'],
    doseLabel: '< 45 kg: 125 mg · ≥ 45 kg: 500 mg',
    maxLabel: 'dose única',
    concLabel: 'reconstituir conforme bula',
    freq: 'dose única',
    source: 'hub',
    prep: 'Profilaxia de gonococo após violência sexual, PCDT: abaixo de 45 kg, ceftriaxona 125 mg IM; a partir de 45 kg, 500 mg IM.',
    calc (peso) {
      const mg = peso < 45 ? 125 : 500;
      return { doseText: mg + ' mg IM', volumeText: 'dose única' };
    }
  },
  {
    id: 'azitromicina-pep',
    name: 'Azitromicina — profilaxia IST',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '< 45 kg: 20 mg/kg · ≥ 45 kg: 1 g',
    maxLabel: '1.000 mg',
    concLabel: '40 mg/mL ou comprimido',
    freq: 'dose única',
    source: 'hub',
    prep: 'Profilaxia de clamídia após violência sexual, PCDT: abaixo de 45 kg, azitromicina 20 mg/kg, máx. 1 g, dose única. Não é o esquema de 5 dias da calculadora.',
    calc (peso) {
      const mg = peso < 45 ? Math.min(20 * peso, 1000) : 1000;
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: 'dose única' };
    }
  },
  {
    id: 'benzatina-pep',
    name: 'Penicilina benzatina — profilaxia sífilis',
    group: 'antibiotico',
    routes: ['IM'],
    doseLabel: '< 45 kg: 50.000 UI/kg',
    maxLabel: '2.400.000 UI',
    concLabel: 'frasco conforme reconstituição',
    freq: 'dose única na profilaxia',
    source: 'hub',
    prep: 'Profilaxia de sífilis após violência sexual, PCDT: abaixo de 45 kg, 50.000 UI/kg IM, máx. 2.400.000 UI. Não usar o corte de 30 kg da faringite.',
    calc (peso) {
      const ui = peso < 45 ? Math.min(50000 * peso, 2400000) : 2400000;
      return { doseText: pedHubFmt(ui, 0) + ' UI IM', volumeText: 'dose única na profilaxia' };
    }
  },
  {
    id: 'midazolam-agitacao',
    name: 'Midazolam — agitação aguda',
    group: 'emergencia',
    routes: ['IM'],
    doseLabel: '0,1 mg/kg IM',
    maxLabel: '5 mg',
    concLabel: '5 mg/mL',
    freq: 'só se a desescalada falhar e houver risco',
    source: 'hub',
    prep: 'Agitação com risco, depois de tentar acalmar sem remédio. 0,1 mg/kg IM, máx. 5 mg. Não é a dose de 0,2 mg/kg da convulsão. Monitorar respiração.',
    calc (peso) {
      const mg = Math.min(0.1 * peso, 5);
      return { doseText: pedHubFmt(mg, 2) + ' mg IM', volumeText: pedHubFmt(mg / 5, 2) + ' mL (5 mg/mL)' };
    }
  },
  {
    id: 'smx-tmp-pcp',
    name: 'Sulfametoxazol + trimetoprima — pneumocistose',
    group: 'antibiotico',
    routes: ['EV', 'VO'],
    doseLabel: '5 mg/kg/dose de trimetoprima',
    maxLabel: '15 mg/kg/dia de trimetoprima nesta linha',
    concLabel: 'suspensão 40 mg TMP/5 mL (8 mg TMP/mL)',
    freq: '8/8 h por 21 dias',
    source: 'hub',
    prep: 'Pneumocistose: 15–20 mg/kg/dia do componente trimetoprima, dividido 6/6 h ou 8/8 h, por 21 dias. Esta linha mostra 5 mg/kg/dose 8/8 h, o piso de 15 mg/kg/dia. Não é a dose de 12/12 h da infecção comum nem a profilaxia.',
    calc (peso) {
      const tmp = 5 * peso;
      return { doseText: pedHubFmt(tmp, 0) + ' mg de TMP/dose', volumeText: pedHubFmt(tmp / 8, 1) + ' mL da suspensão, 8/8 h' };
    }
  },
  {
    id: 'metronidazol-pep',
    name: 'Metronidazol — profilaxia tricomoníase',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '< 45 kg: 15 mg/kg/dia',
    maxLabel: '2.000 mg/dia',
    concLabel: 'suspensão conforme apresentação',
    freq: '8/8 h por 7 dias',
    source: 'hub',
    prep: 'Profilaxia de tricomoníase após violência sexual, PCDT: abaixo de 45 kg, 15 mg/kg/dia divididos 8/8 h por 7 dias, máx. 2 g/dia. Não é a dose de anaeróbio nem a de giárdia.',
    calc (peso) {
      const daily = peso < 45 ? Math.min(15 * peso, 2000) : 2000;
      return { doseText: pedHubFmt(daily / 3, 0) + ' mg/dose', volumeText: pedHubFmt(daily, 0) + ' mg/dia, 8/8 h por 7 dias' };
    }
  },
  {
    id: 'vitamina-a',
    name: 'Vitamina A — sarampo',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: 'Por idade, duas doses: no dia da suspeita e no dia seguinte',
    maxLabel: '200.000 UI por dose a partir de 12 meses',
    concLabel: 'Cápsula 100.000 UI · cápsula 200.000 UI',
    freq: '1 vez no dia da suspeita e 1 vez no dia seguinte',
    source: 'hub',
    prep: 'Ministério da Saúde: abaixo de 6 meses 50.000 UI; de 6 a 11 meses 100.000 UI; a partir de 12 meses 200.000 UI. Nota Técnica 02/2025: não partir cápsula no menor de 6 meses. A dose não é por kg.',
    calc (peso) {
      return { doseText: 'Informe a idade para a dose de vitamina A', volumeText: 'A dose de vitamina A no sarampo é por idade, não por peso.' };
    }
  }
];

function pedExistingProtocolHtml (protocolId) {
  if (typeof PEDIATRIC_PROTOCOLS === 'undefined') return '';
  const found = PEDIATRIC_PROTOCOLS.find(p => p.id === protocolId);
  return found ? found.html : '';
}

function pedPalsHtml () {
  if (typeof EMERGENCY_TOPICS === 'undefined') return '';
  const topic = EMERGENCY_TOPICS.find(t => t.id === 'parada-cardio');
  const proto = topic && (topic.protocols || []).find(p => p.id === 'pals-ped');
  return proto ? proto.html : '';
}

const PED_EMERGENCIES = [
  {
    id: 'pcr-pediatrico',
    icon: '🫀',
    name: 'Parada cardiorrespiratória',
    aliases: ['pcr', 'pals', 'parada pediatrica', 'reanimacao'],
    reuse: 'pcr-pediatrico',
    summary: 'Priorizar ventilação. Adrenalina 0,01 mg/kg · 1º choque 2 J/kg · 2º 4 J/kg.'
  },
  {
    id: 'pals-resumo',
    icon: '👶',
    name: 'PALS — doses rápidas',
    aliases: ['pals', 'epinefrina pediatrica'],
    reuseHtml: 'pals',
    summary: 'Tabela de 10–30 kg já usada no guia de emergência.'
  },
  {
    id: 'bradicardia-ped',
    icon: '🐢',
    name: 'Bradicardia sintomática',
    aliases: ['bradicardia', 'fc baixa crianca'],
    summary: 'Oxigenar e ventilar primeiro. Adrenalina 0,01 mg/kg ou atropina 0,02 mg/kg.',
    html: `
      <p>Bradicardia com má perfusão em criança costuma ser <strong>hipóxia</strong>. Ventilar antes de qualquer fármaco.</p>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">ABC · O₂ 100% · bolsa-válvula-máscara · monitor · acesso IV/IO</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">FC &lt; 60 bpm com má perfusão apesar de oxigenação → <strong>RCP</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Adrenalina 0,01 mg/kg</strong> IV/IO (máx. 1 mg) a cada 3–5 min</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Tônus vagal / BAV / intoxicação colinérgica → <strong>atropina 0,02 mg/kg</strong> (mín. 0,1 mg · máx. 0,5 mg criança)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Marcapasso se bloqueio AV ou falha das medidas · tratar causas (hipóxia, hipotermia, HIC, tóxicos)</span>
      </div>
      <p class="emerg-note">PALS/AHA. Doses por peso na aba Doses / kg e na calculadora Broselow.</p>`
  },
  {
    id: 'choque-ped',
    icon: '🩸',
    name: 'Choque e sepse',
    aliases: ['choque', 'sepse pediatrica', 'choque septico crianca', 'bolus 20 ml'],
    summary: 'Bolus 10–20 mL/kg de cristaloide, reavaliar perfusão. ATB precoce. Glicemia.',
    html: `
      <p>Reconhecer: taquicardia, TEC &gt; 2–3 s, pulsos finos, moteamento, oligúria, alteração do sensório. Hipotensão é sinal <strong>tardio</strong>.</p>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">O₂ · acesso IV/IO · glicemia · monitor</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Cristaloide 10–20 mL/kg</strong> IV/IO · reavaliar após cada bolus (hepatomegalia, estertores, piora respiratória)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Sepse: culturas se não atrasarem · <strong>ATB em até 60 min</strong> · corrigir hipoglicemia e hipocalcemia</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Choque refratário a volume → droga vasoativa (adrenalina 0,1–1 mcg/kg/min) e UTI</span>
      </div>
      <p>Ceftriaxona: a calculadora usa <strong>50 mg/kg/dia</strong> (máx. 2 g). Meningite/sepse grave: muitos serviços usam 100 mg/kg/dia — seguir o protocolo local.</p>
      <p class="emerg-note">PALS: bolus 10–20 mL/kg. Cardiopata / lactente pequeno: preferir 10 mL/kg. Volumes da hidratação na calculadora pediátrica.</p>`
  },
  {
    id: 'anafilaxia-ped',
    icon: '⚠️',
    name: 'Anafilaxia',
    aliases: ['anafilaxia', 'alergia grave', 'adrenalina im'],
    summary: 'Adrenalina IM 0,01 mg/kg (máx. 0,5 mg) na coxa. Não atrasar.',
    html: `
      <p>Anafilaxia = início agudo + pele/mucosa <strong>e</strong> via aérea, respiração ou circulação; ou hipotensão após alérgeno conhecido.</p>
      <ol class="emerg-steps">
        <li><strong>Adrenalina IM 0,01 mg/kg</strong> (1:1.000) na coxa anterolateral · máx. <strong>0,5 mg</strong> (mesmo teto da calculadora) · repetir 5–15 min.</li>
        <li>Decúbito, O₂, acesso, bolus 20 mL/kg se hipotensão.</li>
        <li>Adjuvantes: anti-histamínico e corticoide <em>não</em> substituem adrenalina. Salbutamol se broncoespasmo.</li>
        <li>Observar rebote (reação bifásica).</li>
      </ol>
      <p class="emerg-note">WAO / PALS. Volume IM da 1:1.000 = 0,01 mL/kg. Nunca adrenalina 1:1.000 em bolus IV na anafilaxia de rotina.</p>`
  },
  {
    id: 'estado-mal',
    icon: '⚡',
    name: 'Convulsão e estado de mal',
    aliases: ['convulsao', 'estado de mal', 'epilepsia', 'midazolam', 'fenitoina'],
    summary: 'ABC + glicemia. BZD em 5 min. 2ª linha: fenitoína 20 mg/kg (calculadora).',
    html: `
      <p>Estado de mal: crise ≥ 5 min ou crises sem recuperação. Cronometrar. Glicemia capilar imediata.</p>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Via aérea · O₂ · acesso · glicose se hipoglicemia (G10% 5 mL/kg)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock">0–5 min: <strong>midazolam 0,2 mg/kg IM/bucal/IN</strong> (máx. 10 mg) se sem acesso · EV 0,1 mg/kg se acesso</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Repetir benzodiazepínico 1 vez após 5–10 min · diazepam EV 0,2–0,3 mg/kg ou VR 0,5 mg/kg</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Fenitoína 20 mg/kg EV</strong> lento (calculadora; máx. 1.500 mg) · alternativa fenobarbital 20 mg/kg (máx. 1 g)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Refratário: UTI, via aérea, midazolam contínuo conforme protocolo</span>
      </div>
      <p class="emerg-note">A calculadora já traz midazolam 0,2 mg/kg IM/bucal e fenitoína 20 mg/kg. Preparar ventilação — benzodiazepínico deprime respiração.</p>`
  },
  {
    id: 'asma-grave',
    icon: '😮‍💨',
    name: 'Asma / broncoespasmo grave',
    aliases: ['asma', 'sibilancia', 'broncoespasmo', 'salbutamol'],
    summary: 'O₂, salbutamol repetido, corticoide. Magnésio EV se grave. Adrenalina IM se quase fatal.',
    html: `
      <p>Grave: fala entrecortada, tiragem, SpO₂ baixa, pouca entrada de ar. Silêncio torácico = risco de PCR.</p>
      <ol class="emerg-steps">
        <li>O₂ para SpO₂ ≥ 94%. Monitor.</li>
        <li><strong>Salbutamol</strong> nebulizado 20/20 min: &lt; 15 kg → 2,5 mg; demais 0,15 mg/kg (máx. 5 mg) — mesma regra da calculadora.</li>
        <li>Ipratrópio associado nas primeiras horas se moderada-grave.</li>
        <li>Corticoide: prednisolona VO (calculadora 1 mg/kg, máx. 60 mg) ou hidrocortisona 4 mg/kg EV se não aceitar VO.</li>
        <li>Sem resposta: <strong>sulfato de magnésio 25–50 mg/kg EV</strong> em 20 min (máx. 2 g).</li>
        <li>Quase fatal: adrenalina IM 0,01 mg/kg, ventilação, UTI.</li>
      </ol>
      <p class="emerg-note">GINA / SBP. Evitar sedativo. Rx só se dúvida diagnóstica ou falha.</p>`
  },
  {
    id: 'crupe',
    icon: '🗣️',
    name: 'Crupe (laringite)',
    aliases: ['crupe', 'laringite', 'estridor', 'dexametasona'],
    summary: 'Dexametasona 0,6 mg/kg (máx. 16 mg). Adrenalina nebulizada se estridor em repouso.',
    html: `
      <p>Estridor, tosse ladrante, rouquidão. Agitar a criança piora a obstrução — examinar com calma, no colo.</p>
      <ol class="emerg-steps">
        <li>Todos: <strong>dexametasona 0,6 mg/kg</strong> VO/IM · máx. 16 mg (calculadora).</li>
        <li>Estridor em repouso / tiragem: <strong>adrenalina 1:1.000 nebulizada</strong> 0,5 mL/kg (máx. 5 mL) · observar ≥ 2–3 h pelo rebote.</li>
        <li>O₂ se hipoxemia. Nebulização de SF pode confortar, evidência limitada.</li>
        <li>Falha, toxemia, suspeita de epiglotite/corpo estranho → via aérea avançada, não examinar a orofaringe à força.</li>
      </ol>
      <p class="emerg-note">AAP / SBP. Epiglotite: criança tóxica, sialorreia, posição de tripé — não deitar, não abaixar a língua.</p>`
  },
  {
    id: 'bronquiolite',
    icon: '🌬️',
    name: 'Bronquiolite',
    aliases: ['bronquiolite', 'vsl', 'lactente chiando'],
    reuse: 'bronquiolite',
    summary: 'Suporte, O₂ e hidratação. Score já existente no guia.'
  },
  {
    id: 'hipoglicemia-ped',
    icon: '🍬',
    name: 'Hipoglicemia',
    aliases: ['hipoglicemia', 'glicose', 'dextrose'],
    summary: 'G10% 5 mL/kg (0,5 g/kg), igual à calculadora Broselow. Reavaliar em 15 min.',
    html: `
      <p>Tratar se glicemia baixa com sintomas ou &lt; 50–60 mg/dL no PS (neonato: limiar mais baixo, protocolo da unidade).</p>
      <ol class="emerg-steps">
        <li>Consciente e aceita VO: suco / gel de glicose.</li>
        <li>Rebaixado ou sem VO: <strong>G10% 5 mL/kg</strong> IV/IO (0,5 g/kg) — mesma dose da calculadora.</li>
        <li>Sem acesso: glucagon IM 0,5 mg abaixo de 20 kg, 0,5–1 mg de 20 a 25 kg, e 1 mg a partir de 25 kg.</li>
        <li>Repetir glicemia em 15 min · manutenção com soro glicosado se persistir.</li>
      </ol>
      <p class="emerg-note">G50% puro é hiperosmolar demais no lactente. Diluir: 1 parte G50% + 4 partes AD = G10%.</p>`
  },
  {
    id: 'desidratacao-ped',
    icon: '💧',
    name: 'Desidratação e hidratação',
    aliases: ['desidratacao', 'sro', 'gastroenterite', 'plano b'],
    summary: 'Planos OMS A/B/C e Holliday-Segar já calculados na calculadora pediátrica.',
    html: `
      <p>Classificar: hidratado, desidratação leve/moderada ou grave/choque. Preferir via oral se tolera.</p>
      <ul>
        <li><strong>Plano A</strong> — SRO após perdas, manter dieta.</li>
        <li><strong>Plano B</strong> — 75 mL/kg de SRO em 4 h.</li>
        <li><strong>Plano C</strong> — 30 mL/kg SF 0,9% EV em 1 h, depois manutenção.</li>
        <li>Manutenção: Holliday-Segar (100 / 50 / 20 mL/kg).</li>
      </ul>
      <p>Volumes exatos para o peso: aba <strong>Calculadora</strong> → Hidratação. Ondansetrona 0,15 mg/kg (máx. 8 mg) se vômitos e ≥ 6 meses, conforme calculadora.</p>
      <p class="emerg-note">OMS / Ministério da Saúde. Choque: tratar como choque (bolus), não como plano B.</p>`
  },
  {
    id: 'febre-lactente',
    icon: '🌡️',
    name: 'Febre no lactente jovem',
    aliases: ['febre', 'lactente febril', 'rochester', 'yos'],
    summary: '&lt; 28 dias: investigação completa. 29–60 dias: Rochester/YOS na calculadora.',
    html: `
      <p>Febre sem foco no lactente jovem tem risco de infecção bacteriana grave.</p>
      <ul>
        <li><strong>&lt; 28 dias</strong> — sempre investigar (hemograma, hemocultura, urina, líquor) e internar com ATB empírico.</li>
        <li><strong>29–60 dias</strong> — usar critérios de Rochester; YOS na observação clínica.</li>
        <li><strong>3–36 meses</strong> — YOS + vacinação + estado geral; ITU é foco frequente (jato médio / sondagem).</li>
      </ul>
      <p>Abra o score em <strong>Scores e Broselow</strong> (Rochester &amp; YOS) ou em Calculadoras essenciais → Pediatria.</p>
      <p class="emerg-note">Não usar só a altura da febre para decidir. Toxemia = sepse até prova em contrário.</p>`
  },
  {
    id: 'via-aerea-ped',
    icon: '🫁',
    name: 'Via aérea e SRI pediátrica',
    aliases: ['intubacao', 'sri', 'iot pediatrica', 'cetamina', 'rocuronio'],
    summary: 'Pré-oxigenar. Cetamina 1–2 mg/kg. Tubo ≈ (idade/4)+4. Lâmina reta no lactente.',
    html: `
      <p>Criança dessatura rápido. Bolsa-válvula-máscara bem feita evita a maioria das IOT de emergência.</p>
      <ul>
        <li>Tubo com cuff: em geral <strong>(idade/4) + 3,5</strong>; sem cuff <strong>(idade/4) + 4</strong>. Ter 0,5 abaixo e acima.</li>
        <li>Lâmina reta (Miller) no lactente. Coxim sob o tronco se occipício grande.</li>
        <li>Indução usual: <strong>cetamina 1–2 mg/kg EV</strong> (máx. 100 mg) se choque/asma; midazolam 0,1 mg/kg se estável.</li>
        <li>Bloqueio: <strong>rocurônio 1–1,2 mg/kg</strong> ou succinilcolina 1–2 mg/kg (máx. 150 mg) se sem contraindicação.</li>
        <li>Atropina 0,02 mg/kg (mín. 0,1 mg) pode ser considerada no lactente pequeno — protocolo local.</li>
      </ul>
      <p>A sequência rápida pediátrica usa as doses por kg desta aba. Depois da intubação, manter sedação e analgesia também pelas doses por kg desta aba.</p>
      <p class="emerg-note">Confirmar posição com capnografia. Hipotensão pós-IOT: bolus e revisar sedativo.</p>`
  },
  {
    id: 'tce-pecarn',
    icon: '🧠',
    name: 'TCE — PECARN',
    aliases: ['tce', 'pecarn', 'trauma craniano pediatrico'],
    summary: 'Regra PECARN já está no guia de trauma. Encaminha para o protocolo existente.',
    html: `
      <p>TCE leve (GCS 14–15): a regra PECARN reduz TC desnecessária. O protocolo completo já existe no guia de emergência.</p>
      <p><button type="button" class="btn" data-ped-open-emerg="trauma" data-ped-open-protocol="pecarn-tce">Abrir PECARN no guia de emergência</button></p>
      <p class="emerg-note">Não duplicamos a regra aqui para evitar divergência de critérios.</p>`
  },
  {
    id: 'broselow-doses',
    icon: '🎨',
    name: 'Broselow — doses rápidas',
    aliases: ['broselow', 'fita', 'cores'],
    reuse: 'broselow-doses',
    summary: 'Faixas de cor 3–36 kg com as mesmas doses da calculadora.'
  }
];

const PED_CONDITIONS = [
  {
    id: 'alergia-urticaria',
    icon: '🤧',
    name: 'Alergia e urticária',
    aliases: ['alergia', 'urticaria', 'prurido alergico', 'angioedema', 'manchas'],
    summary: 'Anti-histamínico por peso. Se via aérea, respiração ou choque, tratar como anafilaxia.',
    psId: 'alergia-anafilaxia',
    doses: ['loratadina', 'desloratadina', 'dexclorfeniramina', 'hidroxizina', 'prednisolona', 'adrenalina-anafilaxia'],
    steps: [
      'Urticária isolada, sem dispneia, estridor, vômitos repetidos ou hipotensão: anti-histamínico e observar.',
      'Preferir loratadina ou desloratadina se a sedação atrapalha. Dexclorfeniramina e hidroxizina sedam.',
      'Na criança: loratadina 5 mg se menos de 30 kg e 10 mg se 30 kg ou mais; dexclorfeniramina 0,05 mg/kg, máx. 2 mg; hidroxizina 0,5 mg/kg, máx. 25 mg.',
      'Angioedema de língua, estridor, sibilância ou hipotensão: adrenalina IM e fluxo de anafilaxia. Anti-histamínico não substitui adrenalina.'
    ],
    note: 'O protocolo de alergia e anafilaxia já existe no Pronto-socorro. As doses pediátricas ficam na aba Doses / kg.'
  },
  {
    id: 'anafilaxia-doenca',
    icon: '⚠️',
    name: 'Anafilaxia',
    aliases: ['anafilaxia', 'choque anafilatico', 'alergia grave'],
    summary: 'Adrenalina IM 0,01 mg/kg na coxa. Não atrasar para dar anti-histamínico.',
    psId: 'alergia-anafilaxia',
    emergencyId: 'anafilaxia-ped',
    doses: ['adrenalina-anafilaxia', 'dexclorfeniramina', 'hidrocortisona'],
    steps: [
      'Seguir o fluxo de anafilaxia da aba Emergências: adrenalina IM 0,01 mg/kg, máx. 0,5 mg, repetir 5–15 min.',
      'Decúbito, oxigênio, acesso e bolus 20 mL/kg se hipotensão.',
      'Adjuvante só depois da adrenalina: dexclorfeniramina 0,05 mg/kg, máx. 2 mg. Hidrocortisona se o serviço usar corticoide.',
      'Observar rebote. Alta só com orientação de retorno e, se indicado, plano de adrenalina.'
    ],
    note: 'O passo a passo completo está na emergência pediátrica e no protocolo de anafilaxia do guia. Não duplicamos o fluxo.'
  },
  {
    id: 'otite-media',
    icon: '👂',
    name: 'Otite média aguda',
    aliases: ['otite', 'otalgia', 'ouvido', 'oma'],
    summary: 'Analgesia sempre. Antibiótico se < 6 meses, otorreia, bilateral, febre alta ou falha da observação.',
    psId: 'otite-media',
    doses: ['dipirona', 'ibuprofeno', 'paracetamol', 'amoxicilina', 'amox-clav', 'cefuroxima', 'azitromicina', 'ceftriaxona-grave'],
    steps: [
      'Otoscopia: abaulamento e mobilidade reduzida. Analgesia com dipirona, paracetamol ou ibuprofeno (≥ 6 meses).',
      'Observação 48–72 h sem antibiótico pode caber em OMA leve acima de 2 anos, com analgesia e retorno. O critério completo está no PS.',
      'Antibiótico indicado: amoxicilina 50 mg/kg/dia 8/8 h, máx. 3 g/dia — igual à calculadora e ao PS. Falha ou antibiótico recente: amoxicilina-clavulanato.',
      'Alergia sem anafilaxia: cefuroxima 30 mg/kg/dia 12/12 h, o mesmo que 15 mg/kg/dose. Anafilaxia a penicilina: azitromicina, dia 1 e dias 2–5.',
      'Mastoidite, toxemia ou complicação: ceftriaxona e avaliação com otorrino.'
    ],
    note: 'Reutiliza o protocolo de otite média do Pronto-socorro. A dose da criança é a dose por kg desta ficha.'
  },
  {
    id: 'otite-externa',
    icon: '👂',
    name: 'Otite externa',
    aliases: ['otite externa', 'ouvido de nadador', 'conduto'],
    summary: 'Dor à tração do pavilhão. Gotas se o tímpano estiver íntegro. Antibiótico oral só se celulite.',
    psId: 'otite-externa',
    doses: ['dipirona', 'ibuprofeno', 'amox-clav'],
    steps: [
      'Dor intensa à manipulação do pavilhão ou do trago, conduto edemaciado. Diferenciar de otite média.',
      'Limpeza e gotas tópicas conforme o PS, só depois de excluir perfuração se a gota tiver aminoglicosídeo.',
      'Analgesia por peso. Edema que impede a gota: mecha, se o serviço faz.',
      'Celulite periauricular, febre ou imunossupressão: amoxicilina-clavulanato 45 mg/kg/dia do componente amoxicilina, a mesma regra da calculadora.'
    ],
    note: 'Conduta e gotas estão no protocolo de otite externa do Pronto-socorro.'
  },
  {
    id: 'escabiose',
    icon: '🪲',
    name: 'Escabiose',
    aliases: ['escabiose', 'sarna', 'coceira noturna'],
    summary: 'Permetrina 5% do pescoço aos pés. Tratar contactantes. Ivermectina só se ≥ 15 kg e falha ou forma crostosa.',
    psId: 'escabiose',
    doses: ['permetrina', 'ivermectina', 'hidroxizina', 'dexclorfeniramina'],
    steps: [
      'Prurido noturno, espaços interdigitais, punhos, axilas e região genital. No lactente, incluir couro cabeludo e face, sem olhos e boca.',
      '1ª linha do PS: permetrina 5%, 8–12 h, repetir em 7 dias. Não é dose por kg.',
      'Menor de 15 kg ou falha da permetrina: enxofre 6–10% conforme o PS. Ivermectina 200 mcg/kg só com peso ≥ 15 kg.',
      'Prurido na criança: hidroxizina 0,5 mg/kg, máx. 25 mg, ou dexclorfeniramina 0,05 mg/kg, máx. 2 mg.',
      'Tratar contactantes no mesmo dia, mesmo sem coceira. Lavar roupa e roupa de cama. A coceira pode durar 2–4 semanas.'
    ],
    note: 'O texto completo de escabiose já está no Pronto-socorro, inclusive a contraindicação de ivermectina abaixo de 15 kg.'
  },
  {
    id: 'pediculose',
    icon: '🪲',
    name: 'Pediculose',
    aliases: ['piolho', 'pediculose', 'lendea'],
    summary: 'Permetrina 1% no couro cabeludo. Repetir. Ivermectina oral só se ≥ 15 kg e falha.',
    psId: 'pediculose',
    doses: ['ivermectina', 'hidroxizina'],
    steps: [
      'Prurido occipital e lêndeas aderidas ao fio. Diferenciar de caspa.',
      '1ª linha do PS: permetrina loção 1% no cabelo seco, 10 min, repetir em 7–10 dias. A permetrina 5% da escabiose não é a apresentação da pediculose.',
      'Falha: ivermectina 200 mcg/kg, somente se ≥ 15 kg, como no PS.',
      'Pentear lêndeas e examinar contactantes. Não precisa afastar da escola só por lêndeas mortas, conforme orientação local.'
    ],
    note: 'Reutiliza o protocolo de pediculose do Pronto-socorro.'
  },
  {
    id: 'impetigo',
    icon: '🦠',
    name: 'Impetigo',
    aliases: ['impetigo', 'crosta melicerica', 'piodermite'],
    summary: 'Poucas lesões: mupirocina. Extenso ou bolhoso: cefalexina por peso.',
    psId: 'impetigo',
    doses: ['mupirocina', 'cefalexina', 'amox-clav', 'clindamicina', 'smx-tmp'],
    steps: [
      'Crostas melicéricas ou bolhas. Comum na infância. Higiene e remoção suave das crostas.',
      'Até cerca de 3 lesões: mupirocina 2% 3×/dia por 5–7 dias, como no PS.',
      'Forma extensa ou bolhosa: cefalexina 50 mg/kg/dia, máx. 3 g/dia, a mesma regra da calculadora.',
      'Anafilaxia a penicilina: clindamicina por peso. Suspeita de MRSA: sulfametoxazol-trimetoprima pelo componente trimetoprima.',
      'Urina escura ou edema depois do quadro: pensar em glomerulonefrite e reavaliar.'
    ],
    note: 'Critérios e isolamento estão no protocolo de impetigo do Pronto-socorro.'
  },
  {
    id: 'faringoamigdalite',
    icon: '🦠',
    name: 'Faringoamigdalite',
    aliases: ['amigdalite', 'faringite', 'dor de garganta', 'odinofagia'],
    summary: 'A maioria é viral. Se estreptococo: amoxicilina ou penicilina benzatina. Completar 10 dias se oral.',
    psId: 'amigdalite-bacteriana',
    doses: ['amoxicilina', 'benzilpenicilina-benzatina', 'azitromicina', 'clindamicina', 'dipirona', 'paracetamol', 'ibuprofeno'],
    steps: [
      'Coriza, tosse e conjuntivite falam a favor de vírus. Exsudato, adenopatia e ausência de tosse aumentam a chance de estreptococo. Teste rápido ou cultura quando disponível.',
      'Analgesia por peso. Evitar ácido acetilsalicílico.',
      'Se tratar: amoxicilina 50 mg/kg/dia por 10 dias, máx. 3 g/dia, o mesmo teto da calculadora e da otite.',
      'Adesão duvidosa: penicilina benzatina IM dose única. Até 30 kg, inclusive, 600.000 UI; acima de 30 kg, 1.200.000 UI. Observar 30 min.',
      'Alergia: azitromicina ou clindamicina por peso. Trismo, voz abafada ou abaulamento: abscesso, não é só amigdalite.'
    ],
    note: 'O protocolo de amigdalite do Pronto-socorro orienta teste, complicação e duração. Amoxicilina e benzatina seguem a calculadora e o corte ANVISA de 30 kg.'
  },
  {
    id: 'sinusite',
    icon: '🤧',
    name: 'Sinusite aguda',
    aliases: ['sinusite', 'rinossinusite'],
    summary: 'Na criança, a maioria dos resfriados não é sinusite bacteriana. Antibiótico se quadro persistente, grave ou que piora.',
    psId: 'sinusite-aguda',
    doses: ['amoxicilina', 'amox-clav', 'cefuroxima', 'dipirona', 'ibuprofeno'],
    steps: [
      'Resfriado com coriza e tosse por menos de 10 dias, melhorando: sintomático, sem antibiótico.',
      'Suspeitar de bacteriana se sintomas ≥ 10 dias sem melhora, febre alta com secreção purulenta por 3–4 dias, ou piora depois de uma melhora inicial.',
      'Quando indicar antibiótico: amoxicilina ou amoxicilina-clavulanato por peso. Alergia sem anafilaxia: cefuroxima.',
      'Edema periorbitário, prostração, cefaleia intensa ou alteração visual: complicação, não tratar só como sinusite ambulatorial.'
    ],
    note: 'O protocolo de sinusite do Pronto-socorro orienta a investigação. Na criança, amoxicilina segue a calculadora: 50 mg/kg/dia, máx. 3 g/dia.'
  },
  {
    id: 'pneumonia',
    icon: '🫁',
    name: 'Pneumonia comunitária',
    aliases: ['pneumonia', 'pac', 'taquipneia febre'],
    summary: 'Taquipneia, febre e tiragem. Amoxicilina se ambulatorial e capaz de via oral. CURB-65 não vale na criança.',
    psId: 'pneumonia-comunitaria',
    doses: ['amoxicilina', 'azitromicina', 'ceftriaxona-grave', 'salbutamol', 'paracetamol', 'dipirona'],
    steps: [
      'Contar a frequência respiratória e ver tiragem, gemido, batimento de asa nasal e saturação. A gravidade na criança sai do exame, da saturação e da idade.',
      'Ambiente: criança toxemiada, hipoxêmica, que não aceita líquido ou com idade muito baixa precisa de internação e avaliação de sepse.',
      'Ambulatorial típica, via oral ok: amoxicilina 50 mg/kg/dia, máx. 3 g/dia, a mesma da calculadora. Macrolídeo se suspeita de atípico, sobretudo no escolar.',
      'Grave ou sem via oral: ceftriaxona. A calculadora usa 50 mg/kg/dia; pneumonia grave e meningite podem pedir 100 mg/kg/dia — seguir o serviço.',
      'Sibilância associada: ver asma. Lactente chiando no primeiro episódio: ver bronquiolite, que não se trata como pneumonia de rotina.'
    ],
    note: 'Na criança, amoxicilina 50 mg/kg/dia e ceftriaxona pela tabela de doses. O protocolo de pneumonia do Pronto-socorro fica para a investigação.'
  },
  {
    id: 'asma-crise',
    icon: '😮‍💨',
    name: 'Asma e broncoespasmo',
    aliases: ['asma', 'sibilancia', 'broncoespasmo', 'chiado'],
    summary: 'Salbutamol repetido, ipratrópio se moderada-grave, corticoide. O fluxo grave está nas emergências.',
    psId: 'asma-broncoespasmo',
    emergencyId: 'asma-grave',
    doses: ['salbutamol', 'ipratropio', 'prednisolona', 'prednisona', 'hidrocortisona', 'sulfato-mg'],
    steps: [
      'Classificar fala, tiragem, saturação e entrada de ar. Silêncio torácico é risco de parada.',
      'Salbutamol: abaixo de 15 kg, 2,5 mg; demais, 0,15 mg/kg, máx. 5 mg — mesma regra da calculadora.',
      'Moderada ou grave: associar ipratrópio nas primeiras doses.',
      'Corticoide: prednisolona 1 mg/kg, máx. 60 mg, igual à calculadora. Prednisona comprimido usa a mesma dose em mg. Se não aceitar via oral, hidrocortisona.',
      'Sem resposta: o fluxo de asma grave inclui sulfato de magnésio 25–50 mg/kg, máx. 2 g.'
    ],
    note: 'Reutiliza a emergência de asma e o protocolo de asma do Pronto-socorro.'
  },
  {
    id: 'bronquiolite-doenca',
    icon: '🌬️',
    name: 'Bronquiolite',
    aliases: ['bronquiolite', 'lactente chiando', 'vsl'],
    summary: 'Suporte, oxigênio e hidratação. Não é asma e não se trata de rotina com antibiótico.',
    emergencyId: 'bronquiolite',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Lactente com coriza, tosse e sibilância ou crepitação, em geral no primeiro episódio.',
      'O score e a conduta já estão no guia, reutilizados na emergência de bronquiolite.',
      'Oxigênio e hidratação conforme o score. Não usar antibiótico só pelo chiado.',
      'Apneia, exaustão ou saturação baixa: emergência, não alta.'
    ],
    note: 'O protocolo de bronquiolite já publicado é a fonte. Esta ficha só encaminha.'
  },
  {
    id: 'crupe-doenca',
    icon: '🗣️',
    name: 'Crupe',
    aliases: ['crupe', 'laringite', 'estridor', 'tosse ladrante'],
    summary: 'Dexametasona para todos. Adrenalina nebulizada se estridor em repouso.',
    emergencyId: 'crupe',
    doses: ['dexametasona', 'adrenalina-nebulizada'],
    steps: [
      'Tosse ladrante, rouquidão e estridor. Examinar com a criança no colo.',
      'Dexametasona 0,6 mg/kg, máx. 16 mg, igual à calculadora.',
      'Estridor em repouso: adrenalina 1:1.000 nebulizada 0,5 mL/kg, máx. 5 mL, e observar rebote.',
      'Toxemia, sialorreia ou posição de tripé: pensar em epiglotite e não examinar a orofaringe à força.'
    ],
    note: 'O passo a passo está na emergência de crupe.'
  },
  {
    id: 'itu',
    icon: '💧',
    name: 'Infecção urinária',
    aliases: ['itu', 'cistite', 'infeccao urinaria', 'disuria'],
    summary: 'Na criança, febre sem foco pode ser ITU. Colher urina antes do antibiótico quando possível.',
    psId: 'cistite-itu-baixa',
    doses: ['nitrofurantoina', 'cefalexina', 'smx-tmp', 'amox-clav', 'ceftriaxona-grave'],
    steps: [
      'Lactente e pré-escolar: febre, irritabilidade ou vômitos, muitas vezes sem queixa urinária. Escolar: disúria e polaciúria.',
      'Urina por jato médio se já controla esfíncter; sondagem ou punção se não controla. Não atrasar antibiótico na criança toxemiada.',
      'ITU baixa em criança maior, sem febre: nitrofurantoína 1,5 mg/kg/dose 6/6 h, máx. 100 mg, se a função renal permitir, ou cefalexina por peso. Pielonefrite: ver a ficha de ITU alta.',
      'Menor de 2–3 meses com ITU febril: investigar e internar conforme o protocolo local. Febre no lactente jovem está na emergência correspondente.'
    ],
    note: 'Reutiliza o alerta de excluir pielonefrite. A dose da criança é a dose por kg desta ficha.'
  },
  {
    id: 'pielonefrite',
    icon: '💧',
    name: 'Pielonefrite',
    aliases: ['pielonefrite', 'itu alta', 'itu febril'],
    summary: 'Febre, dor lombar ou toxemia. Ceftriaxona se não aceita via oral. Nitrofurantoína não trata ITU alta.',
    psId: 'pielonefrite',
    doses: ['ceftriaxona-grave', 'cefalexina', 'amox-clav', 'gentamicina'],
    steps: [
      'Febre, dor lombar, vômitos ou queda do estado geral. Na criança pequena, ITU febril já é tratada como ITU alta até prova em contrário.',
      'Hemocultura e urina antes do antibiótico se isso não atrasar o tratamento na criança grave.',
      'Sem via oral, toxemia ou idade baixa: ceftriaxona. Ajustar depois da cultura.',
      'Nitrofurantoína não alcança o rim. Gentamicina só com função renal e nível, e não como esquema de recém-nascido desta tabela.',
      'Má formação, ITU de repetição ou falha em 48 h: imagem e seguimento.'
    ],
    note: 'O protocolo de pielonefrite do Pronto-socorro traz a investigação. Na criança, ceftriaxona segue a tabela de doses.'
  },
  {
    id: 'diarreia',
    icon: '🚽',
    name: 'Diarreia e gastroenterite',
    aliases: ['diarreia', 'gastroenterite', 'sro'],
    summary: 'Soro de reidratação e zinco. Antibiótico não é rotina. Classificar desidratação.',
    psId: 'diarreia-gastroenterite',
    emergencyId: 'desidratacao-ped',
    doses: ['zinco', 'ondansetrona'],
    steps: [
      'Classificar hidratação. Plano A, B ou C e os volumes estão na emergência de desidratação e na calculadora.',
      'Soro de reidratação oral é o tratamento. Manter alimentação.',
      'Zinco: 10 mg/dia até 6 meses e 20 mg/dia de 6 meses a 5 anos, por 10–14 dias, junto com o soro.',
      'Ondansetrona se vômitos e idade compatível com a calculadora, para facilitar a via oral.',
      'Antibiótico só em disenteria grave ou indicação específica, com dose pediátrica. Evitar loperamida, sobretudo abaixo de 2 anos.'
    ],
    note: 'Hidratação reutiliza o fluxo pediátrico e a calculadora. Zinco e soro são o tratamento da criança.'
  },
  {
    id: 'vomitos',
    icon: '🤢',
    name: 'Vômitos agudos',
    aliases: ['vomito', 'nausea', 'êmese'],
    summary: 'Procurar desidratação, abdome cirúrgico e hipertensão intracraniana. Ondansetrona se indicada.',
    psId: 'vomitos-agudos',
    emergencyId: 'desidratacao-ped',
    doses: ['ondansetrona', 'bromoprida', 'metoclopramida', 'dimenidrinato'],
    steps: [
      'Vômito em jato, cefaleia, fontanela, trauma, dor abdominal localizada ou bile: não tratar só como gastroenterite.',
      'Se gastroenterite e desidratação leve: pequenos volumes de soro e reavaliar.',
      'Ondansetrona 0,15 mg/kg, máx. 8 mg, é a opção da calculadora a partir de 6 meses.',
      'Bromoprida é contraindicada abaixo de 1 ano e pode causar reação extrapiramidal. Metoclopramida também pede cautela na criança.',
      'Sem aceitar líquido ou com sinais de choque: acesso e plano de hidratação, não só antiemético.'
    ],
    note: 'O protocolo de vômitos do Pronto-socorro ajuda no diagnóstico diferencial. O antiemético da criança é a dose por kg.'
  },
  {
    id: 'constipacao',
    icon: '🔄',
    name: 'Constipação',
    aliases: ['constipacao', 'intestino preso', 'fecaloma'],
    summary: 'Excluir abdome agudo. Desimpactar se fecaloma e orientar manutenção. Não é quadro de antibiótico.',
    psId: 'constipacao',
    doses: ['macrogol', 'lactulose', 'escopolamina'],
    steps: [
      'Dor abdominal, fezes endurecidas e escape. Examinar o abdome: defesa, massa ou distensão importante pedem outra hipótese.',
      'Sinais de alarme: vômitos biliosos, sangue, atraso de eliminação de mecônio, déficit neurológico ou falha de crescimento.',
      'Fecaloma: desimpactação com macrogol 1–1,5 g/kg/dia por até 6 dias. Depois, manutenção 0,4–0,8 g/kg/dia.',
      'Sem macrogol: lactulose 1–3 mL/kg/dia, máx. 60 mL/dia. Escopolamina só se cólica, e não trata a constipação.'
    ],
    note: 'Reutiliza o protocolo de constipação do Pronto-socorro. O laxante da criança segue a apresentação pediátrica e o peso.'
  },
  {
    id: 'parasitoses',
    icon: '🪱',
    name: 'Parasitoses intestinais',
    aliases: ['parasitose', 'giardia', 'oxiuro', 'verme', 'ascaris', 'ameba'],
    summary: 'Tratar pelo agente. Albendazol, mebendazol, metronidazol ou secnidazol conforme o parasita.',
    psId: 'parasitoses-intestinais',
    doses: ['albendazol', 'mebendazol', 'metronidazol', 'secnidazol'],
    steps: [
      'Oxiúro: prurido anal noturno. Helminto comum: albendazol em dose única; mebendazol é alternativa. Repetir oxiúro em 14 dias.',
      'Giardíase: metronidazol 15 mg/kg/dia dividido 8/8 h por 5 dias. Na tabela, essa linha aparece separada da dose de anaeróbio e da amebíase.',
      'Secnidazol 30 mg/kg em dose única é alternativa prática para giárdia, se a apresentação pediátrica estiver disponível.',
      'Amebíase intestinal na criança: metronidazol 35–50 mg/kg/dia dividido 8/8 h por 7–10 dias, máx. 750 mg/dose. Depois, amebicida luminal conforme o serviço.',
      'Diarreia com desidratação: primeiro hidratar. Contactantes em parasitose contagiosa.'
    ],
    note: 'Reutiliza o protocolo de parasitoses do Pronto-socorro. A dose da criança está na aba Doses / kg.'
  },
  {
    id: 'candidiase-oral',
    icon: '🔬',
    name: 'Candidíase oral',
    aliases: ['sapinho', 'candidiase', 'moniliase'],
    summary: 'Placas brancas que não saem à raspagem leve. Nistatina por faixa etária.',
    psId: 'candidiase',
    doses: ['nistatina'],
    steps: [
      'Placas brancas na mucosa, comuns após antibiótico ou em lactente. Diferenciar de resto de leite, que sai com facilidade.',
      'Nistatina 100.000 UI/mL: cerca de 1 mL no recém-nascido, 2 mL no lactente e 4–6 mL na criança maior, 4×/dia. Pincelar e manter alguns dias depois de sumir a placa.',
      '4–6 mL é o volume da criança maior que já consegue manter o líquido na boca.',
      'Recusa alimentar, lesão extensa ou imunossupressão: reavaliar. Candidíase vaginal e fluconazol do PS são outros contextos.'
    ],
    note: 'Reutiliza o protocolo de candidíase do Pronto-socorro apenas para a forma oral da criança.'
  },
  {
    id: 'conjuntivite',
    icon: '👁️',
    name: 'Conjuntivite',
    aliases: ['conjuntivite', 'olho vermelho', 'secrecao ocular'],
    summary: 'Secreção, prurido ou hiperemia. Dor intensa, fotofobia ou baixa visual não é conjuntivite simples.',
    psId: 'conjuntivite',
    doses: ['loratadina'],
    steps: [
      'Viral: aquosa, muitas vezes com resfriado. Bacteriana: secreção purulenta. Alérgica: prurido e os dois olhos.',
      'Higiene, compressa e lavagem. Colírio conforme o protocolo do PS, se o serviço indicar.',
      'Alérgica com rinite: loratadina 5 mg se menos de 30 kg e 10 mg se 30 kg ou mais, a partir de 2 anos.',
      'Recém-nascido com secreção: oftalmia neonatal, avaliação imediata. Dor, fotofobia, trauma ou lente de contato: não tratar como conjuntivite comum.'
    ],
    note: 'O protocolo de conjuntivite do Pronto-socorro diferencia as formas. O anti-histamínico da criança é a dose por peso.'
  },
  {
    id: 'rinite',
    icon: '🤧',
    name: 'Rinite alérgica',
    aliases: ['rinite', 'espirro', 'coriza alergica'],
    summary: 'Lavagem nasal e anti-histamínico por peso. Corticoide nasal se moderada.',
    psId: 'rinite-alergica',
    doses: ['loratadina', 'desloratadina'],
    steps: [
      'Espirros em salva, prurido e coriza clara, sem febre. Lavagem com soro fisiológico.',
      'Loratadina: 5 mg se menos de 30 kg e 10 mg se 30 kg ou mais, a partir de 2 anos. Desloratadina pela faixa etária da tabela.',
      'Moderada ou persistente: corticoide nasal, como no protocolo do PS, respeitando a idade da apresentação.',
      'Febre, dor facial persistente ou secreção unilateral fétida: rever o diagnóstico.'
    ],
    note: 'Reutiliza o protocolo de rinite do Pronto-socorro.'
  },
  {
    id: 'gripe-resfriado',
    icon: '🤧',
    name: 'Gripe e resfriado',
    aliases: ['gripe', 'resfriado', 'influenza', 'iv as'],
    summary: 'Sintomático e hidratação. Oseltamivir se influenza e critério. Evitar ácido acetilsalicílico.',
    psId: 'gripe-influenza',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno', 'oseltamivir'],
    steps: [
      'Resfriado: coriza e tosse, febre baixa ou ausente. Gripe: febre, mialgia e prostração mais intensas.',
      'Antitérmico por peso. Ibuprofeno só a partir de 6 meses. Não usar ácido acetilsalicílico.',
      'Oseltamivir se influenza suspeita ou confirmada e início precoce, ou doença grave. A partir de 12 meses: até 15 kg, 30 mg; acima de 15 kg até 23 kg, 45 mg; acima de 23 kg até 40 kg, 60 mg; acima de 40 kg, 75 mg. De 1 a 8 meses: 3 mg/kg. De 9 a 11 meses: 3,5 mg/kg.',
      'Dispneia, saturação baixa, recusa de líquidos ou piora depois de melhora: reavaliar pneumonia e desidratação.'
    ],
    note: 'Reutiliza o protocolo de gripe do Pronto-socorro. Oseltamivir 75 mg só entra acima de 40 kg.'
  },
  {
    id: 'dengue',
    icon: '🦟',
    name: 'Dengue',
    aliases: ['dengue', 'dor no corpo', 'prova do laco', 'manchas'],
    summary: 'Hidratação e classificação. Evitar ibuprofeno e ácido acetilsalicílico. Criança descompensa rápido.',
    psId: 'dengue',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Febre, dor no corpo e, às vezes, exantema. Classificar grupo e sinais de alarme como no protocolo de dengue.',
      'Hidratação oral ou venosa conforme o grupo. Reavaliar hematócrito e plaquetas quando o protocolo pedir.',
      'Antitérmico: paracetamol ou dipirona por peso. Não usar ibuprofeno nem ácido acetilsalicílico.',
      'Dor abdominal, vômitos persistentes, sangramento, letargia ou extremidades frias: alarme, não alta.'
    ],
    note: 'A classificação A–D já está no Pronto-socorro. Não duplicamos o fluxograma.'
  },
  {
    id: 'febre-sem-foco',
    icon: '🌡️',
    name: 'Febre sem foco',
    aliases: ['febre', 'lactente febril', 'febre sem foco'],
    summary: 'Idade muda a conduta. Lactente jovem segue a emergência de febre. Criança maior: procurar foco.',
    emergencyId: 'febre-lactente',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno', 'ceftriaxona-grave'],
    steps: [
      'Antitérmico melhora o conforto e não define gravidade. Estado geral, perfusão e hidratação pesam mais que o número da febre.',
      'Menor de 28 dias: investigação completa e internação, como na emergência de febre no lactente.',
      '29–60 dias: critérios de Rochester e observação, já disponíveis na calculadora.',
      '3–36 meses: exame completo, vacinação e urina. Toxemia é sepse até prova em contrário.',
      'Criança maior, bom estado geral e foco viral: sintomático e retorno. Sem foco e toxemiada: tratar como infecção grave.'
    ],
    note: 'O fluxo de febre no lactente e os scores Rochester e YOS já existem no MedHub.'
  },
  {
    id: 'varicela',
    icon: '🫧',
    name: 'Varicela',
    aliases: ['varicela', 'catapora', 'vesicula', 'manchas'],
    summary: 'Vesículas em vários estágios. Aciclovir se risco ou início precoce. Isolamento.',
    doses: ['aciclovir', 'paracetamol', 'hidroxizina', 'loratadina'],
    steps: [
      'Febre e vesículas que surgem em surtos, inclusive no couro cabeludo. Contágio alto.',
      'Criança hígida e quadro leve: sintomático, higiene e isolamento até crostas.',
      'Aciclovir oral se imunossupressão, adolescente, doença cutânea extensa ou início nas primeiras 24 h, conforme o serviço. Dose 20 mg/kg, máx. 800 mg.',
      'Evitar ibuprofeno na varicela, pelo risco de infecção de pele. Não usar ácido acetilsalicílico.',
      'Dispneia, cefaleia intensa, lesão hemorrágica ou toxemia: complicação, avaliar internação e aciclovir venoso.'
    ],
    note: 'A ficha adulta de varicela está no Pronto-socorro. Herpes-zóster é outro protocolo e não substitui esta orientação.'
  },
  {
    id: 'mononucleose',
    icon: '🦠',
    name: 'Mononucleose',
    aliases: ['mononucleose', 'ebv', 'amigdalite prolongada'],
    summary: 'Faringite, adenopatia e fadiga. Evitar amoxicilina pelo exantema. Cuidado com o baço.',
    psId: 'mononucleose',
    doses: ['paracetamol', 'dipirona', 'prednisolona'],
    steps: [
      'Adolescente ou escolar com odinofagia prolongada, linfonodos e cansaço. Pode haver esplenomegalia.',
      'Não usar amoxicilina ou ampicilina se a suspeita for mononucleose: risco de exantema.',
      'Analgesia e hidratação. Corticoide só em obstrução de via aérea ou indicação específica, não de rotina.',
      'Evitar esporte de contato enquanto houver esplenomegalia. Obstrução respiratória ou desidratação: observação.'
    ],
    note: 'Reutiliza o protocolo de mononucleose do Pronto-socorro.'
  },
  {
    id: 'estomatite',
    icon: '👄',
    name: 'Afta e estomatite',
    aliases: ['afta', 'estomatite', 'gengivoestomatite', 'herpangina'],
    summary: 'Dor e recusa de líquidos. Hidratar. Gengivoestomatite herpética pode precisar de aciclovir.',
    psId: 'afta-estomatite',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno', 'aciclovir'],
    steps: [
      'Ver se a criança aceita líquido. Desidratação é o motivo mais comum de retorno.',
      'Analgesia por peso antes de oferecer líquido frio. Ibuprofeno a partir de 6 meses.',
      'Gengivoestomatite herpética: gengiva muito inflamada e vesículas. Aciclovir oral se início precoce e quadro importante, na dose por kg.',
      'Lesão só de um lado, toxemia ou incapacidade de engolir saliva: reavaliar. Analgésico e aciclovir pela dose por kg.'
    ],
    note: 'Reutiliza o protocolo de afta e estomatite do Pronto-socorro.'
  },
  {
    id: 'convulsao-febril',
    icon: '⚡',
    name: 'Convulsão febril',
    aliases: ['convulsao febril', 'crise febril'],
    summary: 'Crise com febre em criança pequena. Se durar, tratar como convulsão. Depois, procurar a causa da febre.',
    psId: 'crise-convulsiva-em',
    emergencyId: 'estado-mal',
    doses: ['midazolam-im', 'diazepam', 'paracetamol', 'dipirona'],
    steps: [
      'Crise generalizada breve, com febre, em geral entre 6 meses e 5 anos, e recuperação rápida: convulsão febril simples, depois de excluir infecção do sistema nervoso central.',
      'Crise em curso: fluxo de convulsão das emergências. Midazolam e diazepam pelas doses da tabela.',
      'Glicemia. Primeira crise, crise focal, idade abaixo de 6 meses ou recuperação incompleta: investigação mais ampla.',
      'Antitérmico melhora o conforto e não previne a próxima crise de forma confiável.',
      'Orientar a família sobre o que fazer se repetir e quando voltar.'
    ],
    note: 'O tratamento da crise em curso reutiliza a emergência de convulsão e o protocolo de crise do Pronto-socorro.'
  },
  {
    id: 'celulite',
    icon: '🩹',
    name: 'Celulite e erisipela',
    aliases: ['celulite', 'erisipela', 'infeccao de pele'],
    summary: 'Eritema, calor e dor. Via oral se a criança aceita e está estável. Via venosa se toxemia ou progressão rápida.',
    psId: 'celulite',
    doses: ['cefalexina', 'amox-clav', 'cefazolina', 'oxacilina', 'clindamicina', 'smx-tmp', 'dipirona', 'paracetamol'],
    steps: [
      'Marcar a borda. Dor desproporcional, bolha, crepitação ou toxemia: pensar em infecção necrotizante e chamar cirurgia.',
      'Leve, via oral: cefalexina 50 mg/kg/dia, máx. 3 g/dia, a mesma da calculadora. Mordedura ou falha: amoxicilina-clavulanato 45 mg/kg/dia.',
      'Precisa de veia: cefazolina 33 mg/kg/dose 8/8 h, máx. 2 g/dose, ou oxacilina pela tabela.',
      'Suspeita de MRSA: sulfametoxazol-trimetoprima pelo trimetoprima. Anafilaxia a penicilina: clindamicina por peso.',
      'Analgesia por peso. Reavaliar em 24–48 h se a borda avançar.'
    ],
    note: 'O protocolo de celulite do Pronto-socorro traz critérios de gravidade. Na criança, o antibiótico é a dose por kg desta ficha.'
  },
  {
    id: 'abscesso-cutaneo',
    icon: '🩹',
    name: 'Abscesso de pele',
    aliases: ['abscesso', 'furunculo', 'colecao'],
    summary: 'Coleção flutuante. O tratamento principal é a drenagem. Antibiótico se febre, celulite ao redor ou imunossupressão.',
    psId: 'abscesso-cutaneo',
    doses: ['cefalexina', 'smx-tmp', 'clindamicina', 'dipirona'],
    steps: [
      'Flutuação, calor e dor. Abscesso pequeno e criança bem: drenagem e cuidado local.',
      'Antibiótico se febre, celulite extensa, face, imunossupressão ou falha da drenagem.',
      'Cefalexina 50 mg/kg/dia, máx. 3 g/dia. MRSA: sulfametoxazol-trimetoprima ou clindamicina por peso.',
      'Face, olho ou abscesso profundo: não drenar às cegas no plantão sem avaliação adequada.'
    ],
    note: 'Reutiliza o protocolo de abscesso do Pronto-socorro. A dose da criança é a dose por kg.'
  },
  {
    id: 'celulite-periorbitaria',
    icon: '👁️',
    name: 'Celulite periorbitária e orbitária',
    aliases: ['celulite periorbitaria', 'celulite orbitaria', 'olho inchado febre'],
    summary: 'Pálpebra vermelha e inchada. Dor ao mover o olho, proptose ou visão alterada: celulite orbitária, emergência.',
    doses: ['amox-clav', 'cefazolina', 'ceftriaxona-grave', 'vancomicina', 'dipirona'],
    steps: [
      'Pré-septal: pálpebra inchada, olho que se move sem dor e visão preservada. Orbitária: dor à movimentação, proptose, oftalmoplegia ou queda visual.',
      'Pré-septal leve, criança maior e bem: amoxicilina-clavulanato 45 mg/kg/dia e retorno precoce.',
      'Pré-septal com febre, lactente ou dúvida: internar e ceftriaxona ou cefazolina por peso.',
      'Orbitária: emergência, imagem e antibiótico venoso. Ceftriaxona e, se o serviço cobrir MRSA, vancomicina pela tabela. Oftalmologia.'
    ],
    note: 'Não há ficha isolada no Pronto-socorro. A distinção entre pré-septal e orbitária muda a via do antibiótico.'
  },
  {
    id: 'dermatite-atopica',
    icon: '🧴',
    name: 'Dermatite atópica',
    aliases: ['dermatite atopica', 'eczema', 'pele seca'],
    summary: 'Pele seca e coceira. Hidratante sempre. Corticoide tópico de baixa potência em crise leve. Infecção se crosta e secreção.',
    doses: ['hidrocortisona-topica', 'hidroxizina', 'loratadina', 'cefalexina'],
    steps: [
      'Placas secas, pruriginosas, em face e dobras conforme a idade. Banho curto e hidratante várias vezes ao dia.',
      'Crise leve: hidrocortisona 1% em camada fina, curso curto. Face e dobra: potência baixa.',
      'Coceira que impede o sono: hidroxizina 0,5 mg/kg, máx. 25 mg, ou loratadina por peso.',
      'Crosta melicérica, secreção ou febre: tratar como infecção de pele. Eritrodermia ou falha: dermatologia.'
    ],
    note: 'Não há protocolo específico no Pronto-socorro. O anti-histamínico e o antibiótico, se precisar, saem da tabela por kg.'
  },
  {
    id: 'dermatite-fraldas',
    icon: '🧴',
    name: 'Dermatite de fraldas',
    aliases: ['dermatite de fraldas', 'assadura', 'candidiase de fralda'],
    summary: 'Troca frequente e barreira. Se satélite e dobras: candidíase. Não usar corticoide forte de rotina.',
    doses: ['nistatina'],
    steps: [
      'Irritativa: eritema nas áreas de contato, poupando dobras. Trocar fralda, lavar com água e passar pasta de óxido de zinco ou barreira.',
      'Candidíase: vermelho vivo, bordas e lesões satélites, acomete dobras. Nistatina tópica a cada troca, alguns dias depois de melhorar.',
      'Úlcera, febre, bolha ou falha: reavaliar. Corticoide só se o serviço indicar, potência baixa e curso curto.'
    ],
    note: 'A nistatina oral da tabela é outra apresentação. Na fralda, usar a forma tópica da bula.'
  },
  {
    id: 'mao-pe-boca',
    icon: '🫧',
    name: 'Mão-pé-boca',
    aliases: ['mao pe boca', 'coxsackie', 'vesicula boca', 'manchas'],
    summary: 'Febre, aftas e vesículas em mãos e pés. Tratamento de suporte. O risco é a criança parar de beber.',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno'],
    steps: [
      'Febre, recusa alimentar, úlceras na boca e vesículas em mãos, pés ou nádegas.',
      'Analgesia por peso antes de oferecer líquido. Ibuprofeno a partir de 6 meses.',
      'Desidratação, sonolência, vômitos persistentes ou sinais neurológicos: reavaliar, não é só virose de pele.',
      'Orientar higiene das mãos. A maioria melhora em poucos dias.'
    ],
    note: 'Não precisa de antibiótico. A dose útil é a do analgésico por kg.'
  },
  {
    id: 'exantema-subito',
    icon: '🌡️',
    name: 'Exantema súbito',
    aliases: ['exantema subito', 'roseola', 'febre que some e mancha', 'manchas', 'exantema'],
    summary: 'Lactente com febre alta por 3–5 dias e, quando a febre cede, exantema no tronco. Suporte.',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Febre alta em lactente, bom estado geral entre os picos, e depois manchas rosadas no tronco quando a febre desaparece.',
      'Antitérmico por peso. Convulsão febril pode ocorrer no pico da febre.',
      'Toxemia, petéquias, rigidez de nuca ou febre que não cede: não fechar como exantema súbito.'
    ],
    note: 'O diagnóstico costuma ser retrospectivo. Durante a febre, seguir a ficha de febre sem foco conforme a idade.'
  },
  {
    id: 'escarlatina',
    icon: '🦠',
    name: 'Escarlatina',
    aliases: ['escarlatina', 'lingua em framboesa', 'exantema aspero', 'manchas'],
    summary: 'Faringite estreptocócica com exantema áspero. O antibiótico é o mesmo da faringite.',
    psId: 'amigdalite-bacteriana',
    doses: ['amoxicilina', 'benzilpenicilina-benzatina', 'azitromicina', 'dipirona', 'paracetamol'],
    steps: [
      'Febre, odinofagia, língua em framboesa e exantema em lixa, que pode poupar a região ao redor da boca.',
      'Amoxicilina 50 mg/kg/dia por 10 dias, máx. 3 g/dia, o mesmo teto da calculadora e da otite.',
      'Adesão duvidosa: benzatina. Até 30 kg, inclusive, 600.000 UI; acima de 30 kg, 1.200.000 UI.',
      'Alergia: azitromicina por peso. Descamação tardia de mãos e pés pode aparecer depois da melhora.'
    ],
    note: 'Mesma regra de antibiótico da faringoamigdalite desta aba.'
  },
  {
    id: 'kawasaki',
    icon: '❤️',
    name: 'Doença de Kawasaki',
    aliases: ['kawasaki', 'febre 5 dias', 'conjuntivite labio rachado', 'manchas'],
    summary: 'Febre por 5 dias ou mais com conjuntivite, boca, exantema, extremidades ou linfonodo. Imunoglobulina e ácido acetilsalicílico.',
    doses: ['imunoglobulina-iv', 'aas-kawasaki'],
    steps: [
      'Febre ≥ 5 dias e pelo menos 4 critérios: conjuntivite não purulenta, alteração de lábios ou língua, exantema, edema ou descamação de mãos e pés, linfonodo cervical.',
      'Kawasaki incompleto existe, sobretudo no lactente. Febre prolongada sem foco pede essa hipótese e ecocardiograma.',
      'Imunoglobulina EV 2 g/kg em dose única. Ácido acetilsalicílico 80–100 mg/kg/dia na fase aguda, só nesta doença.',
      'Depois da fase aguda: ácido acetilsalicílico 3–5 mg/kg/dia. Não usar ácido acetilsalicílico para febre comum, varicela ou gripe.'
    ],
    note: 'Internar e envolver cardiologia pediátrica. A imunoglobulina e o ácido acetilsalicílico desta ficha são só para Kawasaki.'
  },
  {
    id: 'coqueluche',
    icon: '😮‍💨',
    name: 'Coqueluche',
    aliases: ['coqueluche', 'tosse comprida', 'guincho'],
    summary: 'Tosse em crise, guincho ou vômito depois da tosse. Azitromicina. Lactente pequeno interna.',
    doses: ['azitromicina', 'claritromicina', 'smx-tmp'],
    steps: [
      'Tosse prolongada em acessos, guincho, vômito ou apneia no lactente. Notificar.',
      'Azitromicina a partir de 6 meses: 10 mg/kg no dia 1, máx. 500 mg, e 5 mg/kg/dia nos dias 2–5, máx. 250 mg, igual à calculadora.',
      'Menor de 6 meses: azitromicina 10 mg/kg uma vez ao dia por 5 dias. Abaixo de 1 mês, essa é a opção preferida.',
      'Alternativa a partir de 2 meses: sulfametoxazol-trimetoprima por 14 dias, pelo trimetoprima. Claritromicina 15 mg/kg/dia também é alternativa.',
      'Lactente com apneia, cianose ou dificuldade para mamar: oxigênio, observação e internação. Tratar contactantes conforme a vigilância.'
    ],
    note: 'A linha geral de azitromicina da tabela segue a calculadora. Abaixo de 6 meses, a coqueluche usa 10 mg/kg/dia por 5 dias.'
  },
  {
    id: 'meningite',
    icon: '🧠',
    name: 'Meningite bacteriana',
    aliases: ['meningite', 'rigidez de nuca', 'petequias febre'],
    summary: 'Febre, toxemia, cefaleia, vômito ou rigidez. Antibiótico o quanto antes. Não atrasar por exame se a criança estiver grave.',
    psId: 'meningite-bacteriana',
    doses: ['ceftriaxona-meningite', 'cefotaxima', 'vancomicina', 'ampicilina', 'dexametasona-meningite'],
    steps: [
      'Febre, irritabilidade ou rebaixamento, vômitos, cefaleia, fontanela ou rigidez. Petéquias e toxemia: meningococo até prova em contrário.',
      'Hemocultura se não atrasar o antibiótico. Punção lombar quando a criança estiver estável e sem contraindicação.',
      'Criança: ceftriaxona 100 mg/kg/dia, em geral 50 mg/kg 12/12 h, máx. 4 g/dia. Cefotaxima é alternativa pela tabela.',
      'Dexametasona 0,15 mg/kg/dose 6/6 h, antes ou junto da primeira dose. Não usar a dose de 0,6 mg/kg do crupe.',
      'Vancomicina se pneumococo resistente for preocupação do serviço. Recém-nascido: abrir a ficha de meningite neonatal. A dose desta ficha é da criança maior.'
    ],
    note: 'O protocolo de meningite do Pronto-socorro é o do adulto nas doses em gramas. Na criança, usar 100 mg/kg/dia de ceftriaxona e dexametasona 0,15 mg/kg.'
  },
  {
    id: 'cad-pediatrica',
    icon: '🩸',
    name: 'Cetoacidose diabética',
    aliases: ['cad', 'cetoacidose', 'diabetes descompensado'],
    summary: 'Glicemia alta, acidose e cetose. Soro primeiro. Insulina em bomba, sem bolus, e vigiar edema cerebral.',
    psId: 'cetoacidose-diabetica',
    doses: ['insulina-regular'],
    steps: [
      'Suspeitar se poliúria, perda de peso, vômito, dor abdominal, respiração profunda ou rebaixamento. Confirmar glicemia, gasometria e cetonas.',
      'Choque: SF 0,9% 20 mL/kg. Sem choque: 10–20 mL/kg em 20–30 min. Depois, repor déficit e manutenção ao longo de 24–48 h.',
      'Insulina regular 0,05–0,1 U/kg/h, só depois de 1 h de soro e com potássio seguro. Não fazer bolus de insulina na criança.',
      'Quando a glicemia cair, acrescentar glicose ao soro e manter a insulina até corrigir a acidose. Cefaleia, bradicardia ou piora neurológica: edema cerebral, emergência.',
      'O protocolo de cetoacidose do Pronto-socorro tem doses adultas de bicarbonato e de insulina com bolus. Nesta criança, seguir esta ficha.'
    ],
    note: 'Referência pediátrica: ISPAD. Não copiar o bolus de insulina nem o bicarbonato de rotina do texto adulto.'
  },
  {
    id: 'escorpionismo',
    icon: '🦂',
    name: 'Escorpionismo',
    aliases: ['escorpiao', 'escorpionismo', 'picada de escorpiao'],
    summary: 'Dor local. Criança, sobretudo abaixo de 7–10 anos, pode evoluir com vômitos, sudorese e choque. Soro se moderado ou grave.',
    psId: 'escorpionismo',
    doses: ['dipirona', 'ondansetrona', 'diazepam'],
    steps: [
      'Dor intensa no local. Na criança, observar vômitos repetidos, sudorese, agitação, alteração da frequência cardíaca ou da pressão.',
      'Leve: analgesia por peso e observação. Criança picada: observar 6–12 h, mesmo se o quadro parecer local.',
      'Moderado: soro antiescorpiônico ou antiaracnídico 3 frascos-ampolas EV. Grave: 6 frascos-ampolas. Não passar de 6.',
      'Grave: oxigênio, acesso e suporte. Convulsão: diazepam 0,2 mg/kg EV. Soro não substitui o tratamento do choque e do edema pulmonar. Depois do soro, observar no mínimo 24 h.',
      'Não fazer torniquete, corte ou sucção. O texto do Pronto-socorro cita analgesia adulta; na criança, dipirona por peso.'
    ],
    note: 'Número de frascos: Ministério da Saúde, PCDT de acidentes escorpiônicos. A dose é a mesma da gravidade, não por kg.'
  },
  {
    id: 'acidente-ofidico',
    icon: '🐍',
    name: 'Acidente ofídico',
    aliases: ['cobra', 'serpente', 'ofidico', 'jararaca'],
    summary: 'Identificar o tipo pelo quadro. Soro específico, mesma quantidade da gravidade no adulto e na criança. Não fazer torniquete.',
    psId: 'acidente-ofidico',
    doses: ['dipirona', 'paracetamol'],
    steps: [
      'Botrópico, o mais comum: dor, edema e às vezes sangramento. Leve 3 ampolas, moderado 6, grave 12 de soro antibotrópico.',
      'Laquético: quadro local com sangramento ou efeito vagal. Moderado 10 ampolas; grave 20. Crotálico: 5, 10 ou 20 conforme a gravidade neurológica e a urina.',
      'Elapídico: ptose e fraqueza. Moderado 5 ampolas; grave 10. Leve elapídico observa, sem soro de imediato.',
      'Soro EV, de uma vez, em ambiente hospitalar. A quantidade não muda pelo fato de ser criança.',
      'Analgesia por peso. Tempo de coagulação, função renal e urina conforme o tipo. Sem torniquete, corte ou sucção.'
    ],
    note: 'Frascos: Ministério da Saúde, PCDT de acidentes ofídicos 2025. O protocolo do Pronto-socorro completa a classificação.'
  },
  {
    id: 'intoxicacao',
    icon: '☠️',
    name: 'Intoxicação exógena',
    aliases: ['intoxicacao', 'ingestao', 'envenenamento', 'remedio ingerido'],
    summary: 'ABC, glicemia e o que foi ingerido. Carvão só se indicado e com via aérea protegida. Antídoto conforme o agente.',
    psId: 'intoxicacoes-exogenas',
    doses: ['carvao-ativado', 'glicose-10', 'diazepam'],
    steps: [
      'Via aérea, respiração, circulação e glicemia. Levar a embalagem. Anotar horário e quantidade.',
      'Carvão ativado 1 g/kg, máx. 50 g, só se a via aérea estiver protegida, a ingestão for recente e o agente adsorver.',
      'Não usar carvão em corrosivo, hidrocarboneto, álcool, metal ou obstrução. Não provocar vômito.',
      'Convulsão: diazepam por peso. Contatar o centro de intoxicação para antídoto e tempo de observação.'
    ],
    note: 'O protocolo de intoxicações do Pronto-socorro orienta o agente. A dose de carvão da criança está nesta ficha.'
  },
  {
    id: 'apendicite',
    icon: '🫃',
    name: 'Apendicite',
    aliases: ['apendicite', 'dor fossa iliaca', 'dor abdominal migratoria'],
    summary: 'Dor que migra para a fossa ilíaca direita, anorexia e febre. Cirurgia. Analgesia não atrapalha o diagnóstico.',
    psId: 'apendicite-aguda',
    doses: ['dipirona', 'paracetamol', 'ceftriaxona-grave', 'metronidazol', 'ondansetrona'],
    steps: [
      'Dor periumbilical que depois localiza à direita, vômito depois da dor, febre baixa e recusa a andar ou a pular.',
      'Exame seriado. Lactente e pré-escolar perfuram mais e o quadro é menos típico.',
      'Jejum, acesso, analgesia por peso e avaliação cirúrgica. Ultrassom se a dúvida persistir e o serviço dispuser.',
      'Se o serviço iniciar antibiótico antes da cirurgia: ceftriaxona e metronidazol pelas doses por kg desta tabela.'
    ],
    note: 'Reutiliza o protocolo de apendicite do Pronto-socorro. As doses em gramas daquele texto são adultas; na criança, usar a tabela por kg.'
  },
  {
    id: 'invaginacao',
    icon: '🌀',
    name: 'Invaginação intestinal',
    aliases: ['invaginacao', 'dor em crise lactente', 'geleia de framboesa'],
    summary: 'Lactente com dor em crise, palidez e vômito. Pode haver fezes em geleia. Ultrassom e redução, não é gastroenterite.',
    doses: ['glicose-10', 'ondansetrona'],
    steps: [
      'Crises de dor com flexão das pernas, palidez e depois a criança fica quieta. Vômitos e, às vezes, sangue com muco.',
      'Entre as crises o exame pode enganar. Abdome, hidratação e ultrassom.',
      'Estável: redução pneumática ou hidrostática conforme o serviço. Peritonite, choque ou falha da redução: cirurgia.',
      'Corrigir desidratação. Não tratar só como virose.'
    ],
    note: 'Não há ficha própria no Pronto-socorro. Esta orientação é de plantão pediátrico.'
  },
  {
    id: 'escroto-agudo',
    icon: '⚠️',
    name: 'Escroto agudo',
    aliases: ['escroto agudo', 'torcao testicular', 'dor testicular'],
    summary: 'Dor testicular súbita é torção até prova em contrário. Cirurgia sem atrasar por exame se a suspeita for alta.',
    doses: ['dipirona', 'paracetamol'],
    steps: [
      'Dor súbita, náusea, testículo elevado ou horizontal, reflexo cremastérico ausente: torção.',
      'Não esperar ultrassom se a suspeita clínica for alta. O tempo até a cirurgia define a viabilidade.',
      'Orquiepididimite dói mais aos poucos, com sintomas urinários, e não exclui torção no início.',
      'Analgesia por peso enquanto prepara a transferência ou a cirurgia. Não liberar para casa com dor aguda sem avaliação.'
    ],
    note: 'A ficha adulta de escroto agudo está no Pronto-socorro. Emergência cirúrgica.'
  },
  {
    id: 'balanopostite',
    icon: '🩺',
    name: 'Balanopostite',
    aliases: ['balanopostite', 'prepucio inchado', 'glande vermelha'],
    summary: 'Glande e prepúcio vermelhos. Higiene e tratamento local. Febre ou celulite: antibiótico. Não forçar o prepúcio.',
    psId: 'balanopostite',
    doses: ['cefalexina', 'dipirona'],
    steps: [
      'Higiene com água, sem retrair à força. Secreção e edema do prepúcio.',
      'Caso leve: cuidado local e retorno. Febre, celulite ou criança toxemiada: cefalexina 50 mg/kg/dia, máx. 3 g/dia.',
      'Retenção urinária, dor intensa ou suspeita de parafimose: avaliação urgente, não só pomada.'
    ],
    note: 'Reutiliza o protocolo de balanopostite do Pronto-socorro. Antibiótico, se indicado, pela dose por kg.'
  },
  {
    id: 'vulvovaginite-infantil',
    icon: '🩺',
    name: 'Vulvovaginite infantil',
    aliases: ['vulvovaginite', 'corrimento menina', 'prurido genital'],
    summary: 'Corrimento ou coceira na menina. Higiene primeiro. Tratar cândida ou bactéria só se o quadro indicar.',
    psId: 'vulvovaginites',
    doses: ['nistatina'],
    steps: [
      'Higiene, roupa folgada e evitar sabonete perfumado. Corpo estranho pode causar corrimento fétido ou com sangue.',
      'Candidíase é menos comum antes da puberdade, salvo antibiótico ou fralda. Nistatina tópica se o quadro for de cândida.',
      'Suspeita de abuso, secreção purulenta importante ou sangramento: avaliação cuidadosa, sem exame traumático repetido.'
    ],
    note: 'O protocolo de vulvovaginites do Pronto-socorro é voltado à adolescente e à adulta. Na menina, higiene e causa específica vêm primeiro.'
  },
  {
    id: 'epistaxe',
    icon: '🩸',
    name: 'Epistaxe',
    aliases: ['epistaxe', 'sangramento nasal', 'nariz sangrando'],
    summary: 'Compressão da parte mole do nariz por 10–15 min, criança sentada e inclinada para frente. Sangramento posterior ou trauma: emergência.',
    psId: 'epistaxe',
    doses: [],
    steps: [
      'Sentar, inclinar para frente e comprimir as asas do nariz sem soltar por 10–15 min. Não deitar nem empinar a cabeça.',
      'Depois de parar, evitar assoar e cutucar. Ressecamento: soro nasal.',
      'Sangramento que não para, trauma, corpo estranho, palidez ou suspeita de discrasia: observação e investigação.',
      'Não há dose de rotina. Se precisar de analgesia, usar a tabela por kg.'
    ],
    note: 'Reutiliza o protocolo de epistaxe do Pronto-socorro. A manobra é a mesma; o volume de perda pesa mais na criança.'
  },
  {
    id: 'cefaleia',
    icon: '🤕',
    name: 'Cefaleia',
    aliases: ['cefaleia', 'dor de cabeca', 'enxaqueca'],
    summary: 'A maioria é benigna. Sinais de alarme: febre com rigidez, vômito em jato, piora ao acordar, déficit ou trauma.',
    psId: 'cefaleias',
    doses: ['dipirona', 'paracetamol', 'ibuprofeno', 'ondansetrona'],
    steps: [
      'Perguntar início, febre, vômito, trauma, visão e alteração de comportamento. Medir pressão.',
      'Analgesia: dipirona ou paracetamol por peso. Ibuprofeno a partir de 6 meses.',
      'Enxaqueca com vômito: ondansetrona 0,15 mg/kg, máx. 8 mg, se a idade permitir.',
      'Rigidez, petéquias, papiledema, crise, déficit focal ou cefaleia progressiva: investigar, não só analgesiar.'
    ],
    note: 'O protocolo de cefaleias do Pronto-socorro inclui doses adultas de triptano e AINE. Na criança, analgesia por kg e sinais de alarme.'
  },
  {
    id: 'queimadura',
    icon: '🔥',
    name: 'Queimadura',
    aliases: ['queimadura', 'escaldadura', 'agua quente'],
    summary: 'Resfriar com água corrente, analgesia por peso e estimar a área. Criança queima mais fundo e desidrata mais rápido.',
    psId: 'queimaduras',
    doses: ['dipirona', 'paracetamol', 'ibuprofeno'],
    steps: [
      'Afastar a fonte. Água corrente em temperatura ambiente por cerca de 20 min. Não usar gelo, pasta ou manteiga.',
      'Estimar a área pela palma da criança, que equivale a cerca de 1%. Face, mão, pé, períneo, circular ou via aérea: referência.',
      'Analgesia por peso. Queimadura extensa: acesso, analgesia venosa e reposição pela regra do serviço. Parkland pediátrico está nas calculadoras.',
      'Suspeita de maus-tratos se a história não combina com a lesão.'
    ],
    note: 'Reutiliza o protocolo de queimaduras do Pronto-socorro e a calculadora de Parkland pediátrico.'
  },
  {
    id: 'mordedura',
    icon: '🐕',
    name: 'Mordedura',
    aliases: ['mordedura', 'mordida de cao', 'mordida de gato'],
    summary: 'Lavar bem. Amoxicilina-clavulanato se a ferida for de risco. Avaliar raiva e tétano.',
    psId: 'profilaxia-antirrabica',
    doses: ['amox-clav', 'dipirona', 'paracetamol'],
    steps: [
      'Irrigar com soro ou água em abundância. Não fechar ferida puntiforme de mão ou face sem avaliação.',
      'Antibiótico se mão, face, ferida profunda, gato, imunossupressão ou atraso no atendimento: amoxicilina-clavulanato 45 mg/kg/dia do componente amoxicilina, a mesma regra da calculadora.',
      'Raiva: lavagem é a medida mais importante. Profilaxia conforme tipo de exposição, animal e protocolo municipal.',
      'Tétano conforme carteira vacinal. Analgesia por peso.'
    ],
    note: 'A profilaxia antirrábica reutiliza o protocolo do Pronto-socorro. O antibiótico da criança é por kg.'
  },
  {
    id: 'anemia-ferropriva',
    icon: '🩸',
    name: 'Anemia ferropriva',
    aliases: ['anemia', 'ferro', 'palidez'],
    summary: 'Palidez e cansaço. Confirmar com hemograma. Tratar com ferro e procurar a causa, inclusive parasitose e dieta.',
    psId: 'anemia-ferropriva',
    doses: ['sulfato-ferroso', 'albendazol'],
    steps: [
      'Palidez, irritabilidade ou cansaço. Hemograma com VCM baixo sugere ferropriva, mas confirmar.',
      'Ferro elementar 3 mg/kg/dia, uma vez ao dia, longe do leite. Adolescente: 65 mg/dia. A gota depende da concentração do frasco.',
      'Investigar dieta, perda e parasitose. Albendazol se houver indicação, pela faixa etária da tabela.',
      'Anemia grave, sopro novo, icterícia ou sangramento: não tratar só como ferropriva ambulatorial.'
    ],
    note: 'Reutiliza o protocolo de anemia ferropriva do Pronto-socorro. A dose da criança é ferro elementar por kg.'
  },
  {
    id: 'crise-falciforme',
    icon: '🩸',
    name: 'Crise falciforme',
    aliases: ['falciforme', 'crise vaso oclusiva', 'anemia falciforme'],
    summary: 'Dor vaso-oclusiva: hidratar, oxigenar se hipoxemia e analgesiar cedo. Febre na criança falciforme é emergência.',
    psId: 'anemia-falciforme',
    doses: ['dipirona', 'paracetamol', 'ibuprofeno', 'ceftriaxona-grave'],
    steps: [
      'Dor óssea ou abdominal, febre, palidez, icterícia ou falta de ar. Comparar com o basal da criança.',
      'Hidratar. Oxigênio se saturação baixa, não de rotina se a saturação estiver normal.',
      'Analgesia precoce por peso. Não atrasar opioide se a dor for intensa; a dose de opioide segue o protocolo do serviço.',
      'Febre: hemocultura e ceftriaxona, porque a criança falciforme tem risco de infecção grave. Dor torácica ou dessaturação: síndrome torácica aguda.',
      'Sequestro esplênico: palidez súbita, baço aumentado e choque. Transfusão e emergência.'
    ],
    note: 'Reutiliza o protocolo de anemia falciforme do Pronto-socorro. Analgesia simples e ceftriaxona saem da tabela por kg.'
  },
  {
    id: 'corpo-estranho-aereo',
    icon: '😮',
    name: 'Corpo estranho em via aérea',
    aliases: ['engasgo', 'corpo estranho via aerea', 'aspiracao', 'engasgou'],
    summary: 'Engasgo súbito, tosse ou sibilância unilateral. Obstrução grave: manobra de desengasgo. Não fazer varredura digital às cegas.',
    doses: [],
    steps: [
      'História de engasgo com amendoim, brinquedo ou alimento. Tosse, estridor ou sibilância de um lado só.',
      'Criança que tosse e fala: não interferir, observar e encaminhar. Obstrução grave, sem tosse eficaz: manobras de desengasgo conforme a idade.',
      'Inconsciente: iniciar RCP e olhar a boca antes de ventilar, retirando só o que estiver visível.',
      'Depois de estabilizar, a retirada é por broncoscopia. Radiografia normal não exclui.'
    ],
    note: 'Sem medicamento de rotina. A conduta é via aérea e encaminhamento.'
  },
  {
    id: 'hordeolo',
    icon: '👁️',
    name: 'Hordéolo',
    aliases: ['hordeolo', 'tersol', 'virola'],
    summary: 'Nódulo doloroso na pálpebra. Compressa morna. Antibiótico tópico se o serviço usar. Não espremer.',
    psId: 'hordeolo',
    doses: ['dipirona', 'paracetamol'],
    steps: [
      'Compressa morna várias vezes ao dia e higiene da pálpebra. Não espremer.',
      'Celulite ao redor, febre ou queda visual: reavaliar como infecção mais profunda.',
      'Analgesia por peso se doer. O colírio ou pomada segue a apresentação do serviço.'
    ],
    note: 'Reutiliza o protocolo de hordéolo do Pronto-socorro.'
  },
  {
    id: 'acidente-aranha',
    icon: '🕷️',
    name: 'Acidente por aranha',
    aliases: ['aranha', 'armadeira', 'phoneutria', 'aranha marrom', 'loxosceles', 'aranismo'],
    summary: 'Armadeira: dor intensa, parecida com escorpião. Marrom: lesão que pode necrosar e, se grave, hemólise. Soro só se moderado ou grave.',
    doses: ['dipirona', 'paracetamol', 'prednisona'],
    steps: [
      'Armadeira (Phoneutria): dor local intensa. Leve: analgesia, sem soro. Moderado: soro antiaracnídico 3 ampolas. Grave: 6 ampolas. Criança pode evoluir com vômito, choque ou edema pulmonar.',
      'Marrom (Loxosceles): lesão dolorosa que escurece. Leve: sem soro. Moderado: 5 ampolas. Grave, com hemólise: 10 ampolas. Preferir soro antiloxoscélico; o antiaracnídico só se aquele faltar.',
      'Loxoscelismo moderado ou grave: prednisona 1 mg/kg/dia por 5 dias, junto do soro, conforme o Ministério da Saúde.',
      'A quantidade de soro não muda por ser criança. Observar. Sem torniquete, corte ou sucção. Analgesia por peso.'
    ],
    note: 'Frascos: Ministério da Saúde, Guia de Vigilância de Animais Peçonhentos. A ficha adulta de aranha está no Pronto-socorro.'
  },
  {
    id: 'corpo-estranho-nasal',
    icon: '👃',
    name: 'Corpo estranho nasal',
    aliases: ['corpo estranho nasal', 'nariz entupido um lado', 'objeto no nariz'],
    summary: 'Secreção de um lado só, fétida ou com sangue. Retirar se estiver visível e a criança colaborar. Pilha e ímã são urgência.',
    doses: [],
    steps: [
      'Suspeitar se coriza unilateral, odor ou sangramento. Olhar a narina com boa luz.',
      'Objeto visível, criança quieta: retirada cuidadosa, sem empurrar para trás. Não irrigar matéria orgânica.',
      'Pilha botão ou ímã: retirada imediata. Objeto que não sai, sangramento ou suspeita de via aérea: otorrino.',
      'Não há antibiótico de rotina. Depois de retirar, reavaliar se a secreção continuar.'
    ],
    note: 'Sem dose de rotina. A conduta é retirada e encaminhamento se não sair.'
  },
  {
    id: 'corpo-estranho-ouvido',
    icon: '👂',
    name: 'Corpo estranho no ouvido',
    aliases: ['corpo estranho ouvido', 'objeto no ouvido', 'inseto no ouvido'],
    summary: 'Dor, secreção ou diminuição da audição. Inseto vivo: imobilizar. Pilha é urgência. Não irrigar se o tímpano puder estar perfurado.',
    doses: ['dipirona', 'paracetamol'],
    steps: [
      'Dor, plenitude ou secreção. Olhar o conduto antes de qualquer manobra.',
      'Inseto vivo: imobilizar com óleo mineral ou lidocaína, se o tímpano estiver íntegro, e retirar.',
      'Pilha botão: retirada imediata. Objeto pontiagudo, criança agitada ou tímpano não visto: otorrino.',
      'Não irrigar vegetal, pilha ou se houver suspeita de perfuração. Analgesia por peso se doer.'
    ],
    note: 'Sem antibiótico de rotina. Otite externa só entra se houver infecção do conduto depois.'
  },
  {
    id: 'corpo-estranho-ocular',
    icon: '👁️',
    name: 'Corpo estranho ocular',
    aliases: ['corpo estranho ocular', 'cisco no olho', 'olho vermelho trauma'],
    summary: 'Sensação de cisco, lacrimejamento e olho vermelho. Lavar. Não retirar objeto encravado. Queda visual ou trauma penetrante: oftalmologia.',
    psId: 'corpo-estranho-ocular',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Lavar com soro. Everter a pálpebra se o cisco puder estar ali.',
      'Não retirar objeto encravado nem usar anestésico para a criança levar para casa.',
      'Dor intensa, fotofobia, queda visual, pupila irregular ou trauma com objeto em alta velocidade: oftalmologia.',
      'Analgesia por peso. O colírio segue a apresentação do serviço.'
    ],
    note: 'Reutiliza o protocolo de corpo estranho ocular do Pronto-socorro.'
  },
  {
    id: 'hernia-encarcerada',
    icon: '⚠️',
    name: 'Hérnia inguinal encarcerada',
    aliases: ['hernia', 'hernia encarcerada', 'inguinoscrotal'],
    summary: 'Abaulamento inguinal ou escrotal que não reduz, endurece e dói. Cirurgia. Não insistir na redução se houver sinais de sofrimento.',
    doses: ['dipirona', 'paracetamol', 'ondansetrona'],
    steps: [
      'Choro, vômito e massa inguinal ou escrotal irredutível. No lactente, pode ser o primeiro sinal.',
      'Sem sofrimento e com pouco tempo: o serviço pode tentar redução delicada. Dor intensa, hiperemia, vômito bilioso ou toxemia: não reduzir, cirurgia.',
      'Jejum, acesso, analgesia por peso e avaliação cirúrgica. Hérnia redutível e criança bem pode aguardar consulta, com orientação de retorno se encarcerar.',
      'Menina com massa inguinal: pensar também em ovário herniado.'
    ],
    note: 'Não há ficha própria no Pronto-socorro. Emergência cirúrgica se irredutível ou com sofrimento.'
  },
  {
    id: 'estenose-piloro',
    icon: '🍼',
    name: 'Estenose hipertrófica de piloro',
    aliases: ['piloro', 'estenose de piloro', 'vomito em jato lactente'],
    summary: 'Lactente de 2–8 semanas com vômito em jato depois da mamada e fome. Não é refluxo. Corrigir desidratação e eletrólitos antes da cirurgia.',
    doses: ['glicose-10'],
    steps: [
      'Vômito não bilioso, em jato, lactente faminto, perda de peso. Pode haver peristalse e oliva no epigástrio.',
      'Desidratação, alcalose hipoclorêmica e potássio baixo. Não operar antes de corrigir o meio interno.',
      'Jejum, acesso e soro conforme o serviço. Ultrassom confirma. Cirurgia depois da correção.',
      'Vômito bilioso não é piloro: pensar em obstrução intestinal.'
    ],
    note: 'Não há ficha própria no Pronto-socorro. A glicose da tabela entra se houver hipoglicemia.'
  },
  {
    id: 'tinha',
    icon: '🦶',
    name: 'Tinha e micoses de pele',
    aliases: ['tinha', 'tinea', 'micose', 'impetigo de couro', 'tinha do couro'],
    summary: 'Placa anular na pele: antifúngico tópico. Couro cabeludo ou kerion: precisa de antifúngico oral. Corticoide sozinho piora.',
    psId: 'tinea',
    doses: ['griseofulvina', 'terbinafina'],
    steps: [
      'Pele: placa circular com borda ativa. Antifúngico tópico por 2–4 semanas. Não usar corticoide isolado.',
      'Couro cabeludo: falha de cabelo, descamação ou kerion. Tópico não resolve. Griseofulvina microsize 20–25 mg/kg/dia, máx. 1 g/dia.',
      'Terbinafina por faixa: 10–20 kg, 62,5 mg/dia; 20–40 kg, 125 mg/dia; acima de 40 kg, 250 mg/dia. Preferir griseofulvina se o agente puder ser Microsporum.',
      'Kerion com febre ou infecção bacteriana: reavaliar. Examinar contactantes e animais.'
    ],
    note: 'O protocolo de tinha do Pronto-socorro é o da pele. No couro cabeludo da criança, a dose oral está nesta ficha.'
  },
  {
    id: 'leptospirose',
    icon: '🦠',
    name: 'Leptospirose',
    aliases: ['leptospirose', 'enchente febre', 'rato urina'],
    summary: 'Febre, cefaleia e mialgia depois de enchente, lama ou esgoto. Amoxicilina se leve. Internar se sinal de alerta.',
    psId: 'leptospirose',
    doses: ['amoxicilina', 'penicilina-leptospirose', 'ceftriaxona-meningite', 'paracetamol', 'dipirona'],
    steps: [
      'Febre, dor no corpo, panturrilha e exposição a água de enchente, lama ou esgoto nos 30 dias anteriores.',
      'Sem sinal de alerta: amoxicilina 50 mg/kg/dia, máx. 3 g/dia, a mesma da calculadora, por 5–7 dias. Doxiciclina não se usa abaixo de 9 anos.',
      'Sinal de alerta: falta de ar, oligúria, sangramento, icterícia, hipotensão ou vômitos frequentes. Internar.',
      'Hospitalar, Ministério da Saúde: penicilina cristalina 50.000–100.000 UI/kg/dia, não a dose da tabela geral, ou ceftriaxona 80–100 mg/kg/dia. Evitar anti-inflamatório se houver risco de sangramento.'
    ],
    note: 'O protocolo de leptospirose do Pronto-socorro traz doses adultas. Na criança, usar as doses por kg desta ficha.'
  },
  {
    id: 'bronquite-aguda',
    icon: '🫁',
    name: 'Bronquite aguda',
    aliases: ['bronquite', 'tosse com chiado', 'traqueobronquite'],
    summary: 'Tosse depois de resfriado, às vezes com chiado. Na maioria das vezes é viral. Antibiótico só se houver pneumonia ou outro foco bacteriano.',
    psId: 'bronquite-aguda',
    doses: ['paracetamol', 'dipirona', 'salbutamol'],
    steps: [
      'Tosse, coriza e às vezes chiado, sem toxemia. Auscultar e medir saturação.',
      'Sem antibiótico de rotina. Antitérmico por peso se houver febre e desconforto.',
      'Chiado com esforço: salbutamol pela tabela, como na crise de sibilância. Lactente com primeiro episódio: ver bronquiolite.',
      'Taquipneia, tiragem, saturação baixa ou febre persistente: reavaliar como pneumonia.'
    ],
    note: 'Reutiliza o protocolo de bronquite do Pronto-socorro. Xarope antitussígeno não é rotina na criança pequena.'
  },
  {
    id: 'colica-lactente',
    icon: '👶',
    name: 'Cólica do lactente',
    aliases: ['colica', 'colica do lactente', 'choro do bebe'],
    summary: 'Choro em lactente que mama bem e ganha peso. Examinar antes de chamar de cólica. Não há medicamento de rotina.',
    doses: [],
    steps: [
      'Choro prolongado, em geral no fim do dia, em lactente com exame normal, mamadas e crescimento preservados.',
      'Excluir febre, hérnia, torção, fissura, trauma e abdome doloroso. Choro com vômito bilioso ou sangue nas fezes não é cólica.',
      'Orientar colo, ambiente calmo e técnica de mamada. Não indicar anticolinérgico, antiemético ou troca de fórmula de rotina.',
      'Pouco ganho de peso, sangue nas fezes ou choro inconsolável com exame alterado: reavaliar.'
    ],
    note: 'Sem dose de rotina. O valor da ficha é não medicar e não deixar passar outra causa.'
  },
  {
    id: 'chikungunya',
    icon: '🦟',
    name: 'Chikungunya',
    aliases: ['chikungunya', 'febre dor articular', 'arbovirose', 'manchas'],
    summary: 'Febre alta e dor articular. Hidratar e analgesiar. Não usar anti-inflamatório nem AAS enquanto dengue não for afastada.',
    psId: 'chikungunya',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Febre súbita, dor e inchaço articular, às vezes exantema. Pensar também em dengue e zika.',
      'Hidratação e paracetamol ou dipirona por peso. Não usar ibuprofeno, outro anti-inflamatório ou ácido acetilsalicílico até excluir dengue.',
      'Lactente, dor intensa, sangramento, vômitos ou prostração: observar e reavaliar.',
      'Dor articular pode durar semanas. Não há antibiótico.'
    ],
    note: 'O protocolo de chikungunya do Pronto-socorro traz analgesia adulta. Na criança, a dose é por kg.'
  },
  {
    id: 'abdome-agudo',
    icon: '🫃',
    name: 'Abdome agudo',
    aliases: ['abdome agudo', 'dor abdominal intensa', 'peritonite'],
    summary: 'Dor abdominal com defesa, vômito bilioso, sangue ou toxemia. Jejum, analgesia e cirurgia. Não tratar como gastroenterite.',
    psId: 'abdome-agudo',
    doses: ['dipirona', 'paracetamol', 'ondansetrona'],
    steps: [
      'Dor intensa, defesa, distensão, vômito bilioso, sangue nas fezes ou criança que não anda. Lactente pode só estar irritado ou prostrado.',
      'Pensar em apendicite, invaginação, hérnia encarcerada, torção e, na adolescente, causa ginecológica.',
      'Jejum, acesso, analgesia por peso. Analgesia não impede o diagnóstico. Cirurgia se houver peritonite ou obstrução.',
      'Não liberar com vômito bilioso ou dor que piora.'
    ],
    note: 'Reutiliza o protocolo de abdome agudo do Pronto-socorro. As doses daquele texto são adultas; na criança, usar a tabela por kg.'
  },
  {
    id: 'insolacao',
    icon: '☀️',
    name: 'Insolação e intermação',
    aliases: ['insolacao', 'intermacao', 'calor extremo', 'crianca no carro'],
    summary: 'Hipertermia com alteração do sensório depois de calor. Resfriar já. Não é febre infecciosa e antitérmico não trata.',
    psId: 'insolacao',
    doses: ['glicose-10', 'diazepam'],
    steps: [
      'Temperatura alta, pele quente, confusão, convulsão ou coma depois de sol, exercício ou carro fechado.',
      'Tirar a roupa, resfriar com água e ventilação, e medir a temperatura de novo. Glicemia.',
      'Convulsão: diazepam por peso. Acesso e suporte. Não usar antitérmico como tratamento da insolação.',
      'Criança só cansada, consciente e que melhora com sombra e líquido pode ser exaustão pelo calor, ainda assim observar.'
    ],
    note: 'Reutiliza o protocolo de insolação do Pronto-socorro. O resfriamento vem antes de qualquer antitérmico.'
  },
  {
    id: 'trauma-ocular',
    icon: '👁️',
    name: 'Trauma ocular',
    aliases: ['trauma ocular', 'olho roxo', 'pancada no olho'],
    summary: 'Pancada, corte ou produto químico no olho. Lavar se for química. Queda visual, hifema ou suspeita de perfuração: oftalmologia, sem pressão no globo.',
    psId: 'trauma-ocular',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Química: lavar já com soro ou água, por pelo menos 20 min, e só depois examinar.',
      'Não pressionar o olho se houver suspeita de perfuração. Cobrir sem comprimir.',
      'Hifema, pupila irregular, queda visual, corte palpebral profundo ou diplopia: oftalmologia.',
      'Analgesia por peso. Trauma com história que não combina pede olhar abuso.'
    ],
    note: 'Reutiliza o protocolo de trauma ocular do Pronto-socorro.'
  },
  {
    id: 'uti-neonatal',
    icon: '👶',
    name: 'UTI neonatal — primeiro atendimento',
    aliases: ['uti neonatal', 'nicu', 'prematuro', 'desconforto respiratorio neonatal', 'ictericia neonatal'],
    summary: 'Calor, via aérea, glicemia e infecção. Esta ficha é o plantão. Não é um formulário completo de UTI neonatal.',
    doses: ['glicose-neonatal', 'ampicilina-neonatal-sepse', 'gentamicina-neonatal'],
    steps: [
      'Secar, aquecer e manter via aérea. Prematuro e recém-nascido grave precisam de incubadora ou berço aquecido e monitor.',
      'Desconforto respiratório, apneia, gemido ou saturação baixa: oxigênio e suporte, sem atrasar a transferência para a unidade neonatal.',
      'Glicemia. Hipoglicemia sintomática: glicose 10% 2 mL/kg EV, não o bolus de 5 mL/kg da criança maior.',
      'Suspeita de infecção: abrir sepse neonatal. Convulsão, fontanela ou líquor alterado: abrir meningite neonatal.',
      'Icterícia nas primeiras 24 h, distensão com sangue nas fezes ou choque: unidade neonatal. Não improvisar droga de UTI fora do protocolo do serviço.'
    ],
    note: 'Orientação de plantão. Ventilação, surfactante, nutrição parenteral e drogas vasoativas seguem o protocolo da UTI neonatal.'
  },
  {
    id: 'sepse-neonatal',
    icon: '🦠',
    name: 'Sepse neonatal',
    aliases: ['sepse neonatal', 'infeccao neonatal', 'recem nascido toxemiado'],
    summary: 'Recém-nascido que mama mal, fica hipotérmico, geme ou muda de cor. Cultura e antibiótico sem atrasar. Esquema próprio, diferente da criança maior.',
    doses: ['ampicilina-neonatal-sepse', 'gentamicina-neonatal', 'cefotaxima-neonatal', 'glicose-neonatal'],
    steps: [
      'Sinais: recusa mamária, hipotermia ou febre, gemido, apneia, má perfusão, distensão ou convulsão.',
      'Hemocultura e glicemia. Líquor se a criança tolerar e houver suspeita de meningite, sem atrasar o antibiótico se estiver grave.',
      'Termo: ampicilina 50 mg/kg/dose 8/8 h, inclusive depois da primeira semana, mais gentamicina 4 mg/kg/dose 24/24 h.',
      'Prematuro: o intervalo da ampicilina e da gentamicina é o da unidade, com nível sérico. Não copiar 7 mg/kg/dia da criança maior.',
      'Choque: volume com cuidado, 10 mL/kg, e suporte. Esta ficha não substitui o protocolo da UTI neonatal.'
    ],
    note: 'Doses de plantão para o termo. Prematuridade extrema e droga vasoativa ficam com a unidade neonatal.'
  },
  {
    id: 'meningite-neonatal',
    icon: '🧠',
    name: 'Meningite neonatal',
    aliases: ['meningite neonatal', 'meningite recem nascido'],
    summary: 'Recém-nascido irritado, hipotônico, com fontanela ou convulsão. Antibiótico em dose meningítica. Não usar a dose de ceftriaxona da criança maior.',
    doses: ['ampicilina-neonatal-meningite', 'gentamicina-neonatal', 'cefotaxima-neonatal', 'glicose-neonatal'],
    steps: [
      'Irritabilidade, hipotonia, mamada fraca, fontanela abaulada, convulsão ou sepse. Medir glicemia.',
      'Líquor quando estável. Não atrasar antibiótico se o recém-nascido estiver grave.',
      'Ampicilina meningítica: até 7 dias, 100 mg/kg/dose 8/8 h; de 8 a 28 dias, 75 mg/kg/dose 6/6 h. Gentamicina 4 mg/kg/dose no termo.',
      'Cefotaxima 50 mg/kg/dose: até 7 dias 12/12 h; de 8 a 28 dias 8/8 h, sobretudo se houver gram-negativo. Evitar ceftriaxona no neonato.',
      'Não usar a dexametasona da meningite da criança maior como rotina neonatal.'
    ],
    note: 'Esquema de plantão do termo. A unidade neonatal ajusta intervalo, nível e duração.'
  },
  {
    id: 'tuberculose',
    icon: '🫁',
    name: 'Tuberculose',
    aliases: ['tuberculose', 'tb', 'tosse prolongada contato tb'],
    summary: 'Tosse, febre, perda de peso ou contato. Abaixo de 10 anos o esquema é RHZ por faixa de peso. Notificar e tratar contactantes.',
    psId: 'tuberculose',
    doses: ['rhz-pediatrico'],
    steps: [
      'Suspeitar se tosse por mais de 2–3 semanas, febre, sudorese, perda de peso ou contato com adulto com tuberculose.',
      'Menor de 10 anos e 4–24 kg: RHZ dispersível. 12 kg, por exemplo, usa 3 comprimidos ao dia na fase intensiva.',
      'Abaixo de 4 kg: rifampicina 15 mg/kg, isoniazida 10 mg/kg e pirazinamida 35 mg/kg, em apresentações separadas.',
      'A partir de 10 anos: esquema RHZE do adolescente. Meningoencefálica e osteoarticular: manutenção por 10 meses.',
      'Tuberculose pulmonar não grave, de 3 meses a 16 anos, pode ter esquema encurtado conforme a nota do Ministério da Saúde. Confirmar no serviço de TB.'
    ],
    note: 'O protocolo de tuberculose do Pronto-socorro cita o esquema adulto. Na criança, usar a faixa de peso desta ficha.'
  },
  {
    id: 'hiv-pediatrico',
    icon: '🩺',
    name: 'HIV na criança',
    aliases: ['hiv', 'aids', 'crianca vivendo com hiv', 'pneumocistose'],
    summary: 'Febre, pneumonia, diarreia prolongada ou candidíase que não melhora. Não iniciar esquema completo no plantão sem o serviço de referência. Exposição recente: ficha de profilaxia.',
    doses: ['dolutegravir', 'smx-tmp-pcp'],
    steps: [
      'Pensar em HIV se houver infecção de repetição, candidíase persistente, pneumonia grave, déficit de crescimento ou mãe vivendo com HIV.',
      'Criança já em tratamento: não suspender antirretroviral por causa de vômito ou internação sem orientação do serviço.',
      'Dolutegravir segue a faixa de peso do PCDT. Em 12 kg, a dose dispersível é 20 mg uma vez ao dia.',
      'Suspeita de pneumocistose: sulfametoxazol-trimetoprima 15–20 mg/kg/dia do componente trimetoprima, não a dose de 12/12 h nem a profilaxia, e oxigênio.',
      'Diagnóstico novo: testar, proteger exposição e encaminhar. A terapia inicial é montada com o serviço de HIV, no mesmo dia se possível.'
    ],
    note: 'Esta ficha não é o PCDT completo de HIV. Profilaxia após exposição está na ficha de violência sexual.'
  },
  {
    id: 'neutropenia-febril',
    icon: '🩸',
    name: 'Febre na criança com câncer',
    aliases: ['neutropenia febril', 'febre oncologica', 'quimioterapia febre'],
    summary: 'Febre durante quimioterapia é emergência. Cultura e antibiótico na primeira hora. Não esperar o hemograma para começar se a criança estiver grave.',
    doses: ['cefepima', 'piperacilina-tazobactam', 'vancomicina', 'dipirona'],
    steps: [
      'Febre ≥ 38 °C em criança com câncer ou neutropenia. Procurar foco sem exame retal e sem atrasar o antibiótico.',
      'Hemocultura, inclusive do cateter se houver, e antibiótico em até 1 h. Cefepima 50 mg/kg/dose 8/8 h, máx. 2 g, ou piperacilina-tazobactam.',
      'Vancomicina não entra de rotina. Considerar se houver cateter infectado, pele, pneumonia ou instabilidade, junto do esquema do serviço.',
      'Choque: volume e suporte. Antitérmico não substitui antibiótico. Internar.',
      'Mucosite grave: analgesia e cuidado com anaeróbio conforme o protocolo de oncologia.'
    ],
    note: 'Conduta de plantão. O protocolo fino de neutropenia é o do serviço de oncologia pediátrica.'
  },
  {
    id: 'emergencia-psiquiatrica',
    icon: '🧠',
    name: 'Emergência psiquiátrica',
    aliases: ['agitacao', 'suicidio', 'ideacao suicida', 'psicose', 'emergencia psiquiatrica'],
    summary: 'Agitação, risco de suicídio ou psicose. Segurança primeiro. Excluir causa orgânica. Remédio só se houver risco e a conversa não bastar.',
    doses: ['midazolam-agitacao', 'glicose-10'],
    steps: [
      'Garantir que a criança, a equipe e a família estejam seguras. Retirar meios de dano. Não deixar sozinha se houver risco de suicídio.',
      'Glicemia, oxigênio e exame. Delirium, intoxicação, trauma e infecção podem parecer quadro psiquiátrico.',
      'Agitação: falar baixo, reduzir estímulo e oferecer presença conhecida. Contenção só se houver risco imediato, pelo tempo mínimo.',
      'Se precisar de remédio: midazolam 0,1 mg/kg IM, máx. 5 mg, com monitor de respiração. Não usar a dose de convulsão.',
      'Ideação suicida, psicose ou agitação que não cede: avaliação de saúde mental e não liberar sem plano seguro.'
    ],
    note: 'Não há ficha de emergência psiquiátrica pediátrica no Pronto-socorro. Antipsicótico, se o serviço usar, segue o protocolo local.'
  },
  {
    id: 'malaria',
    icon: '🦟',
    name: 'Malária',
    aliases: ['malaria', 'febre amazonia', 'plasmodium'],
    summary: 'Febre depois de área de transmissão. Gota espessa ou teste rápido. Grave: artesunato. O esquema muda com a espécie.',
    psId: 'malaria',
    doses: ['artesunato', 'cloroquina', 'primaquina', 'paracetamol', 'dipirona', 'glicose-10'],
    steps: [
      'Febre, calafrio, cefaleia e viagem ou moradia em área de malária. Confirmar com exame parasitológico.',
      'Grave: prostração, convulsão, icterícia, sangramento, anemia importante ou vômito que impede remédio. Artesunato: abaixo de 20 kg, 3 mg/kg/dose; a partir de 20 kg, 2,4 mg/kg/dose, em 0, 12 e 24 h.',
      'Vivax não complicada, a partir de 10 kg e 1 ano: cloroquina 10 mg/kg no dia 1 e 7,5 mg/kg nos dias 2 e 3. Abaixo de 10 kg ou de 1 ano: não usar cloroquina; o guia indica ASMQ ou AL.',
      'Cura radical do vivax: G6PD a partir de 2 anos e 10 kg. Tafenoquina só com G6PD alta. G6PD intermediária, ou criança menor: primaquina 0,5 mg/kg/dia por 7 dias. G6PD baixa: esquema semanal. Primaquina não entra abaixo de 6 meses nem abaixo de 5 kg.',
      'Falciparum não complicado: artesunato-mefloquina por faixa de peso do Ministério da Saúde, mais primaquina 0,5 mg/kg no dia 1, exceto menor de 6 meses ou abaixo de 5 kg.',
      'Gestante não usa primaquina nem tafenoquina. Conferir a tabela do guia antes de dispensar.'
    ],
    note: 'Doses: Guia de tratamento da malária no Brasil, Ministério da Saúde. O protocolo do Pronto-socorro completa o adulto.'
  },
  {
    id: 'violencia-sexual',
    icon: '🛡️',
    name: 'Profilaxia após violência sexual',
    aliases: ['violencia sexual', 'pep', 'abuso sexual', 'profilaxia hiv'],
    summary: 'Acolher, examinar sem repetir trauma e avaliar profilaxia em até 72 h. Notificar. A criança não precisa relatar de novo para cada profissional.',
    psId: 'violencia-sexual-pep',
    doses: ['dolutegravir', 'ceftriaxona-pep', 'azitromicina-pep', 'benzatina-pep', 'metronidazol-pep'],
    steps: [
      'Atendimento em local reservado. Tratar lesão, dor e risco imediato. Exame genital só o necessário, de preferência uma vez.',
      'HIV: PEP se a exposição foi há menos de 72 h e o teste rápido for não reagente. Duração 28 dias. Esquema por idade e peso do PCDT.',
      'De 4 semanas a 6 anos: zidovudina, lamivudina e dolutegravir dispersível por faixa de peso. Acima de 6 anos e 20 kg: dolutegravir 50 mg, com tenofovir só a partir de 35 kg.',
      'IST, abaixo de 45 kg: ceftriaxona 125 mg IM, azitromicina 20 mg/kg VO até 1 g, benzatina 50.000 UI/kg IM até 2.400.000 UI, e metronidazol 15 mg/kg/dia 8/8 h por 7 dias.',
      'Adolescente: teste de gravidez e anticoncepção de emergência se indicada. Notificação e rede de proteção. Hepatite B conforme vacina e imunoglobulina do protocolo.'
    ],
    note: 'Doses: PCDT de profilaxia pós-exposição do Ministério da Saúde. O protocolo do Pronto-socorro traz o esquema adulto.'
  },
  {
    id: 'abscesso-dentario',
    icon: '🦷',
    name: 'Abscesso dentário',
    aliases: ['abscesso dentario', 'dor de dente', 'inchaco no rosto dente'],
    summary: 'Dor de dente com inchaço. O tratamento é dentário. Antibiótico só se houver febre, celulite ou sinal sistêmico. Trismo ou falta de ar: emergência.',
    doses: ['amoxicilina', 'amox-clav', 'dipirona', 'paracetamol', 'ibuprofeno'],
    steps: [
      'Dor, cárie, fístula ou inchaço da gengiva ou da face. Analgesia por peso.',
      'Sem febre e sem celulite: dentista em 24–48 h. Antibiótico não substitui a drenagem.',
      'Febre, celulite ou criança que não chega ao dentista no mesmo dia: amoxicilina 50 mg/kg/dia, máx. 3 g/dia, a mesma da calculadora.',
      'Inchaço que avança, falha ou infecção mais extensa: amoxicilina-clavulanato 45 mg/kg/dia.',
      'Trismo, voz abafada, falta de ar, inchaço abaixo da mandíbula ou toxemia: via aérea, antibiótico venoso e cirurgia bucomaxilofacial.'
    ],
    note: 'A ficha adulta de abscesso dentário está no Pronto-socorro. A dose oral, quando indicada, é a da calculadora pediátrica.'
  },
  {
    id: 'caxumba',
    icon: '🦠',
    name: 'Caxumba',
    aliases: ['caxumba', 'parotidite', 'papeira', 'parotidite epidemica'],
    summary: 'Parótida inchada e dolorosa. Suporte, isolamento e notificação. Orquite, vômitos ou sinal neurológico mudam o destino.',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno'],
    steps: [
      'Febre, mal-estar e aumento doloroso da parótida, com a orelha empurrada. Diagnóstico clínico.',
      'Analgesia por peso. Não há antiviral. Antibiótico só se infecção bacteriana secundária.',
      'Isolamento por gotículas até 5 dias após o início do aumento da parótida.',
      'Orquite, dor abdominal com vômitos, cefaleia com rigidez ou surdez: complicação, não alta simples.',
      'Notificar a vigilância. Ibuprofeno a partir de 6 meses, se a calculadora permitir nesta idade.'
    ],
    note: 'Ministério da Saúde, Guia de Vigilância em Saúde — caxumba. A ficha adulta está no Pronto-socorro.'
  },
  {
    id: 'sarampo',
    icon: '🦠',
    name: 'Sarampo',
    aliases: ['sarampo', 'koplik', 'manchas', 'exantema de sarampo'],
    summary: 'Febre, tosse, coriza, conjuntivite e exantema que começa na face. Isolar, notificar e dar vitamina A pela idade.',
    doses: ['vitamina-a', 'paracetamol', 'dipirona'],
    steps: [
      'Suspeita: febre e exantema, com tosse, coriza ou conjuntivite. Não esperar o exame para isolar.',
      'Isolamento por aerossol desde a suspeita, até 4 dias após o início do exantema. Notificação imediata.',
      'Vitamina A (palmitato de retinol) VO no dia da suspeita e no dia seguinte: abaixo de 6 meses 50.000 UI; de 6 a 11 meses 100.000 UI; a partir de 12 meses 200.000 UI. A nota técnica de 2025 pede não partir a cápsula no menor de 6 meses.',
      'Antitérmico por peso. Não há antiviral. Antibiótico só se infecção secundária.',
      'Pneumonia, estridor, desidratação ou toxemia: internar.'
    ],
    note: 'Doses de vitamina A: Ministério da Saúde, Guia de Vigilância e Nota Técnica 02/2025. A ficha adulta está no Pronto-socorro.'
  },
  {
    id: 'rubeola',
    icon: '🦠',
    name: 'Rubéola',
    aliases: ['rubeola', 'manchas', 'exantema roseo'],
    summary: 'Exantema róseo e linfonodo atrás da orelha ou na nuca. Isolar e notificar. Gestante no domicílio muda a urgência do contato.',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Febre baixa, exantema que começa na face e adenomegalia retroauricular, occipital ou cervical.',
      'Suporte e antitérmico por peso. Não há antiviral.',
      'Isolamento por gotículas até 7 dias após o início do exantema.',
      'Afastar gestante suscetível. Notificar a vigilância.',
      'Não vacinar gestante. Contactante gestante: encaminhar ao pré-natal.'
    ],
    note: 'Ministério da Saúde, Guia de Vigilância em Saúde — rubéola. A ficha adulta está no Pronto-socorro.'
  },
  {
    id: 'zika',
    icon: '🦟',
    name: 'Zika',
    aliases: ['zika', 'virus zika', 'manchas'],
    summary: 'Febre baixa, manchas, conjuntivite e dor articular. Sintomático. Não usar anti-inflamatório enquanto dengue não for afastada.',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Febre baixa ou ausente, exantema, conjuntivite não purulenta e artralgia. Diferenciar de dengue e chikungunya.',
      'Hidratar. Paracetamol ou dipirona por peso. Não usar ibuprofeno nem ácido acetilsalicílico enquanto dengue não estiver afastada.',
      'Gestante no domicílio ou adolescente gestante: notificar e encaminhar.',
      'Fraqueza que sobe, sangramento ou prostração: não fechar como zika simples.',
      'Notificar conforme a vigilância local.'
    ],
    note: 'Ministério da Saúde, vigilância de arboviroses. A ficha adulta está no Pronto-socorro.'
  },
  {
    id: 'henoch-schonlein',
    icon: '🦵',
    name: 'Púrpura de Henoch-Schönlein',
    aliases: ['henoch', 'henoch schonlein', 'purpura', 'manchas nas pernas', 'vasculite', 'manchas'],
    summary: 'Manchas elevadas nas pernas e nádegas, com dor abdominal ou articular. Suporte. Corticoide só na dor abdominal intensa, depois de excluir invaginação.',
    doses: ['paracetamol', 'dipirona', 'prednisolona'],
    steps: [
      'Púrpura palpável em pernas e nádegas, sem plaquetopenia como explicação. Pode haver artrite, dor abdominal e alteração urinária.',
      'Suporte e analgesia por peso. Pressão, urina e função renal. A maioria melhora sem imunossupressão.',
      'Dor abdominal intensa ou sangramento digestivo: excluir invaginação antes de corticoide. Prednisolona 1 mg/kg/dia, teto 60 mg, dentro da faixa publicada de 1–2 mg/kg/dia, por 1–2 semanas, só nesse quadro abdominal.',
      'Não usar corticoide para prevenir nefrite. Hematúria, proteinúria ou hipertensão: seguimento.',
      'Edema, oligúria, dor testicular ou abdome agudo: internar ou encaminhar.'
    ],
    note: 'Corticoide abdominal: SHARE e orientação de nefrite, prednisolona 1–2 mg/kg/dia, máximo 60 mg. A calculadora desta aba aplica 1 mg/kg com teto 60 mg. Não usar o corticoide para prevenir acometimento renal.'
  },
  {
    id: 'corpo-estranho-digestivo',
    icon: '⚠️',
    name: 'Ingestão de corpo estranho, pilha ou cáustico',
    aliases: ['ingestao de corpo estranho', 'corpo estranho digestivo', 'pilha', 'bateria', 'engoliu pilha', 'caustico', 'produto de limpeza', 'soda caustica'],
    summary: 'O que foi engolido define a urgência. Pilha e cáustico não esperam. Isto não é corpo estranho de via aérea.',
    doses: ['paracetamol', 'dipirona'],
    steps: [
      'Perguntar o objeto, o horário e se há saliva, dor, vômito ou falta de ar. Via aérea primeiro se houver estridor ou engasgo — aí a ficha é a de via aérea.',
      'Pilha ou bateria: radiografia imediata e retirada urgente se estiver no esôfago. Não dar alimento para “empurrar”.',
      'Cáustico ou produto de limpeza: não provocar vômito, não dar carvão e não neutralizar. Via aérea, jejum e endoscopia conforme o serviço. Levar a embalagem.',
      'Moeda ou objeto rombo no esôfago, com sintoma: endoscopia. Objeto pontiagudo, ímãs ou objeto longo: cirurgia ou endoscopia sem atrasar.',
      'Objeto que já passou ao estômago, criança sem sintoma e objeto pequeno e rombo: observação conforme o serviço. Dor, vômito ou febre: reavaliar.'
    ],
    note: 'Conduta de plantão. Não usar a ficha de corpo estranho em via aérea para ingestão. Analgesia, se houver dor e a via oral estiver liberada, sai da tabela por kg.'
  },
  {
    id: 'pronacao-dolorosa',
    icon: '💪',
    name: 'Pronação dolorosa',
    aliases: ['pronacao dolorosa', 'cotovelo de baba', 'puxou o braco', 'nao usa o braco'],
    summary: 'Criança pequena que deixa de usar o braço depois de um puxão. Sem deformidade e sem queda com trauma direto, a redução costuma resolver na hora.',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno'],
    steps: [
      'História típica: puxão pelo braço, criança de 1 a 4 anos, braço junto ao corpo e recusa a usar a mão. Cotovelo e punho sem deformidade.',
      'Se houver trauma direto, edema, deformidade ou dor óssea, não reduzir às cegas: radiografia e ortopedia.',
      'Redução: cotovelo a 90 graus, pressão no rádio proximal e supinação com flexão, ou hiperpronação, conforme a técnica do serviço. O clique e o uso do braço em poucos minutos confirmam.',
      'Sem melhora: radiografia. Não engessar de rotina a pronação típica que já voltou a usar o braço.',
      'Analgesia por peso se ainda houver dor. Ibuprofeno a partir de 6 meses.'
    ],
    note: 'Conduta de plantão. Sem medicamento específico da redução. A dose útil é a do analgésico por kg, se precisar.'
  },
  {
    id: 'abscesso-periamigdaliano',
    icon: '🦠',
    name: 'Abscesso periamigdaliano',
    aliases: ['abscesso periamigdaliano', 'periamigdaliano', 'voz de batata quente', 'trismo amigdala'],
    summary: 'Dor de garganta de um lado, voz abafada, úvula desviada e dificuldade para abrir a boca. Drenagem e antibiótico. Falta de ar é emergência.',
    doses: ['amox-clav', 'amoxicilina', 'dipirona', 'paracetamol'],
    steps: [
      'Odinofagia intensa, trismo, voz abafada, úvula desviada e abaulamento de um lado. Diferenciar de amigdalite comum.',
      'Via aérea: estridor, sialorreia ou criança que não consegue engolir saliva — emergência, não exame demorado.',
      'Analgesia por peso. Encaminhar para drenagem. Antibiótico não substitui a drenagem.',
      'Se o serviço iniciar antibiótico oral: amoxicilina-clavulanato 45 mg/kg/dia do componente amoxicilina, a mesma regra da calculadora. Amoxicilina simples segue 50 mg/kg/dia se o serviço usar.',
      'Toxemia, extensão cervical ou falha: internação e antibiótico venoso.'
    ],
    note: 'As doses orais são as já usadas nesta aba para amoxicilina e amoxicilina-clavulanato. Não é abscesso de pele.'
  },
  {
    id: 'crianca-que-manca',
    icon: '🦵',
    name: 'Criança que manca',
    aliases: ['crianca que manca', 'manca', 'nao anda', 'claudicacao', 'dor no quadril', 'nao quer andar'],
    summary: 'Mancar ou recusar andar. Separar sinovite, trauma e artrite séptica. Febre com quadril doloroso não vai para casa como “dor de crescimento”.',
    doses: ['paracetamol', 'dipirona', 'ibuprofeno', 'ceftriaxona-grave'],
    steps: [
      'Idade, febre, trauma, tempo de evolução e se a criança apoia o pé. Examinar quadril, joelho, tornozelo e coluna. Dor no joelho pode vir do quadril.',
      'Sem febre, após virose, e ainda apoia: pode ser sinovite transitória, com analgesia por peso e reavaliação. Piora ou febre: rever.',
      'Febre, recusa a apoiar, quadril em flexão ou criança toxemiada: pensar em artrite séptica ou osteomielite. Não atrasar o encaminhamento.',
      'Se o serviço iniciar antibiótico antes da drenagem, a ceftriaxona grave desta tabela é a referência por kg. A decisão é hospitalar.',
      'Trauma com deformidade ou impossibilidade de andar: radiografia. Pronação dolorosa tem ficha própria se o braço é que não se mexe.'
    ],
    note: 'Conduta de plantão. Analgesia e, se o hospital iniciar, ceftriaxona saem das doses por kg desta aba. Não é só “dor no quadril” sem exame.'
  },
  {
    id: 'profilaxia-tetano',
    icon: '💉',
    name: 'Profilaxia antitetânica',
    aliases: ['tetano', 'profilaxia antitetanica', 'vacina antitetanica', 'soro antitetanico'],
    summary: 'Ferida e carteira vacinal. A vacina é 0,5 mL. O soro, quando indicado, é 500 UI, a mesma dose já usada no tratamento hospitalar.',
    doses: ['dipirona', 'paracetamol'],
    steps: [
      'Lavar a ferida e retirar corpo estranho. Mordedura também abre a ficha de mordedura, por causa da raiva.',
      'Carteira completa e reforço em dia: em geral não precisa reforço. Reforço atrasado: vacina dT/dTpa 0,5 mL IM.',
      'Ferida tetanígena com vacina incompleta, desconhecida ou sem reforço: soro antitetânico 500 UI IM ou EV, ou imunoglobulina antitetânica humana 250 UI IM, e vacina 0,5 mL no outro braço.',
      'A dose do soro não muda por ser criança. Conferir o protocolo municipal se a imunoglobulina for a disponível.',
      'Analgesia da ferida por peso.'
    ],
    note: 'Doses de vacina e soro já registradas no tratamento hospitalar de profilaxia antitetânica. A ficha adulta está no Pronto-socorro.'
  },
  {
    id: 'parafimose',
    icon: '⚠️',
    name: 'Parafimose',
    aliases: ['parafimose', 'prepucio preso', 'glande estrangulada'],
    summary: 'Prepúcio retraído que não volta e aperta a glande. Redução urgente. Não é só balanopostite.',
    doses: ['dipirona', 'paracetamol'],
    steps: [
      'Glande exposta, anel de prepúcio atrás da coroa, edema e dor.',
      'Analgesia por peso. Comprimir a glande e o edema e trazer o prepúcio para a frente.',
      'Não forçar se a criança não deixar examinar. Falha, pele escura ou dor que não cede: urologia.',
      'Depois de reduzida, não retrair de novo sem necessidade.',
      'Retenção urinária ou febre: reavaliar, não mandar só pomada.'
    ],
    note: 'A balanopostite só citava avaliação urgente. Esta ficha abre pelo nome e descreve a redução. A ficha adulta está no Pronto-socorro.'
  },
  {
    id: 'ictericia',
    icon: '🟡',
    name: 'Icterícia fora do período neonatal',
    aliases: ['ictericia', 'pele amarela', 'olho amarelo', 'coluria', 'ictericia na crianca'],
    summary: 'Olho ou pele amarela depois do período neonatal. Procurar hepatite, hemólise, obstrução e infecção. Recém-nascido usa a ficha neonatal.',
    doses: ['paracetamol'],
    steps: [
      'Confirmar icterícia em esclera, cor da urina e das fezes, febre, dor abdominal, palidez e viagem ou contato.',
      'Recém-nascido, sobretudo nas primeiras 24 h ou com sucção ruim: ficha de UTI neonatal, não esta.',
      'Criança maior: hidratação, função hepática, bilirrubinas, hemograma e urina. Dor em hipocôndrio direito com febre sugere via biliar ou hepatite.',
      'Sonolência, sangramento, vômitos incoercíveis ou abdome agudo: emergência, não alta com antitérmico.',
      'Evitar medicamento hepatotóxico. Paracetamol só na dose por kg se houver febre ou dor e o fígado não estiver em falência — na dúvida, não medicar e encaminhar.'
    ],
    note: 'Conduta de plantão. Não há dose de fototerapia nesta ficha: fototerapia é do recém-nascido e segue o serviço neonatal.'
  },
  {
    id: 'paralisia-bell',
    icon: '😶',
    name: 'Paralisia de Bell',
    aliases: ['paralisia de bell', 'paralisia facial', 'paralisia facial periferica', 'bell', 'paralisia de bell periferica', 'boca torta', 'desvio de rima'],
    summary: 'Fraqueza aguda de toda a hemiface, inclusive a testa. Proteger o olho. Corticoide por peso se o quadro for típico e recente.',
    psId: 'paralisia-bell',
    doses: ['prednisolona-bell'],
    steps: [
      'Paralisia facial periférica: início em horas até 1–2 dias, fraqueza da testa e da boca do mesmo lado, lagoftalmo, sulco apagado. Bell é diagnóstico de exclusão, mais comum depois dos 2 anos.',
      'Causa central: testa poupada, fraqueza de braço ou perna, fala alterada, diplopia, ataxia, cefaleia súbita ou rebaixamento. Não tratar como Bell — seguir o fluxo de AVC e imagem.',
      'Outras causas: otite, otorreia ou mastoidite; trauma de face ou crânio; vesículas no pavilhão ou no conduto (Ramsay Hunt); paralisia bilateral (Lyme-símile no Brasil, Guillain-Barré); palidez, equimose ou linfonodo (pensar em neoplasia); hipertensão. Abaixo de 2 anos o quadro idiopático é incomum.',
      'Olho que não fecha: lágrima artificial durante o dia, pomada lubrificante à noite e oclusão para dormir. Encaminhar se houver dor ocular, hiperemia ou suspeita de abrasão.',
      'Se Bell típica e início recente, de preferência em até 72 h: prednisolona 1 mg/kg/dia VO, 1 vez ao dia pela manhã, por 10 dias, máx. 60 mg/dia. Prednisona usa a mesma dose em mg. Não usar antiviral de rotina. Vesículas: aciclovir e otorrino — a dose desta aba é a de varicela, conferir o esquema do serviço.',
      'Retorno em 1–2 semanas. Sem melhora importante, piora ou outro sinal neurológico: imagem e neurologia. Não iniciar corticoide se houver suspeita de leucemia até o hemograma.'
    ],
    note: 'Dose pediátrica: Sociedade Brasileira de Otologia, 2023, prednisona ou prednisolona 1 mg/kg por 10 dias. A calculadora desta aba já limita prednisolona a 60 mg; a bula limita 80 mg/dia. Em adultos a evidência sustenta corticoide; na criança o benefício é incerto, e a maioria recupera. A ficha adulta está no Pronto-socorro.'
  }
];

function pedFindDrug (id) {
  return PED_IV_ORAL_DRUGS.find(d => d.id === id) || null;
}

function pedEmergencyHtml (item) {
  if (!item) return '';
  if (item.reuse) return pedExistingProtocolHtml(item.reuse) || ('<p>' + item.summary + '</p>');
  if (item.reuseHtml === 'pals') return pedPalsHtml() || ('<p>' + item.summary + '</p>');
  return item.html || ('<p>' + item.summary + '</p>');
}

function pedSearchCatalog () {
  const items = [
    { id: 'hub', title: 'Pediatria — atendimento', tab: 'inicio', keywords: 'pediatria crianca pediatrico plantao pediatrico aba pediatria febre queixa peso idade paracetamol' },
    { id: 'doses', title: 'Doses pediátricas por kg', tab: 'doses', keywords: 'dose por kg mg kg endovenosa oral pediatrica' },
    { id: 'calc', title: 'Calculadora pediátrica', tab: 'calculadora', keywords: 'calculadora pediatrica peso idade' },
    { id: 'sinais', title: 'Sinais vitais e peso pediátrico', tab: 'sinais', keywords: 'sinais vitais frequencia cardiaca peso estimado broselow holliday' },
    { id: 'doencas', title: 'Doenças comuns da infância', tab: 'doencas', keywords: 'doencas infancia alergia otite escabiose pediatria' }
  ];
  PED_CONDITIONS.forEach(item => {
    items.push({
      id: 'doenca-' + item.id,
      title: 'Pediatria — ' + item.name,
      tab: 'doencas',
      conditionId: item.id,
      keywords: (item.aliases || []).join(' ') + ' ' + item.name + ' doenca infancia pediatria'
    });
  });
  PED_EMERGENCIES.forEach(em => {
    items.push({
      id: em.id,
      title: 'Pediatria — ' + em.name,
      tab: 'emergencias',
      emergencyId: em.id,
      keywords: (em.aliases || []).join(' ') + ' ' + em.name + ' emergencia pediatrica'
    });
  });
  PED_IV_ORAL_DRUGS.forEach(drug => {
    items.push({
      id: 'dose-' + drug.id,
      title: 'Dose pediátrica — ' + drug.name,
      tab: 'inicio',
      drugId: drug.id,
      keywords: drug.name + ' ' + drug.doseLabel + ' ' + (drug.concLabel || '') + ' ' + (drug.routes || []).join(' ') + ' mg kg pediatria apresentacao gotas suspensao xarope comprimido febre'
    });
  });
  return items;
}
