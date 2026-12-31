/* Tratamento hospitalar — condições com medicação IM/EV e navegação */

const MEDHUB_TH_BUILD = 'th-labirintite-v1';

const TH_CONTENT = Object.assign(
  {},
  typeof TH_CONTENT_1 !== 'undefined' ? TH_CONTENT_1 : {},
  typeof TH_CONTENT_2 !== 'undefined' ? TH_CONTENT_2 : {}
);

const TH_CONDITIONS = [
  { id: 'cefaleia', name: 'Cefaleia (tensional, enxaqueca)', icon: '🤕', aliases: ['cefaleia', 'cefaleias', 'dor de cabeca', 'dor cabeca', 'enxaqueca', 'migranea', 'migraine', 'headache'] },
  { id: 'ansiedade-panico', name: 'Crise de ansiedade / pânico', icon: '😰', aliases: ['ansiedade', 'panico', 'crise de panico', 'crise ansiedade'] },
  { id: 'anafilaxia', name: 'Anafilaxia / urticária grave', icon: '🐝', aliases: ['anafilaxia', 'alergia grave', 'urticaria grave'] },
  { id: 'anemia-falciforme', name: 'Anemia falciforme — crise álgica', icon: '🩸', aliases: ['falciforme', 'crise algica falciforme'] },
  { id: 'abscesso-cutaneo', name: 'Abscesso cutâneo pós-drenagem', icon: '💉', aliases: ['abscesso', 'abscesso cutaneo'] },
  { id: 'abstinencia-alcool', name: 'Abstinência alcoólica / delirium tremens', icon: '🍺', aliases: ['abstinencia alcoolica', 'delirium tremens', 'dt'] },
  { id: 'agitacao-psiquiatrica', name: 'Agitação psicomotora / delirium', icon: '🧠', aliases: ['agitacao', 'agitacao psicomotora', 'delirium'] },
  { id: 'apendicite', name: 'Apendicite aguda (pré-operatório)', icon: '🩹', aliases: ['apendicite'] },
  { id: 'artralgia-dor-msk', name: 'Artralgia / dor musculoesquelética', icon: '🦴', aliases: ['artralgia', 'dor musculoesqueletica', 'dor muscular', 'dor articular', 'ombro', 'dor ombro', 'dor no ombro', 'omalgia', 'dor de ombro', 'joelho', 'dor joelho', 'cervicalgia', 'dor cervical', 'msk'] },
  { id: 'ascite', name: 'Ascite (cirrose / hipertensão portal)', icon: '🫃', aliases: ['ascite', 'ascites', 'barriga dagua', 'barriga d agua', 'liquido na barriga', 'cirrose com ascite', 'peritonite bacteriana espontanea', 'pbe', 'paracentese'] },
  { id: 'asma-broncoespasmo', name: 'Asma / broncoespasmo', icon: '🌬️', aliases: ['asma', 'broncoespasmo', 'crise asmatica'] },
  { id: 'celulite-erisipela', name: 'Celulite / erisipela', icon: '🦠', aliases: ['celulite', 'erisipela'] },
  { id: 'cetoacidose-dm', name: 'Cetoacidose diabética', icon: '🩸', aliases: ['cetoacidose', 'cad'] },
  { id: 'colica-renal', name: 'Cólica renal', icon: '💎', aliases: ['colica renal', 'calculo renal', 'litíase', 'litiase'] },
  { id: 'colecistite', name: 'Colecistite aguda', icon: '🫃', aliases: ['colecistite'] },
  { id: 'convulsao-eme', name: 'Crise convulsiva / EME', icon: '⚡', aliases: ['convulsao', 'crise convulsiva', 'eme', 'estado de mal'] },
  { id: 'crise-hipertensiva', name: 'Crise hipertensiva', icon: '🔴', aliases: ['crise hipertensiva', 'emergencia hipertensiva'] },
  { id: 'crise-tireotoxica', name: 'Crise tireotóxica / tempestade tiroidiana', icon: '🦋', aliases: ['crise tireotoxica', 'tempestade tiroidiana'] },
  { id: 'dengue-dor', name: 'Dengue — analgesia hospitalar', icon: '🦟', aliases: ['dengue'] },
  { id: 'diverticulite', name: 'Diverticulite aguda complicada', icon: '🩹', aliases: ['diverticulite'] },
  { id: 'disturbios-eletroliticos', name: 'Distúrbios hidroeletrolíticos sintomáticos', icon: '⚗️', aliases: ['hipercalemia', 'hipocalemia', 'eletrolito', 'hipernatremia'] },
  { id: 'dor-abdominal', name: 'Dor abdominal aguda', icon: '🫃', aliases: ['dor abdominal', 'abdomen agudo', 'dor de barriga'] },
  { id: 'dor-toracica', name: 'Dor torácica / SCA suspeita', icon: '❤️‍🔥', aliases: ['dor toracica', 'dor no peito', 'sca', 'infarto'] },
  { id: 'dpoc-exacerbada', name: 'DPOC exacerbada', icon: '🫁', aliases: ['dpoc', 'exacerbacao dpoc'] },
  { id: 'edema-pulmao-ic', name: 'Edema agudo de pulmão / IC descompensada', icon: '🫁', aliases: ['edema pulmonar', 'eap', 'ic descompensada'] },
  { id: 'flebite', name: 'Flebite / tromboflebite', icon: '🦵', aliases: ['flebite', 'tromboflebite'] },
  { id: 'gonorreia-ist', name: 'Gonorreia / cervicite ou uretrite', icon: '🔬', aliases: ['gonorreia', 'uretrite', 'cervicite'] },
  { id: 'gota-crise', name: 'Gota — crise aguda', icon: '🦶', aliases: ['gota', 'crise de gota'] },
  { id: 'hda', name: 'Hemorragia digestiva alta', icon: '🩸', aliases: ['hda', 'hemorragia digestiva'] },
  { id: 'herpes-zoster', name: 'Herpes zóster (internação / imunossuprimido)', icon: '🔬', aliases: ['herpes zoster', 'zoster'] },
  { id: 'hipoglicemia', name: 'Hipoglicemia', icon: '🍬', aliases: ['hipoglicemia'] },
  { id: 'hiponatremia', name: 'Hiponatremia — reposição de sódio', icon: '🧂', aliases: ['hiponatremia', 'sodio baixo', 'nacl 3%', 'salina hipertonica', 'siadh', 'reposicao de sodio', 'sodio'] },
  { id: 'influenza-gripe', name: 'Influenza / gripe com complicação', icon: '🤧', aliases: ['influenza', 'gripe'] },
  { id: 'intoxicacoes-exogenas', name: 'Intoxicações exógenas', icon: '☠️', aliases: ['intoxicacao', 'intoxicacao exogena'] },
  { id: 'leptospirose', name: 'Leptospirose — forma grave', icon: '🦠', aliases: ['leptospirose'] },
  { id: 'lombalgia-ciatalgia', name: 'Lombalgia / ciatalgia', icon: '🦴', aliases: ['lombalgia', 'ciatalgia', 'dor lombar', 'dor nas costas', 'ciatica'] },
  { id: 'malaria-grave', name: 'Malária grave', icon: '🦟', aliases: ['malaria'] },
  { id: 'meningite-bacteriana', name: 'Meningite bacteriana', icon: '🧠', aliases: ['meningite'] },
  { id: 'nausea-vomitos', name: 'Náusea e vômitos', icon: '🤢', aliases: ['nausea', 'nauseas', 'vomito', 'vomitos', 'emese', 'enjoo'] },
  { id: 'pancreatite', name: 'Pancreatite aguda', icon: '🫃', aliases: ['pancreatite'] },
  { id: 'pielonefrite', name: 'Pielonefrite / ITU alta', icon: '💧', aliases: ['pielonefrite', 'itu alta', 'infeccao urinaria alta'] },
  { id: 'pneumonia', name: 'Pneumonia (internação)', icon: '🫁', aliases: ['pneumonia', 'pac'] },
  { id: 'pre-eclampsia-eclampsia', name: 'Pré-eclâmpsia / eclâmpsia', icon: '🤰', aliases: ['pre eclampsia', 'eclampsia'] },
  { id: 'profilaxia-antirrabica', name: 'Profilaxia antirrábica', icon: '🐕', aliases: ['antirrabica', 'raiva'] },
  { id: 'profilaxia-tetano', name: 'Profilaxia antitetânica', icon: '💉', aliases: ['tetano', 'antitetanica'] },
  { id: 'queimadura', name: 'Queimadura — analgesia e hidratação', icon: '🔥', aliases: ['queimadura'] },
  { id: 'sepse-infeccao-grave', name: 'Sepse / infecção grave', icon: '🩸', aliases: ['sepse', 'sepsis', 'infeccao grave'] },
  { id: 'vertigem-vestibular', name: 'Labirintite / vertigem vestibular aguda', icon: '🌀', aliases: ['vertigem', 'labirintite', 'tontura vestibular', 'labirin', 'labirim', 'betaistina'] }
];

