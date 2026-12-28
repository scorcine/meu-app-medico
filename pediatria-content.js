/* Pediatria — conteúdo de plantão (doses reutilizam calculadora e guia existentes) */

const PED_HUB_TABS = [
  { id: 'inicio', label: 'Visão geral' },
  { id: 'emergencias', label: 'Emergências' },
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
    group: 'endovenosa',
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
    group: 'endovenosa',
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
    group: 'ambas',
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
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: 'gotas ' + Math.max(1, Math.round(mg / 25)) + ' · EV ' + pedHubFmt(mg / 500, 2) + ' mL (500 mg/mL)' };
    }
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    group: 'oral',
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
      return { doseText: pedHubFmt(mg, 0) + ' mg', volumeText: pedHubFmt(mg / 32, 1) + ' mL da suspensão 32 mg/mL' };
    }
  },
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno',
    group: 'oral',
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
    group: 'oral',
    routes: ['VO'],
    doseLabel: '50 mg/kg/dia',
    maxLabel: '3.000 mg/dia',
    concLabel: '50 mg/mL ou 25 mg/mL',
    freq: '8/8 h',
    source: 'common',
    commonId: 'amoxicilina',
    prep: 'Dividir a dose diária da calculadora em 3 tomadas. Preferir suspensão.',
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
    group: 'oral',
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
    group: 'oral',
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
      return { doseText: pedHubFmt(mg, 0) + ' mg no dia 1', volumeText: pedHubFmt(mg / 40, 1) + ' mL (40 mg/mL)' };
    }
  },
  {
    id: 'cefalexina',
    name: 'Cefalexina',
    group: 'oral',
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
    group: 'oral',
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
    group: 'ambas',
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
    group: 'inalatoria',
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
    { id: 'sinais', title: 'Sinais vitais e peso pediátrico', tab: 'sinais', keywords: 'sinais vitais frequencia cardiaca peso estimado broselow holliday' }
  ];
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
