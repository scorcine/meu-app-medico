/* Pediatria — conteúdo de plantão (doses reutilizam calculadora e guia existentes) */

const PED_HUB_TABS = [
  { id: 'inicio', label: 'Visão geral' },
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
    prep: 'Preferir se choque, asma ou instabilidade. IM 4–5 mg/kg se sem acesso. Não é manutenção — sedação pós-IOT adulta está no guia de via aérea.',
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
    name: 'Ceftriaxona — infecção grave / meningite',
    group: 'antibiotico',
    routes: ['EV', 'IM'],
    doseLabel: '50 mg/kg (calculadora) · 100 mg/kg se meningite/sepse',
    maxLabel: '2 g/dia na calculadora · até 4 g/dia em meningite (protocolo local)',
    concLabel: 'reconstituir 1 g conforme bula',
    freq: '1×/dia ou 12/12 h se dose alta',
    source: 'common',
    commonId: 'ceftriaxona',
    prep: 'A calculadora usa 50 mg/kg/dia (máx. 2 g). Em meningite, muitos protocolos usam 100 mg/kg/dia — confirmar serviço. RN: cautela com hiperbilirrubinemia e cálcio EV.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'ceftriaxona');
      const daily = found ? found.calc.dose : Math.min(50 * peso, 2000);
      const mening = Math.min(100 * peso, 4000);
      return {
        doseText: pedHubFmt(daily, 0) + ' mg/dia (calculadora) · meningite até ' + pedHubFmt(mening, 0) + ' mg/dia',
        volumeText: 'reconstituição institucional'
      };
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
    routes: ['VO', 'VR'],
    doseLabel: '15 mg/kg',
    maxLabel: '750 mg/dose na calculadora · 60 mg/kg/dia',
    concLabel: '32 mg/mL · gotas 200 mg/mL',
    freq: '6/6 h',
    source: 'common',
    commonId: 'paracetamol',
    prep: 'Reutilizar as apresentações da calculadora (suspensão, gotas, comprimido).',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'paracetamol');
      const mg = found ? found.calc.dose : Math.min(15 * peso, 750);
      const drops = Math.max(1, Math.round(mg / 13));
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 32, 1) + ' mL da suspensão 32 mg/mL · ' + drops + ' gotas (200 mg/mL, ≈ 13 mg/gota)' };
    }
  },
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno',
    group: 'sintomatico',
    routes: ['VO'],
    doseLabel: '10 mg/kg',
    maxLabel: '400 mg/dose · 40 mg/kg/dia',
    concLabel: '20 mg/mL (100 mg/5 mL)',
    freq: '6/8 h',
    source: 'common',
    commonId: 'ibuprofeno',
    prep: 'Evitar < 6 meses, desidratação, varicela e dengue. Mesma regra da calculadora.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'ibuprofeno');
      const mg = found ? found.calc.dose : Math.min(10 * peso, 400);
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 20, 1) + ' mL (20 mg/mL)' };
    }
  },
  {
    id: 'amoxicilina',
    name: 'Amoxicilina',
    group: 'antibiotico',
    routes: ['VO'],
    doseLabel: '50 mg/kg/dia',
    maxLabel: '3.000 mg/dia',
    concLabel: '50 mg/mL ou 25 mg/mL',
    freq: '8/8 h',
    source: 'common',
    commonId: 'amoxicilina',
    prep: 'Dividir a dose diária da calculadora em 3 tomadas. Preferir suspensão. Teto da calculadora: 3.000 mg/dia, igual à otite no PS. Na faringite, o texto do PS cita máx. 1 g/dia e o guia ANVISA de APS cita máx. 500 mg/dose — confirmar o protocolo do serviço.',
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
    concLabel: '~50 mg/mL de amoxicilina (400+57 mg/5 mL)',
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
    concLabel: '50 mg/mL (250 mg/5 mL)',
    freq: '6/6 h',
    source: 'common',
    commonId: 'cefalexina',
    prep: 'Mesma posologia da calculadora.',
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
    concLabel: '3 mg/mL',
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
    prep: 'Ampola 4 mg/mL por VO diluída ou IM. Mesma dose da calculadora.',
    calc (peso) {
      const found = pedCommonMedDose(peso, 'dexametasona');
      const mg = found ? found.calc.dose : Math.min(0.6 * peso, 16);
      return { doseText: pedHubFmt(mg, 1) + ' mg', volumeText: pedHubFmt(mg / 4, 2) + ' mL (4 mg/mL)' };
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
    prep: 'IM profunda. Não usar benzatina por via EV. ANVISA 2024: ≤ 30 kg 600.000 UI; ≥ 30 kg 1.200.000 UI. AIDPI usa corte de 20 kg e vários protocolos usam 27 kg — confirmar o serviço. Observar 30 min pelo risco de anafilaxia.',
    calc (peso) {
      const far = peso < 30 ? 600000 : 1200000;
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
    prep: '150 mg/kg/dia usual. Meningite: 200 mg/kg/dia. Não é esquema de UTI neonatal.',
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
    concLabel: 'ampola usual 40 mg/mL ou 10 mg/mL — conferir',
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
    doseLabel: '10 mg/kg/dose',
    maxLabel: '500 mg/dose',
    concLabel: 'suspensão 40 mg/mL · EV 5 mg/mL',
    freq: '8/8 h',
    source: 'hub',
    prep: 'Anaeróbios: 10 mg/kg/dose 8/8 h. No PS, giardíase pediátrica está como 15 mg/kg/dia 8/8 h por 5 dias — usar esse esquema na parasitose, não a dose de anaeróbio. EV correr conforme bula.',
    calc (peso) {
      const mg = Math.min(10 * peso, 500);
      return { doseText: pedHubFmt(mg, 0) + ' mg/dose', volumeText: 'VO ' + pedHubFmt(mg / 40, 1) + ' mL · EV ' + pedHubFmt(mg / 5, 1) + ' mL' };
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
    concLabel: 'EV 150 mg/mL · VO conforme apresentação local',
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
    prep: '≥ 12 meses: ≤ 15 kg 30 mg; 15–23 kg 45 mg; 23–40 kg 60 mg; > 40 kg 75 mg. 1–8 meses: 3 mg/kg. 9–11 meses: 3,5 mg/kg.',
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
    prep: 'Prurido e urticária. Sedação. Cautela se QT longo. O PS adulto cita 25 mg — na criança use mg/kg.',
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
    concLabel: 'gotas conforme apresentação · EV/IM 50 mg/mL',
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
    concLabel: 'solução conforme apresentação local',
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
    prep: 'O fluxo de hipoglicemia cita 0,5 mg abaixo de 20–25 kg e 1 mg acima. Entre 20 e 25 kg, confirmar o protocolo. Se consciente, preferir glicose oral. Com acesso, G10% 5 mL/kg.',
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
        <li>Sem acesso: glucagon IM 0,5 mg (&lt; 20–25 kg) ou 1 mg (≥ 20–25 kg).</li>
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
      <p>A sequência rápida e a sedação pós-IOT do adulto estão no guia de emergência. Não usar dose adulta na criança.</p>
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
    aliases: ['alergia', 'urticaria', 'prurido alergico', 'angioedema'],
    summary: 'Anti-histamínico por peso. Se via aérea, respiração ou choque, tratar como anafilaxia.',
    psId: 'alergia-anafilaxia',
    doses: ['loratadina', 'desloratadina', 'dexclorfeniramina', 'hidroxizina', 'prednisolona', 'adrenalina-anafilaxia'],
    steps: [
      'Urticária isolada, sem dispneia, estridor, vômitos repetidos ou hipotensão: anti-histamínico e observar.',
      'Preferir loratadina ou desloratadina se a sedação atrapalha. Dexclorfeniramina e hidroxizina sedam.',
      'O texto do PS cita hidroxizina 25 mg e dexclorfeniramina 2 mg — essas são doses adultas. Na criança, usar a dose por kg.',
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
      'Adjuvante só depois da adrenalina: dexclorfeniramina 0,05 mg/kg. Hidrocortisona se o serviço usar corticoide.',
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
    note: 'Reutiliza o protocolo de otite média do Pronto-socorro. As doses adultas daquele texto não valem para a criança.'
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
      'Celulite periauricular, febre ou imunossupressão: amoxicilina-clavulanato por peso. O PS lista a dose adulta de 875/125 mg — não usar essa dose na criança.'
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
      'Menor de 15 kg, gestante ou falha da permetrina: enxofre 6–10% conforme o PS. Ivermectina 200 mcg/kg só com peso ≥ 15 kg.',
      'Prurido: hidroxizina ou dexclorfeniramina por kg. O PS cita 25 mg e 2 mg, que são doses adultas.',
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
    doses: ['cefalexina', 'amox-clav', 'clindamicina', 'smx-tmp'],
    steps: [
      'Crostas melicéricas ou bolhas. Comum na infância. Higiene e remoção suave das crostas.',
      'Até cerca de 3 lesões: mupirocina 2% 3×/dia por 5–7 dias, como no PS.',
      'Forma extensa ou bolhosa: cefalexina por peso. O PS cita 500 mg, que é dose adulta.',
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
      'Se tratar: amoxicilina 50 mg/kg/dia por 10 dias. A calculadora usa teto de 3 g/dia. O PS de faringite cita máx. 1 g/dia e o guia ANVISA cita máx. 500 mg/dose — confirmar o protocolo do serviço antes de prescrever.',
      'Adesão duvidosa: penicilina benzatina IM dose única. Cortes de peso divergem (AIDPI 20 kg, vários protocolos 27 kg, ANVISA 30 kg). Observar 30 min.',
      'Alergia: azitromicina ou clindamicina por peso. Trismo, voz abafada ou abaulamento: abscesso, não é só amigdalite.'
    ],
    note: 'O protocolo de amigdalite do Pronto-socorro orienta teste, complicação e duração. A dose pediátrica de amoxicilina da calculadora permanece a referência da aba de doses.'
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
    note: 'O protocolo de sinusite do Pronto-socorro é sobretudo adulto. Na criança, usar as doses por kg.'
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
      'Contar a frequência respiratória e ver tiragem, gemido, batimento de asa nasal e saturação. O protocolo do PS usa CURB-65, que é escore de adulto.',
      'Ambiente: criança toxemiada, hipoxêmica, que não aceita líquido ou com idade muito baixa precisa de internação e avaliação de sepse.',
      'Ambulatorial típica, via oral ok: amoxicilina 50 mg/kg/dia, a mesma da calculadora. Macrolídeo se suspeita de atípico, sobretudo no escolar.',
      'Grave ou sem via oral: ceftriaxona. A calculadora usa 50 mg/kg/dia; pneumonia grave e meningite podem pedir 100 mg/kg/dia — seguir o serviço.',
      'Sibilância associada: ver asma. Lactente chiando no primeiro episódio: ver bronquiolite, que não se trata como pneumonia de rotina.'
    ],
    note: 'Não copiar as doses adultas de amoxicilina-clavulanato, levofloxacino e ceftriaxona do texto de pneumonia do Pronto-socorro.'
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
      'Sem resposta: o fluxo de asma grave inclui sulfato de magnésio. O texto adulto do PS não substitui esse fluxo.'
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
      'O protocolo de cistite do PS é de mulher adulta: nitrofurantoína 100 mg e fosfomicina 3 g não são a dose pediátrica.',
      'ITU baixa em criança maior, sem febre: nitrofurantoína por peso, se a função renal permitir, ou cefalexina. Pielonefrite: ver a ficha de ITU alta.',
      'Menor de 2–3 meses com ITU febril: investigar e internar conforme o protocolo local. Febre no lactente jovem está na emergência correspondente.'
    ],
    note: 'Reutiliza o alerta do PS de excluir pielonefrite. As doses adultas daquele texto ficam de fora da prescrição pediátrica.'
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
    note: 'O protocolo de pielonefrite do Pronto-socorro traz a investigação. Usar dose pediátrica, não a ceftriaxona 1 g fixa do texto adulto.'
  },
  {
    id: 'diarreia',
    icon: '🚽',
    name: 'Diarreia e gastroenterite',
    aliases: ['diarreia', 'gastroenterite', 'desidratacao', 'sro'],
    summary: 'Soro de reidratação e zinco. Antibiótico não é rotina. Classificar desidratação.',
    psId: 'diarreia-gastroenterite',
    emergencyId: 'desidratacao-ped',
    doses: ['zinco', 'ondansetrona'],
    steps: [
      'Classificar hidratação. Plano A, B ou C e os volumes estão na emergência de desidratação e na calculadora.',
      'Soro de reidratação oral é o tratamento. Manter alimentação.',
      'Zinco: 10 mg/dia até 6 meses e 20 mg/dia de 6 meses a 5 anos, por 10–14 dias, junto com o soro.',
      'Ondansetrona se vômitos e idade compatível com a calculadora, para facilitar a via oral.',
      'O PS cita racecadotril 100 mg, ciprofloxacino e sulfametoxazol em dose adulta. Na criança, antibiótico só em disenteria grave ou indicação específica, com dose pediátrica. Evitar loperamida.'
    ],
    note: 'Hidratação reutiliza o fluxo pediátrico e a calculadora. O texto de diarreia do PS é sobretudo adulto.'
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
    note: 'O protocolo de vômitos do Pronto-socorro ajuda no diagnóstico diferencial. Doses adultas de antiemético não entram na criança.'
  },
  {
    id: 'constipacao',
    icon: '🔄',
    name: 'Constipação',
    aliases: ['constipacao', 'intestino preso', 'fecaloma'],
    summary: 'Excluir abdome agudo. Desimpactar se fecaloma e orientar manutenção. Não é quadro de antibiótico.',
    psId: 'constipacao',
    doses: ['escopolamina'],
    steps: [
      'Dor abdominal, fezes endurecidas e escape. Examinar o abdome: defesa, massa ou distensão importante pedem outra hipótese.',
      'Sinais de alarme: vômitos biliosos, sangue, atraso de eliminação de mecônio, déficit neurológico ou falha de crescimento.',
      'Desimpactação e manutenção seguem o protocolo do serviço. Aumentar líquido e fibra quando a idade permitir.',
      'Escopolamina só se cólica, na dose da bula por faixa etária. Não trata a constipação.'
    ],
    note: 'Reutiliza o protocolo de constipação do Pronto-socorro, que inclui doses adultas de laxante — conferir a apresentação pediátrica local.'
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
      'Giardíase no PS pediátrico: metronidazol 15 mg/kg/dia dividido 8/8 h por 5 dias. A linha de metronidazol da tabela mostra também a dose de anaeróbio, que é maior — na giardíase, usar o esquema do PS.',
      'Secnidazol 30 mg/kg em dose única é alternativa prática para giárdia, se a apresentação pediátrica estiver disponível.',
      'Amebíase: o PS traz metronidazol adulto. Na criança, calcular por kg e seguir o tempo do protocolo, não a cápsula de 750 mg.',
      'Diarreia com desidratação: primeiro hidratar. Contactantes em parasitose contagiosa.'
    ],
    note: 'Reutiliza o protocolo de parasitoses do Pronto-socorro. Onde o texto só traz dose adulta, a dose da criança está na aba Doses / kg.'
  },
  {
    id: 'candidiase-oral',
    icon: '🔬',
    name: 'Candidíase oral',
    aliases: ['sapinho', 'candidiase', 'moniliase'],
    summary: 'Placas brancas que não saem à raspagem leve. Nistatina por faixa etária, não a colher adulta.',
    psId: 'candidiase',
    doses: ['nistatina'],
    steps: [
      'Placas brancas na mucosa, comuns após antibiótico ou em lactente. Diferenciar de resto de leite, que sai com facilidade.',
      'Nistatina 100.000 UI/mL: cerca de 1 mL no recém-nascido, 2 mL no lactente e 4–6 mL na criança maior, 4×/dia. Pincelar e manter alguns dias depois de sumir a placa.',
      'O PS cita 4–6 mL de gargarejo, volume da criança maior ou do adulto que já gargareja.',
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
      'Alérgica com rinite: loratadina por peso se a idade permitir. O PS cita loratadina 10 mg, dose de criança maior ou adulto.',
      'Recém-nascido com secreção: oftalmia neonatal, avaliação imediata. Dor, fotofobia, trauma ou lente de contato: não tratar como conjuntivite comum.'
    ],
    note: 'O protocolo de conjuntivite do Pronto-socorro diferencia as formas. Esta ficha não repete o colírio adulto.'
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
      'Loratadina ou desloratadina pela faixa de peso e idade. O PS cita 10 mg e 5 mg, que são doses de criança maior ou adulto.',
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
      'Oseltamivir se influenza suspeita ou confirmada e início precoce, ou doença grave. A dose por faixa de peso está na tabela; o PS resume abaixo de 15 kg como 3 mg/kg, que vale sobretudo no lactente — conferir a faixa.',
      'Dispneia, saturação baixa, recusa de líquidos ou piora depois de melhora: reavaliar pneumonia e desidratação.'
    ],
    note: 'Reutiliza o protocolo de gripe do Pronto-socorro. A dose adulta de oseltamivir 75 mg só vale acima de 40 kg.'
  },
  {
    id: 'dengue',
    icon: '🦟',
    name: 'Dengue',
    aliases: ['dengue', 'dor no corpo', 'prova do laco'],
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
    aliases: ['varicela', 'catapora', 'vesicula'],
    summary: 'Vesículas em vários estágios. Aciclovir se risco ou início precoce. Isolamento.',
    doses: ['aciclovir', 'paracetamol', 'hidroxizina', 'loratadina'],
    steps: [
      'Febre e vesículas que surgem em surtos, inclusive no couro cabeludo. Contágio alto.',
      'Criança hígida e quadro leve: sintomático, higiene e isolamento até crostas.',
      'Aciclovir oral se imunossupressão, adolescente, doença cutânea extensa ou início nas primeiras 24 h, conforme o serviço. Dose 20 mg/kg, máx. 800 mg.',
      'Evitar ibuprofeno na varicela, pelo risco de infecção de pele. Não usar ácido acetilsalicílico.',
      'Dispneia, cefaleia intensa, lesão hemorrágica ou toxemia: complicação, avaliar internação e aciclovir venoso.'
    ],
    note: 'Não há ficha específica de varicela no Pronto-socorro. Herpes-zóster é outro protocolo e não substitui esta orientação.'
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
      'Lesão só de um lado, toxemia ou incapacidade de engolir saliva: reavaliar. O protocolo de afta do PS inclui adulto.'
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
    { id: 'hub', title: 'Pediatria — atendimento', tab: 'inicio', keywords: 'pediatria crianca pediatrico plantao pediatrico aba pediatria' },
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
      tab: 'doses',
      drugId: drug.id,
      keywords: drug.name + ' ' + drug.doseLabel + ' ' + (drug.routes || []).join(' ') + ' mg kg pediatria'
    });
  });
  return items;
}