function thNormText (text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const TH_MIN_QUERY_LENGTH = 4;

function thParseQueixaSegments (queixa) {
  const list = Array.isArray(queixa)
    ? queixa.map(s => String(s || ''))
    : String(queixa || '').split(/[,;\n]+|\s+\be\s+|\s+\/\s+|\s+\+\s+/i);

  return list
    .map(s => s.trim())
    .filter(s => thNormText(s).length >= TH_MIN_QUERY_LENGTH);
}

/** Palavra inteira evita que trechos curtos casem no meio de outro termo */
function thHasWord (haystack, needle) {
  if (!needle || needle.length < 3) return false;
  return new RegExp(`(^|\\s)${needle}(\\s|$)`).test(haystack);
}

function thMatchScore (cond, norm) {
  if (!norm || norm.length < TH_MIN_QUERY_LENGTH) return 0;
  let score = 0;
  const aliases = (cond.aliases || []).map(thNormText);
  const nameNorm = thNormText(cond.name);

  if (aliases.some(a => a === norm)) score += 200;
  else if (aliases.some(a => a.length >= 4 && (thHasWord(norm, a) || thHasWord(a, norm)))) score += 120;
  else if (thHasWord(nameNorm, norm)) score += 90;

  if (/ombro|omalgia|joelho|cervical|musculoesquelet|artralgia|dor muscular/.test(norm) && cond.id === 'artralgia-dor-msk') {
    score += 80;
  }
  if (/cefaleia|dor de cabeca|enxaqueca|migranea|headache/.test(norm) && cond.id === 'cefaleia') {
    score += 80;
  }

  return score;
}

function thMatchConditions (queixa) {
  const queries = thParseQueixaSegments(queixa);
  const byId = new Map();

  queries.forEach(q => {
    const norm = thNormText(q);
    if (norm.length < TH_MIN_QUERY_LENGTH) return;

    let best = null;
    TH_CONDITIONS.forEach(cond => {
      const score = thMatchScore(cond, norm);
      if (score >= 90 && (!best || score > best.score)) best = { cond, score };
    });

    if (best) {
      const prev = byId.get(best.cond.id);
      if (!prev || best.score > prev.score) byId.set(best.cond.id, best);
    }
  });

  return [...byId.values()]
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.cond);
}

function thFilterConditions (query) {
  const q = thNormText(query);
  if (!q) return TH_CONDITIONS;
  const matched = thMatchConditions(query);
  if (matched.length) return matched;
  return TH_CONDITIONS.filter(c => {
    const hay = thNormText([c.name, ...(c.aliases || [])].join(' '));
    return hay.includes(q);
  });
}

function getThConditionHtml (condition) {
  return TH_CONTENT[condition.id] || `
    <p class="coming-soon">Conteúdo de <strong>${condition.name}</strong> em construção.</p>
    <p class="emerg-note">Build Tratamento hospitalar: <strong>${MEDHUB_TH_BUILD}</strong></p>`;
}

TH_CONDITIONS.forEach(c => {
  c.html = getThConditionHtml(c);
});

let currentThConditionId = null;
const thSelectedMedKeys = new Set();
const thSelectedRoutes = new Map();
const thDrugRoutePref = new Map();
/* Fármaco repetido em outra condição fica espelhado e travado, para não prescrever duas vezes */
const thDrugOwner = new Map();

/** Separa por "·" apenas fora de parênteses, para não quebrar "(dor intensa · curto prazo)" */
function thSplitOutsideParens (text) {
  const parts = [];
  let depth = 0;
  let buffer = '';

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);

    const isSeparator = depth === 0 && (ch === '·' || ch === '•') &&
      /\s/.test(text[i - 1] || ' ') && /\s/.test(text[i + 1] || ' ');

    if (isSeparator) {
      parts.push(buffer);
      buffer = '';
    } else {
      buffer += ch;
    }
  }
  parts.push(buffer);

  return parts.map(p => p.trim()).filter(Boolean);
}

function thSplitMedChoices (liText) {
  const raw = String(liText || '').replace(/\s+/g, ' ').trim();
  if (!raw) return { prefix: '', choices: [] };

  const colonIdx = raw.search(/:\s/);
  let prefix = '';
  let body = raw;
  if (colonIdx >= 0 && colonIdx < 80) {
    prefix = raw.slice(0, colonIdx).trim().replace(/:$/, '');
    body = raw.slice(colonIdx + 1).trim();
  }

  const parts = thSplitOutsideParens(body);
  if (!parts.length) return { prefix: '', choices: [] };

  return {
    prefix,
    choices: parts.map((part, i) => ({
      index: i,
      text: part,
      label: prefix ? `${prefix}: ${part}` : part
    }))
  };
}

/* Palavras que antecedem o fármaco no texto do protocolo e não fazem parte do nome */
const TH_NAME_STOPWORDS = new Set([
  'amp', 'ampola', 'ampolas', 'linha', 'dose', 'doses', 'mais', 'associacao', 'associada', 'associado',
  'considerar', 'repetir', 'evitar', 'trocar', 'manter', 'manutencao', 'iniciar', 'titular', 'usar',
  'adicionar', 'avaliar', 'solicitar', 'acionar', 'monitorizar', 'diferenciar', 'todos', 'todas',
  'depois', 'apos', 'nao', 'sim', 'alternativa', 'preferir', 'preferencia', 'opcao', 'via', 'uso',
  'apenas', 'somente', 'conforme', 'geralmente', 'idealmente', 'imediata', 'imediato'
]);

/* Nomes compostos que precisam das duas palavras para não virar outro fármaco */
const TH_COMPOUND_NAMES = new Set([
  'acido valproico', 'acido acetilsalicilico', 'sulfato magnesio', 'gluconato calcio', 'ringer lactato',
  'insulina regular', 'insulina nph', 'soro antirrabico', 'soro antitetanico', 'vacina antirrabica',
  'vacina antitetanica', 'vacina dtpa', 'sulfametoxazol trimetoprima', 'amoxicilina clavulanato',
  'piperacilina tazobactam', 'ampicilina sulbactam', 'artemeter lumefantrina', 'atovaquona proguanil',
  'quinina hcl', 'iodeto potassio', 'sulfadiazina prata', 'carvao ativado', 'nitroprussiato sodio',
  'solucao lugol', 'penicilina cristalina', 'bicarbonato sodio', 'imunoglobulina humana'
]);

/** Identidade do fármaco para reaproveitar a marcação entre condições */
function thMedIdentity (label) {
  const raw = String(label || '');
  const afterPrefix = raw.includes(':') ? raw.slice(raw.indexOf(':') + 1) : raw;
  const beforeDose = afterPrefix.split(/\d/)[0];
  const words = thNormText(beforeDose)
    .split(' ')
    .filter(w => w.length >= 3 && !TH_NAME_STOPWORDS.has(w));

  if (!words.length) return '';
  const pair = words.slice(0, 2).join(' ');
  return TH_COMPOUND_NAMES.has(pair) ? pair : words[0];
}

const TH_ROUTE_LABELS = {
  ev: 'EV',
  im: 'IM',
  vo: 'VO',
  sc: 'SC',
  sl: 'SL',
  ir: 'Retal',
  neb: 'Nebulização',
  inal: 'Inalatória',
  nasal: 'Intranasal'
};

