/* Ferramentas — atalhos na home (não duplica o menu lateral) */

const FERRAMENTAS_ITEMS = [
  { section: 'calc-essenciais', icon: '🧮', name: 'Calculadoras essenciais', desc: 'Escalas, scores e doses por especialidade.' },
  { section: 'guia-emergencia', icon: '⚡', name: 'Guia rápido de emergência', desc: 'ACLS, AVC, sepse, trauma e fluxogramas.' },
  { section: 'pronto-socorro', icon: '🏥', name: 'Prescrições PS', desc: '107 condições com prescrição interativa.' },
  { section: 'tratamento-hospitalar', icon: '💉', name: 'Tratamento hospitalar', desc: 'Posologias IM/EV e internação.' },
  { section: 'ventilacao-mecanica', icon: '🫁', name: 'Ventilação mecânica', desc: 'Calculadora: PBW, Vt, PEEP e ajustes automáticos.' },
  { section: 'receituario', icon: '🏠', name: 'Tratamento para casa', desc: 'Sugestões VO · receita ambulatorial · CRM na Minha conta.' },
  { section: 'medicacoes', icon: '💊', name: 'Medicações', desc: '266+ fichas MedHub e referência RENAME.' },
  { section: 'exames', icon: '🔬', name: 'Exames', desc: 'Painéis sugeridos por cenário clínico.' },
  { section: 'interpretacao-exame', icon: '📊', name: 'Interpretação do exame', desc: 'Guia rápido de labs e imagem.' },
  { section: 'pacientes', icon: '👤', name: 'Cadastro do paciente', desc: 'Cadastro local opcional (alergias, medicações) para anamnese e histórico.' },
  { section: 'anamnese', icon: '📝', name: 'Anamnese', desc: 'Guia clínico local para queixa → protocolo → prescrição.' },
  { section: 'consultas', icon: '📅', name: 'Atendimentos realizados', desc: 'Pacientes finalizados com resumo, PDF e sincronização criptografada.' },
  {
    section: 'pediatria',
    icon: '👶',
    name: 'Pediatria',
    desc: 'Atendimento pediátrico: emergências, doses por kg, sinais vitais e calculadora.',
    pediatricAux: false
  },
  {
    section: 'calc-pediatrica',
    icon: '🧮',
    name: 'Calculadora pediátrica',
    desc: 'Doses por peso/idade, hidratação e emergência — também dentro da aba Pediatria.',
    pediatricAux: true
  },
  {
    section: 'suporte-plantao',
    icon: '💬',
    name: 'Plantão / Suporte',
    desc: 'Dúvidas do app — WhatsApp e e-mail, como um plantão ao assinante.'
  }
];

function medhubOpenHomeSection (section) {
  if (!document.getElementById('section-' + section)) {
    alert('Este módulo ainda está em preparação.');
    return;
  }
  if (typeof showSection === 'function') showSection(section);
}

function initHomeNovoPaciente () {
  const btn = document.getElementById('home-novo-paciente');
  if (!btn || btn.dataset.bound) return;
  btn.dataset.bound = '1';
  btn.addEventListener('click', () => medhubOpenHomeSection('novo-atendimento'));

  const pedBtn = document.getElementById('home-abrir-pediatria');
  if (pedBtn && !pedBtn.dataset.bound) {
    pedBtn.dataset.bound = '1';
    pedBtn.addEventListener('click', () => medhubOpenHomeSection('pediatria'));
  }
}

function initFerramentas () {
  initHomeNovoPaciente();

  const grid = document.getElementById('home-ferramentas-grid');
  if (!grid) return;

  const items = typeof medhubGetHomeCards === 'function'
    ? medhubGetHomeCards()
    : FERRAMENTAS_ITEMS.filter(item => typeof medhubIsSectionRetired !== 'function' || !medhubIsSectionRetired(item.section));

  grid.innerHTML = items.map(item => {
    const style = typeof medhubHomeCardStyle === 'function' ? medhubHomeCardStyle(item) : '';
    return `
    <button type="button" class="calc-category-btn ferramentas-card home-tool-card${item.pediatricAux ? ' home-tool-card--pediatric-aux' : ''}${item.color ? ' home-tool-card--themed' : ''}" data-section="${item.section}"${style}>
      <span class="calc-category-icon">${item.icon}</span>
      <span class="calc-category-name">${item.name}</span>
      ${item.pediatricAux ? '<span class="home-tool-card-badge">Complemento · adulto</span>' : ''}
      <span class="ferramentas-card-desc muted">${item.desc}</span>
    </button>
  `;
  }).join('');

  grid.querySelectorAll('[data-section]').forEach(btn => {
    btn.addEventListener('click', () => medhubOpenHomeSection(btn.dataset.section));
  });
}