/* Vias realmente disponíveis por fármaco no Brasil — a lista do protocolo cita só a via
   preferida naquele cenário, então a tabela é que define o que pode ser oferecido.
   Exceções relevantes: diclofenaco não é EV; prometazina não é EV (lesão tecidual). */
const TH_DRUG_ROUTES = {
  // Analgésicos e anti-inflamatórios
  dipirona: ['ev', 'im', 'vo'],
  paracetamol: ['ev', 'vo'],
  diclofenaco: ['im', 'vo'],
  cetoprofeno: ['ev', 'im', 'vo'],
  ketorolaco: ['ev', 'im', 'vo', 'sl'],
  tenoxicam: ['ev', 'im', 'vo'],
  ibuprofeno: ['vo'],
  nimesulida: ['vo'],
  colchicina: ['vo'],
  tramadol: ['ev', 'im', 'sc', 'vo'],
  codeina: ['vo'],
  morfina: ['ev', 'im', 'sc', 'vo'],
  meperidina: ['ev', 'im'],
  fentanil: ['ev', 'im'],
  naloxona: ['ev', 'im', 'sc'],

  // Corticoides
  dexametasona: ['ev', 'im', 'vo'],
  metilprednisolona: ['ev', 'im'],
  hidrocortisona: ['ev', 'im'],
  prednisona: ['vo'],
  prednisolona: ['vo'],

  // Náusea, cólica e trato digestivo
  metoclopramida: ['ev', 'im', 'vo'],
  bromoprida: ['ev', 'im', 'vo'],
  ondansetrona: ['ev', 'im', 'vo'],
  dimenidrinato: ['ev', 'im', 'vo'],
  meclizina: ['vo'],
  escopolamina: ['ev', 'im', 'vo'],
  hioscina: ['ev', 'im', 'vo'],
  buscopan: ['ev', 'im', 'vo'],
  omeprazol: ['ev', 'vo'],
  pantoprazol: ['ev', 'vo'],
  esomeprazol: ['ev', 'vo'],
  ranitidina: ['ev', 'im', 'vo'],
  octreotide: ['ev', 'sc'],
  terlipressina: ['ev'],

  // Neuro e psiquiatria
  diazepam: ['ev', 'im', 'vo', 'ir'],
  midazolam: ['ev', 'im', 'nasal'],
  lorazepam: ['ev', 'vo', 'sl'],
  clonazepam: ['ev', 'im', 'vo', 'sl'],
  alprazolam: ['vo'],
  haloperidol: ['ev', 'im', 'vo'],
  droperidol: ['ev', 'im'],
  prometazina: ['im', 'vo'],
  clorpromazina: ['im', 'vo'],
  tiapride: ['ev', 'im', 'vo'],
  quetiapina: ['vo'],
  risperidona: ['vo', 'sl'],
  amitriptilina: ['vo'],
  pregabalina: ['vo'],
  ciclobenzaprina: ['vo'],
  fenitoina: ['ev', 'vo'],
  fenobarbital: ['ev', 'im', 'vo'],
  'acido valproico': ['ev', 'vo'],
  tiopental: ['ev'],
  propofol: ['ev'],
  flumazenil: ['ev'],
  tiamina: ['ev', 'im', 'vo'],
  folato: ['vo'],

  // Cardiovascular e hidroeletrolítico
  adrenalina: ['ev', 'im', 'sc'],
  epinefrina: ['ev', 'im', 'sc'],
  noradrenalina: ['ev'],
  dobutamina: ['ev'],
  vasopressina: ['ev'],
  atropina: ['ev', 'im'],
  nitroglicerina: ['ev', 'sl'],
  isossorbida: ['sl', 'vo'],
  'nitroprussiato sodio': ['ev'],
  hidralazina: ['ev', 'im', 'vo'],
  labetalol: ['ev', 'vo'],
  esmolol: ['ev'],
  metoprolol: ['ev', 'vo'],
  propranolol: ['vo'],
  clonidina: ['ev', 'vo'],
  captopril: ['vo'],
  anlodipino: ['vo'],
  nifedipino: ['vo'],
  metildopa: ['vo'],
  furosemida: ['ev', 'im', 'vo'],
  manitol: ['ev'],
  nicardipina: ['ev'],
  'sulfato magnesio': ['ev', 'im'],
  magnesio: ['ev', 'im'],
  bicarbonato: ['ev'],
  'gluconato calcio': ['ev'],
  'bicarbonato sodio': ['ev'],
  kcl: ['ev', 'vo'],
  nacl: ['ev'],
  glicose: ['ev', 'vo'],
  'ringer lactato': ['ev'],
  aas: ['vo'],
  clopidogrel: ['vo'],
  'insulina regular': ['ev', 'im', 'sc'],
  'insulina nph': ['sc'],
  glucagon: ['ev', 'im', 'sc'],

  // Respiratório
  salbutamol: ['neb', 'inal', 'ev'],
  fenoterol: ['neb'],
  ipratropio: ['neb'],
  budesonida: ['neb', 'inal'],
  aminofilina: ['ev'],
  acetilcisteina: ['ev', 'vo', 'neb'],

  // Anti-infecciosos
  ceftriaxona: ['ev', 'im'],
  cefazolina: ['ev', 'im'],
  cefotaxima: ['ev', 'im'],
  cefepime: ['ev'],
  oxacilina: ['ev'],
  ampicilina: ['ev', 'im'],
  'ampicilina sulbactam': ['ev', 'im'],
  amoxicilina: ['vo'],
  'amoxicilina clavulanato': ['ev', 'vo'],
  'piperacilina tazobactam': ['ev'],
  meropenem: ['ev'],
  ertapenem: ['ev', 'im'],
  aztreonam: ['ev'],
  'penicilina cristalina': ['ev'],
  clindamicina: ['ev', 'im', 'vo'],
  vancomicina: ['ev', 'vo'],
  linezolida: ['ev', 'vo'],
  gentamicina: ['ev', 'im'],
  azitromicina: ['ev', 'vo'],
  claritromicina: ['ev', 'vo'],
  doxiciclina: ['ev', 'vo'],
  metronidazol: ['ev', 'vo'],
  ciprofloxacino: ['ev', 'vo'],
  levofloxacino: ['ev', 'vo'],
  moxifloxacino: ['ev', 'vo'],
  'sulfametoxazol trimetoprima': ['ev', 'vo'],
  aciclovir: ['ev', 'vo'],
  valaciclovir: ['vo'],
  famciclovir: ['vo'],
  ganciclovir: ['ev'],
  oseltamivir: ['vo'],
  artesunato: ['ev', 'im'],
  'artemeter lumefantrina': ['vo'],
  'quinina hcl': ['ev', 'vo'],
  'atovaquona proguanil': ['vo'],

  // Endócrino, alergia e diversos
  tiamazol: ['vo'],
  'iodeto potassio': ['vo'],
  'solucao lugol': ['vo'],
  hidroxizina: ['im', 'vo'],
  difenidramina: ['ev', 'im'],
  'carvao ativado': ['vo'],
  pralidoxima: ['ev', 'im'],
  'soro antirrabico': ['im'],
  'soro antitetanico': ['ev', 'im'],
  'imunoglobulina humana': ['ev', 'im'],
  vacina: ['im'],
  'vacina antirrabica': ['im'],
  'vacina antitetanica': ['im'],
  'vacina dtpa': ['im'],
  antirrabica: ['im'],
  antitetanica: ['im']
};

/** Vias citadas no próprio texto do protocolo, na ordem em que aparecem */
function thExtractRoutesFromText (text) {
  const found = [];
  const push = (route) => { if (route && !found.includes(route)) found.push(route); };
  const re = /\b(IM|EV|IV|VO|SC|SL|VR)\b|nebuliza\w*|inalat\w*|intranasal|via retal/g;
  let match;

  while ((match = re.exec(String(text || '')))) {
    const token = match[0].toLowerCase();
    if (token === 'iv') push('ev');
    else if (token === 'vr' || token === 'via retal') push('ir');
    else if (token.startsWith('nebuliza')) push('neb');
    else if (token.startsWith('inalat')) push('inal');
    else if (token === 'intranasal') push('nasal');
    else push(token);
  }

  return found;
}

function thRoutesForMed (text, drug) {
  const allowed = TH_DRUG_ROUTES[drug];
  const fromText = thExtractRoutesFromText(text);
  if (!allowed) return fromText;

  // A via citada no protocolo vem primeiro e vira o padrão; as demais seguem disponíveis
  const cited = fromText.filter(r => allowed.includes(r));
  return [...new Set([...cited, ...allowed])];
}

function thIsMedBlocked (label) {
  if (typeof clinicalIsDrugBlocked !== 'function') return false;
  return clinicalIsDrugBlocked({ text: label, label });
}

function thRenderAllergyPanel () {
  const mount = document.getElementById('th-allergy-mount');
  if (!mount) return;
  if (typeof clinicalAllergyPanelHtml === 'function') {
    mount.innerHTML = clinicalAllergyPanelHtml('th-allergy-input');
    clinicalBindAllergyPanel(mount, () => {
      if (currentThConditionId) showTratamentoHospitalarCondition(currentThConditionId, { skipGate: true });
    });
  }
}

function initTratamentoHospitalar () {
  const grid = document.getElementById('th-condition-grid');
  if (!grid || grid.dataset.thBound) return;
  grid.dataset.thBound = '1';

  thRenderAllergyPanel();
  renderThGrid(TH_CONDITIONS);

  const search = document.getElementById('th-search');
  if (search) {
    search.addEventListener('input', () => {
      renderThGrid(thFilterConditions(search.value));
    });
  }

  const backBtn = document.getElementById('th-back');
  if (backBtn) backBtn.onclick = showTratamentoHospitalarHome;

  const clearBtn = document.getElementById('th-clear-selection');
  if (clearBtn && !clearBtn.dataset.bound) {
    clearBtn.dataset.bound = '1';
    clearBtn.addEventListener('click', () => {
      thSelectedMedKeys.clear();
      thSelectedRoutes.clear();
      thDrugRoutePref.clear();
      thDrugOwner.clear();
      document.querySelectorAll('#th-condition-content [data-th-med]').forEach(input => {
        input.checked = false;
        if (input.dataset.thBlocked !== '1') input.disabled = false;
        const label = input.closest('.th-med-option');
        label?.classList.remove('th-med-mirror');
        label?.querySelector('.th-med-mirror-note')?.remove();
      });
      document.querySelectorAll('#th-condition-content .th-med-routes').forEach(row => {
        row.hidden = true;
        row.classList.remove('th-med-routes-locked');
        row.querySelectorAll('input[data-th-route]').forEach(radio => {
          radio.checked = false;
          radio.disabled = false;
        });
      });
      thUpdateSelectionBar();
    });
  }

  const copyBtn = document.getElementById('th-copy-selection');
  if (copyBtn && !copyBtn.dataset.bound) {
    copyBtn.dataset.bound = '1';
    copyBtn.addEventListener('click', thCopySelection);
  }

  thEnsurePrescriptionButton();
}

function thHasEncounterDraft () {
  try {
    const draft = JSON.parse(sessionStorage.getItem('medhub-new-encounter-draft') || 'null');
    return !!(draft && draft.nome);
  } catch {
    return false;
  }
}

/** Atalho de volta ao atendimento em curso, ao lado do "voltar à lista" */
function thEnsureEncounterBackButton () {
  const backBtn = document.getElementById('th-back');
  if (!backBtn) return null;

  let btn = document.getElementById('th-back-encounter');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-back';
    btn.id = 'th-back-encounter';
    btn.textContent = '← Voltar ao atendimento';
    backBtn.after(btn);
  }

  if (!btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      if (typeof novoAtendimentoOpenEncounter === 'function') novoAtendimentoOpenEncounter();
      else if (typeof showSection === 'function') showSection('novo-atendimento');
    });
  }

  btn.hidden = !thHasEncounterDraft();
  return btn;
}

/** Cria o botão se o app.html em cache ainda for o antigo, sem ele */
function thEnsurePrescriptionButton () {
  const actions = document.querySelector('#th-selection-bar .rx-selection-actions');
  if (!actions) return null;

  let btn = document.getElementById('th-generate-prescription');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn';
    btn.id = 'th-generate-prescription';
    btn.textContent = 'Gerar prescrição';
    btn.disabled = true;
    actions.appendChild(btn);
  }

  if (!btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', thGeneratePrescription);
  }

  return btn;
}

/** Próximo passo do atendimento, sempre visível enquanto uma condição estiver aberta */
function thCurrentPsConditionIds () {
  return String(currentThConditionId || '')
    .split(',')
    .map(id => typeof clinicalPathwayPsIdFromTh === 'function'
      ? clinicalPathwayPsIdFromTh(id)
      : id)
    .filter(Boolean);
}

function thCurrentPathways () {
  if (typeof clinicalPathwayGet !== 'function') return [];
  return thCurrentPsConditionIds().map(id => clinicalPathwayGet(id));
}

function thHasCuratedHomePrescription () {
  const ids = thCurrentPsConditionIds();
  return !!ids.length && ids.every(id => (
    typeof clinicalPathwayAllowsHomeRx === 'function' &&
    clinicalPathwayAllowsHomeRx(id)
  ));
}

function thNeedsImprovementForDischarge () {
  return thCurrentPathways().some(pathway => (
    pathway.requiresImprovementForDischarge && pathway.reassessment
  ));
}

function thImprovementAnswer () {
  return document.getElementById('th-next-step-improved')?.value || '';
}

function thCanOpenHomePrescription () {
  if (!thHasCuratedHomePrescription()) return false;
  return !thNeedsImprovementForDischarge() || thImprovementAnswer() === 'sim';
}

function thOpenHomePrescription () {
  const ids = thCurrentPsConditionIds();
  if (!ids.length || !thHasCuratedHomePrescription()) {
    window.alert(
      'Receita ambulatorial curada indisponível para uma ou mais condições.\n\n' +
      'A prescrição hospitalar não será copiada para casa. Finalize a ficha com o desfecho clínico ou use um modelo ambulatorial validado.'
    );
    return false;
  }
  if (thNeedsImprovementForDischarge() && thImprovementAnswer() !== 'sim') {
    window.alert('Confirme melhora clínica na reavaliação antes de abrir a receita para casa.');
    return false;
  }

  const entries = typeof rxGetCatalogEntry === 'function'
    ? ids.map(id => rxGetCatalogEntry(id))
    : [];
  if (entries.some(entry => !entry || entry.source !== 'complete')) {
    window.alert('Modelo de alta não validado. A dose hospitalar não será usada no receituário.');
    return false;
  }

  if (typeof showSection === 'function') showSection('receituario');
  if (typeof rxShowCombinedConditions === 'function') {
    rxShowCombinedConditions(ids, { skipGate: true });
  } else if (typeof rxShowCondition === 'function' && ids.length === 1) {
    rxShowCondition(ids[0]);
  }
  return true;
}

function thAllowedOutcomes () {
  const pathways = thCurrentPathways();
  if (!pathways.length) return ['alta', 'observacao', 'internacao', 'transferencia'];
  return ['alta', 'observacao', 'internacao', 'transferencia'].filter(outcome => (
    pathways.every(pathway => pathway.outcomes.includes(outcome))
  ));
}

function thUpdateNextStepPanel () {
  const panel = document.getElementById('th-next-step');
  if (!panel) return;
  const allowed = thAllowedOutcomes();
  const pathways = thCurrentPathways();
  const reassessment = panel.querySelector('#th-next-step-reassessment');
  const reassessmentLabel = panel.querySelector('#th-next-step-reassessment-label');
  const improved = panel.querySelector('#th-next-step-improved');
  const needsReassessment = thNeedsImprovementForDischarge();
  if (reassessment) reassessment.hidden = !needsReassessment;
  if (reassessmentLabel) {
    reassessmentLabel.textContent = pathways.find(pathway => (
      pathway.requiresImprovementForDischarge && pathway.reassessment
    ))?.reassessment?.question || 'O paciente apresentou melhora suficiente para alta?';
  }

  const select = panel.querySelector('#th-next-step-outcome');
  if (select) {
    [...select.options].forEach(option => {
      if (!option.value) return;
      option.disabled = !allowed.includes(option.value) ||
        (option.value === 'alta' && needsReassessment && improved?.value !== 'sim');
      option.hidden = option.disabled;
    });
    if (select.value && !allowed.includes(select.value)) select.value = '';
  }

  const home = panel.querySelector('#th-next-step-home');
  if (home) {
    const available = thCanOpenHomePrescription();
    home.disabled = !available;
    home.title = available
      ? 'Abrir receita ambulatorial curada'
      : (thHasCuratedHomePrescription() && needsReassessment
          ? 'Confirme melhora clínica antes da receita para casa'
          : 'Receita para casa bloqueada: não há modelo ambulatorial curado para todas as condições');
  }
}

async function thFinalizeEncounter () {
  const panel = document.getElementById('th-next-step');
  const outcome = panel?.querySelector('#th-next-step-outcome')?.value || '';
  if (!outcome) {
    window.alert('Escolha o desfecho do atendimento antes de finalizar a ficha.');
    return false;
  }
  if (!thAllowedOutcomes().includes(outcome)) {
    window.alert('Esse desfecho não é permitido para a condição hospitalar selecionada.');
    return false;
  }
  if (outcome === 'alta' && thNeedsImprovementForDischarge() && thImprovementAnswer() !== 'sim') {
    window.alert('Alta bloqueada: confirme melhora clínica na reavaliação.');
    return false;
  }

  const draft = (() => {
    try {
      return JSON.parse(sessionStorage.getItem('medhub-new-encounter-draft') || 'null');
    } catch {
      return null;
    }
  })();
  const patient = thGetPatientInfo();
  const nome = draft?.nome || patient.nome || 'Paciente não informado';
  const labels = typeof CLINICAL_OUTCOME_LABELS !== 'undefined'
    ? CLINICAL_OUTCOME_LABELS
    : { alta: 'Alta', observacao: 'Observação', internacao: 'Internação', transferencia: 'Transferência' };
  const outcomeLabel = labels[outcome] || outcome;
  if (!window.confirm(
    `Tem certeza que quer finalizar o atendimento de ${nome}?\n\n` +
    `Desfecho: ${outcomeLabel}.\nA ficha será salva em Atendimentos realizados.`
  )) return false;

  const conditionNames = String(currentThConditionId || '')
    .split(',')
    .map(id => TH_CONDITIONS.find(c => c.id === id)?.name)
    .filter(Boolean);
  const meds = thGetPrescriptionMeds();
  const doctor = typeof rxGetDoctorName === 'function'
    ? rxGetDoctorName()
    : (typeof medhubGetRxDoctorName === 'function' ? medhubGetRxDoctorName() : '');
  const crm = typeof rxGetStoredCrmDisplay === 'function'
    ? rxGetStoredCrmDisplay()
    : (typeof medhubGetRxCrmFormatted === 'function' ? medhubGetRxCrmFormatted() : '');
  const medItems = meds.length
    ? meds.map(med => `<li>${thEscapeHtml(med.text)}${med.route ? ` — via ${thEscapeHtml(med.route)}` : ''}</li>`).join('')
    : '<li>Nenhuma medicação hospitalar marcada.</li>';
  const html = `
    <h1>Tratamento hospitalar — resumo do atendimento</h1>
    <p class="meta"><strong>Paciente:</strong> ${thEscapeHtml(nome)}${patient.idade ? ` · ${thEscapeHtml(patient.idade)}` : ''}</p>
    <p class="meta"><strong>Médico(a):</strong> ${thEscapeHtml(doctor || 'Não informado')} · <strong>${thEscapeHtml(crm || 'CRM não informado')}</strong></p>
    <p class="meta"><strong>Data:</strong> ${thEscapeHtml(new Date().toLocaleString('pt-BR'))}</p>
    <h2>Condições tratadas</h2>
    <p>${thEscapeHtml(conditionNames.join(' · ') || 'Não informadas')}</p>
    <h2>Medicações na unidade</h2>
    <ul>${medItems}</ul>
    <h2>Desfecho</h2>
    <p>${thEscapeHtml(outcomeLabel)}</p>`;
  const holder = document.createElement('div');
  holder.innerHTML = html;
  const summaryText = (holder.innerText || holder.textContent || '').replace(/\n{3,}/g, '\n\n').trim();

  let saved = null;
  if (typeof consultasRegisterEmergencyProtocol === 'function') {
    saved = await consultasRegisterEmergencyProtocol({
      sourceId: `th:${currentThConditionId}:${draft?.startedAt || nome || Date.now()}`,
      protocolo: conditionNames.join(' · ') || 'Tratamento hospitalar',
      pacienteNome: nome,
      queixa: (draft?.queixas || []).join(' · '),
      medico: doctor,
      crm,
      desfecho: outcome,
      summaryHtml: html,
      summaryText,
      notas: `Tratamento hospitalar finalizado · desfecho: ${outcomeLabel}.`
    });
  }

  if (!saved?.ok && typeof consultasRegisterEmergencyProtocol === 'function') {
    window.alert('Não foi possível salvar a ficha. O atendimento permanece aberto.');
    return false;
  }

  if (typeof novoAtendimentoFinishEncounter === 'function') novoAtendimentoFinishEncounter();
  else if (typeof novoAtendimentoFinishPatient === 'function') novoAtendimentoFinishPatient();
  if (typeof showSection === 'function') showSection('novo-atendimento');
  return true;
}

function thEnsureNextStepPanel () {
  const bar = document.getElementById('th-selection-bar');
  if (!bar) return null;

  let panel = document.getElementById('th-next-step');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'th-next-step';
    panel.className = 'th-next-step';
    panel.hidden = true;
    panel.innerHTML = `
      <p class="th-next-step-title">Próximo passo do atendimento</p>
      <label class="th-next-step-outcome">
        <span>Desfecho obrigatório</span>
        <select id="th-next-step-outcome">
          <option value="">Selecione</option>
          <option value="alta">Alta com orientação</option>
          <option value="observacao">Manter em observação</option>
          <option value="internacao">Internar</option>
          <option value="transferencia">Transferir</option>
        </select>
      </label>
      <label class="th-next-step-outcome" id="th-next-step-reassessment" hidden>
        <span id="th-next-step-reassessment-label">O paciente apresentou melhora suficiente para alta?</span>
        <select id="th-next-step-improved">
          <option value="">Selecione</option>
          <option value="sim">Sim — melhora clínica</option>
          <option value="nao">Não — sem melhora suficiente</option>
        </select>
      </label>
      <div class="th-next-step-actions">
        <button type="button" class="btn" id="th-next-step-home">Fazer prescrição para casa →</button>
        <button type="button" class="btn btn-secondary" id="th-next-step-finish">Finalizar ficha e salvar paciente</button>
      </div>
    `;
    bar.after(panel);

    panel.querySelector('#th-next-step-home')?.addEventListener('click', () => {
      thOpenHomePrescription();
    });
    panel.querySelector('#th-next-step-improved')?.addEventListener('change', thUpdateNextStepPanel);

    panel.querySelector('#th-next-step-finish')?.addEventListener('click', async () => {
      await thFinalizeEncounter();
    });
  }

  return panel;
}

function thShowNextStep () {
  const panel = thEnsureNextStepPanel();
  if (!panel) return;
  panel.hidden = false;
  const home = document.getElementById('th-next-step-home');
  if (home) home.hidden = !thHasEncounterDraft();
  thUpdateNextStepPanel();
}

function thHideNextStep () {
  const panel = document.getElementById('th-next-step');
  if (panel) panel.hidden = true;
}

function renderThGrid (items) {
  const grid = document.getElementById('th-condition-grid');
  const empty = document.getElementById('th-empty');
  if (!grid) return;

  if (!items.length) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  const countEl = document.getElementById('th-count');
  if (countEl) {
    countEl.textContent = items.length === TH_CONDITIONS.length
      ? `${TH_CONDITIONS.length} condições`
      : `${items.length} de ${TH_CONDITIONS.length} condições`;
  }

  grid.innerHTML = items.map(c => `
    <button type="button" class="calc-category-btn" data-th-condition="${c.id}">
      <span class="calc-category-icon">${c.icon}</span>
      <span class="calc-category-name">${c.name}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-th-condition]').forEach(btn => {
    btn.addEventListener('click', () => showTratamentoHospitalarCondition(btn.dataset.thCondition));
  });
}

function showTratamentoHospitalarHome () {
  currentThConditionId = null;
  thSelectedMedKeys.clear();
  thSelectedRoutes.clear();
  thDrugRoutePref.clear();
  thDrugOwner.clear();
  const list = document.getElementById('th-list-view');
  const detail = document.getElementById('th-condition-view');
  if (list) list.hidden = false;
  if (detail) detail.hidden = true;
  const search = document.getElementById('th-search');
  if (search) search.value = '';
  thRenderAllergyPanel();
  renderThGrid(TH_CONDITIONS);
  thUpdateSelectionBar();
}

async function showTratamentoHospitalarCondition (conditionId, opts) {
  return showTratamentoHospitalarConditions([conditionId], opts);
}

function thPickRoute (key, drug, routes) {
  const stored = thSelectedRoutes.get(key);
  if (stored && routes.includes(stored)) return stored;
  const preferred = drug ? thDrugRoutePref.get(drug) : null;
  if (preferred && routes.includes(preferred)) return preferred;
  return '';
}

function thBuildRouteRow (key, drug, routes, checked, locked) {
  const row = document.createElement('div');
  row.className = `th-med-routes${locked ? ' th-med-routes-locked' : ''}`;
  row.hidden = !checked;
  row.dataset.thRouteFor = key;

  const chosen = thPickRoute(key, drug, routes);
  if (checked && routes.length === 1) thSelectedRoutes.set(key, routes[0]);
  else if (checked && chosen) thSelectedRoutes.set(key, chosen);

  const caption = document.createElement('span');
  caption.className = 'th-med-routes-label';
  caption.textContent = routes.length > 1 ? 'Via:' : 'Via disponível:';
  row.appendChild(caption);

  routes.forEach(route => {
    if (routes.length === 1) {
      const only = document.createElement('span');
      only.className = 'th-route-fixed';
      only.dataset.thRouteFixed = route;
      only.textContent = TH_ROUTE_LABELS[route] || route.toUpperCase();
      row.appendChild(only);
      return;
    }

    const option = document.createElement('label');
    option.className = 'th-route-option';
    option.innerHTML = `
      <input type="radio" name="th-route-${key}" data-th-route="${route}" data-th-route-key="${key}"
        data-th-route-drug="${drug}" ${route === chosen ? 'checked' : ''} ${locked ? 'disabled' : ''}>
      <span>${TH_ROUTE_LABELS[route] || route.toUpperCase()}</span>`;
    row.appendChild(option);
  });

  return row;
}

function thBuildSelectableMeds (condition, wrap) {
  wrap.querySelectorAll('ul.ps-med-options').forEach(ul => {
    const items = [...ul.querySelectorAll(':scope > li')];
    const box = document.createElement('div');
    box.className = 'th-med-options';

    const step = ul.closest('.emerg-steps > li');
    const stepHeading = step?.querySelector(':scope > strong')?.textContent
      .replace(/[:—-]\s*$/, '')
      .trim() || 'Opções terapêuticas';
    const heading = document.createElement('p');
    heading.className = 'th-med-step-title';
    heading.textContent = stepHeading;
    box.appendChild(heading);

    const hint = document.createElement('p');
    hint.className = 'th-med-choice-hint';
    hint.textContent = 'Escolha o medicamento e, quando houver mais de uma via, marque a que está disponível na sua unidade.';
    box.appendChild(hint);

    items.forEach((li, liIdx) => {
      const { prefix, choices } = thSplitMedChoices(li.textContent);
      if (!choices.length) return;

      const group = document.createElement('div');
      group.className = 'th-med-group';

      if (prefix) {
        const title = document.createElement('p');
        title.className = 'th-med-group-title';
        title.textContent = prefix;
        group.appendChild(title);
      }

      choices.forEach((choice, cIdx) => {
        const key = `${condition.id}:${liIdx}:${cIdx}`;
        const drug = thMedIdentity(choice.label);
        const blocked = thIsMedBlocked(choice.label);
        const owner = drug ? thDrugOwner.get(drug) : null;
        const mirror = !blocked && !!owner && owner.key !== key && owner.conditionId !== condition.id;
        const checked = !blocked && (thSelectedMedKeys.has(key) || mirror);
        if (checked && !mirror) thSelectedMedKeys.add(key);

        const item = document.createElement('div');
        item.className = 'th-med-item';

        const label = document.createElement('label');
        label.className = `th-med-option${blocked ? ' th-med-blocked' : ''}${mirror ? ' th-med-mirror' : ''}`;
        label.innerHTML = `
          <input type="checkbox" data-th-med data-th-key="${key}" data-th-drug="${drug}"
            data-th-label="${choice.label.replace(/"/g, '&quot;')}" data-th-blocked="${blocked ? '1' : '0'}"
            ${checked ? 'checked' : ''} ${blocked || mirror ? 'disabled' : ''}>
          <span>${choice.text}${blocked ? ' <em class="th-med-flag">evitar — alergia relatada</em>' : ''}${mirror ? ` <em class="th-med-mirror-note">já selecionado em ${owner.conditionName}</em>` : ''}</span>`;
        item.appendChild(label);

        const routes = blocked ? [] : thRoutesForMed(choice.text, drug);
        if (routes.length) {
          item.appendChild(thBuildRouteRow(key, drug, routes, checked, mirror));
        }

        group.appendChild(item);
      });

      box.appendChild(group);
    });

    ul.replaceWith(box);
  });
}

async function showTratamentoHospitalarConditions (conditionIds, opts) {
  const ids = [...new Set((conditionIds || []).filter(Boolean))];
  const conditions = ids
    .map(id => TH_CONDITIONS.find(c => c.id === id))
    .filter(Boolean);
  if (!conditions.length) return;

  if (!(opts && opts.skipGate) && typeof clinicalEnsureAllergyGate === 'function') {
    const ok = await clinicalEnsureAllergyGate();
    if (!ok) return;
  }

  currentThConditionId = conditions.map(c => c.id).join(',');
  document.getElementById('th-list-view').hidden = true;
  document.getElementById('th-condition-view').hidden = false;
  thEnsureEncounterBackButton();
  document.getElementById('th-condition-title').textContent = conditions.length > 1
    ? `💊 ${conditions.length} tratamentos · ${conditions.map(c => c.name).join(' · ')}`
    : `${conditions[0].icon} ${conditions[0].name}`;

  const contentEl = document.getElementById('th-condition-content');
  const allergyBanner = typeof clinicalAllergyBannerHtml === 'function' ? clinicalAllergyBannerHtml() : '';
  contentEl.innerHTML = allergyBanner;

  if (conditions.length > 1) {
    const note = document.createElement('p');
    note.className = 'muted th-detail-hint';
    note.textContent = 'Marque as medicações de cada condição abaixo. As queixas foram abertas automaticamente.';
    contentEl.appendChild(note);
  }

  conditions.forEach(condition => {
    const section = document.createElement('section');
    section.className = 'th-multi-block';
    section.innerHTML = `<h3 class="th-multi-title">${condition.icon} ${condition.name}</h3>`;
    const wrap = document.createElement('div');
    wrap.className = 'emerg-algo-block emerg-algo-single';
    wrap.innerHTML = condition.html;
    thBuildSelectableMeds(condition, wrap);
    section.appendChild(wrap);
    contentEl.appendChild(section);
  });

  const applySelection = (input) => {
    const key = input.dataset.thKey;
    const drug = input.dataset.thDrug;
    const row = contentEl.querySelector(`.th-med-routes[data-th-route-for="${key}"]`);

    if (input.checked) {
      thSelectedMedKeys.add(key);
      if (row) {
        row.hidden = false;
        thSyncRouteRow(row, drug);
        const route = thSelectedRoutes.get(key);
        if (route && drug) thDrugRoutePref.set(drug, route);
      }
    } else {
      thSelectedMedKeys.delete(key);
      thSelectedRoutes.delete(key);
      if (row) row.hidden = true;
    }
  };

  contentEl.querySelectorAll('[data-th-med]').forEach(input => {
    input.addEventListener('change', () => {
      applySelection(input);

      const drug = input.dataset.thDrug;
      const key = input.dataset.thKey;
      const conditionId = String(key || '').split(':')[0];

      if (drug) {
        if (input.checked) {
          thDrugOwner.set(drug, {
            key,
            conditionId,
            conditionName: thConditionNameById(conditionId)
          });
        } else {
          thDrugOwner.delete(drug);
        }

        const ownerName = thDrugOwner.get(drug)?.conditionName || '';
        contentEl.querySelectorAll('[data-th-med]').forEach(twin => {
          if (twin === input || twin.dataset.thBlocked === '1') return;
          if (twin.dataset.thDrug !== drug) return;
          if (String(twin.dataset.thKey || '').split(':')[0] === conditionId) return;
          thSetMirrorState(twin, input.checked, ownerName, drug);
        });
      }

      thUpdateSelectionBar();
    });
  });

  contentEl.querySelectorAll('input[data-th-route]').forEach(radio => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      const key = radio.dataset.thRouteKey;
      const drug = radio.dataset.thRouteDrug;
      thSelectedRoutes.set(key, radio.dataset.thRoute);
      if (drug) thDrugRoutePref.set(drug, radio.dataset.thRoute);

      // Espelhos do mesmo fármaco acompanham a via escolhida
      if (drug) {
        contentEl.querySelectorAll('.th-med-routes-locked').forEach(row => {
          const mirror = row.querySelector(`input[data-th-route-drug="${drug}"]`);
          if (mirror) thSyncRouteRow(row, drug);
        });
      }
      thUpdateSelectionBar();
    });
  });

  thUpdateSelectionBar();
}

function thConditionNameById (conditionId) {
  const found = TH_CONDITIONS.find(c => c.id === conditionId);
  return found ? found.name : 'outra condição';
}

/** Deixa a duplicata marcada, porém travada — a escolha vale para os dois tratamentos */
function thSetMirrorState (input, on, ownerName, drug) {
  const label = input.closest('.th-med-option');
  const item = input.closest('.th-med-item');

  input.checked = on;
  input.disabled = on;
  label?.classList.toggle('th-med-mirror', on);

  const span = label?.querySelector('span');
  let note = label?.querySelector('.th-med-mirror-note');
  if (on) {
    if (!note && span) {
      note = document.createElement('em');
      note.className = 'th-med-mirror-note';
      span.appendChild(note);
    }
    if (note) note.textContent = ` já selecionado em ${ownerName}`;
  } else if (note) {
    note.remove();
  }

  const row = item?.querySelector('.th-med-routes');
  if (row) {
    row.hidden = !on;
    row.classList.toggle('th-med-routes-locked', on);
    if (on) thSyncRouteRow(row, drug);
    row.querySelectorAll('input[data-th-route]').forEach(radio => { radio.disabled = on; });
  }

  const key = input.dataset.thKey;
  if (!on) {
    thSelectedMedKeys.delete(key);
    thSelectedRoutes.delete(key);
  }
}

/** Aplica a via preferida do fármaco na linha recém-exibida, se disponível ali */
function thSyncRouteRow (row, drug) {
  const key = row.dataset.thRouteFor;
  const radios = [...row.querySelectorAll('input[data-th-route]')];

  if (!radios.length) {
    const fixed = row.querySelector('.th-route-fixed');
    if (fixed) thSelectedRoutes.set(key, fixed.dataset.thRouteFixed);
    return;
  }

  const preferred = drug ? thDrugRoutePref.get(drug) : null;
  const target = radios.find(r => r.dataset.thRoute === preferred) ||
    radios.find(r => r.checked);

  if (target) {
    target.checked = true;
    thSelectedRoutes.set(key, target.dataset.thRoute);
  } else {
    thSelectedRoutes.delete(key);
  }
}

function thOpenFromQueixas (queixas, opts) {
  const matches = thMatchConditions(queixas);
  if (!matches.length) {
    showTratamentoHospitalarHome();
    const search = document.getElementById('th-search');
    const first = Array.isArray(queixas) ? queixas[0] : String(queixas || '').split(/[;·,]/)[0];
    if (search && first) {
      search.value = first.trim();
      renderThGrid(thFilterConditions(first));
    }
    return false;
  }
  showTratamentoHospitalarConditions(matches.map(c => c.id), { skipGate: !!(opts && opts.skipGate) });
  return true;
}

function thMissingRoutesCount () {
  let missing = 0;
  document.querySelectorAll('#th-condition-content [data-th-med]:checked').forEach(input => {
    if (input.disabled) return;
    const row = document.querySelector(
      `#th-condition-content .th-med-routes[data-th-route-for="${input.dataset.thKey}"]`
    );
    if (!row) return;
    const radios = [...row.querySelectorAll('input[data-th-route]')];
    if (radios.length > 1 && !radios.some(radio => radio.checked)) missing += 1;
  });
  return missing;
}

function thUpdateSelectionBar () {
  const bar = document.getElementById('th-selection-bar');
  const count = document.getElementById('th-selection-count');
  const clearBtn = document.getElementById('th-clear-selection');
  const copyBtn = document.getElementById('th-copy-selection');
  const prescriptionBtn = thEnsurePrescriptionButton();
  if (!bar) return;

  const n = thSelectedMedKeys.size;
  const missingRoutes = thMissingRoutesCount();
  const ready = n > 0 && missingRoutes === 0;
  bar.hidden = !currentThConditionId;
  if (bar.hidden) thHideNextStep();
  else thShowNextStep();
  if (count) {
    count.textContent = !n
      ? 'Nenhuma medicação selecionada'
      : missingRoutes
        ? `${n} medicação(ões) · escolha a via de ${missingRoutes}`
        : `${n} medicação(ões) selecionada(s)`;
  }
  if (clearBtn) clearBtn.disabled = n === 0;
  if (copyBtn) copyBtn.disabled = !ready;
  if (prescriptionBtn) prescriptionBtn.disabled = !ready;
}

function thEscapeHtml (value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function thGetPrescriptionMeds () {
  const meds = [];
  const seenDrugs = new Set();

  document.querySelectorAll('#th-condition-content [data-th-med]:checked').forEach(input => {
    if (input.disabled) return;
    const drug = input.dataset.thDrug;
    if (drug && seenDrugs.has(drug)) return;
    if (drug) seenDrugs.add(drug);

    const route = thSelectedRoutes.get(input.dataset.thKey);
    meds.push({
      text: input.dataset.thLabel || input.closest('.th-med-option')?.textContent?.trim() || '',
      route: route ? (TH_ROUTE_LABELS[route] || route.toUpperCase()) : ''
    });
  });

  return meds;
}

/** Paciente vem do atendimento em curso, da anamnese ou do rascunho, o que existir */
function thGetPatientInfo () {
  let draft = null;
  try {
    draft = JSON.parse(sessionStorage.getItem('medhub-new-encounter-draft') || 'null');
  } catch {
    draft = null;
  }

  const nome = sessionStorage.getItem('medhub-active-paciente') ||
    document.getElementById('anam-paciente')?.value.trim() ||
    draft?.nome || '';

  const idadeRaw = sessionStorage.getItem('medhub-active-idade') ||
    document.getElementById('anam-idade')?.value.trim() ||
    draft?.idade || '';

  const idade = idadeRaw && /\d/.test(idadeRaw) && !/anos?/i.test(idadeRaw)
    ? `${idadeRaw} anos`
    : idadeRaw;

  return { nome: nome.trim(), idade: String(idade).trim() };
}

function thGeneratePrescription () {
  const meds = thGetPrescriptionMeds();
  if (!meds.length) return;

  const patient = thGetPatientInfo();
  const paciente = patient.nome || '________________________________';
  const idade = patient.idade;
  const doctor = typeof rxGetDoctorName === 'function'
    ? rxGetDoctorName()
    : (typeof medhubGetRxDoctorName === 'function' ? medhubGetRxDoctorName() : '');
  const crm = typeof rxGetStoredCrmDisplay === 'function'
    ? rxGetStoredCrmDisplay()
    : (typeof medhubGetRxCrmFormatted === 'function' ? medhubGetRxCrmFormatted() : 'CRM ____________');
  const date = new Date().toLocaleDateString('pt-BR');
  const conditions = String(currentThConditionId || '')
    .split(',')
    .map(id => TH_CONDITIONS.find(c => c.id === id)?.name)
    .filter(Boolean);
  const outcomeLabels = typeof CLINICAL_OUTCOME_LABELS !== 'undefined'
    ? CLINICAL_OUTCOME_LABELS
    : { alta: 'Alta com orientação', observacao: 'Manter em observação', internacao: 'Internar', transferencia: 'Transferir' };
  const outcomeOptions = thAllowedOutcomes()
    .map(outcome => `<option value="${outcome}">${thEscapeHtml(outcomeLabels[outcome] || outcome)}</option>`)
    .join('');
  const homeModelAvailable = thHasCuratedHomePrescription();
  const needsReassessment = thNeedsImprovementForDischarge();

  thShowNextStep();

  const win = window.open('', '_blank', 'width=850,height=950');
  if (!win) {
    alert('Permita pop-ups para gerar a prescrição.');
    return;
  }

  const medRows = meds.map(med => `
    <li>
      <div class="med-name">${thEscapeHtml(med.text)}</div>
      ${med.route ? `<div class="med-route">Via selecionada: <strong>${thEscapeHtml(med.route)}</strong></div>` : ''}
    </li>
  `).join('');

  win.document.write(`<!doctype html>
  <html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <title>Prescrição médica — ${thEscapeHtml(paciente)}</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; background: #e5e7eb; color: #111827; font-family: Arial, sans-serif; }
      .toolbar { position: sticky; top: 0; display: flex; justify-content: flex-end; gap: 8px; padding: 12px; background: #111827; }
      button { border: 0; border-radius: 7px; padding: 10px 16px; font-weight: 700; cursor: pointer; }
      .print { background: #1677ff; color: #fff; }
      .next-step { width: 210mm; margin: 18px auto 0; padding: 18px 20px; border-radius: 10px; background: #fff; box-shadow: 0 4px 22px #0002; }
      .next-step h2 { margin: 0 0 6px; font-size: 18px; }
      .next-step p { margin: 0 0 14px; color: #475569; }
      .next-step label { display: grid; gap: 5px; margin-bottom: 12px; font-weight: 700; }
      .next-step select { padding: 9px 10px; border: 1px solid #cbd5e1; border-radius: 7px; background: #fff; }
      .next-step-actions { display: flex; flex-wrap: wrap; gap: 10px; }
      .home-rx { background: #1677ff; color: #fff; }
      .finish { border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; }
      .sheet { display: flex; flex-direction: column; width: 210mm; min-height: 297mm; margin: 18px auto; padding: 22mm 20mm; background: #fff; box-shadow: 0 4px 22px #0002; }
      .sheet-body { flex: 1 1 auto; }
      h1 { margin: 0 0 28px; text-align: center; font-size: 20px; letter-spacing: .08em; }
      .meta { display: grid; grid-template-columns: 1fr auto; gap: 8px 24px; padding-bottom: 18px; border-bottom: 1px solid #cbd5e1; }
      .meta p { margin: 0; }
      .conditions { grid-column: 1 / -1; }
      h2 { margin: 26px 0 14px; font-size: 16px; }
      ol { margin: 0; padding-left: 24px; }
      li { margin-bottom: 18px; padding-left: 7px; line-height: 1.45; }
      .med-route { margin-top: 4px; color: #334155; }
      .signature { margin-top: auto; padding-top: 40px; text-align: center; }
      .signature-line { width: 320px; margin: 0 auto 10px; border-top: 1px solid #111827; }
      .signature p { margin: 4px 0; }
      @media print {
        body { background: #fff; }
        .toolbar, .next-step { display: none; }
        .sheet { width: auto; min-height: 297mm; margin: 0; box-shadow: none; }
        @page { size: A4; margin: 0; }
      }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <button onclick="window.close()">Fechar</button>
      <button class="print" onclick="window.print()">Imprimir / salvar PDF</button>
    </div>
    <section class="next-step">
      <h2>Após a prescrição hospitalar</h2>
      <p>Escolha o desfecho e o próximo passo para este paciente.</p>
      <label>
        Desfecho obrigatório
        <select id="popup-outcome">
          <option value="">Selecione</option>
          ${outcomeOptions}
        </select>
      </label>
      ${needsReassessment ? `
      <label>
        Reavaliação antes da alta
        <select id="popup-improved">
          <option value="">Selecione</option>
          <option value="sim">Sim — melhora clínica</option>
          <option value="nao">Não — sem melhora suficiente</option>
        </select>
      </label>` : ''}
      <div class="next-step-actions">
        <button class="home-rx" onclick="continueEncounter('home')"${homeModelAvailable ? '' : ' disabled title="Receita ambulatorial curada indisponível"'}>Fazer prescrição para casa →</button>
        <button class="finish" onclick="continueEncounter('finish')">Finalizar ficha e salvar paciente</button>
      </div>
    </section>
    <main class="sheet">
      <div class="sheet-body">
        <h1>PRESCRIÇÃO MÉDICA</h1>
        <section class="meta">
          <p><strong>Paciente:</strong> ${thEscapeHtml(paciente)}</p>
          <p><strong>Data:</strong> ${thEscapeHtml(date)}</p>
          ${idade ? `<p><strong>Idade:</strong> ${thEscapeHtml(idade)}</p>` : ''}
          ${conditions.length ? `<p class="conditions"><strong>Condições:</strong> ${thEscapeHtml(conditions.join(' · '))}</p>` : ''}
        </section>
        <h2>Medicações selecionadas</h2>
        <ol>${medRows}</ol>
      </div>
      <section class="signature">
        <div class="signature-line"></div>
        <p><strong>Dr(a). ${thEscapeHtml(doctor || '________________________')}</strong></p>
        <p>${thEscapeHtml(crm)}</p>
      </section>
    </main>
    <script>
      function continueEncounter(action) {
        if (!window.opener || window.opener.closed) {
          alert('A janela principal do MedHub não está disponível.');
          return;
        }
        const improved = document.getElementById('popup-improved')?.value || '';
        const mainImproved = window.opener.document.getElementById('th-next-step-improved');
        if (mainImproved && improved) {
          mainImproved.value = improved;
          mainImproved.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (action === 'home' && typeof window.opener.thOpenHomePrescription === 'function') {
          if (window.opener.thOpenHomePrescription()) window.close();
          return;
        }
        if (action === 'finish' && typeof window.opener.thFinalizeEncounter === 'function') {
          const outcome = document.getElementById('popup-outcome')?.value || '';
          const mainSelect = window.opener.document.getElementById('th-next-step-outcome');
          if (mainSelect) mainSelect.value = outcome;
          Promise.resolve(window.opener.thFinalizeEncounter()).then(ok => {
            if (ok) window.close();
          });
        }
      }
    <\/script>
  </body>
  </html>`);
  win.document.close();
  win.focus();
}

function thCopySelection () {
  const lines = [];
  const seenDrugs = new Set();
  document.querySelectorAll('#th-condition-content [data-th-med]:checked').forEach(input => {
    if (input.disabled) return;
    const drug = input.dataset.thDrug;
    if (drug && seenDrugs.has(drug)) return;
    if (drug) seenDrugs.add(drug);

    const route = thSelectedRoutes.get(input.dataset.thKey);
    const routeLabel = route ? ` — via ${TH_ROUTE_LABELS[route] || route.toUpperCase()}` : '';
    const text = input.dataset.thLabel || input.closest('.th-med-option')?.textContent?.trim() || '';
    lines.push(`${lines.length + 1}. ${text}${routeLabel}`);
  });
  if (!lines.length) return;
  const text = lines.join('\n');
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const copyBtn = document.getElementById('th-copy-selection');
  if (copyBtn) {
    const prev = copyBtn.textContent;
    copyBtn.textContent = 'Copiado!';
    setTimeout(() => { copyBtn.textContent = prev; }, 1500);
  }
}

function thOnSectionShow () {
  thRenderAllergyPanel();
  if (!currentThConditionId) showTratamentoHospitalarHome();
}
