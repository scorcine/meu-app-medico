/* Guia rápido de emergência — tópicos e conteúdo — build 98041d1 */

const MEDHUB_EMERG_BUILD = 'dka-calc-conduta-v1';

const PARADA_PROTOCOLS = [
  {
    id: 'bls-adulto',
    icon: '🫀',
    name: 'Adulto – BLS 2025',
    html: `
      <p>Reconhecimento rápido, RCP de alta qualidade e DEA em <strong>≤ 2 minutos</strong>.</p>
      <ol class="emerg-steps">
        <li><strong>Segurança</strong> — verificar cena segura.</li>
        <li><strong>Responsividade</strong> — estimular o paciente; se não responder, acionar ajuda e buscar DEA/monitor.</li>
        <li><strong>Respiração e pulso</strong> — avaliar respiração anormal e pulso carotídeo/femoral simultaneamente por <strong>≤ 10 s</strong>.</li>
        <li><strong>RCP imediata</strong> — se sem pulso: compressões torácicas <strong>100–120/min</strong>, profundidade <strong>5–6 cm</strong>, retorno total do tórax, mínimas pausas.</li>
        <li><strong>Ventilação</strong> — se treinado: relação <strong>30:2</strong> ou dispositivo bolsa-válvula-máscara com O₂; evitar hiperventilação.</li>
        <li><strong>DEA</strong> — ligar, aplicar eletrodos, seguir comandos de voz; <strong>análise de ritmo em ≤ 2 min</strong> do início da RCP.</li>
        <li><strong>Choque indicado</strong> — retomar compressões imediatamente após o choque; ciclo de <strong>2 min</strong> entre análises.</li>
      </ol>
      <h4>Metas de qualidade</h4>
      <ul>
        <li>Trocar compressor a cada <strong>2 min</strong></li>
        <li>Profundidade e frequência adequadas; evitar ventilação excessiva</li>
        <li>Capnografia, se disponível, alvo PETCO₂ ≥ 10 mmHg durante RCP</li>
      </ul>
    `
  },
  {
    id: 'acls-adulto',
    icon: '💉',
    name: 'Adulto – ACLS',
    html: `
      <p>Manter RCP de alta qualidade, acesso IV/IO, medicações e choques conforme ritmo.</p>

      <h4>Ritmo chocável (FV / TV sem pulso)</h4>
      <p class="emerg-rhythm-intro">Dois ritmos que exigem <strong>desfibrilação imediata</strong> — confirmar ausência de pulso antes de choque:</p>
      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">CHOCAR</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/ecg-fv.jpg" alt="ECG real: fibrilação ventricular — traçado caótico irregular sem complexos QRS organizados" class="emerg-ecg-img" width="672" height="110" loading="eager" decoding="async">
            <figcaption>FV — fibrilação ventricular</figcaption>
          </figure>
          <p>Ondas caóticas em “serrilhado”, <strong>sem QRS ou onda P</strong> identificáveis; ritmo totalmente irregular.</p>
          <p class="emerg-rhythm-hint">Pós-IAM, cardiopatia, QT longo.</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">CHOCAR</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/ecg-tv-pulseless.png" alt="ECG real: taquicardia ventricular monomórfica — QRS largo regular sem pulso" class="emerg-ecg-img" width="800" height="200" loading="eager" decoding="async">
            <figcaption>TV sem pulso — QRS largo regular (monomórfica)</figcaption>
          </figure>
          <p>QRS largo (&gt; 120 ms), taquicardia <strong>regular</strong>; frequência alta — <strong>sem pulso central</strong>.</p>
          <p class="emerg-rhythm-hint">≠ TV com pulso (paciente estável → cardioversão).</p>
        </div>
      </div>

      <h4>Ritmo não chocável (AESP / assistolia)</h4>
      <p class="emerg-rhythm-intro">Sem pulso e traçado <strong>não chocável</strong> — <strong>não desfibrilar</strong>; iniciar RCP + epinefrina e tratar causas reversíveis.</p>
      <p class="emerg-flow-question">Identifique o padrão no monitor:</p>
      <div class="emerg-rhythm-grid">
        <div class="emerg-rhythm-card emerg-rhythm-card-noshock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-noshock">NÃO CHOCAR</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/ecg-asistolia.svg" alt="ECG: assistolia — linha isoelétrica sem atividade elétrica" class="emerg-ecg-img" loading="lazy">
            <figcaption>Assistolia</figcaption>
          </figure>
          <p>Linha reta / isoelétrica — <strong>ausência de atividade elétrica</strong> discernível (confirmar cabos, ganho e derivações).</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-noshock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-noshock">NÃO CHOCAR</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/ecg-aesp.svg" alt="ECG: AESP — complexos QRS organizados estreitos sem pulso" class="emerg-ecg-img" loading="lazy">
            <figcaption>AESP — QRS estreito organizado</figcaption>
          </figure>
          <p>Atividade elétrica <strong>organizada</strong> (ex.: ritmo sinusal, ESV) porém <strong>sem pulso</strong> — AESP/PEA.</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-noshock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-noshock">NÃO CHOCAR</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/ecg-aesp-lenta.svg" alt="ECG: AESP bradicárdica — QRS largo lento sem pulso" class="emerg-ecg-img" loading="lazy">
            <figcaption>AESP — bradicardia / idioventricular</figcaption>
          </figure>
          <p>Complexos <strong>largos e lentos</strong> ou bradicardia extrema — ainda é AESP se <strong>sem pulso</strong> (≠ bradicardia com pulso).</p>
        </div>
      </div>

      <div class="emerg-flowcharts-row">
        <div class="emerg-flow-col emerg-flow-col-shock">
          <h4>Fluxograma — ritmo chocável</h4>
          <div class="emerg-flow-v" aria-label="Fluxograma ritmo chocavel">
            <span class="emerg-flow-step">RCP + DEA</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">RCP 2 min</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock">1º CHOC</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">RCP 2 min</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock">2º CHOC</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">RCP + ES</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock">3º CHOC</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">RCP + AMIOD 300</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock">4º CHOC</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">RCP + AMIOD 150</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-loop">ES q3–5 min · reavaliar ritmo</span>
          </div>
        </div>

        <div class="emerg-flow-col emerg-flow-col-noshock">
          <h4>Fluxograma — ritmo não chocável</h4>
          <div class="emerg-flow-v" aria-label="Fluxograma ritmo nao chocavel">
            <span class="emerg-flow-step">Analisar ritmo ≤ 10 s</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-decision">Assistolia ou AESP</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-noshock">NÃO CHOCAR — RCP imediata</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">RCP 30:2 ou compressões contínuas</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Epinefrina 1 mg IV/IO</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Repetir ES q3–5 min</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Tratar 5H + 5T</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Via aérea + capnografia</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-loop">Reavaliar a cada 2 min</span>
          </div>
        </div>
      </div>

      <table class="emerg-table">
        <tr><th>Medicação</th><th>Dose</th><th>Observação</th></tr>
        <tr><td>Epinefrina (ES)</td><td>1 mg IV/IO</td><td>A cada 3–5 min (após 2º choque no chocável)</td></tr>
        <tr><td>Amiodarona (AMIOD)</td><td>300 mg IV/IO → 150 mg</td><td>Após 3º choque; alternativa: lidocaína 1–1,5 mg/kg</td></tr>
        <tr><td>Desfibrilação</td><td>120–200 J bifásico</td><td>Escalar se necessário; retomar RCP imediatamente</td></tr>
      </table>

      <div class="emerg-reversible-box">
        <h4>Causas reversíveis (5H + 5T)</h4>
        <div class="emerg-reversible-grid">
          <ul>
            <li><strong>H</strong>ipovolemia</li>
            <li><strong>H</strong>ipóxia</li>
            <li><strong>H</strong>⁺ (acidose)</li>
            <li><strong>H</strong>ipo / hipercalemia</li>
            <li><strong>H</strong>ipotermia</li>
          </ul>
          <ul>
            <li><strong>T</strong>amponamento</li>
            <li><strong>T</strong>ensão (pneumotórax)</li>
            <li><strong>T</strong>EP</li>
            <li><strong>T</strong>oxinas</li>
            <li><strong>T</strong>rombose (IAM / TEP)</li>
          </ul>
        </div>
      </div>
      <p class="emerg-note">Confirmar assistolia: ganho adequado, derivações corretas, dupla checagem. Ritmo organizado com pulso = não é parada — tratar bradicardia/taquicardia conforme estabilidade.</p>
    `
  },
  {
    id: 'pals-ped',
    icon: '👶',
    name: 'Pediátrico – PALS',
    html: `
      <p>Adaptar doses ao peso; priorizar oxigenação e ventilação (hipóxia e hipovolemia são causas frequentes).</p>
      <h4>Parada — sequência geral</h4>
      <ol class="emerg-steps">
        <li><strong>Avaliar ABC</strong> — oxigênio, monitor/cardioversor pediátrico, acesso IV/IO.</li>
        <li><strong>RCP</strong> — 1 socorrista: <strong>30:2</strong>; 2 socorristas: <strong>15:2</strong>; compressões <strong>100–120/min</strong>, profundidade ~1/3 do tórax.</li>
        <li><strong>Ritmo chocável</strong> — choque <strong>2 J/kg</strong> (1º), depois <strong>4 J/kg</strong>; subsequentes ≥ 4 J/kg (máx. 10 J/kg ou dose adulta).</li>
        <li><strong>Epinefrina</strong> — <strong>0,01 mg/kg</strong> IV/IO (0,1 mL/kg de 1:10.000) a cada <strong>3–5 min</strong>.</li>
        <li><strong>Amiodarona</strong> — <strong>5 mg/kg</strong> IV/IO (máx. 300 mg) nos ritmos chocáveis refratários.</li>
      </ol>
      <h4>Doses rápidas por peso (referência)</h4>
      <table class="emerg-table">
        <tr><th>Peso</th><th>Epinefrina 0,01 mg/kg</th><th>Amiodarona 5 mg/kg</th><th>1º choque 2 J/kg</th></tr>
        <tr><td>10 kg</td><td>0,1 mg (1 mL 1:10.000)</td><td>50 mg</td><td>20 J</td></tr>
        <tr><td>15 kg</td><td>0,15 mg</td><td>75 mg</td><td>30 J</td></tr>
        <tr><td>20 kg</td><td>0,2 mg</td><td>100 mg</td><td>40 J</td></tr>
        <tr><td>30 kg</td><td>0,3 mg</td><td>150 mg</td><td>60 J</td></tr>
      </table>
      <p class="emerg-note">Bradicardia sintomática pediátrica: epinefrina 0,01 mg/kg ou atropina 0,02 mg/kg (mín. 0,1 mg) antes de considerar marcapasso.</p>
    `
  },
  {
    id: 'bradicardia',
    icon: '🐢',
    name: 'Ritmo lentificado (< 50 bpm)',
    html: `
      <p>Bradicardia com <strong>instabilidade hemodinâmica</strong> (hipotensão, alteração de consciência, dor torácica, ICC).</p>
      <ol class="emerg-steps">
        <li><strong>O₂ + monitor + acesso IV</strong> — identificar fármacos causadores (β-bloqueador, BCC, digoxina).</li>
        <li><strong>Atropina 1 mg IV</strong> — repetir a cada <strong>3–5 min</strong> (dose máx. <strong>3 mg</strong>).</li>
        <li><strong>Se refratária ou bloqueio AV de alto grau</strong> — <strong>marcapasso transcutâneo</strong> imediato; aumentar corrente até captura.</li>
        <li><strong>Enquanto prepara marcapasso</strong> — epinefrina 2–10 µg/min ou dopamina 5–20 µg/kg/min.</li>
        <li><strong>Tratar causa</strong> — IAM inferior, hipercalemia, intoxicação, hipotermia.</li>
      </ol>
      <p class="emerg-note">Atropina não é eficaz em bloqueio AV de 2º grau Mobitz II ou 3º grau — priorizar marcapasso.</p>
    `
  },
  {
    id: 'taquicardia',
    icon: '⚡',
    name: 'Taquicardia instável',
    html: `
      <p>Instabilidade = hipotensão, rebaixamento de consciência, isquemia miocárdica ou edema agudo de pulmão.</p>
      <ol class="emerg-steps">
        <li><strong>Sincronizar monitor</strong> — confirmar QRS estreito vs largo e regularidade.</li>
        <li><strong>Choque sincronizado imediato</strong> — sedação/analgesia se consciente e tempo permitir.</li>
        <li><strong>Energia sugerida (bifásico)</strong>
          <ul>
            <li>QRS estreito regular (TSV): <strong>50–100 J</strong></li>
            <li>QRS estreito irregular (FA): <strong>120–200 J</strong></li>
            <li>QRS largo regular (TV): <strong>100 J</strong> sincronizado</li>
            <li>QRS largo irregular: considerar desfibrilação <strong>assíncrona</strong> (alta energia)</li>
          </ul>
        </li>
        <li><strong>Se persiste ou recorre</strong> — <strong>amiodarona 150 mg</strong> em 10 min; seguida de infusão 1 mg/min × 6 h, depois 0,5 mg/min.</li>
        <li><strong>Alternativas</strong> — procainamida 20–50 mg/min (máx. 17 mg/kg) ou sotalol 100 mg IV (se QRS estreito).</li>
      </ol>
      <p class="emerg-note">Taquicardia <em>estável</em>: manobras vagais (TSV), adenosina 6 mg → 12 mg, ou controle de frequência — não cardioverter de imediato.</p>
    `
  },
  {
    id: 'rosc',
    icon: '✅',
    name: 'ROSC pós-PCR',
    html: `
      <p>Retorno de circulação espontânea — foco em perfusão, neuroproteção e causa base.</p>
      <ol class="emerg-steps">
        <li><strong>Via aérea e ventilação</strong> — SpO₂ alvo <strong>92–98%</strong> (evitar hiperóxia); capnografia; evitar hiperventilação.</li>
        <li><strong>Controle de temperatura (TTM)</strong> — se comatoso, manter <strong>32–36 °C</strong> por ≥ 24 h; tratar febre agressivamente.</li>
        <li><strong>Pressão arterial</strong> — alvo prático <strong>PAM ≥ 65 mmHg</strong> ou PAS ≥ 90 mmHg; noradrenalina/vasopressina se hipotensão persistente.</li>
        <li><strong>Glicemia</strong> — checar imediatamente; manter <strong>140–180 mg/dL</strong>; evitar hipoglicemia (&lt; 70) e hiperglicemia severa.</li>
        <li><strong>ECG 12 derivações</strong> — IAM → cateterismo de urgência; tratar arritmias e causas (TEP, intoxicação, etc.).</li>
        <li><strong>Gasometria, lactato, eletrólitos</strong> — corrigir K⁺, Ca²⁺, acidose; considerar TC cerebral se causa neurológica.</li>
        <li><strong>Sedação/analgesia</strong> — se ventilado; evitar convulsões não tratadas; prognóstico neurológico ≥ 72 h.</li>
      </ol>
      <table class="emerg-table">
        <tr><th>Parâmetro</th><th>Alvo pós-ROSC</th></tr>
        <tr><td>SpO₂</td><td>92–98%</td></tr>
        <tr><td>Temperatura</td><td>32–36 °C (TTM) ou normotermia estrita</td></tr>
        <tr><td>PAM</td><td>≥ 65 mmHg</td></tr>
        <tr><td>Glicemia</td><td>140–180 mg/dL</td></tr>
        <tr><td>EtCO₂</td><td>35–45 mmHg (ajustar ventilação)</td></tr>
      </table>
      <p class="emerg-note">Referência: diretrizes AHA 2020/2025 (BLS/ACLS/PALS). Adaptar ao protocolo institucional.</p>
    `
  }
];

const SCA_PROTOCOLS = [
  {
    id: 'dor-inicial',
    icon: '🩺',
    name: 'IAM — ECG + HEART',
    html: `
      <p class="emerg-quick-banner"><strong>Modo rápido:</strong> ECG → 1 toque no ramo → medicações na hora. HEART opcional.</p>

      <div class="emerg-sca-branch" role="group" aria-label="Ramo SCA pelo ECG">
        <button type="button" class="emerg-stemi-trigger emerg-stemi-trigger-critical" data-sca-goto="stemi">
          <strong>Com supra de ST (ou BRE novo)</strong>
          <small>STEMI — medicações + reperfusão agora</small>
        </button>
        <button type="button" class="emerg-stemi-trigger" data-sca-goto="nstemi-ua">
          <strong>Sem supra de ST</strong>
          <small>Medicações se SCA · ou descarte se trop −</small>
        </button>
        <button type="button" class="emerg-stemi-trigger" data-sca-goto="nao-sca">
          <strong>Já descartado / não cardíaca</strong>
          <small>Sem IAM nem cateterismo — voltar ao atendimento</small>
        </button>
      </div>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide emerg-score-block">
        <p class="emerg-score-title"><strong>HEART Score</strong> (opcional) — 0–3 baixo · 4–6 intermediário · 7–10 alto. Sem supra ≠ cateterismo.</p>
        <form class="calc-form" data-emerg-calc="heart" data-emerg-calc-inject="1">
          <button type="submit">Calcular HEART Score</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>
      <p class="emerg-note">Instabilidade (choque, arritmia, dor refratária): estabilizar e acionar hemodinâmica. Repetir ECG se a dor voltar.</p>
    `
  },
  {
    id: 'stemi',
    icon: '🚨',
    name: 'STEMI',
    html: `
      <p class="emerg-quick-banner"><strong>Medicações agora</strong> — AAS já · depois ICP (1ª escolha) ou lise se ICP inviável. Porta-balão ≤ 90 min · porta-agulha ≤ 30 min.</p>

      <div class="emerg-now-meds" role="region" aria-label="Medicações STEMI">
        <strong>Dar agora (antes de escolher a via)</strong>
        <table class="emerg-table">
          <tr><th>Fármaco</th><th>Dose</th></tr>
          <tr><td><strong>AAS</strong></td><td>150–300 mg VO mastigar → 75–100 mg/dia</td></tr>
          <tr><td><strong>P2Y12 · ICP</strong></td><td>Ticagrelor <strong>180</strong> → 90 mg 12/12 h · ou prasugrel <strong>60</strong> → 10 mg/dia · ou clopi <strong>600</strong> → 75 mg/dia</td></tr>
          <tr><td><strong>P2Y12 · lise</strong></td><td>Só clopidogrel: &lt;75 a <strong>300</strong> mg · ≥75 a <strong>75</strong> mg (sem ataque)</td></tr>
          <tr><td><strong>Anticoagulante</strong></td><td>HNF 60 U/kg IV (máx. 4000 U) · ou enoxaparina conforme protocolo</td></tr>
          <tr><td>O₂</td><td>Só se SpO₂ &lt; 90%</td></tr>
        </table>
        <p class="emerg-now-meds-hint">Abaixo: escolha ICP ou lise. Toque só se precisar da dose por peso do fibrinolítico.</p>
      </div>

      <div class="emerg-flowcharts-row">
        <div class="emerg-flow-col emerg-flow-col-shock">
          <h4>ICP primária — 1ª escolha</h4>
          <div class="emerg-flow-v">
            <span class="emerg-flow-step emerg-flow-shock">Acionar hemodinâmica · <strong>porta-balão ≤ 90 min</strong></span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <button type="button" class="emerg-stemi-trigger" data-emerg-picker data-stemi-open="p2y12-pci">
              <strong>Confirmar P2Y12 (ICP)</strong>
              <small>Opcional — dose e preparo</small>
            </button>
            <div class="emerg-stemi-panel" data-stemi-panel="p2y12-pci" hidden></div>
          </div>
        </div>

        <div class="emerg-flow-col emerg-flow-col-noshock">
          <h4>Fibrinólise — só se ICP inviável</h4>
          <div class="emerg-flow-v">
            <button type="button" class="emerg-stemi-trigger emerg-stemi-trigger-critical" data-emerg-picker data-stemi-open="contra">
              <strong>Contraindicações</strong>
              <small>Obrigatório antes do fibrinolítico</small>
            </button>
            <div class="emerg-stemi-panel" data-stemi-panel="contra" hidden></div>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <button type="button" class="emerg-stemi-trigger" data-emerg-picker data-stemi-open="p2y12-lysis">
              <strong>Clopidogrel (lise)</strong>
              <small>Dose por idade</small>
            </button>
            <div class="emerg-stemi-panel" data-stemi-panel="p2y12-lysis" hidden></div>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <button type="button" class="emerg-stemi-trigger" data-emerg-picker data-stemi-open="fibrinolytic" aria-disabled="true">
              <strong>Fibrinolítico por peso</strong>
              <small>Tenecteplase / alteplase / reteplase</small>
            </button>
            <div class="emerg-stemi-panel" data-stemi-panel="fibrinolytic" hidden></div>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock">Transferir ICP (farmaco-invasiva) · <strong>porta-agulha ≤ 30 min</strong></span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'nstemi-ua',
    icon: '📊',
    name: 'Sem supra — descarte ou NSTEMI',
    html: `
      <p class="emerg-quick-banner"><strong>Modo rápido:</strong> se já é SCA → medicações abaixo. Trop negativas + ECG limpo → descarte (sem cateterismo).</p>

      <div class="emerg-now-meds" role="region" aria-label="Medicações NSTEMI">
        <strong>Se SCA (NSTEMI / AI) — medicações agora</strong>
        <table class="emerg-table">
          <tr><th>Agora</th><th>Dose</th></tr>
          <tr><td><strong>AAS</strong></td><td>150–300 mg VO (mastigar) → 75–100 mg/dia</td></tr>
          <tr><td><strong>P2Y12</strong></td><td>Ticagrelor 180 → 90 mg 12/12 h · ou clopidogrel 300–600 → 75 mg/dia</td></tr>
          <tr><td><strong>Anticoagulante</strong></td><td>Enoxaparina 1 mg/kg SC 12/12 h · fondaparinux 2,5 mg/dia · ou HNF 60 U/kg IV (máx. 4000 U)</td></tr>
          <tr><td>Adjuntos</td><td>Atorvastatina 80 mg · β-bloqueador se PA/FC altas sem IC aguda · evitar AINE</td></tr>
        </table>
        <div class="emerg-flow-v">
          <span class="emerg-flow-step emerg-flow-shock">AAS + P2Y12 + anticoagulação iniciados agora</span>
        </div>
        <p><strong>Invasão &lt; 2 h</strong> (sem esperar GRACE): choque, arritmia maligna, dor refratária, complicação mecânica.</p>
      </div>

      <div class="emerg-sca-ruleout" role="region" aria-label="Descarte seguro de SCA">
        <strong>Descarte seguro — sem indicação de cateterismo</strong>
        <p>Todos verdadeiros: ≥ 2 troponinas hs <strong>negativas</strong> · ECG sem isquemia · sem dor refratária/choque/arritmia · HEART ≤ 3 (ou ≤ 6 após observação sem eventos).</p>
        <p class="emerg-note">Neste cenário <strong>não</strong> indique cateterismo de urgência, <strong>não</strong> inicie dual therapy e <strong>não</strong> use GRACE para forçar invasão.</p>
        <button type="button" class="emerg-stemi-trigger" data-sca-goto="nao-sca">
          <strong>Descartar SCA / sem cateterismo</strong>
          <small>Voltar ao atendimento — causa não cardíaca ou baixo risco</small>
        </button>
      </div>

      <h4>GRACE e tempo de invasão (só se SCA)</h4>
      <p>Use o GRACE <strong>somente</strong> se NSTEMI/AI estiver confirmado. Não aplique GRACE para forçar cateterismo com trop negativas e ECG sem isquemia.</p>
      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide emerg-score-block">
        <p class="emerg-score-title"><strong>GRACE</strong> — estratifica tempo de coronariografia</p>
        <form class="calc-form" data-emerg-calc="grace" data-emerg-calc-inject="1">
          <button type="submit">Calcular GRACE</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>
      <table class="emerg-table">
        <tr><th>GRACE (só se SCA)</th><th>Coronariografia</th></tr>
        <tr><td><strong>≥ 140</strong></td><td>&lt; 24 h</td></tr>
        <tr><td>109 – 139</td><td>&lt; 72 h</td></tr>
        <tr><td>&lt; 109</td><td>Individualizar</td></tr>
      </table>
      <p class="emerg-note">ECG sem supra · troponina 0 h + 1–3 h. Trop ↑ = NSTEMI · trop − + ECG/dor isquêmica = AI.</p>
    `
  },
  {
    id: 'ecg-modelos',
    icon: '📋',
    name: 'Modelos de ECG — SCA',
    html: `
      <p>Traçados reais de referência — compare com o ECG do paciente. <strong>Clique em qualquer imagem para ampliar.</strong> Fonte: Wikimedia Commons (domínio público / CC).</p>

      <div class="emerg-ecg-gallery">
        <div class="emerg-ecg-gallery-item emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">STEMI</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/sca/ecg-stemi-anterior.jpg" alt="ECG 12 derivações: IAM anterior com supra de ST" class="emerg-ecg-img emerg-ecg-img-strip" loading="lazy">
            <figcaption>IAM anterior — derivações precordiais</figcaption>
          </figure>
          <p><strong>Supra de ST</strong> em V1–V4 (≥ 2 mm em V2–V3 conforme sexo). Conduta: reperfusão imediata (ICP ou fibrinólise).</p>
        </div>

        <div class="emerg-ecg-gallery-item emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">STEMI</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/sca/ecg-stemi-anterior-clinical.jpg" alt="ECG clínico: supra de ST extenso em derivações anteriores" class="emerg-ecg-img emerg-ecg-img-clinical" loading="lazy">
            <figcaption>IAM anterior — supra ST extenso</figcaption>
          </figure>
          <p><strong>Supra de ST</strong> em derivações anteriores (V2–V6). Pode evoluir com ondas Q. Acionar hemodinâmica — <strong>porta-balão ≤ 90 min</strong>.</p>
        </div>

        <div class="emerg-ecg-gallery-item emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">STEMI</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/sca/ecg-stemi-inferior.jpg" alt="ECG 12 derivações: IAM inferior com supra ST em II III aVF" class="emerg-ecg-img emerg-ecg-img-strip" loading="lazy">
            <figcaption>IAM inferior — II, III, aVF</figcaption>
          </figure>
          <p><strong>Supra de ST</strong> em II, III e aVF. Observar <strong>infradesnivelamento recíproco</strong> em D1/aVL. Considerar IAM de VD se V1 + V4R.</p>
        </div>

        <div class="emerg-ecg-gallery-item emerg-rhythm-card emerg-rhythm-card-noshock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-noshock">NSTEMI / AI</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/sca/ecg-nstemi-ischaemia.jpg?v=2" alt="ECG: ST deprimido horizontal — padrão de isquemia subendocárdica (V4–V6)" class="emerg-ecg-img emerg-ecg-img-clinical" loading="lazy">
            <figcaption>Isquemia subendocárdica</figcaption>
          </figure>
          <p><strong>ST deprimido</strong> horizontal ou descendente ≥ 0,5 mm em ≥ 2 derivações contíguas, ou inversão de T. Troponina ↑ = NSTEMI; normal = angina instável. Calcular <strong>GRACE</strong>.</p>
        </div>

        <div class="emerg-ecg-gallery-item emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">EQUIVALENTE STEMI</span>
          <figure class="emerg-ecg-figure">
            <img src="assets/ecg/sca/ecg-lbbb-novo.jpg" alt="ECG: bloqueio de ramo esquerdo novo em contexto de dor torácica" class="emerg-ecg-img emerg-ecg-img-clinical" loading="lazy">
            <figcaption>BRE novo ou presumivelmente novo</figcaption>
          </figure>
          <p><strong>Bloqueio de ramo esquerdo novo</strong> com dor torácica sugestiva = tratar como STEMI (reperfusão imediata). Usar critérios de Sgarbossa / Smith se BRE prévio.</p>
        </div>
      </div>

      <p class="emerg-note">Sempre correlacionar ECG com clínica, troponina seriada e repetir traçado se dor persistir ou piorar.</p>
    `
  }
];

const EMERG_AVC_GATES_HTML = `
      <div class="emerg-avc-gates">
        <section class="emerg-avc-gate" data-avc-gate="tc">
          <p class="emerg-avc-gate-kicker">TC</p>
          <strong>Resultado da TC</strong>
          <p>Confirme antes de infundir. NIHSS é opcional para ver a dose.</p>
          <div class="emerg-stemi-panel is-inline" data-avc-panel="tc-result"></div>
        </section>
        <section class="emerg-avc-gate" data-avc-gate="nihss">
          <p class="emerg-avc-gate-kicker">NIHSS · opcional</p>
          <strong>Pontuar gravidade</strong>
          <p>Útil para documentar e janela 3–4 h 30 — não bloqueia a dose.</p>
          <div class="emerg-stemi-panel is-inline" data-avc-panel="nihss"></div>
        </section>
      </div>`;

const EMERG_AVC_DOSE_NOW_HTML = `
      <div class="emerg-now-meds emerg-avc-dose-now" role="region" aria-label="Dose alteplase">
        <strong>Alteplase — dose agora</strong>
        <table class="emerg-table">
          <tr><th>Item</th><th>Conduta</th></tr>
          <tr><td><strong>Dose</strong></td><td><strong>0,9 mg/kg</strong> IV (máx. 90 mg) — 10% bolus · 90% em 60 min</td></tr>
          <tr><td><strong>Antes</strong></td><td>TC sem sangramento · PA &lt; 185/110 · janela ≤ 4 h 30 · sem ABS</td></tr>
          <tr><td><strong>Depois</strong></td><td>Neurochecks q15 min · PA &lt; 180/105 · sem AAS/heparina 24 h · UTI/AVC</td></tr>
        </table>
        <label class="emerg-stemi-weight">
          Peso (kg)
          <input type="number" min="30" max="200" step="0.1" inputmode="decimal" data-avc-weight placeholder="Ex.: 70">
        </label>
        <button type="button" class="emerg-avc-calc-dose" data-avc-calc-dose>Calcular bolus + infusão</button>
        <div class="emerg-stemi-dose" data-avc-dose-out hidden role="status" aria-live="polite"></div>
        <p class="emerg-now-meds-hint">Confirme TC e contraindicações abaixo antes de infundir — a dose já está pronta para o plantão.</p>
      </div>`;

const AVC_PROTOCOLS = [
  {
    id: 'fast',
    icon: '🧠',
    name: 'Admissão AVC',
    html: `
      <p class="emerg-quick-banner"><strong>Modo rápido:</strong> código AVC + TC agora → abrir trombólise (dose na 1ª tela). Porta-imagem ≤ 25 min · porta-agulha ≤ 60 min.</p>

      <p><strong>BE-FAST:</strong> Balance · Eyes · Face · Arms · Speech · Time — anotar LKW.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock">Código AVC + TC agora (não atrasar por lab)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">ABC · PA · glicemia · SpO₂ · acesso · O₂ se SpO₂ &lt; 94%</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <button type="button" class="emerg-stemi-trigger emerg-stemi-trigger-critical" data-avc-goto="trombolise">
          <strong>Trombólise / dose de alteplase</strong>
          <small>Abrir agora — sem esperar NIHSS</small>
        </button>
      </div>

      ${EMERG_AVC_GATES_HTML}

      <h4>Antes da TC — não fazer</h4>
      <ul>
        <li>Não dar AAS / anticoagulante · não alimentar · não atrasar imagem por lab eletivo</li>
      </ul>
      <p class="emerg-note">LKW = Last Known Well. Despertar com déficit: horário do despertar = início. Sem TC/lise no serviço: estabilizar e transferir.</p>
    `
  },
  {
    id: 'trombolise',
    icon: '💉',
    name: 'Protocolo Trombólise',
    html: `
      <p class="emerg-quick-banner"><strong>Dose na 1ª tela</strong> — alteplase IV · janela <strong>0–4 h 30</strong>. Infundir só com TC sem sangramento e sem ABS.</p>

      ${EMERG_AVC_DOSE_NOW_HTML}

      <button type="button" class="emerg-stemi-trigger emerg-stemi-trigger-critical" data-emerg-picker data-avc-open="contra">
        <strong>Contraindicações ABS/REL</strong>
        <small>Toque — confirme se pode trombolisar</small>
      </button>
      <div class="emerg-stemi-panel" data-avc-panel="contra" hidden></div>

      <table class="emerg-table">
        <tr><th>Janela</th><th>Conduta</th></tr>
        <tr><td><strong>0 – 3 h</strong></td><td>Lise se sem ABS</td></tr>
        <tr><td><strong>3 – 4 h 30</strong></td><td>Lise + exclusões extras (idade &gt;80, DOAC, NIHSS &gt;25, AVC+DM)</td></tr>
        <tr><td>&gt; 4 h 30</td><td><strong>Não trombolisar</strong> — avaliar trombectomia se LVO</td></tr>
      </table>

      ${EMERG_AVC_GATES_HTML}

      <p class="emerg-note">AHA/ASA 2019 · meta porta-agulha ≤ 60 min. TC de controle se deterioração. Dose e monitorização já estão no cartão acima.</p>
    `
  },
  {
    id: 'trombectomia',
    icon: '🔬',
    name: 'Trombectomia mecânica',
    html: `
      <p class="emerg-quick-banner"><strong>Modo rápido:</strong> LVO (ACI / M1 / M2 proximal / basilar) → neurointervenção. Janela 0–6 h · selecionados até 24 h (DAWN/DEFUSE-3).</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">TC + AngioTC (ou RM) · buscar LVO</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">ASPECTS ≥ 6 (anterior) · lise IV se ≤ 4 h 30 e elegível</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock">Acionar neurointervenção · porta-punção ≤ 90 min · TICI 2b–3</span>
      </div>

      <h4>Janela e critérios</h4>
      <table class="emerg-table">
        <tr><th>Janela</th><th>Resumo</th></tr>
        <tr><td><strong>0 – 6 h</strong></td><td>LVO + ASPECTS ≥ 6 + NIHSS tipicamente ≥ 6</td></tr>
        <tr><td><strong>6 – 24 h</strong></td><td>Mismatch CTP/RM ou DAWN</td></tr>
        <tr><td><strong>Basilar</strong></td><td>Emergência absoluta — não usar ASPECTS</td></tr>
      </table>
      <p>ASPECTS: 10 − 1 por região isquêmica (C, L, IC, I, M1–M6). Rede: mothership ou drip-and-ship. ASPECTS ≤ 5 → individualizar com imagem avançada.</p>
    `
  },
  {
    id: 'nihss',
    icon: '📋',
    name: 'NIHSS (reavaliação)',
    html: `
      <p><strong>NIH Stroke Scale</strong> — padroniza gravidade do déficit neurológico (0–42). Preencha cada item e calcule para ver classificação e conduta sugerida.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="nihss">
          ${typeof NIHSS_FORM_HTML !== 'undefined' ? NIHSS_FORM_HTML : '<p class="muted">Recarregue a página para carregar a calculadora.</p>'}
          <button type="submit">Calcular NIHSS</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Tabela de referência — interpretação</h4>
      <table class="emerg-table">
        <tr><th>NIHSS</th><th>Classificação</th><th>Implicação clínica</th></tr>
        <tr><td>0</td><td>Sem déficit</td><td>Investigar mimics; repetir avaliação</td></tr>
        <tr><td>1 – 4</td><td>AVC leve</td><td>Prognóstico favorável; avaliar elegibilidade à <strong>trombólise IV</strong> (janela ≤ 4 h 30)</td></tr>
        <tr><td>5 – 15</td><td>Moderado</td><td>Maioria dos candidatos à reperfusão (trombólise e/ou trombectomia se LVO)</td></tr>
        <tr><td>16 – 20</td><td>Moderado-grave</td><td>Alto risco; monitorização intensiva; reperfusão individualizada</td></tr>
        <tr><td>21 – 42</td><td>Grave</td><td>Déficit extenso; reperfusão conforme janela e imagem. <strong>NIHSS &gt; 25</strong> = contraindicação relativa adicional só na janela <strong>3–4,5 h</strong> para trombólise IV</td></tr>
      </table>

      <h4>Quando aplicar</h4>
      <ul>
        <li><strong>Admissão</strong> — antes de decidir trombólise / trombectomia</li>
        <li><strong>2 h e 24 h</strong> pós-trombólise (protocolo padrão)</li>
        <li><strong>Pré e pós trombectomia</strong> — documentar resposta (Δ NIHSS)</li>
        <li>Reavaliar se deterioração ou suspeita de transformação hemorrágica</li>
      </ul>
    `
  }
];

const SEPSE_PROTOCOLS = [
  {
    id: 'bundle-hora1',
    icon: '⏱️',
    name: 'Bundle Hora-1',
    html: `
      <p>Conjunto de medidas a iniciar na <strong>1ª hora</strong> após reconhecer sepse ou choque séptico. Meta: reperfusão tecidual precoce e ATB empírico adequado.</p>

      <h4>Reconhecer antes do bundle (Sepsis-3)</h4>
      <ul>
        <li>Infecção suspeita/confirmada + disfunção orgânica (ΔSOFA ≥ 2; qSOFA é ferramenta de alerta, não critério diagnóstico isolado)</li>
        <li>Choque séptico: necessidade de vasopressor para PAM ≥ 65 + lactato &gt; 2 mmol/L apesar de volume adequado</li>
        <li>Não atrasar antibiótico em choque ou alta probabilidade de sepse; colher culturas antes quando possível sem atraso relevante</li>
      </ul>
      <p class="emerg-note">Calcule qSOFA/SOFA nesta etapa. Surviving Sepsis Campaign 2021 · Sepsis-3.</p>

      <h4>Bundle Hora-1</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. Lactato sérico</strong> — dosar na admissão</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Se lactato &gt; 2 mmol/L → <strong>repetir em 2–4 h</strong> (ou conforme protocolo)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>2. Hemoculturas</strong> — ≥ 2 pares (aeróbia + anaeróbia) antes do ATB</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Não atrasar antibiótico &gt; 45 min por coleta — coletar e já preparar ATB</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>3. Antibiótico de amplo espectro</strong> — <strong>≤ 1 h</strong> do reconhecimento</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <div class="emerg-flow-step" data-emerg-picker="foco-sepse"
          data-picker-label="Ajustar o antibiótico ao foco"
          data-picker-hint="Escolha o foco suspeito para destacar o esquema empírico correspondente."
          data-picker-prefix="Foco"
          data-picker-empty="Foco ainda não escolhido — o restante do bundle não depende desta escolha.">
          <ul>
            <li data-picker-value="pulmonar"><strong>Pulmonar</strong> — tosse, dispneia, hipoxemia ou achado em imagem</li>
            <li data-picker-value="urinario"><strong>Urinário</strong> — disúria, dor lombar ou urina alterada</li>
            <li data-picker-value="abdominal"><strong>Abdominal</strong> — dor, peritonismo, cirurgia recente</li>
            <li data-picker-value="pele"><strong>Pele e partes moles</strong> — celulite, ferida, úlcera, pé diabético</li>
            <li data-picker-value="neutropenia"><strong>Neutropenia febril</strong> — quimioterapia recente, neutrófilos baixos</li>
            <li data-picker-value="snc"><strong>Sistema nervoso central</strong> — meningismo ou alteração neurológica</li>
            <li data-picker-value="cateter"><strong>Cateter / endovascular</strong> — acesso, prótese, sinais embólicos</li>
            <li data-picker-value="investigacao"><strong>Ainda em investigação</strong> — foco não definido neste momento</li>
          </ul>
        </div>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>4. Cristaloides</strong> — <strong>30 ml/kg</strong> IV</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Indicação: hipotensão (PAS &lt; 90 / PAM &lt; 65) ou lactato ≥ 4 mmol/L</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Infundir nas primeiras <strong>3 h</strong>; reavaliar congestão / sobrecarga</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>5. Vasopressor</strong> — se PAM &lt; 65 mmHg durante ou após fluidos</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Noradrenalina 1ª linha · meta PAM ≥ 65 mmHg</span>
      </div>

      <table class="emerg-table">
        <tr><th>Elemento</th><th>Meta / detalhe</th></tr>
        <tr><td>Lactato</td><td>Basal + repetir se &gt; 2 mmol/L</td></tr>
        <tr><td>Hemocultura</td><td>Antes do ATB; não postergar ATB &gt; 45 min</td></tr>
        <tr><td>Antibiótico</td><td>Amplo espectro em <strong>≤ 1 h</strong></td></tr>
        <tr><td>Fluidos</td><td><strong>30 ml/kg</strong> cristaloide se hipotensão ou lactato ≥ 4</td></tr>
        <tr><td>Vasopressor</td><td>Noradrenalina se PAM &lt; 65 após/durante ressuscitação volêmica</td></tr>
      </table>

      <h4>Focos possíveis e investigação dirigida</h4>
      <p>Marque o foco suspeito após história, exame e exames disponíveis. Mais de um foco pode permanecer em investigação.</p>
      <div class="emerg-choice-grid">
        <span class="emerg-flow-step"><strong>Pulmonar</strong> — sintomas respiratórios, ausculta, Rx/US pulmonar; cultura respiratória se indicada</span>
        <span class="emerg-flow-step"><strong>Urinário</strong> — sintomas urinários, urina tipo I e urocultura; imagem se obstrução/abscesso</span>
        <span class="emerg-flow-step"><strong>Abdominal</strong> — dor/peritonismo, enzimas e função hepática; US/TC conforme hipótese</span>
        <span class="emerg-flow-step"><strong>Pele e partes moles</strong> — inspecionar feridas, celulite, fasciíte, pé diabético e dispositivos</span>
        <span class="emerg-flow-step"><strong>Sistema nervoso central</strong> — meningismo ou alteração neurológica; hemoculturas e líquor quando seguro</span>
        <span class="emerg-flow-step"><strong>Cateter / endovascular</strong> — avaliar acessos, próteses, sopro e sinais embólicos</span>
        <span class="emerg-flow-step"><strong>Sem foco definido</strong> — culturas dirigidas, exame completo e imagem orientada pela clínica</span>
      </div>

      <h4>Antibiótico empírico inicial por foco</h4>
      <p>Iniciar em até 1 hora quando indicado, após culturas se isso não atrasar o tratamento. Ajustar a função renal, alergias, epidemiologia e protocolo institucional.</p>
      <div class="emerg-choice-grid">
        <span class="emerg-flow-step" data-foco="pulmonar"><strong>Pulmonar comunitário:</strong> ceftriaxona 1 g EV 12/12 h + azitromicina 500 mg EV 24/24 h</span>
        <span class="emerg-flow-step" data-foco="urinario"><strong>Urinário:</strong> ceftriaxona 1 g EV 24/24 h; ampliar se risco de resistência ou choque</span>
        <span class="emerg-flow-step" data-foco="abdominal"><strong>Abdominal:</strong> piperacilina-tazobactam 4,5 g EV 6/6 h; considerar meropenem conforme risco</span>
        <span class="emerg-flow-step" data-foco="pele"><strong>Pele / partes moles:</strong> cobrir estreptococo e S. aureus; incluir MRSA e avaliação cirúrgica quando indicado</span>
        <span class="emerg-flow-step" data-foco="neutropenia"><strong>Neutropenia febril:</strong> monoterapia antipseudomonas (piperacilina-tazobactam ou meropenem); associar vancomicina conforme risco</span>
        <span class="emerg-flow-step" data-foco="cateter"><strong>Cateter / endovascular:</strong> cobrir S. aureus (incluindo MRSA) e considerar remoção do dispositivo</span>
        <span class="emerg-flow-step" data-foco="snc"><strong>SNC:</strong> seguir protocolo específico de meningite/encefalite sem atrasar terapia</span>
        <span class="emerg-flow-step" data-foco="investigacao"><strong>Choque ou foco indefinido:</strong> cobertura ampla conforme flora local e fatores de risco, com descalonamento após culturas</span>
      </div>
      <p class="emerg-note"><strong>Atenção:</strong> os esquemas são referências educacionais. Validar dose, diluição, alergias, função renal/hepática, peso, gestação e antibiograma institucional antes de prescrever.</p>

      <h4>Controle do foco e reavaliação</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Reavaliar perfusão, consciência, diurese, PAM e sinais de congestão após volume</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Repetir lactato em 2–4 h se inicial &gt; 2 mmol/L ou conforme protocolo</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Drenar abscesso, remover dispositivo infectado ou solicitar cirurgia quando indicado</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Revisar culturas e resposta em 24–48 h; ajustar ou descalonar antimicrobianos</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Definir internação/UTI e manter monitorização conforme gravidade</span>
      </div>
    `
  },
  {
    id: 'norepi-map',
    icon: '💉',
    name: 'Titulação de Noradrenalina',
    html: `
      <p>Vasopressor de <strong>1ª linha</strong> no choque séptico. Objetivo: <strong>PAM ≥ 65 mmHg</strong> e perfusão adequada (diurese, lactato, consciência).</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">PAM &lt; 65 mmHg após ou durante <strong>30 ml/kg</strong> de cristaloide</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Acesso venoso central preferencial (periférico temporário em emergência se necessário)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock">Iniciar <strong>noradrenalina</strong> em BIC</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Titular a cada <strong>2–5 min</strong> conforme PAM alvo</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">PAM ≥ 65 mmHg sustentada?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Monitorar perfusão: diurese ≥ 0,5 ml/kg/h, lactato em queda, extremidades aquecidas</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Reavaliar volume · foco infeccioso · ATB · corticoide se indicado</span>
      </div>

      <table class="emerg-table">
        <tr><th>Parâmetro</th><th>Alvo</th></tr>
        <tr><td><strong>PAM</strong></td><td>≥ <strong>65 mmHg</strong> (individualizar 65–70 se idoso / HTA prévia)</td></tr>
        <tr><td>PAS / PAD</td><td>Evitar hipotensão sustentada; evitar hipertensão excessiva com vasopressor</td></tr>
        <tr><td>Diurese</td><td>≥ 0,5 ml/kg/h (sinal de perfusão, não isolado)</td></tr>
        <tr><td>Lactato</td><td>Queda ≥ 10% em 2 h ou ≥ 40% em 6 h (ver protocolo de reavaliação)</td></tr>
      </table>

      <h4>Esquema prático de titulação (noradrenalina)</h4>
      <ul>
        <li>Apresentação usual: 4–16 mg em 250 ml SG 5% (16–64 µg/ml) ou diluição institucional</li>
        <li>Início típico: <strong>0,05–0,1 µg/kg/min</strong> — ajustar conforme resposta</li>
        <li>Incrementos: dobrar ou +0,05 µg/kg/min a cada 2–5 min até PAM ≥ 65</li>
        <li>Dose usual: 0,1–0,5 µg/kg/min; doses altas → avaliar choque refratário</li>
      </ul>

      <h4>Se noradrenalina insuficiente</h4>
      <ul>
        <li>Adicionar <strong>vasopressina</strong> (0,03 U/min fixo) — poupar catecolamina</li>
        <li><strong>Epinefrina</strong> ou <strong>dobutamina</strong> se disfunção miocárdica / baixo débito associado</li>
        <li>Investigar foco não drenado, adequação do ATB, hemorragia, tamponamento</li>
      </ul>

      <h4>Evitar / cautela</h4>
      <ul>
        <li>Extravasamento periférico — risco de necrose; preferir acesso central</li>
        <li>Arritmias, isquemia miocárdica, extremidades frias com PAM “adequada”</li>
        <li>Não suspender vasopressor abruptamente — titular para baixo com PAM estável e lactato em queda</li>
      </ul>
      <p class="emerg-note">Referência: Surviving Sepsis Campaign 2021. Documentar dose de noradrenalina (µg/kg/min) e PAM a cada titulação.</p>
    `
  },
  {
    id: 'lactato-reavaliacao',
    icon: '📉',
    name: 'Reavaliação de Lactato',
    html: `
      <p>Lactato reflete hipoperfusão tecidual. Após ressuscitação inicial, a <strong>queda do lactato</strong> orienta resposta ao tratamento.</p>

      <h4>Metas de clearance</h4>
      <table class="emerg-table">
        <tr><th>Momento</th><th>Meta sugerida</th><th>Conduta se não atingir</th></tr>
        <tr><td><strong>2 h</strong></td><td>Queda ≥ 10% vs basal</td><td>Reavaliar volume, vasopressor, foco</td></tr>
        <tr><td><strong>6 h</strong></td><td><strong>Clearance ≥ 40%</strong> vs basal</td><td>Intensificar ressuscitação; UTI; revisar ATB e drenagem</td></tr>
        <tr><td>Qualquer</td><td>Lactato em ascensão</td><td>Choque refratário — equipe sênior, foco urgente, vasopressores</td></tr>
      </table>

      <p><strong>Fórmula:</strong> clearance (%) = [(lactato basal − lactato controle) / lactato basal] × 100</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="lactate-clearance">
          <label>Lactato basal (mmol/L)</label>
          <input name="lact0" type="number" step="0.1" min="0.1" required placeholder="Ex.: 4.2">
          <label>Lactato controle (mmol/L)</label>
          <input name="lact1" type="number" step="0.1" min="0" required placeholder="Ex.: 2.1">
          <label>Intervalo desde basal (horas)</label>
          <input name="horas" type="number" step="0.5" min="0.5" value="6" required placeholder="Ex.: 2 ou 6">
          <button type="submit">Calcular clearance</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Conduta conforme resposta</h4>
      <ul>
        <li><strong>Meta 6 h atingida (≥ 40%):</strong> manter monitorização; não suspender ATB precocemente</li>
        <li><strong>Queda parcial (10–40% em 6 h):</strong> otimizar vasopressor, volume cauteloso, repetir lactato</li>
        <li><strong>Sem queda ou ↑ lactato:</strong> repetir bundle — volume guiado por resposta, noradrenalina, busca de foco (abscesso, isquemia, cateter)</li>
        <li>Considerar ecocardiograma à beira-leito se suspeita de disfunção ventricular</li>
      </ul>
      <p class="emerg-note">Lactato isolado pode ser falsamente elevado (convulsão, catecolaminas, insuficiência hepática). Correlacionar com PAM, diurese e clínica. Calculadora também em Calculadoras essenciais → Avaliação geral.</p>
    `
  },
  {
    id: 'fournier-fascite',
    icon: '⚠️',
    name: 'Gangrena de Fournier / fascite necrotizante',
    html: `
      <p class="emerg-quick-banner"><strong>Emergência cirúrgica:</strong> não atrase o centro cirúrgico por imagem. ATB amplo + sepse bundle + cirurgia agora.</p>

      <div class="emerg-now-meds" role="region" aria-label="Conduta imediata Fournier">
        <strong>Agora (na 1ª hora)</strong>
        <table class="emerg-table">
          <tr><th>Ação</th><th>Conduta</th></tr>
          <tr><td><strong>1. Cirurgia</strong></td><td>Acionar urologia + cirurgia geral/coloprocto <em>imediatamente</em> — desbridamento é o tratamento definitivo</td></tr>
          <tr><td><strong>2. ATB empírico</strong></td><td>Piperacilina-tazobactam <strong>4,5 g IV 6/6 h</strong> + clindamicina <strong>600–900 mg IV 8/8 h</strong> + vancomicina <strong>15–20 mg/kg IV</strong> (ajustar intervalo)</td></tr>
          <tr><td><strong>Alternativa</strong></td><td>Meropenem 1 g IV 8/8 h (ou ertapenem) + clindamicina + vancomicina/linezolida</td></tr>
          <tr><td><strong>3. Sepse</strong></td><td>Lactato · ≥ 2 hemoculturas · cristaloides 30 mL/kg se hipotensão/lactato ≥ 4 · PAM ≥ 65 (noradrenalina)</td></tr>
          <tr><td><strong>4. Suporte</strong></td><td>Glicemia · correção de K⁺ · analgesia · sonda vesical se viável · isolamento de contato se indicado</td></tr>
        </table>
        <p class="emerg-now-meds-hint">Clindamicina suprime toxina estreptocócica/clostridial. Não usar ATB isolado sem cirurgia.</p>
      </div>

      <h4>Reconhecer</h4>
      <ul>
        <li><strong>Fournier:</strong> infecção necrotizante do períneo, genitais e/ou perianal — polimicrobiana (aeróbios + anaeróbios)</li>
        <li><strong>Pistas:</strong> dor desproporcional · eritema/edema que progride em horas · crepitação · bolhas · pele violácea/negra · odor fétido · febre/sepse</li>
        <li><strong>Fatores de risco:</strong> diabetes, obesidade, etilismo, imunossupressão, abscesso perianal, trauma local, procedimento urológico/colorectal recente</li>
        <li><strong>Fascite de membros/tronco:</strong> mesma lógica — dor desproporcional + toxemia → cirurgia + ATB amplo</li>
      </ul>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock">Suspeita clínica (não espere TC)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">ABC · sepse bundle · ATB ≤ 1 h</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock">Centro cirúrgico — desbridamento amplo + culturas de tecido</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">UTI · reexploração em 24–48 h se necessário · descalonar ATB com cultura</span>
      </div>

      <h4>Antibióticos — detalhes</h4>
      <table class="emerg-table">
        <tr><th>Esquema</th><th>Cobertura</th></tr>
        <tr><td><strong>Pip-tazo + clinda + vanco</strong></td><td>Gram − / anaeróbios / estreptococo + toxina / MRSA</td></tr>
        <tr><td><strong>Carbapenêmico + clinda + vanco</strong></td><td>Se alergia grave a penicilina (não anafilaxia a cefalosporina) ou ESBL/risco alto</td></tr>
        <tr><td><strong>Ceftriaxona + metro + clinda + vanco</strong></td><td>Alternativa se pip-tazo/carbapenem indisponível</td></tr>
        <tr><td>Linezolida</td><td>Substituto da vancomicina (também age em toxina)</td></tr>
      </table>

      <h4>Imagem e exames</h4>
      <ul>
        <li><strong>Não atrase cirurgia</strong> por TC/RM. Imagem só se dúvida diagnóstica e paciente estável</li>
        <li>TC: gás no tecido, líquido, comprometimento fascial — ajuda extensão, não substitui exame</li>
        <li>Lab: hemograma, PCR, lactato, glicemia, creatinina, coagulograma, culturas (sangue + tecido intraoperatório)</li>
        <li>LRINEC (opcional): escore baixo <em>não exclui</em> fascite — clínica manda</li>
      </ul>

      <h4>O que não fazer</h4>
      <ul>
        <li>Tratar como “celulite simples” e liberar com ATB VO</li>
        <li>Esperar crepitação/necrose franca para chamar cirurgia</li>
        <li>Atrasar ATB até o desbridamento</li>
      </ul>
      <p class="emerg-note">IDSA SSTI · Surviving Sepsis 2021. Conteúdo educacional — adaptar ao antibiograma e protocolo institucional.</p>
    `
  }
];

const TRAUMA_PROTOCOLS = [
  {
    id: 'atls-abcde',
    icon: '🅰️',
    name: 'ATLS — ABCDE',
    html: `
      <p>Abordagem sistemática do politraumatizado — <strong>primary survey</strong> identifica o que mata primeiro. Tratar cada letra antes de avançar; reavaliar continuamente.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock"><strong>A — Airway (+ controle cervical)</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Via aérea pérvia? Fala, estridor, sangue/vômito, queimadura inalatória</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Manobra de elevação mandibular / chin-lift · colar cervical manual + colar rígido</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>B — Breathing</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">FR, SpO₂, expansibilidade, murmúrio, crepitação, tórax instável / pneumotórax</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">O₂ · descompressão imediata se pneumotórax hipertensivo · drenagem torácica</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>C — Circulation</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Pulso, PA, perfusão, sangramento externo — <strong>controlar hemorragia</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">2 acessos calibrosos · cristaloide restrito · hemostasia · MTP se choque hemorrágico</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>D — Disability</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">GCS · pupilas · glicemia · déficit focal · analgesia adequada</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>E — Exposure / Environment</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Retirar roupas · buscar lesões ocultas · prevenir hipotermia (cobertores, fluidos aquecidos)</span>
      </div>

      <h4>Lesões que matam primeiro (lembrete)</h4>
      <ul>
        <li><strong>A:</strong> obstrução, trauma maxilofacial, queimadura inalatória</li>
        <li><strong>B:</strong> pneumotórax hipertensivo, hemotórax maciço, contusão grave</li>
        <li><strong>C:</strong> hemorragia externa, choque hipovolêmico, tamponamento</li>
        <li><strong>D:</strong> TCE grave, intoxicação, hipoglicemia</li>
      </ul>
      <p class="emerg-note">Após estabilização → <strong>secondary survey</strong> (exame head-to-toe). Use calculadoras <strong>GCS</strong>, <strong>RTS</strong> e <strong>ISS</strong> em Calculadoras essenciais → Urgência.</p>
    `
  },
  {
    id: 'via-aerea-vortex',
    icon: '🌬️',
    name: 'Via Aérea Difícil (Vortex)',
    html: `
      <p>Abordagem <strong>Vortex</strong> — três grupos de dispositivos/técnicas. Após <strong>3 tentativas falhas</strong> em um grupo, passar ao próximo. Falha total → <strong>cricotireoidostomia</strong>.</p>

      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Grupo 1 — Supraglótico</span>
          <p><strong>Máscara laríngea / SGA</strong> (i-gel, LMA, etc.)</p>
          <p>Melhor chance rápida se IOT falhou · oxigenação temporária</p>
        </div>
        <div class="emerg-rhythm-card">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Grupo 2 — Glótico</span>
          <p><strong>Intubação orotraqueal</strong> + bougie / videolaringoscópio</p>
          <p>Máximo <strong>3 tentativas</strong> por operador · otimizar posição (HELP, ramp)</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Grupo 3 — Infraglótico</span>
          <p><strong>Cricotireoidostomia cirúrgica</strong> ou punção por agulha (ponte)</p>
          <p>Via aérea definitiva de resgate — <strong>CICO</strong> (Can't Intubate, Can't Oxygenate)</p>
        </div>
      </div>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Pré-oxigenação 100% O₂ · posicionamento · aspiração</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Tentativa grupo atual (máx. <strong>3</strong> por técnica/operador)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Oxigenação/ventilação OK?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Não → próximo grupo do Vortex (não repetir mesma técnica &gt; 3×)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>CICO</strong> — cricotireoidostomia imediata</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Confirmar capnografia · Rx tórax · analgesia/sedação pós-via aérea</span>
      </div>

      <h4>Regras práticas</h4>
      <ul>
        <li>Anunciar <strong>“via aérea difícil”</strong> e chamar ajuda cedo</li>
        <li>Limitar tentativas de laringoscópia — hipóxia mata mais que IOT atrasada</li>
        <li>Manter saturação com máscara + SGA enquanto prepara cricotireoidostomia</li>
        <li>Controle cervical: colar + movimentação mínima</li>
      </ul>
      <p class="emerg-note">Vortex Approach (Higgs et al.). Em crianças &lt; 10–12 anos preferir traqueostomia de emergência ou punção conforme expertise local.</p>
    `
  },
  {
    id: 'mtp-transfusao',
    icon: '🩸',
    name: 'MTP — Transfusão maciça',
    html: `
      <p>Protocolo de transfusão maciça no trauma hemorrágico — proporção balanceada <strong>1:1:1</strong> (CH : PFC : plaquetas) + <strong>ácido tranexâmico (TXA)</strong> ≤ 3 h do trauma.</p>

      <h4>Quando acionar MTP</h4>
      <ul>
        <li>PAS &lt; 90 + lactato ↑ ou BE &lt; −6</li>
        <li>SBC score ≥ 2 ou ABC score ≥ 2</li>
        <li>Sangramento visível maciço / pelve instável / tórax/abdome com instabilidade</li>
        <li>≥ 4 CH em 1 h ou ≥ 10 CH em 24 h</li>
      </ul>
      <p class="emerg-note">Só inicie TXA/MTP se o critério de ativação estiver presente. Adaptar ao protocolo do banco de sangue local.</p>

      <h4>Conduta após acionar</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Reconhecer choque hemorrágico / sangramento maciço</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>TXA 1 g IV</strong> em 10 min — se trauma ≤ <strong>3 horas</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Segunda dose 1 g em infusão 8 h (protocolo CRASH-2 / institucional)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Acionar banco de sangue — <strong>MTP 1:1:1</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Controle de hemorragia paralelo (compressão, torniquete, cirurgia, REBOA conforme centro)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Monitorizar Ca²⁺, K⁺, temperatura, coagulograma, fibrinogênio</span>
      </div>

      <table class="emerg-table">
        <tr><th>Componente</th><th>Proporção / meta</th></tr>
        <tr><td>Concentrado de hemácias</td><td>Parte do ratio <strong>1:1:1</strong></td></tr>
        <tr><td>Plasma fresco congelado</td><td>Parte do ratio <strong>1:1:1</strong></td></tr>
        <tr><td>Plaquetas</td><td>Parte do ratio <strong>1:1:1</strong> (1 pool = ~6 unidades)</td></tr>
        <tr><td><strong>TXA</strong></td><td>1 g bolus + 1 g/8 h se ≤ <strong>3 h</strong> do trauma</td></tr>
        <tr><td>Crioprecipitado</td><td>Se fibrinogênio &lt; 1,5 g/L (ou &lt; 2 com sangramento ativo)</td></tr>
      </table>

      <h4>Adjuntos essenciais</h4>
      <ul>
        <li><strong>Ácido tranexâmico:</strong> não iniciar se &gt; 3 h do trauma (sem benefício — CRASH-2)</li>
        <li><strong>Cloreto de cálcio:</strong> após cada 4 CH (hipocalcemia citratada)</li>
        <li><strong>Aquecer</strong> paciente e hemocomponentes — evitar tríade letal</li>
        <li>Restringir cristaloide após MTP — evitar diluição/coagulopatia</li>
      </ul>
      <p class="emerg-note">Propper et al. / TCCC / CRASH-2. Adaptar ao protocolo do banco de sangue e centro de trauma local.</p>
    `
  },
  {
    id: 'pecarn-tce',
    icon: '👶',
    name: 'PECARN — TCE pediátrico',
    html: `
      <p>Regra clínica para decidir <strong>TC de crânio vs observação</strong> em TCE leve (GCS 14–15) em crianças &lt; 18 anos — reduz exposição desnecessária à radiação.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="pecarn" data-emerg-calc-inject="1">
          <button type="submit">Avaliar PECARN</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Interpretação rápida</h4>
      <table class="emerg-table">
        <tr><th>Risco</th><th>Conduta</th></tr>
        <tr><td><strong>Alto</strong> (GCS &lt;15, alteração consciência, fratura/base de crânio)</td><td><strong>TC de crânio</strong></td></tr>
        <tr><td><strong>Intermediário</strong> (critérios específicos por idade)</td><td>Decisão compartilhada — observação vs TC</td></tr>
        <tr><td><strong>Baixo</strong></td><td>TC <strong>não indicada</strong> — observação ambulatorial/hospitalar conforme clínica</td></tr>
      </table>

      <h4>Observação segura (baixo risco)</h4>
      <ul>
        <li>Orientar sinais de alarme: vômitos repetidos, sonolência, convulsão, cefaleia progressiva</li>
        <li>Retorno se piora neurológica</li>
        <li>GCS 14–15 no momento da avaliação — se GCS &lt; 14, não aplicar PECARN</li>
      </ul>
      <p class="emerg-note">Kuppermann et al., Lancet 2009 (PECARN). Não substitui julgamento clínico em mecanismo grave ou coagulopatia.</p>
    `
  },
  {
    id: 'queda-propria-altura-tc',
    icon: '🪜',
    name: 'Queda da própria altura — TC de crânio',
    html: `
      <p>Algoritmo para decidir <strong>TC de crânio</strong> após queda de nível (própria altura, cama, cadeira, escorregão) — integra regras para <strong>adulto</strong>, <strong>idoso</strong> e <strong>criança</strong>. Mecanismos de <strong>alto impacto</strong> tratam-se como trauma significativo.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. ABCDE + GCS</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Glicemia capilar · controle cervical se suspeita de lesão · buscar sangramento scalp/fratura</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">GCS &lt; 15, déficit focal, convulsão pós-trauma ou sinais de fratura/base?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Sim → TC de crânio</strong> (urgente) + neurocirurgia se indicado</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Não → classificar <strong>faixa etária</strong> e <strong>mecanismo</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Aplicar regra correspondente (CCHR / Falls Decision Rule / PECARN)</span>
      </div>

      <h4>TC de crânio — indicações imediatas (qualquer idade)</h4>
      <ul>
        <li><strong>GCS &lt; 15</strong> na avaliação ou rebaixamento progressivo</li>
        <li><strong>Déficit neurológico focal</strong> ou convulsão pós-trauma</li>
        <li><strong>Fratura de crânio</strong> palpável, aberta ou deprimida</li>
        <li><strong>Sinais de fratura de base</strong> — otorragia/otorréia, equimose retroauricular (Battle), equimose periorbitária (olhos de guaxinim), afastamento de sutura</li>
        <li><strong>Penetração</strong> ou ferimento corto-contuso profundo no couro cabeludo</li>
        <li><strong>Coagulopatia / anticoagulação</strong> + trauma craniano confirmado ou impacto craniano incerto (ver abaixo)</li>
        <li><strong>Intoxicação</strong> ou trauma associado que impede exame neurológico confiável</li>
      </ul>

      <h4>Mecanismo de alto impacto — TC indicada (adulto e criança)</h4>
      <p>Mesmo “queda da própria altura” pode ser de alta energia. Considerar TC se:</p>
      <ul>
        <li>Queda de <strong>&gt; 1 m</strong> (≈ 3 pés) ou <strong>&gt; 5 degraus</strong> de escada</li>
        <li><strong>Ejetado</strong> de veículo ou atropelamento (pedestre/ciclista)</li>
        <li>Queda de <strong>bicicleta/moto</strong> sem capacete ou com velocidade significativa</li>
        <li><strong>Colisão de alta energia</strong> (automóvel, esportes de contato violento)</li>
        <li>Trauma associado com <strong>instabilidade hemodinâmica</strong> ou suspeita de politrauma</li>
        <li>Criança: mecanismo <strong>“severo”</strong> no PECARN (queda &gt; 90 cm em &lt;2 anos ou &gt; 1,5 m em ≥2 anos; atropelamento; queda de escada sem corrimão; ejetado; veículo motorizado)</li>
      </ul>

      <h4>Adulto (&lt; 65 anos) — Canadian CT Head Rule (CCHR)</h4>
      <p>TCE leve com GCS 13–15, perda de consciência/amnésia/desorientação ou vômito. Se <strong>não</strong> preenche critérios de inclusão, usar julgamento clínico.</p>
      <table class="emerg-table">
        <tr><th>Risco</th><th>Critério</th><th>Conduta</th></tr>
        <tr><td><strong>Alto</strong></td><td>GCS &lt; 15 em 2 h · fratura aberta/suspeita · sinais de base · vômitos ≥ 2 · idade ≥ 65 anos</td><td><strong>TC de crânio</strong></td></tr>
        <tr><td><strong>Intermediário</strong></td><td>Amnésia antes do impacto &gt; 30 min · mecanismo perigoso*</td><td><strong>TC de crânio</strong> (98% lesão clinicamente importante)</td></tr>
        <tr><td><strong>Baixo</strong></td><td>Nenhum critério acima</td><td>TC <strong>não indicada</strong> pela regra — observação + orientação</td></tr>
      </table>
      <p class="emerg-note">*Mecanismo perigoso (CCHR): pedestre atropelado, ejetado de veículo, queda &gt; 1 m ou &gt; 5 degraus.</p>

      <h4>Idoso (≥ 65 anos) — queda da própria altura (Falls Decision Rule)</h4>
      <p>Queda de nível, da cama/cadeira/vaso — apresentação em até <strong>48 h</strong>. A CCHR exige LOC/amnésia; esta regra cobre idosos <strong>sem</strong> esses sintomas clássicos.</p>
      <table class="emerg-table">
        <tr><th>Situação</th><th>Conduta</th></tr>
        <tr><td><strong>TC pode ser adiada/evitada</strong> se <em>todos</em>: sem trauma craniano definido · sem amnésia da queda (paciente confirma) · exame neurológico normal · Escala de Fragilidade Clínica (CFS) &lt; 5</td><td>Observação + orientação; reavaliar se piora</td></tr>
        <tr><td>Trauma craniano confirmado (hematoma, laceração, dor local)</td><td><strong>TC de crânio</strong></td></tr>
        <tr><td>Impacto craniano <strong>incerto</strong> (não sabe se bateu a cabeça)</td><td><strong>TC de crânio</strong></td></tr>
        <tr><td>Amnésia da queda ou exame neurológico anormal</td><td><strong>TC de crânio</strong></td></tr>
        <tr><td>CFS ≥ 5 (prejuízo de AIVDs — dependência parcial/total)</td><td><strong>TC de crânio</strong></td></tr>
        <tr><td>Anticoagulante / antiplaquetário</td><td><strong>Não exclui</strong> a regra — se baixo risco pelos 4 critérios, pode observar; se impacto craniano, preferir TC</td></tr>
      </table>
      <p class="emerg-note">Falls Decision Rule — de Wit et al., CMAJ 2023 (derivada; validação externa em curso). Sensibilidade ~98–99% para sangramento intracraniano clinicamente importante.</p>

      <h4>Criança (&lt; 18 anos) — PECARN (resumo)</h4>
      <p>GCS 14–15 no momento da avaliação. Use a calculadora integrada neste tópico (<strong>PECARN — TCE pediátrico</strong>) ou em Calculadoras essenciais → Urgência.</p>
      <table class="emerg-table">
        <tr><th>Faixa</th><th>Alto risco → TC</th><th>Intermediário → observar vs TC</th></tr>
        <tr><td><strong>&lt; 2 anos</strong></td><td>GCS &lt;15 · alteração consciência · fratura palpável/base</td><td>Hematoma occipital/parietal/temporal · LOC &gt;5 s · mecanismo grave · comportamento anormal (pais)</td></tr>
        <tr><td><strong>≥ 2 anos</strong></td><td>GCS &lt;15 · alteração consciência · sinais de base</td><td>História de LOC · vômitos · cefaleia intensa · mecanismo grave</td></tr>
      </table>
      <p><strong>Outros sinais pediátricos que favorecem TC</strong> (CATCH/CHALICE): GCS &lt;15 às 2 h · cefaleia progressiva · irritabilidade · hematoma scalp grande/boggy · vômitos ≥4 · fontanela tensa · déficit focal · distúrbio de coagulação.</p>

      <h4>Anticoagulação e antiagregantes</h4>
      <ul>
        <li><strong>Varfarina, DOAC, antiagregantes</strong> + impacto craniano (mesmo queda baixa): baixo limiar para TC — risco de hematoma tardio</li>
        <li>Sem impacto craniano e idoso com FDR negativa: pode observar com orientação reforçada</li>
        <li>Considerar observação hospitalar <strong>≥ 6–24 h</strong> se TC inicial normal e alto risco hemorrágico (protocolo institucional)</li>
      </ul>

      <h4>Queda sem trauma craniano — quando ainda investigar</h4>
      <ul>
        <li>Idoso com <strong>fragilidade</strong> (CFS ≥ 5), anticoagulação ou queda recorrente inexplicada</li>
        <li><strong>Síncope</strong> como causa da queda → ECG, glicemia, PA orthostática; TC se trauma associado ou déficit</li>
        <li><strong>Fratura de quadril/pelve</strong> ou dor importante — Rx/TC conforme exame; rebaixamento tardio exige nova avaliação neurológica</li>
        <li>Criança &lt; 2 anos com queda &gt; 90 cm → avaliar abuso + TC se sinais neurológicos ou fratura</li>
      </ul>

      <h4>Observação segura e alta (TC não realizada)</h4>
      <ul>
        <li>Responsável/paciente capaz de vigilar <strong>24–48 h</strong></li>
        <li>Orientar retorno imediato se: vômitos repetidos, sonolência, confusão, convulsão, cefaleia progressiva, fraqueza/visão alterada, líquido claro pela orelha ou nariz (otorragia/otorréia)</li>
        <li>Documentar decisão compartilhada e critérios da regra aplicada</li>
      </ul>

      <h4>Fluxo resumido por perfil</h4>
      <table class="emerg-table">
        <tr><th>Perfil</th><th>Regra principal</th></tr>
        <tr><td>Adulto jovem, TCE leve com LOC/amnésia</td><td><strong>CCHR</strong></td></tr>
        <tr><td>Idoso após queda de nível (com ou sem bater a cabeça)</td><td><strong>Falls Decision Rule</strong></td></tr>
        <tr><td>Criança GCS 14–15</td><td><strong>PECARN</strong> (+ calculadora no app)</td></tr>
        <tr><td>Alto impacto / politrauma / GCS &lt;15</td><td><strong>TC imediata</strong> — não aplicar regras de exclusão</td></tr>
      </table>
      <p class="emerg-note">Stiell CCHR (Lancet 2001) · de Wit Falls Decision Rule (CMAJ 2023) · Kuppermann PECARN (Lancet 2009) · CPS/ATLS 10ª ed. Ferramenta educacional — adaptar ao protocolo local e disponibilidade de neurocirurgia.</p>
    `
  }
];

const EMERG_SEDACAO_LINK_HTML = `
      <p class="emerg-sedacao-link"><button type="button" class="emerg-next-btn" data-emerg-sedacao-open>Ver manutenção da sedação e analgesia pós-intubação →</button></p>`;

/* Preparos padrão de manutenção pós-IOT — mesmas concentrações da calculadora sedacao-manut-iot */
const EMERG_SEDACAO_PREPAROS = {
  fentanil: {
    name: 'Fentanil', amps: 1, ampAmount: 500, ampMl: 10, amountUnit: 'mcg',
    diluentMl: 90, dose: 1, doseUnit: 'mcg/kg/h'
  },
  midazolam: {
    name: 'Midazolam', amps: 1, ampAmount: 50, ampMl: 10, amountUnit: 'mg',
    diluentMl: 90, dose: 0.05, doseUnit: 'mg/kg/h'
  },
  propofol: {
    name: 'Propofol', amps: 1, ampAmount: 500, ampMl: 50, amountUnit: 'mg', container: 'frasco',
    diluentMl: 0, dose: 1.5, doseUnit: 'mg/kg/h'
  },
  dexmedetomidina: {
    name: 'Dexmedetomidina', amps: 1, ampAmount: 200, ampMl: 2, amountUnit: 'mcg',
    diluentMl: 48, dose: 0.2, doseUnit: 'mcg/kg/h'
  },
  morfina: {
    name: 'Morfina', amps: 5, ampAmount: 10, ampMl: 1, amountUnit: 'mg',
    diluentMl: 95, dose: 1, doseUnit: 'mg/h'
  },
  cetamina: {
    name: 'Cetamina', amps: 1, ampAmount: 250, ampMl: 5, amountUnit: 'mg',
    diluentMl: 95, dose: 0.2, doseUnit: 'mg/kg/h'
  }
};

/* Concentrações dentro da faixa estudada por Wilson et al., 1998 (fentanil 13,2–38,9 mcg/mL; midazolam 0,282–0,959 mg/mL) */
const EMERG_SEDACAO_MISTA = {
  fentanil: { amps: 2, ampAmount: 500, ampMl: 10 },
  midazolam: { amps: 3, ampAmount: 15, ampMl: 3 },
  diluentMl: 21,
  fentanilDose: 1
};

function emergSedacaoNum (n, dec = 2) {
  return Number(n.toFixed(dec)).toString().replace('.', ',');
}

function emergSedacaoPreparo (id) {
  const p = EMERG_SEDACAO_PREPAROS[id];
  const drugMl = p.amps * p.ampMl;
  const finalMl = drugMl + p.diluentMl;
  const total = p.amps * p.ampAmount;
  const conc = total / finalMl;
  const container = p.container || 'ampola';
  const plural = p.amps > 1 ? `${container}s` : container;
  const strength = `${emergSedacaoNum(p.ampAmount / p.ampMl)} ${p.amountUnit}/mL`;
  const ampText = `<strong>${p.amps} ${plural} de ${p.name.toLowerCase()}</strong> de ${p.ampAmount} ${p.amountUnit}/${p.ampMl} mL (${strength})`;
  const prep = p.diluentMl
    ? `Diluir ${ampText} em <strong>${p.diluentMl} mL de SF 0,9%</strong> → volume final <strong>${finalMl} mL</strong> (${emergSedacaoNum(conc)} ${p.amountUnit}/mL).`
    : `Usar ${ampText} <strong>puro, sem diluente</strong> → volume final <strong>${finalMl} mL</strong> (${emergSedacaoNum(conc)} ${p.amountUnit}/mL).`;
  return { ...p, drugMl, finalMl, conc, prep };
}

function emergSedacaoVazao (id, peso, dose) {
  const p = emergSedacaoPreparo(id);
  const d = dose == null ? p.dose : dose;
  const amountH = p.doseUnit === 'mg/h' ? d : peso * d;
  return amountH / p.conc;
}

function emergSedacaoMista () {
  const c = EMERG_SEDACAO_MISTA;
  const f = c.fentanil;
  const m = c.midazolam;
  const finalMl = f.amps * f.ampMl + m.amps * m.ampMl + c.diluentMl;
  const fentConc = (f.amps * f.ampAmount) / finalMl;
  const midazConc = (m.amps * m.ampAmount) / finalMl;
  return { ...c, finalMl, fentConc, midazConc, ratio: midazConc / fentConc };
}

function emergSedacaoBombaHtml (entry, index) {
  const [id, dose] = Array.isArray(entry) ? entry : [entry, EMERG_SEDACAO_PREPAROS[entry].dose];
  const p = emergSedacaoPreparo(id);
  const rate = emergSedacaoVazao(id, 70, dose);
  return `<p><strong>Bomba ${index}:</strong> ${p.prep}<br>
    Programar <strong>${emergSedacaoNum(rate)} mL/h</strong> para 70 kg a ${emergSedacaoNum(dose)} ${p.doseUnit}${p.doseUnit === 'mg/h' ? ' (dose fixa)' : ''}.</p>`;
}

function emergSedacaoEsquemaHtml (title, note, ids) {
  return `<div class="emerg-rhythm-card emerg-sedacao-esquema">
    <span class="emerg-rhythm-tag">${title}</span>
    <p class="emerg-now-meds-hint">${note}</p>
    ${ids.map((id, i) => emergSedacaoBombaHtml(id, i + 1)).join('')}
  </div>`;
}

function emergSedacaoEsquemasHtml () {
  const mix = emergSedacaoMista();
  const f = mix.fentanil;
  const m = mix.midazolam;
  const mixRate = dose => (70 * dose) / mix.fentConc;
  const mixDose = mix.fentanilDose;
  const weights = [50, 60, 70, 80, 90, 100];
  const cols = ['fentanil', 'midazolam', 'propofol', 'dexmedetomidina', 'cetamina'];

  return `
      <div class="emerg-now-meds emerg-sedacao-esquemas" role="region" aria-label="Esquemas prontos de diluição e infusão">
        <strong>Esquemas prontos — diluição e vazão na bomba (adulto de 70 kg)</strong>
        <p class="emerg-now-meds-hint">Confira a concentração e o volume de cada ampola antes de preparar. O volume de soro indicado é o que deve ser usado: se a bolsa tiver mais, retire o excesso. Prefira <strong>bombas separadas</strong>, que permitem ajustar analgesia e sedação de forma independente. Para outro peso, use a tabela abaixo; para outra dose, use a calculadora de manutenção.</p>
        <p class="emerg-now-meds-hint"><strong>Fentanil:</strong> 1 ampola de 500 mcg/10 mL equivale a 2 ampolas de 250 mcg/5 mL ou 5 ampolas de 100 mcg/2 mL, com o mesmo volume de soro.</p>

        <div class="emerg-rhythm-grid emerg-rhythm-grid-2 emerg-sedacao-grid">
          ${emergSedacaoEsquemaHtml('Fentanil + midazolam', 'Bombas separadas · quando propofol não estiver disponível ou for inadequado.', ['fentanil', 'midazolam'])}
          <div class="emerg-rhythm-card emerg-rhythm-card-shock emerg-sedacao-esquema">
            <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Fentanil + midazolam na mesma seringa</span>
            <p class="emerg-now-meds-hint">Alternativa quando houver apenas uma bomba disponível.</p>
            <p>Diluir <strong>${f.amps} ampolas de fentanil</strong> de ${f.ampAmount} mcg/${f.ampMl} mL (${f.ampAmount / f.ampMl} mcg/mL) e <strong>${m.amps} ampolas de midazolam</strong> de ${m.ampAmount} mg/${m.ampMl} mL (${m.ampAmount / m.ampMl} mg/mL) em <strong>${mix.diluentMl} mL de SF 0,9%</strong> → volume final <strong>${mix.finalMl} mL</strong> em seringa (${emergSedacaoNum(mix.fentConc)} mcg/mL de fentanil e ${emergSedacaoNum(mix.midazConc)} mg/mL de midazolam).<br>
            Programar <strong>${emergSedacaoNum(mixRate(mixDose))} mL/h</strong> para 70 kg → fentanil ${emergSedacaoNum(mixDose)} mcg/kg/h + midazolam ${emergSedacaoNum(mixDose * mix.ratio, 4)} mg/kg/h.</p>
            <p><strong>Doses acopladas:</strong> mudar a vazão altera os dois fármacos juntos. Faixa para 70 kg: ${emergSedacaoNum(mixRate(0.5))}–${emergSedacaoNum(mixRate(2))} mL/h (fentanil 0,5–2 mcg/kg/h e midazolam ${emergSedacaoNum(0.5 * mix.ratio, 4)}–${emergSedacaoNum(2 * mix.ratio, 4)} mg/kg/h). Se precisar ajustar só um deles, separe as bombas.</p>
            <p class="emerg-now-meds-hint">Fentanil e midazolam foram compatíveis em SF 0,9% nesta faixa de concentração, em seringa de polipropileno (Wilson et al., 1998). Confirmar com a farmácia do serviço e respeitar o prazo institucional da solução.</p>
          </div>
          ${emergSedacaoEsquemaHtml('Fentanil + propofol', 'Bombas e vias separadas · paciente hemodinamicamente estável. Não misturar propofol com outros fármacos.', ['fentanil', 'propofol'])}
          ${emergSedacaoEsquemaHtml('Fentanil + dexmedetomidina', 'Bombas separadas · sedação leve e desmame. Dexmedetomidina em seringa de 50 mL.', ['fentanil', 'dexmedetomidina'])}
          ${emergSedacaoEsquemaHtml('Morfina + midazolam', 'Bombas separadas · sem fentanil, paciente estável e com função renal preservada.', ['morfina', 'midazolam'])}
          ${emergSedacaoEsquemaHtml('Fentanil + midazolam + cetamina', 'Bombas separadas · cetamina como adjuvante em choque ou broncoespasmo, com fentanil e midazolam na faixa baixa.', [['fentanil', 0.5], ['midazolam', 0.02], 'cetamina'])}
        </div>

        <p><strong>Vazão por peso</strong> com os preparos acima e as doses indicadas em cada coluna:</p>
        <div class="emerg-sedacao-pesos-wrap">
        <table class="emerg-table emerg-sedacao-pesos">
          <tr><th>Peso</th>${cols.map(id => `<th>${EMERG_SEDACAO_PREPAROS[id].name}<br>${emergSedacaoNum(EMERG_SEDACAO_PREPAROS[id].dose)} ${EMERG_SEDACAO_PREPAROS[id].doseUnit}</th>`).join('')}<th>Mistura<br>fentanil + midazolam<br>${emergSedacaoNum(mixDose)} mcg/kg/h + ${emergSedacaoNum(mixDose * mix.ratio, 4)} mg/kg/h</th></tr>
          ${weights.map(w => `<tr><td><strong>${w} kg</strong></td>${cols.map(id => `<td data-label="${EMERG_SEDACAO_PREPAROS[id].name} ${emergSedacaoNum(EMERG_SEDACAO_PREPAROS[id].dose)} ${EMERG_SEDACAO_PREPAROS[id].doseUnit}">${emergSedacaoNum(emergSedacaoVazao(id, w))} mL/h</td>`).join('')}<td data-label="Mistura fentanil ${emergSedacaoNum(mixDose)} mcg/kg/h + midazolam ${emergSedacaoNum(mixDose * mix.ratio, 4)} mg/kg/h">${emergSedacaoNum((w * mixDose) / mix.fentConc)} mL/h</td></tr>`).join('')}
        </table>
        </div>
        <p class="emerg-now-meds-hint">Morfina: dose fixa de 1 mg/h → ${emergSedacaoNum(emergSedacaoVazao('morfina', 70))} mL/h em qualquer peso adulto. Ajustar pela dor, RASS e pressão arterial.</p>
      </div>`;
}

const EMERG_SEDACAO_DOSES_HTML = `
      <p><strong>Adultos intubados em ventilação mecânica.</strong> Preparar as bombas antes da indução e iniciar a analgesia e a sedação logo após confirmar a posição do tubo por capnografia. Escolher <strong>um analgésico opioide + um sedativo</strong>; os demais fármacos são alternativas ou adjuvantes.</p>
      <table class="emerg-table emerg-sedacao-doses">
        <tr><th>Categoria</th><th>Fármaco</th><th>Dose usual</th><th>Indicação / nota</th></tr>
        <tr><td rowspan="2">Analgesia</td><td><strong>Fentanil</strong> (fentanila)</td><td><strong>0,5–2 mcg/kg/h</strong> IV contínuo</td><td>Analgésico preferencial, inclusive na disfunção renal e na instabilidade hemodinâmica. Iniciar com 0,5–1 mcg/kg/h.</td></tr>
        <tr><td><strong>Morfina</strong></td><td>Iniciar <strong>1–2 mg/h</strong> IV contínuo e titular<br>ou 2–4 mg IV lento a cada 1–2 h, se necessário</td><td>Alternativa ao fentanil no paciente estável, com função renal preservada.</td></tr>
        <tr><td rowspan="3">Sedação</td><td><strong>Propofol</strong></td><td><strong>0,5–3 mg/kg/h</strong> IV contínuo</td><td>Paciente estável; despertar rápido. Pode iniciar com 0,3 mg/kg/h. Não tem efeito analgésico.</td></tr>
        <tr><td><strong>Midazolam</strong></td><td><strong>0,02–0,1 mg/kg/h</strong> IV contínuo</td><td>Alternativa quando propofol indisponível ou inadequado; útil em convulsões e abstinência alcoólica. Não tem efeito analgésico.</td></tr>
        <tr><td><strong>Dexmedetomidina</strong></td><td><strong>0,2–0,7 mcg/kg/h</strong> IV contínuo</td><td>Sedação leve e desmame ventilatório. Início lento; inadequada para sedação profunda imediata.</td></tr>
        <tr><td>Adjuvante</td><td><strong>Cetamina</strong> racêmica</td><td><strong>0,1–0,5 mg/kg/h</strong> IV contínuo</td><td>Adjuvante em choque, broncoespasmo ou para poupar opioides. Uso contínuo em UTI fora da bula.</td></tr>
      </table>
      <p class="emerg-note">Iniciar na faixa baixa em idosos, choque, obesidade e disfunção renal ou hepática. Doses acima destas faixas exigem reavaliação e acompanhamento intensivo.</p>
${emergSedacaoEsquemasHtml()}`;

const EMERG_IOT_BOMBA_HTML = `
      <div class="emerg-now-meds emerg-iot-bomba" role="region" aria-label="Sedação de manutenção em bomba">
        <strong>Manutenção pós-IOT — montar a bomba agora</strong>
        <p class="emerg-now-meds-hint">Volume final padrão de <strong>100 mL</strong> com SF 0,9% (alternativa 250 mL), salvo indicação diferente. Usar exatamente o volume de soro indicado: se a bolsa tiver mais, retirar o excesso. Preferir bombas separadas e identificar cada uma.</p>
        <table class="emerg-table">
          <tr><th>Fármaco e dose</th><th>Ampolas / frascos comuns</th><th>Como montar (100 mL)</th><th>Conc.</th><th>Ex. 70 kg</th></tr>
          <tr>
            <td><strong>Fentanil</strong><br>0,5–2 mcg/kg/h</td>
            <td>50 mcg/mL — amp. <strong>2 mL</strong> (100 mcg), <strong>5 mL</strong> (250 mcg), <strong>10 mL</strong> (500 mcg)</td>
            <td><strong>500 mcg</strong> (10 mL) + 90 mL de SF → 100 mL<br>
              → 1× 10 mL (500 mcg)<br>
              → ou 2× 5 mL (250 mcg)<br>
              → ou 5× 2 mL (100 mcg)</td>
            <td>5 mcg/mL</td>
            <td>1 mcg/kg/h → <strong>14 mL/h</strong><br>Faixa: 7–28 mL/h</td>
          </tr>
          <tr>
            <td><strong>Propofol</strong><br>0,5–3 mg/kg/h</td>
            <td>10 mg/mL — frasco <strong>20 mL</strong> (200 mg), <strong>50 mL</strong> (500 mg) ou <strong>100 mL</strong> (1000 mg)</td>
            <td>Puro na bomba (não diluir)</td>
            <td>10 mg/mL</td>
            <td>1,5 mg/kg/h → <strong>10,5 mL/h</strong><br>Faixa: 3,5–21 mL/h</td>
          </tr>
          <tr>
            <td><strong>Midazolam</strong><br>0,02–0,1 mg/kg/h</td>
            <td><strong>5 mg/5 mL</strong> · <strong>15 mg/3 mL</strong> · <strong>50 mg/10 mL</strong></td>
            <td><strong>50 mg</strong> → volume final 100 mL<br>
              → 1× 50 mg/10 mL + 90 mL de SF<br>
              → ou 10× 5 mg/5 mL + 50 mL de SF<br>
              → ou 3× 15 mg/3 mL + 1 mL de outra ampola + 90 mL de SF</td>
            <td>0,5 mg/mL</td>
            <td>0,05 mg/kg/h → <strong>7 mL/h</strong><br>Faixa: 2,8–14 mL/h</td>
          </tr>
          <tr>
            <td><strong>Morfina</strong><br>Início 1–2 mg/h</td>
            <td><strong>10 mg/mL</strong> — ampola 1 mL (10 mg). Conferir a concentração: há outras apresentações.</td>
            <td><strong>50 mg</strong> (5× 10 mg/1 mL = 5 mL) + 95 mL de SF → 100 mL</td>
            <td>0,5 mg/mL</td>
            <td>1–2 mg/h → <strong>2–4 mL/h</strong><br>Dose fixa, independente do peso</td>
          </tr>
          <tr>
            <td><strong>Dexmedetomidina</strong><br>0,2–0,7 mcg/kg/h</td>
            <td><strong>200 mcg/2 mL</strong> (100 mcg/mL)</td>
            <td><strong>200 mcg</strong> (2 mL) + 48 mL de SF → <strong>50 mL</strong> em seringa. Mesmo preparo independentemente do soro escolhido.</td>
            <td>4 mcg/mL</td>
            <td>0,4 mcg/kg/h → <strong>7 mL/h</strong><br>Faixa: 3,5–12,25 mL/h</td>
          </tr>
          <tr>
            <td><strong>Cetamina</strong><br>0,1–0,5 mg/kg/h</td>
            <td>50 mg/mL — amp. <strong>2 mL</strong> (100 mg), <strong>5 mL</strong> (250 mg), <strong>10 mL</strong> (500 mg)</td>
            <td><strong>250 mg</strong> (5 mL) + 95 mL de SF → 100 mL<br>
              → 1× 5 mL (250 mg)<br>
              → ou 2× 2 mL + 1 mL de outra ampola (250 mg)<br>
              → ou ½× 10 mL (500 mg)</td>
            <td>2,5 mg/mL</td>
            <td>0,2 mg/kg/h → <strong>5,6 mL/h</strong><br>Faixa: 2,8–14 mL/h</td>
          </tr>
        </table>
        <p><strong>Alternativa 250 mL:</strong> fentanil 500 mcg (10 mL) + 240 mL de SF → 2 mcg/mL · midazolam 50 mg (10 mL) + 240 mL de SF → 0,2 mg/mL · morfina 50 mg (5 mL) + 245 mL de SF → 0,2 mg/mL · cetamina <strong>500 mg</strong> (1× amp. 10 mL ou 2× amp. 5 mL) + 240 mL de SF → 2 mg/mL. Propofol e dexmedetomidina mantêm o preparo acima.</p>
        <p><strong>Combinações:</strong> fentanil + propofol (estável) · fentanil + midazolam em dose baixa (sem propofol ou sedação profunda) · fentanil + dexmedetomidina (sedação leve / desmame) · cetamina adjuvante em choque ou broncoespasmo.</p>
        <p><strong>Bolus de ponte, somente se necessário:</strong> considerar o efeito residual da indução. Fentanil 25–50 mcg IV lento · midazolam 1–2 mg IV lento · ou propofol 10–20 mg IV lento, apenas se hemodinamicamente estável. Reavaliar antes de repetir; evitar bolus em choque.</p>
        <p class="emerg-now-meds-hint">Alvo usual: <strong>RASS 0 a −2</strong> · sedação profunda apenas se indicada (SDRA grave, BNM contínuo, hipertensão intracraniana) · reduzir se hipotensão · BNM contínuo só com analgesia e sedação adequadas.</p>
      </div>`;

const VIA_AEREA_PROTOCOLS = [
  {
    id: 'rsi-7-passos',
    icon: '💉',
    name: 'Sequência Rápida de Intubação em 7 Passos',
    html: `
      <p class="emerg-quick-banner"><strong>Pós-IOT:</strong> sedação/analgesia em bomba já na 1ª tela. Não deixe acordar sob paralisia.</p>

      ${EMERG_IOT_BOMBA_HTML}

      <p>Sequência rápida — sedação + bloqueador neuromuscular, <strong>sem ventilação manual</strong> entre indução e laringoscopia (exceto se hipóxia).</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. PREPARE</strong> — preparo</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Equipe, monitor, aspirador, tubos (±1 tamanho), SGA, plano B/C (Vortex)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>2. Pré-oxigenação</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">O₂ 100% 3–5 min ou 8 VC · meta SpO₂ &gt; 95%</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>3. Pré-tratamento</strong> (opcional)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Fentanil (TCE/HTIC) · atropina (&lt;1 ano) · lidocaíva (asma/HTIC) — conforme cenário</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>4. Paralisia + sedação</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Indução (etomidato, cetamina, propofol) + BNM (succinilcolina ou rocurônio)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>5. Posicionamento</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Sniffing / ramp · laringoscopia ótima</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>6. Passagem com prova</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">IOT + <strong>capnografia</strong> (onda quadrada) · ausculta · fixação</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>7. Pós-IOT</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Ventilador · <strong>bomba de manutenção</strong> (tabela acima) · Rx tórax · DOPE se dessaturação</span>
      </div>

      <h4>Calculadora — doses, apresentações e fluxo</h4>
      <p>Informe <strong>peso, sexo e idade</strong>, escolha o fluxo, marque os fármacos e selecione a ampola do seu serviço.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="rsi-farmacos" data-emerg-calc-inject="1">
          <fieldset class="calc-fieldset rsi-patient-fieldset">
            <legend>Dados do paciente</legend>
            <div class="rsi-patient-grid">
              <div>
                <label for="rsi-peso">Peso (kg)</label>
                <input id="rsi-peso" name="peso" type="number" min="3" max="250" step="0.1" required placeholder="Ex.: 70">
              </div>
              <div>
                <label for="rsi-sexo">Sexo</label>
                <select id="rsi-sexo" name="sexo" required>
                  <option value="M">Masculino</option>
                  <option value="F">Feminino</option>
                </select>
              </div>
              <div>
                <label for="rsi-idade">Idade (anos)</label>
                <input id="rsi-idade" name="idade" type="number" min="0" max="120" step="1" required placeholder="Ex.: 45">
              </div>
            </div>
          </fieldset>

          <label for="rsi-fluxo">Fluxo de intubação</label>
          <select id="rsi-fluxo" name="fluxo" required>
            <option value="rsi">Sequência rápida clássica</option>
            <option value="preox">Pré-oxigenação reforçada + oxigenação apneica</option>
          </select>

          <button type="submit">Gerar plano de intubação</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Referência rápida — doses adulto (mg/kg)</h4>
      <table class="emerg-table">
        <tr><th>Categoria</th><th>Fármaco</th><th>Dose usual</th><th>Indicação / nota</th></tr>
        <tr><td rowspan="3">Pré-tratamento</td><td>Midazolam</td><td>0,02–0,05 mg/kg</td><td>Pré-medicação / co-indução</td></tr>
        <tr><td>Fentanil</td><td>1–3 mcg/kg</td><td>TCE / HTIC — lento</td></tr>
        <tr><td>Lidocaína</td><td>1–1,5 mg/kg (máx. 100 mg)</td><td>HTIC / asma</td></tr>
        <tr><td rowspan="3">Indução</td><td>Propofol</td><td>1–2 mg/kg</td><td>Estável hemodinamicamente</td></tr>
        <tr><td>Etomidato</td><td>0,3 mg/kg</td><td>Choque / instabilidade</td></tr>
        <tr><td>Cetamina</td><td>1–2 mg/kg</td><td>Hipotensão / asma / broncoespasmo</td></tr>
        <tr><td rowspan="2">BNM</td><td>Succinilcolina</td><td>1–1,5 mg/kg</td><td>Início rápido</td></tr>
        <tr><td>Rocurônio</td><td>1–1,2 mg/kg</td><td>Alternativa (via aérea difícil prevista)</td></tr>
      </table>
      <p class="emerg-note">Adaptar ao choque, TCE, gravidez e idade. Plano B/C: Vortex.</p>

      <h4>Manutenção da sedação e analgesia pós-intubação</h4>
      ${EMERG_SEDACAO_DOSES_HTML}
      <p>Outras apresentações de ampolas e a alternativa de 250 mL estão no protocolo dedicado.</p>
      ${EMERG_SEDACAO_LINK_HTML}
    `
  },
  {
    id: 'sedacao-manut-pos-iot',
    icon: '🧴',
    name: 'Manutenção da sedação e analgesia pós-intubação',
    html: `
      <p class="emerg-quick-banner"><strong>Uso imediato:</strong> escolha o esquema → dilua → programe mL/h na bomba. Iniciar logo após capnografia positiva, antes do fim do efeito da indução.</p>
      <p class="emerg-sedacao-link"><button type="button" class="emerg-next-btn" data-emerg-sedacao-back>← Voltar à sequência rápida de intubação</button></p>

      <h4>Referência rápida — doses adulto (manutenção pós-IOT)</h4>
      ${EMERG_SEDACAO_DOSES_HTML}
      <p><strong>Choque ou idoso:</strong> iniciar fentanil 0,5 mcg/kg/h (70 kg, com o preparo padrão acima → <strong>7 mL/h</strong>) e sedativo na menor dose; considerar cetamina adjuvante 0,1–0,2 mg/kg/h. Manter vasopressor disponível.</p>

      <h4>Diluição e preparo das bombas</h4>
      ${EMERG_IOT_BOMBA_HTML}

      <h4>Calculadora — mL/h por peso</h4>
      <p>Informe o peso e a dose desejada. Marque apenas os fármacos escolhidos. O resultado usa as diluições padrão da tabela.</p>
      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="sedacao-manut-iot" data-emerg-calc-inject="1">
          <button type="submit">Calcular bombas de manutenção</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Titulação e desmame</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Confirmar IOT (capnografia) → bolus de ponte somente se necessário, considerando a indução</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Montar <strong>analgésico + sedativo</strong> em bombas separadas (fentanil + propofol ou fentanil + midazolam)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock">Programar bomba em <strong>mL/h</strong> conforme peso · reavaliar dor, RASS e PA a cada 10–15 min no início</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Hipotensão → reduzir propofol/midazolam · considerar cetamina adjuvante · volume se hipovolemia ou vasopressor</span>
      </div>
      <table class="emerg-table">
        <tr><th>Situação</th><th>Conduta</th></tr>
        <tr><td><strong>Dor</strong> (BPS &gt; 5 ou CPOT ≥ 3)</td><td>Aumentar gradualmente o opioide, cerca de 10–25%, ou fazer bolus titulado. Reavaliar fentanil em 10–15 min; morfina tem início mais lento (reavaliar em 15–30 min).</td></tr>
        <tr><td><strong>Agitação / assincronia</strong></td><td>Verificar tubo, ventilação, hipóxia, hipercapnia, dor, retenção urinária e delirium (DOPE se dessaturação). Tratar a dor primeiro; depois aumentar o sedativo.</td></tr>
        <tr><td><strong>Sedação insuficiente</strong></td><td>Propofol: aumentar 0,3–0,5 mg/kg/h e aguardar pelo menos 5 min. Midazolam: aumentar gradualmente e aguardar 15–30 min ou mais. Dexmedetomidina: aumentar 0,1 mcg/kg/h e aguardar cerca de 30 min. Cetamina e morfina: ajustar um fármaco por vez e reavaliar.</td></tr>
        <tr><td><strong>No alvo</strong></td><td>Manter a menor dose eficaz. Meta usual <strong>RASS 0 a −2</strong>; após estabilizar, registrar dor e RASS a cada 2–4 h e após cada ajuste.</td></tr>
        <tr><td><strong>Sedação excessiva ou hipotensão</strong></td><td>Reduzir o sedativo cerca de 10–25% ou suspender temporariamente se instabilidade grave; reavaliar analgesia, perfusão e necessidade de vasopressor.</td></tr>
        <tr><td><strong>Sedação profunda necessária</strong></td><td>SDRA grave, hipertensão intracraniana ou BNM contínuo: definir alvo individual (RASS −3 a −5) e retornar à sedação leve assim que possível.</td></tr>
        <tr><td><strong>Desmame</strong></td><td>Avaliar diariamente redução ou interrupção da sedação quando seguro; manter analgesia. Após uso prolongado, reduzir gradualmente para evitar abstinência. Rastrear delirium com CAM-ICU.</td></tr>
      </table>

      <h4>Cuidados e precauções por fármaco</h4>
      <table class="emerg-table">
        <tr><th>Fármaco</th><th>Cuidados</th></tr>
        <tr><td><strong>Fentanil</strong></td><td>Depressão respiratória, bradicardia e íleo; bolus rápido pode causar rigidez torácica. Acumula em infusão prolongada e na insuficiência hepática. Interação com outros serotoninérgicos.</td></tr>
        <tr><td><strong>Morfina</strong></td><td>Evitar na insuficiência renal (acúmulo de metabólitos ativos), no choque e no broncoespasmo. Pode causar hipotensão, prurido e íleo. Escolher morfina ou fentanil, evitando associação rotineira.</td></tr>
        <tr><td><strong>Propofol</strong></td><td>Hipotensão e bradicardia. Evitar bolus em choque. Não exceder 4 mg/kg/h, salvo avaliação especializada. Em uso &gt; 48 h, monitorar triglicérides, lactato e CK; suspender se suspeita de síndrome da infusão do propofol (acidose metabólica, rabdomiólise, hipercalemia, arritmia). Contabilizar calorias da emulsão (1,1 kcal/mL). Técnica asséptica; descartar frasco e equipo em até 12 h, conforme bula. Conferir alergia aos componentes.</td></tr>
        <tr><td><strong>Midazolam</strong></td><td>Acumula na insuficiência renal e hepática; aumenta risco de delirium e prolonga a ventilação. Preferir propofol ou dexmedetomidina quando disponíveis e adequados.</td></tr>
        <tr><td><strong>Dexmedetomidina</strong></td><td>Bradicardia, bloqueio AV e hipotensão. Iniciar sem dose de ataque, sobretudo em idosos e instáveis. Evitar em bradicardia significativa ou bloqueio AV avançado sem marca-passo. Manter o sedativo anterior até obter efeito.</td></tr>
        <tr><td><strong>Cetamina</strong></td><td>Pode causar hipotensão em choque com depleção de catecolaminas, além de taquicardia, hipertensão, sialorreia e delirium. Conferir se o frasco é cetamina racêmica ou escetamina: as doses desta tabela são da cetamina racêmica.</td></tr>
      </table>
      <p><strong>Analgesia adjuvante:</strong> considerar dipirona 1 g IV lento 6/6 h ou paracetamol 1 g IV 6/6 h, respeitando contraindicações e limites individuais; pode reduzir a necessidade de opioides.</p>
      <ul>
        <li>Monitorar continuamente ECG, SpO₂, PA e ventilação. Verificar alergias, peso e concentração com dupla checagem.</li>
        <li>Preferir bombas separadas. A única mistura prevista aqui é fentanil + midazolam. Não misturar propofol com outros fármacos; conferir compatibilidade das vias com a farmácia.</li>
        <li>BNM contínuo exige analgesia e sedação profunda estabelecidas antes do bloqueio. A RASS não é confiável durante o bloqueio; suspender o BNM e aguardar recuperação antes de reduzir a sedação.</li>
        <li>Etomidato é usado na indução; evitar infusão contínua para manutenção pela supressão adrenal.</li>
        <li>TCE / hipertensão intracraniana: manter perfusão cerebral e evitar hipotensão. Gestação: individualizar com equipe obstétrica.</li>
        <li>Extubação acidental: interromper as infusões sedativas, garantir ventilação e chamar ajuda.</li>
        <li>Reversores (naloxona, flumazenil) não são de uso rotineiro em VM; podem provocar dor, agitação, abstinência ou convulsões. Ver SEDASIA — Sedação &amp; Monitorização.</li>
        <li>Doses para adultos. Crianças e adolescentes: usar protocolo pediátrico específico. Obesidade: definir o peso de cálculo conforme o fármaco e o protocolo local.</li>
        <li>Validar ampolas e diluição do serviço — concentrações institucionais podem variar.</li>
      </ul>
      <p class="emerg-note">Referências: <a href="https://www.amib.org.br/wp-content/uploads/2021/09/ManejoDor_Sedacao_Delirium_COVID-19__VMI_com_Anexo__1_.pdf" target="_blank" rel="noopener noreferrer">AMIB — manejo da dor, sedação e delirium em ventilação mecânica (2021)</a> · <a href="https://sccm.org/tab-pages/icu-liberation-bundle-(a-f)" target="_blank" rel="noopener noreferrer">SCCM — ICU Liberation Bundle</a> · <a href="https://doi.org/10.1097/ccm.0000000000006574" target="_blank" rel="noopener noreferrer">SCCM PADIS — atualização 2025</a> · <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d1ae9e26-ffd6-43df-bbd6-869cdede6afe" target="_blank" rel="noopener noreferrer">DailyMed — bula do propofol</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/9707657/" target="_blank" rel="noopener noreferrer">Wilson et al., 1998 — estabilidade de fentanil e midazolam</a>. Conteúdo educacional; confirmar bula e protocolo institucional.</p>

      <h4>Apresentações comuns (Brasil)</h4>
      <table class="emerg-table">
        <tr><th>Fármaco</th><th>Apresentação</th><th>Conteúdo</th></tr>
        <tr><td rowspan="3"><strong>Propofol</strong></td><td>Frasco 10 mg/mL — 20 mL</td><td>200 mg</td></tr>
        <tr><td>Frasco 10 mg/mL — 50 mL</td><td>500 mg</td></tr>
        <tr><td>Frasco 10 mg/mL — 100 mL</td><td>1000 mg</td></tr>
        <tr><td rowspan="3"><strong>Midazolam</strong></td><td>Ampola 5 mg/5 mL (1 mg/mL)</td><td>5 mg</td></tr>
        <tr><td>Ampola 15 mg/3 mL (5 mg/mL)</td><td>15 mg</td></tr>
        <tr><td>Ampola 50 mg/10 mL (5 mg/mL)</td><td>50 mg</td></tr>
        <tr><td rowspan="3"><strong>Fentanil</strong></td><td>Ampola 50 mcg/mL — 2 mL</td><td>100 mcg</td></tr>
        <tr><td>Ampola 50 mcg/mL — 5 mL</td><td>250 mcg</td></tr>
        <tr><td>Ampola 50 mcg/mL — 10 mL</td><td>500 mcg</td></tr>
        <tr><td><strong>Morfina</strong></td><td>Ampola 10 mg/mL — 1 mL</td><td>10 mg</td></tr>
        <tr><td><strong>Dexmedetomidina</strong></td><td>Ampola 200 mcg/2 mL (100 mcg/mL)</td><td>200 mcg</td></tr>
        <tr><td rowspan="3"><strong>Cetamina</strong></td><td>Ampola 50 mg/mL — 2 mL</td><td>100 mg</td></tr>
        <tr><td>Ampola 50 mg/mL — 5 mL</td><td>250 mg</td></tr>
        <tr><td>Ampola 50 mg/mL — 10 mL</td><td>500 mg</td></tr>
      </table>

      <h4>Receitas detalhadas — soro 100 mL ou 250 mL</h4>
      <table class="emerg-table">
        <tr><th>Esquema</th><th>Preparação + ampolas</th><th>Velocidade</th></tr>
        <tr>
          <td><strong>Propofol puro</strong></td>
          <td>Frasco 10 mg/mL na bomba (sem diluir). Preferir frasco 50 mL para manutenção.</td>
          <td>mL/h = (mg/kg/h × peso) ÷ 10<br>70 kg, 1,5 mg/kg/h → <strong>10,5 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Midazolam 100 mL</strong></td>
          <td>50 mg em volume final de 100 mL → 0,5 mg/mL.<br>Preferir <strong>1× amp. 50 mg/10 mL + 90 mL de SF</strong>. Alternativas: 10× 5 mg/5 mL + 50 mL de SF · ou 3× 15 mg/3 mL + 1 mL de outra ampola + 90 mL de SF.</td>
          <td>mL/h = (mg/kg/h × peso) ÷ 0,5<br>70 kg, 0,05 mg/kg/h → <strong>7 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Midazolam 250 mL</strong></td>
          <td>1× amp. 50 mg/10 mL + 240 mL de SF → 250 mL → 0,2 mg/mL.</td>
          <td>mL/h = (mg/kg/h × peso) ÷ 0,2<br>70 kg, 0,05 mg/kg/h → <strong>17,5 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Fentanil 100 mL</strong></td>
          <td>500 mcg (10 mL) + 90 mL de SF → 100 mL → 5 mcg/mL.<br>Preferir <strong>1× amp. 10 mL</strong>. Alternativas: 2× 5 mL · ou 5× 2 mL.</td>
          <td>mL/h = (mcg/kg/h × peso) ÷ 5<br>70 kg, 1 mcg/kg/h → <strong>14 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Fentanil 250 mL</strong></td>
          <td>500 mcg (10 mL, mesmas ampolas) + 240 mL de SF → 250 mL → 2 mcg/mL.</td>
          <td>mL/h = (mcg/kg/h × peso) ÷ 2<br>70 kg, 1 mcg/kg/h → <strong>35 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Morfina 100 mL ou 250 mL</strong></td>
          <td>50 mg (5× amp. 10 mg/1 mL) + 95 mL de SF → 100 mL → 0,5 mg/mL.<br>Ou 50 mg (5 mL) + 245 mL de SF → 250 mL → 0,2 mg/mL.</td>
          <td>mL/h = mg/h ÷ concentração<br>2 mg/h → <strong>4 mL/h</strong> (100 mL) ou <strong>10 mL/h</strong> (250 mL)</td>
        </tr>
        <tr>
          <td><strong>Dexmedetomidina 50 mL</strong></td>
          <td>1× amp. 200 mcg/2 mL + 48 mL de SF 0,9% → 50 mL → 4 mcg/mL.</td>
          <td>mL/h = (mcg/kg/h × peso) ÷ 4<br>70 kg, 0,4 mcg/kg/h → <strong>7 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Cetamina 100 mL</strong></td>
          <td>250 mg (5 mL) + 95 mL de SF → 100 mL → 2,5 mg/mL.<br>Preferir <strong>1× amp. 5 mL</strong>. Alternativas: 2× 2 mL + 1 mL de outra ampola · ou ½× 10 mL.</td>
          <td>mL/h = (mg/kg/h × peso) ÷ 2,5<br>70 kg, 0,2 mg/kg/h → <strong>5,6 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Cetamina 250 mL</strong></td>
          <td>500 mg (10 mL) + 240 mL de SF → 250 mL → 2 mg/mL.<br>Preferir <strong>1× amp. 10 mL</strong> ou <strong>2× amp. 5 mL</strong>.</td>
          <td>mL/h = (mg/kg/h × peso) ÷ 2<br>70 kg, 0,2 mg/kg/h → <strong>7 mL/h</strong></td>
        </tr>
        <tr>
          <td><strong>Fentanil + midazolam 50 mL</strong><br>(mistura, doses acopladas)</td>
          <td>2× amp. fentanil 500 mcg/10 mL + 3× amp. midazolam 15 mg/3 mL + 21 mL de SF → 50 mL → 20 mcg/mL de fentanil e 0,9 mg/mL de midazolam.</td>
          <td>mL/h = (mcg/kg/h de fentanil × peso) ÷ 20<br>70 kg, fentanil 1 mcg/kg/h + midazolam 0,045 mg/kg/h → <strong>3,5 mL/h</strong></td>
        </tr>
      </table>
    `
  },
  {
    id: 'ventilacao-mecanica',
    icon: '🫁',
    name: 'Ventilação Mecânica — parâmetros e ajustes',
    html: typeof VM_PROTOCOL_HTML !== 'undefined' ? VM_PROTOCOL_HTML : '<p class="coming-soon">Recarregue a página com <strong>Ctrl+F5</strong>.</p>'
  },
  {
    id: 'dope-pos-iot',
    icon: '🚨',
    name: 'Hipoxemia pós-IOT — DOPE',
    html: `
      <p>Queda de SpO₂ ou aumento de pressão de pico <strong>logo após intubação</strong> — usar mnemônico <strong>DOPE</strong> antes de aumentar FiO₂ cegamente.</p>

      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">D — Displacement</span>
          <p><strong>Deslocamento do tubo</strong> — bronco principal, extubação parcial</p>
          <p>Confirmar profundidade (21–23 cm incisivos adulto) · capnografia · ausculta bilateral</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">O — Obstruction</span>
          <p><strong>Obstrução</strong> — secreção, coágulo, mordida do tubo, kinking</p>
          <p>Aspirar traqueal · tubo orofaríngeo · relaxar se mordendo (BNM)</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">P — Pneumothorax</span>
          <p><strong>Pneumotórax</strong> (hipertensivo) — desvio traqueal, MV abolido, instabilidade</p>
          <p>Descompressão imediata · drenagem torácica</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">E — Equipment</span>
          <p><strong>Equipamento</strong> — desconexão, balão sem O₂, ventilador parado, FiO₂ baixa</p>
          <p>Verificar circuito, CO₂, entrada de O₂, alarmes</p>
        </div>
      </div>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">SpO₂ ↓ pós-IOT — chamar ajuda, FiO₂ 100%, manual ventilation</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">DOPE — percorrer D → O → P → E</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Capnografia presente? Ausculta bilateral?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Suspeita pneumotórax hipertensivo → descompressar antes de Rx</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Corrigir causa · Rx tórax · reavaliar gasometria</span>
      </div>

      <h4>Sinais por causa</h4>
      <table class="emerg-table">
        <tr><th>Causa</th><th>Pista clínica</th></tr>
        <tr><td>Deslocamento</td><td>Capnografia ↓/ausente unilateral, MV assimétrico</td></tr>
        <tr><td>Obstrução</td><td>Pressão de pico ↑, platô normal ou ↑, aspiração produtiva</td></tr>
        <tr><td>Pneumotórax</td><td>HIPOTENSÃO + MV abolido + hiperressonância / turgência jugular</td></tr>
        <tr><td>Equipamento</td><td>Alarme silencioso, tubo desconectado visível</td></tr>
      </table>
      <p class="emerg-note">Se não resolver rapidamente → considerar broncoespasmo, edema, hemotórax, TEP ou falha de oxigenação (shunt).</p>
    `
  },
  {
    id: 'desmame-ventilatorio',
    icon: '📉',
    name: 'Desmame Ventilatório',
    html: `
      <p>Estratificação para extubação — <strong>índice de Tobin (RSBI)</strong> e <strong>teste de respiração espontânea (TRE/SBT)</strong>.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="tobin-rsbi" data-emerg-calc-inject="1">
          <button type="submit">Calcular índice de Tobin</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Índice de Tobin (RSBI)</h4>
      <p><strong>RSBI = FR / Vt (L)</strong> — calculado com paciente em respiração espontânea na ventilação mecânica.</p>
      <table class="emerg-table">
        <tr><th>RSBI</th><th>Interpretação</th></tr>
        <tr><td><strong>&lt; 80</strong></td><td>Favorável ao desmame</td></tr>
        <tr><td><strong>80 – 105</strong></td><td>Intermediário — individualizar TRE</td></tr>
        <tr><td><strong>&gt; 105</strong></td><td>Desfavorável — alto risco de falha na extubação</td></tr>
      </table>

      <h4>Teste de respiração espontânea (TRE / SBT)</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Pré-requisitos: causa aguda resolvida, estável hemodinamicamente, sem vasopressor crescente</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Oxigenação: PaO₂/FiO₂ ≥ 150–200 · PEEP ≤ 5–8 · FiO₂ ≤ 0,4–0,5</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Gasometria: pH ≥ 7,30 · sem hipercapnia progressiva</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock">TRE <strong>30–120 min</strong> (CPAP 5–7 ou T tubo conforme protocolo)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Tolerou? (FR, FC, PA, SpO₂, sudorese, agitação)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Sim → extubar · Não → retomar parâmetros e reavaliar causa</span>
      </div>

      <h4>Critérios de falha no TRE (parar teste)</h4>
      <ul>
        <li>SpO₂ &lt; 90% · PaO₂ &lt; 60 mmHg</li>
        <li>FR &gt; 35 ou &lt; 8 · FC &gt; 140 ou ↑/↓ &gt; 20%</li>
        <li>PAS &lt; 90 ou &gt; 180 mmHg · alteração de consciência</li>
        <li>Dioreses, agitação, uso de musculatura acessória</li>
      </ul>
      <p class="emerg-note">Boles GABA / ACCP guidelines. RSBI isolado não substitui julgamento clínico — tosse, secreção e nível de consciência importam.</p>
    `
  }
];

const REACOES_METABOLICAS_PROTOCOLS = [
  {
    id: 'anafilaxia',
    icon: '🐝',
    name: 'Anafilaxia',
    html: `
      <p>Reação alérgica sistêmica potencialmente fatal — <strong>adrenalina IM é a 1ª linha</strong>, sem substituir por anti-histamínico ou corticoide isolados.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Reconhecer: urticária + comprometimento respiratório ou cardiovascular (ou exposição + hipotensão)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Decúbito dorsal + elevar MMII · O₂ · acesso venoso</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Adrenalina IM 0,5 mg</strong> (1:1000 = 0,5 mL) — face lateral da coxa</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Sem resposta em <strong>5–15 min</strong> → repetir adrenalina IM</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Cristaloide se hipotensão · nebulização β₂ se broncoespasmo</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Observação ≥ 4–6 h (reação bifásica) · prescrever autoinjetor</span>
      </div>

      <table class="emerg-table">
        <tr><th>Fármaco</th><th>Dose (adulto)</th><th>Observação</th></tr>
        <tr><td><strong>Adrenalina IM</strong></td><td><strong>0,5 mg</strong> (0,5 mL 1:1000)</td><td>Repetir q5–15 min · IV só se choque refratário e monitorizado</td></tr>
        <tr><td>Anti-H1</td><td>Prometazina ou difenidramina IV/IM</td><td>Adjuvante — <strong>não substitui</strong> adrenalina</td></tr>
        <tr><td>Corticoide</td><td>Hidrocortisona 200 mg IV ou prednisona VO</td><td>Previne reação tardia; efeito lento</td></tr>
        <tr><td>Glucagon</td><td>1–2 mg IV se β-bloqueador + anafilaxia refratária</td><td>Paciente em uso de β-bloqueador</td></tr>
      </table>

      <h4>Evitar / alertas</h4>
      <ul>
        <li>Não atrasar adrenalina · não usar apenas H1/corticoide na fase aguda</li>
        <li>Posição sentada se dispneia extrema; deitar se hipotenso</li>
        <li>Investigar gatilho (alimento, droga, veneno) — evitar reexposição</li>
      </ul>
      <p class="emerg-note">WAO / Resolução CFM anafilaxia. Crianças: 0,01 mg/kg IM (máx. 0,5 mg). Autoinjetor epinefrina na alta.</p>
    `
  },
  {
    id: 'hipoglicemia-grave',
    icon: '🍬',
    name: 'Hipoglicemia grave',
    html: `
      <p>Glicemia &lt; 54 mg/dL com alteração de consciência, convulsão ou incapacidade de ingerir — tratar <strong>imediato</strong>.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Confirmar glicemia capilar · ABC · via aérea se rebaixado</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Acesso venoso disponível?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Sim → Glicose EV 25 g</strong> (SG 50% — 50 mL ou equivalente)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Não → Glucagon 1 mg</strong> IM/SC (eficaz se estoques hepáticos OK)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Repetir glicemia em <strong>15 min</strong> — nova dose se persiste &lt; 54</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Consciente → carboidrato oral + refeição · investigar causa</span>
      </div>

      <table class="emerg-table">
        <tr><th>Via</th><th>Conduta</th></tr>
        <tr><td><strong>EV</strong></td><td><strong>25 g glicose</strong> — SG 50% 50 mL (ou SG 10% 250 mL)</td></tr>
        <tr><td><strong>IM/SC</strong></td><td><strong>Glucagon 1 mg</strong> — se sem acesso ou falha EV</td></tr>
        <tr><td>Oral</td><td>15–20 g carboidrato rápido — só se alerta e deglute</td></tr>
      </table>

      <h4>Causas e condutas especiais</h4>
      <ul>
        <li><strong>Sulfonilureia:</strong> octreotide 50 µg SC q6h — glucagon pode ser insuficiente</li>
        <li>Insulinoma, etanol, insuficiência adrenal, sepse, IR avançada</li>
        <li>Internar se recorrente, sem causa clara ou incapaz de autogestão</li>
      </ul>
      <p class="emerg-note">ADA / Endocrine Society. Hipoglicemia mimetiza AVC — sempre dosar glicemia no plantão neurológico.</p>
    `
  },
  {
    id: 'hipercalemia',
    icon: '⚡',
    name: 'Hipercalemia ≥ 6,5',
    html: `
      <p>Hipercalemia com risco cardíaco — correlacionar <strong>ECG</strong> (ondas T altas, QRS largo, bradicardia, ritmo sinusoidal). K ≥ <strong>6,5 mEq/L</strong> ou alteração ECG = emergência.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Monitor cardíaco · ECG 12 derivações · repetir K+ sérico</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. Cálcio IV</strong> — estabiliza membrana cardíaca (não baixa K+)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Gluconato de cálcio 10% 10 mL EV em 2–3 min (ou Cloreto 10% 5 mL) — repetir se ECG persistente</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>2. Insulina + Glicose</strong> — shift intracelular</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Insulina regular <strong>10 U EV</strong> + SG 50% <strong>25 g</strong> (monitorar glicemia q1h)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">β₂-agonista inalatório (salbutamol 10–20 mg nebulização) — adjuvante</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>3. Eliminação</strong> — resina ou diálise</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Poliestirenossulfonato (resina) VO/reto · patiromer conforme disponibilidade</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop"><strong>Diálise</strong> se K+ refratário, IRA, ECG grave ou sobrecarga volêmica</span>
      </div>

      <table class="emerg-table">
        <tr><th>Medida</th><th>Início de ação</th><th>Efeito</th></tr>
        <tr><td>Cálcio IV</td><td>1–3 min</td><td>Proteção cardíaca — não reduz K+</td></tr>
        <tr><td>Insulina + glicose</td><td>15–30 min</td><td>↓ K+ 0,6–1,0 mEq/L</td></tr>
        <tr><td>Salbutamol nebul</td><td>30 min</td><td>↓ K+ leve a moderado</td></tr>
        <tr><td>Resina / diurético</td><td>Horas</td><td>Eliminação — diálise se urgente</td></tr>
      </table>

      <h4>Causas frequentes</h4>
      <ul>
        <li>IRA, IECA/BRA, espironolactona, AINE, hemólise, rabdomiólise, acidose</li>
        <li>Suspender fontes de K+ · tratar acidose metabólica se presente</li>
      </ul>
      <p class="emerg-note">KDIGO / nefrologia. Bicarbonato só se acidose + hipercalemia; eficácia limitada isoladamente.</p>
    `
  },
  {
    id: 'hiponatremia',
    icon: '🧂',
    name: 'Hiponatremia — reposição de sódio',
    html: `
      <p>Na⁺ &lt; <strong>135 mEq/L</strong>. Gravidade clínica (encefalopatia, convulsão) manda mais que o número. Confirmar hipotonicidade efetiva antes de repor. Correção rápida demais → mielinólise pontina.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">ABC · glicemia · osmolaridade efetiva · volume (hipo / eu / hipervolemia)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Sintomas graves? (convulsão, coma, rebaixamento, herniação)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Sim → NaCl 3% 100–150 mL EV em 10–20 min</strong> (ou 2 mL/kg)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Repetir 1–2× se persistir · meta ↑ Na⁺ <strong>4–6 mEq/L</strong> e cessar sintomas</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Na⁺ 1–2 h após cada bolus · depois q4–6 h</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Após estabilizar: infusão lenta · tratar causa · <strong>não</strong> ultrapassar o limite de 24 h</span>
      </div>

      <table class="emerg-table">
        <tr><th>Apresentação</th><th>Conduta</th></tr>
        <tr><td><strong>Grave sintomática</strong></td><td>NaCl 3% 100–150 mL EV em 10–20 min · repetir até 3 bolus · meta ↑ 4–6 mEq/L</td></tr>
        <tr><td><strong>Hipovolêmica</strong></td><td>SF 0,9% 20 mL/kg se choque; depois manutenção · tratar perdas (vômito, diurético)</td></tr>
        <tr><td><strong>Euvolêmica (SIADH)</strong></td><td>Restrição hídrica 800–1000 mL/dia · suspender droga causa · NaCl 3% só se sintomático</td></tr>
        <tr><td><strong>Hipervolêmica</strong> (IC, cirrose)</td><td>Restrição de água e sódio · furosemida EV · não infundir volume isotônico de rotina</td></tr>
        <tr><td><strong>Insuf. adrenal</strong></td><td>Hidrocortisona 100 mg EV 8/8 h · não atrasar se suspeita</td></tr>
      </table>

      <h4>Limites de correção (evitar mielinólise)</h4>
      <ul>
        <li>Meta usual: ↑ Na⁺ ≤ <strong>8 mEq/L em 24 h</strong> (≤ 18 em 48 h)</li>
        <li>Alto risco (etilismo, desnutrição, cirrose, Na⁺ &lt; 105): ≤ <strong>6 mEq/L em 24 h</strong></li>
        <li>Se superou o limite: desacelerar / DDAVP + SG 5% — nefrologia/UTI</li>
      </ul>

      <h4>Como preparar NaCl 3% (se não houver pronto)</h4>
      <table class="emerg-table">
        <tr><th>Volume final</th><th>Receita</th></tr>
        <tr><td>100 mL a 3%</td><td><strong>15 mL NaCl 20%</strong> + 85 mL água destilada</td></tr>
        <tr><td>250 mL a 3%</td><td><strong>37,5 mL NaCl 20%</strong> + 212,5 mL água destilada</td></tr>
      </table>
      <p>Ampola NaCl 20% 10 mL = 2 g = 34 mEq. Infusão contínua típica: <strong>0,5–1 mL/kg/h</strong> de NaCl 3% com Na⁺ seriado.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide emerg-score-block">
        <p class="emerg-score-title"><strong>Déficit de Na⁺ e Adrogué-Madias</strong> — volume estimado; confirmar com Na⁺ seriado.</p>
        <form class="calc-form" data-emerg-calc="na-reposicao" data-emerg-calc-inject="1">
          <button type="submit">Calcular reposição de sódio</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Exames no PS</h4>
      <ul>
        <li>Na⁺, K⁺, Cl⁻, glicemia, ureia, creatinina, osmolaridade sérica e urinária, Na urinário</li>
        <li>TSH / cortisol se euvolêmica sem causa óbvia · TC crânio se déficit focal</li>
      </ul>
      <p class="emerg-note">ERA / European Society of Endocrinology 2014 · Adrogué-Madias. Não usar vaptano na hiponatremia grave sintomática — a 1ª linha é NaCl 3%.</p>
    `
  },
  {
    id: 'dka-hhs',
    icon: '🩸',
    name: 'Cetoacidose Diabética / Estado Hiperosmolar',
    html: `
      <p class="emerg-quick-banner"><strong>Agora:</strong> calcule anion gap / Na⁺ corrigido / doses por peso → hidrate → K⁺ antes da insulina.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide emerg-score-block">
        <p class="emerg-score-title"><strong>Cálculos da cetoacidose / hiperosmolar</strong> — preencha peso e labs para ver doses e conduta.</p>
        <form class="calc-form" data-emerg-calc="dka" data-emerg-calc-inject="1">
          <button type="submit">Calcular e ver conduta</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <div class="emerg-now-meds" role="region" aria-label="Conduta imediata cetoacidose">
        <strong>Condutas agora</strong>
        <table class="emerg-table">
          <tr><th>Passo</th><th>Conduta</th></tr>
          <tr><td><strong>1. Fluidos</strong></td><td>SF 0,9% <strong>15–20 mL/kg</strong> na 1ª hora (1–1,5 L/h adulto se choque). Depois SF 0,45% se Na⁺ corrigido &gt; 145 sem choque.</td></tr>
          <tr><td><strong>2. Potássio</strong></td><td>K⁺ &lt; 3,3 → repor e <strong>adiar insulina</strong> · 3,3–5,2 → insulina + K⁺ 20–30 mEq/L · &gt; 5,2 → insulina sem K⁺ inicial</td></tr>
          <tr><td><strong>3. Insulina (CAD)</strong></td><td>Regular <strong>0,1 U/kg/h EV</strong> (bolus 0,1 U/kg opcional). Meta: queda 50–70 mg/dL/h.</td></tr>
          <tr><td><strong>4. Glicemia &lt; 200–250</strong></td><td>Associar SG 5–10% e manter insulina até clearance de cetonas.</td></tr>
          <tr><td><strong>HHS</strong></td><td>Hidratação é a prioridade; insulina 0,05–0,1 U/kg/h se a glicemia não cair após volume.</td></tr>
        </table>
      </div>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">ABC · glicemia · gasometria · eletrólitos · cetonas (β-hidroxibutirato) · osmolaridade</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. Fluidos</strong> — SF 0,9% 15–20 mL/kg na 1ª hora</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">K &lt; 3,3 → repor K+ e <strong>adiar insulina</strong> · K 3,3–5,2 → insulina + K+ manutenção</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>2. Insulina regular 0,1 U/kg/h EV</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Glicemia &lt; 200–250 → SG + insulina até resolução · tratar precipitante</span>
      </div>

      <p><strong>Cetoacidose vs hiperosmolar</strong></p>
      <table class="emerg-table">
        <tr><th></th><th>Cetoacidose diabética</th><th>Estado hiperglicêmico hiperosmolar</th></tr>
        <tr><td>Glicemia</td><td>≥ 250 mg/dL (geralmente)</td><td>≥ 600 mg/dL frequentemente</td></tr>
        <tr><td>pH / HCO₃</td><td>&lt; 7,3 / &lt; 18</td><td>&gt; 7,3 / &gt; 18</td></tr>
        <tr><td>Cetonas</td><td>Presentes</td><td>Ausentes ou leves</td></tr>
        <tr><td>Osmolaridade</td><td>Variável</td><td>&gt; 320 mOsm/kg</td></tr>
      </table>

      <p><strong>Resolução da cetoacidose:</strong> pH &gt; 7,3 · HCO₃ &gt; 15 · glicemia &lt; 200 · cetonas negativas/traço. Buscar infecção, IAM, suspensão de insulina, SGLT2.</p>
      <p class="emerg-note">ADA 2024. Bicarbonato não é rotina (considerar só se pH &lt; 6,9 com instabilidade). Estado hiperosmolar: hidratação mais prolongada.</p>
    `
  }
];

const OBSTETRICIA_PROTOCOLS = [
  {
    id: 'preeclampsia-eclampsia',
    icon: '⚠️',
    name: 'Pré-eclâmpsia / Eclâmpsia',
    html: `
      <p>Pré-eclâmpsia grave: PA ≥ 160/110 mmHg, sintomas de gravidade ou disfunção orgânica. <strong>Eclâmpsia = convulsão</strong> — sulfato de magnésio é tratamento central; hidralazina (ou alternativa) para controle pressórico.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Monitor contínuo · acesso venoso · oximetria · diurese · laboratório (Hb, plaquetas, TGO/TGP, creatinina, ácido úrico, DHL)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. Sulfato de magnésio (MgSO₄)</strong> — profilaxia e tratamento de convulsão</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Ataque:</strong> 4 g EV diluídos em 100 mL SF 0,9% em <strong>15–20 min</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Manutenção:</strong> 1 g/h EV contínuo — manter <strong>24 h</strong> após parto ou após última convulsão</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Convulsão recorrente → <strong>2 g MgSO₄ EV</strong> em 5 min (máx. cumulativo conforme protocolo)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>2. Controle de PA</strong> — se ≥ 160/110 ou sintomas</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Hidralazina 5 mg EV</strong> lento — repetir a cada 20 min se necessário (máx. 20 mg)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Meta: PA &lt; 160/110 — <strong>não normalizar abruptamente</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>3. Resolução da gestação</strong> — único tratamento definitivo</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Estabilizar → indicar parto conforme idade gestacional, colo e condição materno-fetal</span>
      </div>

      <table class="emerg-table">
        <tr><th>Fármaco</th><th>Dose</th><th>Observação</th></tr>
        <tr><td><strong>MgSO₄ — ataque</strong></td><td>4 g EV (100 mL SF 0,9%)</td><td>15–20 min · manter após parto/eclâmpsia</td></tr>
        <tr><td><strong>MgSO₄ — manutenção</strong></td><td>1 g/h EV</td><td>24 h pós-parto ou pós-última crise</td></tr>
        <tr><td><strong>MgSO₄ — crise</strong></td><td>2 g EV em 5 min</td><td>Se convulsão recorrente</td></tr>
        <tr><td><strong>Hidralazina</strong></td><td>5 mg EV lento q20 min</td><td>Máx. 20 mg · alternativa: labetalol/nifedipino conforme serviço</td></tr>
      </table>

      <h4>Monitorização do magnésio — suspender se</h4>
      <ul>
        <li>Reflexo patelar <strong>ausente</strong></li>
        <li>FR &lt; 12 irpm</li>
        <li>Diurese &lt; 25 mL/h (ou &lt; 100 mL/4 h)</li>
        <li>Antídoto: <strong>gluconato de cálcio 10%</strong> 10 mL EV lento se intoxicação</li>
      </ul>

      <h4>Contraindicações / alertas</h4>
      <ul>
        <li>Evitar MgSO₄ se insuficiência renal grave, miastenia, bloqueio cardíaco</li>
        <li>Descartar HELLP, DPP, acretismo — ver calculadora HELLP em Calculadoras essenciais</li>
        <li>Eclâmpsia: posição lateral, proteção de vias aéreas, não deixar de usar magnésio</li>
      </ul>
      <p class="emerg-note">Ministério da Saúde / FEBRASGO · OMS recomenda MgSO₄ como anticonvulsivante de escolha na eclâmpsia.</p>
    `
  },
  {
    id: 'hemorragia-pos-parto',
    icon: '🩸',
    name: 'Hemorragia Pós-Parto',
    html: `
      <p>Sangramento ≥ 500 mL após parto vaginal ou ≥ 1000 mL após cesárea — ou qualquer sangramento com instabilidade. Usar mnemônico <strong>4T</strong> e tratar em paralelo.</p>

      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">T — Tônus (Tone)</span>
          <p><strong>Atonia uterina</strong> — causa mais frequente (~70%)</p>
          <p>Massagem uterina bimanual · esvaziar bexiga · ocitocina · ergometrina · misoprostol</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">T — Tecidos (Tissue)</span>
          <p><strong>Retenção</strong> — placenta, cotilédones, coágulos</p>
          <p>Exploração manual · curetagem · ultrassom · revisão de canal de parto</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">T — Trauma</span>
          <p><strong>Lacerações</strong> — colo, vagina, períneo, hematomas</p>
          <p>Inspeção completa · sutura · compressão · embolização se indicado</p>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">T — Trombina (Thrombin)</span>
          <p><strong>Coagulopatia</strong> — consumo, fibrinólise, CIVD</p>
          <p>Ácido tranexâmico · plasma · plaquetas · crioprecipitado · fibrinogênio</p>
        </div>
      </div>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock">Chamar ajuda · 2 acessos venosos calibrosos · monitor · tipagem + reserva de hemocomponentes</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Massagem uterina</strong> contínua + esvaziar bexiga</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Ocitocina</strong> 10–40 UI em SF 0,9% 500 mL — infundir rápido (não bolus IV puro)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Se refratário → <strong>ergometrina 0,2 mg IM</strong> (evitar se hipertensão/pré-eclâmpsia)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Misoprostol 800–1000 mcg</strong> via retal (ou 600 mcg sublingual conforme protocolo)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Ácido tranexâmico 1 g EV</strong> em 10 min — ideal &lt; 3 h do início (repetir 1 g se persistir)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">4T — tratar causa concomitante (tecido, trauma, coagulopatia)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Sem resposta → balão intrauterino · compressão aórtica · cirurgia (B-Lynch, ligaduras, histerectomia) · MTP</span>
      </div>

      <table class="emerg-table">
        <tr><th>Medida</th><th>Dose / conduta</th></tr>
        <tr><td>Ocitocina</td><td>10–40 UI em 500 mL SF — titular; infusão de manutenção após controle</td></tr>
        <tr><td>Ergometrina / metilergometrina</td><td>0,2 mg IM — contraindicada se HTA grave / pré-eclâmpsia</td></tr>
        <tr><td>Misoprostol</td><td>800–1000 mcg retal</td></tr>
        <tr><td>Carboprost (15-metil PGF₂α)</td><td>250 mcg IM q15–90 min (máx. 2 mg) — asma relativa</td></tr>
        <tr><td>Ácido tranexâmico</td><td>1 g EV — repetir 1 g se sangramento continua</td></tr>
      </table>

      <h4>Metas e alertas</h4>
      <ul>
        <li>Transfundir conforme choque — protocolo de transfusão maciça se ≥ 1500 mL ou instabilidade</li>
        <li>Fibrinogênio &lt; 200 mg/dL → crioprecipitado ou concentrado de fibrinogênio</li>
        <li>Não atrasar transferência para centro com cirurgia/obstetrícia se recursos locais esgotados</li>
      </ul>
      <p class="emerg-note">OMS / WOMAN trial (tranexâmico) · FEBRASGO — HPP é causa evitável de morte materna; registrar tempo e volume perdido.</p>
    `
  },
  {
    id: 'prolapso-cordao',
    icon: '🚨',
    name: 'Prolapso de Cordão',
    html: `
      <p>Emergência obstétrica — compressão do cordão umbilical com <strong>bradicardia fetal súbita</strong> (membranas rotas, apresentação não cefálica ou polidrâmnio). Meta: aliviar compressão e <strong>parto imediato</strong>.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock"><strong>Chamar equipe</strong> — obstetra, anestesia, neonatologia · preparar cesárea de urgência</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Posicionar materna em <strong>decúbito lateral</strong> ou <strong>Trendelenburg / joelho-tórax</strong> — elevar apresentação fetal</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Elevar apresentação manualmente</strong> — mão com luva estéril na vagina, empurrar apresentação para cima e afastar da pelve</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Não repor</strong> o cordão para dentro da vagina · não puxar o cordão</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">O₂ materno 100% · monitor cardíaco fetal contínuo · manter elevação até parto</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Tocolítico se contrações (ex.: <strong>terbutalina 0,25 mg SC</strong>) — ganhar tempo para cesárea</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Opcional: encher bexiga com 500 mL SF via sonda Foley para elevar apresentação (manter enchimento até parto)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Cesárea imediata</strong> — categoria 1 (decisão-parto &lt; 30 min)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Parto vaginal iminente (dilatação completa, cabeça no plano)?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Sim → parto operatório assistido · Não → cesárea — manter elevação manual durante transporte</span>
      </div>

      <h4>O que NÃO fazer</h4>
      <ul>
        <li>Não empurrar o cordão de volta ao útero</li>
        <li>Não interromper a elevação da apresentação até o feto nascer</li>
        <li>Não atrasar cesárea tentando parto vaginal se não estiver iminente</li>
      </ul>

      <h4>Fatores de risco / prevenção</h4>
      <ul>
        <li>Apresentação pélvica, transversa, prematuridade, polidrâmnio, cordão longo</li>
        <li>Amniotomia com apresentação alta — evitar se não indicada</li>
        <li>Prolapso ocorrendo antes da internação → posicionar e transportar urgente mantendo alívio da compressão</li>
      </ul>
      <p class="emerg-note">RCOG / FEBRASGO — bradicardia persistente ou desacelerações prolongadas = hipóxia fetal iminente; decisão de parto não deve aguardar exames.</p>
    `
  }
];

const PEDIATRIC_PROTOCOLS = [
  {
    id: 'pcr-pediatrico',
    icon: '🫀',
    name: 'Parada Cardiorrespiratória Pediátrica',
    html: `
      <p>PCR pediátrica — priorizar ventilação e oxigenação. Doses por peso: <strong>adrenalina 10 mcg/kg</strong> (0,01 mg/kg) · <strong>2º choque 4 J/kg</strong>.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Segurança · chamar ajuda · monitor/cardioversor pediátrico · O₂ · acesso IV/IO</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>RCP imediata</strong> — 1 socorrista 30:2 · 2 socorristas 15:2 · 100–120/min · profundidade ~1/3 tórax</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Ritmo chocável (FV / TV sem pulso)?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Sim</strong> — 1º choque <strong>2 J/kg</strong> → RCP 2 min → <strong>2º choque 4 J/kg</strong> → subsequentes ≥ 4 J/kg (máx. 10 J/kg)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Adrenalina 10 mcg/kg</strong> IV/IO após 2º choque (ou logo no não chocável) — q3–5 min</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Refratário → <strong>amiodarona 5 mg/kg</strong> IV/IO (máx. 300 mg/dose)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Tratar causas reversíveis · capnografia · não hiperventilar</span>
      </div>

      <h4>Calculadora — doses por peso</h4>
      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="pcr-ped" data-emerg-calc-inject="1">
          <button type="submit">Calcular adrenalina e choques</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <table class="emerg-table">
        <tr><th>Intervenção</th><th>Dose pediátrica</th></tr>
        <tr><td><strong>Adrenalina</strong></td><td><strong>10 mcg/kg</strong> (0,01 mg/kg) IV/IO — 0,1 mL/kg de 1:10.000</td></tr>
        <tr><td><strong>1º choque</strong></td><td>2 J/kg</td></tr>
        <tr><td><strong>2º choque e seguintes</strong></td><td><strong>4 J/kg</strong> (máx. 10 J/kg ou dose adulta)</td></tr>
        <tr><td><strong>Amiodarona</strong></td><td>5 mg/kg IV/IO — repetir até 2 doses (máx. 15 mg/kg total)</td></tr>
      </table>
      <p class="emerg-note">PALS/AHA 2020 · Ver também Parada Cardiorrespiratória → Pediátrico PALS. Bradicardia sintomática: atropina 0,02 mg/kg antes de marcapasso.</p>
    `
  },
  {
    id: 'bronquiolite',
    icon: '🌬️',
    name: 'Bronquiolite — Score e O₂',
    html: `
      <p>Bronquiolite viral aguda — avaliar gravidade para decidir <strong>alta</strong>, <strong>observação com O₂</strong> ou <strong>internação</strong>.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="bronquiolite-score" data-emerg-calc-inject="1">
          <button type="submit">Calcular score e conduta</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Referência rápida — oxigenoterapia</h4>
      <table class="emerg-table">
        <tr><th>SpO₂</th><th>Conduta</th></tr>
        <tr><td><strong>≥ 94%</strong></td><td>Sem O₂ se confortável — alta possível se score leve</td></tr>
        <tr><td><strong>90 – 93%</strong></td><td>O₂ baixo fluxo · reavaliar em 1 h · observação</td></tr>
        <tr><td><strong>&lt; 90%</strong></td><td>O₂ contínuo · considerar CNAF · internação se persistente</td></tr>
      </table>

      <h4>Evitar de rotina</h4>
      <ul>
        <li>Antibiótico · corticoide sistêmico · radiografia de tórax</li>
        <li>Broncodilatador só se história prévia de sibilância/asma</li>
        <li>&lt; 3 meses, apneia, desidratação ou SpO₂ persistente &lt; 90% → internar</li>
      </ul>
      <p class="emerg-note">AAP 2014 / SBP — lavagem nasal e hidratação são pilares. Score acima é ferramenta de triagem, não substitui exame clínico.</p>
    `
  },
  {
    id: 'broselow-doses',
    icon: '🎨',
    name: 'Doses Rápidas — Broselow',
    html: `
      <p>Tabela de emergência pediátrica por <strong>faixa de cor Broselow</strong> (3–36 kg). Informe o peso ou selecione a cor do serviço.</p>

      <div class="broselow-legend" aria-label="Faixas Broselow">
        <div class="broselow-legend-item" style="background:#bdbdbd;color:#212529"><span>Cinza</span><small>3–5 kg</small></div>
        <div class="broselow-legend-item" style="background:#f48fb1;color:#212529"><span>Rosa</span><small>6–7 kg</small></div>
        <div class="broselow-legend-item" style="background:#ef5350;color:#fff"><span>Vermelho</span><small>8–9 kg</small></div>
        <div class="broselow-legend-item" style="background:#ab47bc;color:#fff"><span>Roxo</span><small>10–11 kg</small></div>
        <div class="broselow-legend-item" style="background:#ffca28;color:#212529"><span>Amarelo</span><small>12–14 kg</small></div>
        <div class="broselow-legend-item" style="background:#eceff1;color:#212529"><span>Branco</span><small>15–18 kg</small></div>
        <div class="broselow-legend-item" style="background:#42a5f5;color:#fff"><span>Azul</span><small>19–23 kg</small></div>
        <div class="broselow-legend-item" style="background:#ff9800;color:#212529"><span>Laranja</span><small>24–29 kg</small></div>
        <div class="broselow-legend-item" style="background:#66bb6a;color:#fff"><span>Verde</span><small>30–36 kg</small></div>
      </div>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="broselow-doses" data-emerg-calc-inject="1">
          <button type="submit">Gerar doses da faixa</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Fármacos incluídos no cálculo</h4>
      <p class="muted">Adrenalina · amiodarona · adenosina · atropina · midazolam · glicose 10% · energia de choque (2 e 4 J/kg).</p>
      <p class="emerg-note">Acima de 36 kg usar doses adultas. Tape Broselow / cartão de emergência pediátrica do serviço prevalece sobre estimativas.</p>
    `
  }
];

const TOXICOLOGIA_PROTOCOLS = [
  {
    id: 'overdose-opioide',
    icon: '💉',
    name: 'Overdose de Opioide',
    html: `
      <p>Triade: rebaixamento de consciência, miose (pode estar ausente se co-intoxicação), <strong>depressão respiratória</strong>. Tratar ventilação antes de antídoto.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">ABC — ventilar com bolsa-válvula-máscara · O₂ · monitor · acesso venoso</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Naloxona — escala de doses</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>1ª dose: 0,4 mg</strong> EV/IM/IN · repetir a cada 2–3 min se sem resposta</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>2ª escalonamento: 2 mg</strong> EV — se persistir depressão respiratória</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>3ª escalonamento: 10 mg</strong> EV — suspeitar opioide potente (fentanil/analogos) ou co-intoxicação</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Dose total cumulativa &gt; 10 mg sem resposta → <strong>não é opioide isolado</strong> — investigar outras causas</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Infusão contínua se opioide longa ação (metadona, buprenorfina) — metade da dose de reversão horária</span>
      </div>

      <table class="emerg-table">
        <tr><th>Passo</th><th>Dose naloxona</th><th>Via / intervalo</th></tr>
        <tr><td><strong>1</strong></td><td>0,4 mg</td><td>EV/IM/IN · repetir q2–3 min</td></tr>
        <tr><td><strong>2</strong></td><td>2 mg</td><td>EV bolus</td></tr>
        <tr><td><strong>3</strong></td><td>10 mg</td><td>EV bolus</td></tr>
        <tr><td>Pediátrico</td><td>0,1 mg/kg</td><td>Máx. 2 mg/dose · mesma lógica de repetir</td></tr>
      </table>

      <h4>Alertas</h4>
      <ul>
        <li><strong>Síndrome de abstinência</strong> e edema pulmonar de rebote — titular dose mínima efetiva</li>
        <li>Buprenorfina / fentanil lipofílico — doses altas e infusão prolongada</li>
        <li>Observação ≥ 4–6 h (opioide longa ação) · não alta isolada após 1ª resposta</li>
      </ul>
      <p class="emerg-note">ACMT / CDC — naloxona IN 4 mg disponível na comunidade; no hospital titular EV. Co-intoxicação benzodiazepínico comum.</p>
    `
  },
  {
    id: 'paracetamol-rumack',
    icon: '💊',
    name: 'Paracetamol — Rumack-Matthew',
    html: `
      <p>Intoxicação aguda por paracetamol — usar <strong>nomograma de Rumack-Matthew</strong> (≥ 4 h pós-ingestão) e iniciar <strong>N-acetilcisteína (NAC)</strong> se acima da linha de tratamento ou dose tóxica conhecida.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="rumack-nac" data-emerg-calc-inject="1">
          <button type="submit">Avaliar nomograma e dose de NAC</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Linha de tratamento (referência)</h4>
      <table class="emerg-table">
        <tr><th>Tempo pós-ingestão</th><th>Paracetamol sérico (mg/L) — tratar se ≥</th></tr>
        <tr><td>4 h</td><td><strong>150</strong></td></tr>
        <tr><td>8 h</td><td><strong>75</strong></td></tr>
        <tr><td>12 h</td><td><strong>30</strong></td></tr>
        <tr><td>16 h</td><td><strong>15</strong></td></tr>
        <tr><td>24 h</td><td><strong>4</strong></td></tr>
      </table>

      <h4>Iniciar NAC sem nível se</h4>
      <ul>
        <li>Dose ingerida ≥ <strong>150 mg/kg</strong> ou ≥ <strong>10 g</strong> (adulto)</li>
        <li>Paracetamol sérico acima da linha · hepatite aguda · etilismo crônico</li>
        <li>Tempo &lt; 8 h desde ingestão = janela ideal de NAC</li>
      </ul>
      <p class="emerg-note">Rumack &amp; Matthew, 1975 · NAC VO (72 h) alternativa se IV indisponível — preferir IV se encefalopatia ou vômitos.</p>
    `
  },
  {
    id: 'hipertermia-maligna-calor',
    icon: '🔥',
    name: 'Hipertermia Maligna / Golpe de Calor',
    html: `
      <p>Diferenciar <strong>hipertermia maligna (HM)</strong> — gatilho anestésico (halogenados + succinilcolina) — de <strong>golpe de calor</strong> ambiental/exercício. Conduta diverge no antídoto.</p>

      <table class="emerg-table">
        <tr><th></th><th>Hipertermia maligna</th><th>Golpe de calor</th></tr>
        <tr><td>Gatilho</td><td>Anestésicos voláteis, succinilcolina</td><td>Calor + umidade, exercício, idoso</td></tr>
        <tr><td>Tríade</td><td>Hipercapnia, rigidez, taquicardia, hipertermia</td><td>Temperatura &gt; 40 °C, pele quente seca ou sudoreica, CNS alterado</td></tr>
        <tr><td>1ª linha</td><td><strong>Dantrolene 2,5 mg/kg EV</strong></td><td><strong>Resfriamento rápido</strong> (sem dantrolene de rotina)</td></tr>
      </table>

      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Hipertermia maligna</span>
          <div class="emerg-flow-v">
            <span class="emerg-flow-step">Parar gatilhos — suspender voláteis · hiperventilar 100% O₂</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock"><strong>Dantrolene 2,5 mg/kg EV</strong> — repetir até 10 mg/kg (máx. ~30 mg/kg/dia)</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Resfriamento ativo adjuvante · tratar hipercalemia, acidose, arritmias</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">UTI · CPK · creatinina · coagulação · MH hotline</span>
          </div>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Golpe de calor</span>
          <div class="emerg-flow-v">
            <span class="emerg-flow-step">ABC · O₂ · acesso · monitor · laboratório (lactato, eletrólitos, coagulação)</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step emerg-flow-shock"><strong>Resfriamento rápido</strong> — meta queda 0,2–0,5 °C/min</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Imersão em água com gelo · compressas + ventilador · lavagem gástrica/peritoneal se grave</span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Fluidos frios IV · benzodiazepina se agitação/convulsão · <strong>não usar dantrolene</strong></span>
            <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
            <span class="emerg-flow-step">Tratar coagulopatia (CIVD), rabdomiólise, insuficiência renal</span>
          </div>
        </div>
      </div>

      <h4>Metas de resfriamento (golpe de calor)</h4>
      <ul>
        <li>Meta: <strong>&lt; 39 °C</strong> em 30 min · evitar overshoot (&lt; 36 °C)</li>
        <li>Antipiréticos (paracetamol/AINE) <strong>ineficazes</strong> — não são febre central</li>
      </ul>
      <p class="emerg-note">MHAUS (hipertermia maligna) · Surviving Sepsis/adaptado para golpe de calor — resfriamento precoce reduz mortalidade.</p>
    `
  },
  {
    id: 'hipotermia-swiss',
    icon: '❄️',
    name: 'Hipotermia — Algoritmo Swiss',
    html: `
      <p>Hipotermia acidental — estadiamento <strong>Swiss (HT I–IV)</strong> guia reaquecimento passivo, ativo externo, interno ou <strong>ECMO/CPB</strong>.</p>

      <table class="emerg-table">
        <tr><th>Estádio</th><th>Temperatura</th><th>Clínica</th><th>Conduta</th></tr>
        <tr><td><strong>HT I</strong></td><td>&gt; 35 °C</td><td>Alerta, tremores</td><td>Reaquecimento passivo</td></tr>
        <tr><td><strong>HT II</strong></td><td>32–35 °C</td><td>Rebaixado, sem tremor</td><td>Reaquecimento ativo externo</td></tr>
        <tr><td><strong>HT III</strong></td><td>28–32 °C</td><td>Inconsciente</td><td>Reaquecimento interno · considerar ECMO</td></tr>
        <tr><td><strong>HT IV</strong></td><td>&lt; 28 °C</td><td>Aparente morte</td><td>ECMO/CPB se elegível · RCP prolongada</td></tr>
      </table>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="hipotermia-swiss" data-emerg-calc-inject="1">
          <button type="submit">Estadiar e definir reaquecimento</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>PCR em hipotermia</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">“<strong>Ninguém morto até estar quente e morto</strong>” — RCP conforme PALS/ACLS</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Máximo <strong>3 tentativas de desfibrilação</strong> se T &lt; 30 °C — reaquecer paralelamente</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>ECMO VA</strong> se disponível — reaquecimento 1–2 °C/h</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Considerar cessar esforços se T &gt; 32–35 °C ainda sem ROSC (tempo imersão, comorbidades)</span>
      </div>

      <h4>Medidas de reaquecimento</h4>
      <ul>
        <li><strong>Passivo:</strong> ambiental, cobertores secos, roupas secas</li>
        <li><strong>Ativo externo:</strong> Bair Hugger, mantas térmicas, calor radiante</li>
        <li><strong>Ativo interno:</strong> SF morno 40 °C IV, lavagem peritoneal/torácica, ECMO</li>
        <li>Manuseio delicado — arritmias ventriculares induzíveis por movimentação (J wave/Osborn)</li>
      </ul>
      <p class="emerg-note">Swiss Staging System (SSHP) / ERC Hypothermia Guideline · medir temperatura central (esôfago, bexiga, PA).</p>
    `
  }
];

const PRESSAO_RITMO_PROTOCOLS = [
  {
    id: 'crise-hipertensiva',
    icon: '🔴',
    name: 'Crise Hipertensiva',
    html: `
      <p>PA severamente elevada — distinguir <strong>emergência hipertensiva</strong> (lesão de órgão-alvo aguda) de <strong>urgência hipertensiva</strong> (sem lesão aguda). Meta e droga dependem do cenário.</p>

      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Emergência hipertensiva</span>
          <p>PA elevada + <strong>lesão aguda de órgão-alvo</strong></p>
          <p>Encefalopatia · AVC hemorrágico · edema agudo de pulmão · IAM · dissecção aórtica · eclâmpsia · insuficiência renal aguda</p>
          <p><strong>Tratar IV imediato</strong> — meta individualizada (não normalizar abruptamente)</p>
        </div>
        <div class="emerg-rhythm-card">
          <span class="emerg-rhythm-tag">Urgência hipertensiva</span>
          <p>PA muito elevada <strong>sem</strong> lesão aguda de órgão-alvo</p>
          <p>Assintomático ou cefaleia leve · exame e ECG sem alteração aguda</p>
          <p><strong>Reajuste oral</strong> ou IV ambulatorial — meta em <strong>horas/dias</strong>, não minutos</p>
        </div>
      </div>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Monitor · acesso venoso · ECG · exame neurológico · fundo de olho se encefalopatia</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Lesão aguda de órgão-alvo?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>Não</strong> → urgência: reiniciar/ajustar anti-hipertensivos VO · observação · alta programada</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Sim</strong> → emergência: escolher droga conforme órgão-alvo (tabela abaixo)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Redução inicial ~<strong>10–25%</strong> na 1ª h (AVC isquêmico candidato a trombólise: meta específica)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">UTI/monitorização · buscar causa (droga, renal, endócrina) · transição para VO</span>
      </div>

      <h4>Drogas por órgão-alvo</h4>
      <table class="emerg-table">
        <tr><th>Cenário</th><th>Drogas de 1ª linha</th><th>Meta / nota</th></tr>
        <tr><td><strong>Dissecção aórtica</strong></td><td><strong>Labetalol</strong> ou esmolol IV + nitroprussiato/nitroglicerina</td><td>PAS &lt; 120 mmHg e FC &lt; 60 · β-bloqueio <strong>antes</strong> de vasodilatador</td></tr>
        <tr><td><strong>Edema agudo de pulmão</strong></td><td>Nitroglicerina IV + furosemida · CPAP/VNI</td><td>Reduzir pré e pós-carga · evitar bradicardia excessiva</td></tr>
        <tr><td><strong>IAM / SCA</strong></td><td>Nitroglicerina · labetalol/esmolol se taquicardia</td><td>PAS &lt; 140 se possível · evitar queda abrupta</td></tr>
        <tr><td><strong>Encefalopatia hipertensiva</strong></td><td>Labetalol · nicardipina · clevidipina</td><td>Queda gradual · meta ~25% em 2–6 h</td></tr>
        <tr><td><strong>AVC hemorrágico</strong></td><td>Labetalol · nicardipina</td><td>PAS &lt; 140 (ou &lt; 130 conforme protocolo)</td></tr>
        <tr><td><strong>AVC isquêmico</strong></td><td>Labetalol · nicardipina</td><td>Só se PAS &gt; 220 ou &gt; 185 se trombólise · queda ≤ 15% na 1ª h</td></tr>
        <tr><td><strong>Eclâmpsia / pré-eclâmpsia grave</strong></td><td><strong>Hidralazina</strong> · labetalol · MgSO₄</td><td>Ver Obstetrícia de Urgência</td></tr>
        <tr><td><strong>Feocromocitoma</strong></td><td><strong>Alfa-bloqueio</strong> (fenoxibenzamina) antes de β</td><td>Evitar β isolado</td></tr>
      </table>

      <h4>Doses IV frequentes (adulto)</h4>
      <table class="emerg-table">
        <tr><th>Fármaco</th><th>Dose</th></tr>
        <tr><td>Labetalol</td><td>10–20 mg EV bolus — repetir q10 min ou infusão 0,5–2 mg/min</td></tr>
        <tr><td>Nicardipina</td><td>5 mg/h IV — titular (máx. 15 mg/h)</td></tr>
        <tr><td>Nitroglicerina</td><td>5–100 mcg/min IV — titular</td></tr>
        <tr><td>Nitroprussiato</td><td>0,25–10 mcg/kg/min — <strong>uso curto</strong> (toxicidade cianeto)</td></tr>
        <tr><td>Esmolol</td><td>500 mcg/kg bolus → 50–300 mcg/kg/min</td></tr>
        <tr><td>Hidralazina</td><td>5–10 mg EV lento q20–30 min</td></tr>
      </table>

      <h4>Evitar</h4>
      <ul>
        <li>Queda pressórica <strong>excessiva e rápida</strong> — risco de isquemia cerebral, coronariana e renal</li>
        <li>Nifedipino sublingual (risco de queda abrupta)</li>
        <li>β-bloqueador isolado na dissecção antes de controlar FC · ou na feocromocitoma sem alfa-bloqueio</li>
      </ul>
      <p class="emerg-note">ACC/AHA · ESC — “urgência” não requer PA normal imediata; “emergência” exige UTI e droga IV titulada.</p>
    `
  },
  {
    id: 'wpw-instavel',
    icon: '⚡',
    name: 'Wolff-Parkinson-White Instável',
    html: `
      <p>Pré-excitação ventricular (delta, intervalo PR curto) — risco de condução atravessando via acessória. <strong>Instabilidade</strong> = hipotensão, choque, isquemia, EAP ou rebaixamento de consciência.</p>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Monitor · O₂ · acesso venoso · cardioversor/sincronizador pronto</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-decision">Instável?</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>Sim → cardioversão elétrica sincronizada imediata</strong></span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Sedação/analgesia se consciente e tempo permitir (ex.: midazolam, etomidato)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">FA com pré-excitação (QRS largo/irregular) → <strong>120–200 J</strong> sincronizado (bifásico)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Taquicardia regular estreita/larga (TRN/TV) → <strong>50–100 J</strong> sincronizado — escalar se falha</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Repetir cardioversão · tratar causa · considerar amiodarona se recorrência (evitar AV nodal isolado)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Estável após reversão → consulta eletrofisiologia · ablação da via acessória</span>
      </div>

      <h4>O que NÃO fazer (pré-excitação + FA ou QRS largo)</h4>
      <ul>
        <li><strong>Não usar</strong> adenosina, verapamil, diltiazem ou β-bloqueador isolado na <strong>FA pré-excitada</strong> — risco de FV</li>
        <li>Não usar digoxina na FA com WPW</li>
        <li>Não atrasar cardioversão se instável tentando drogas de nó AV</li>
      </ul>

      <h4>Se estável (referência rápida)</h4>
      <table class="emerg-table">
        <tr><th>Ritmo</th><th>Conduta</th></tr>
        <tr><td>TRN ortodrômica (QRS estreito)</td><td>Adenosina 6 → 12 mg (cuidado se FA induzida) · procainamida alternativa</td></tr>
        <tr><td>FA pré-excitada (irregular, QRS largo)</td><td><strong>Procainamida</strong> ou ibutilida · evitar nó AV · cardioversão se deteriorar</td></tr>
        <tr><td>Antidromic (QRS largo regular)</td><td>Procainamida · amiodarona · cardioversão se instável</td></tr>
      </table>

      <h4>Energia de cardioversão (bifásico, sincronizado)</h4>
      <table class="emerg-table">
        <tr><th>Ritmo</th><th>Energia sugerida</th></tr>
        <tr><td>FA / flutter pré-excitado</td><td>120–200 J</td></tr>
        <tr><td>TSV / TV regular</td><td>50–100 J → escalar</td></tr>
      </table>

      <p class="emerg-note">AHA/ACC/HRS · WPW com FA = emergência eletrofisiológica se instável. Após estabilização, ablação eletrofisiológica é tratamento definitivo.</p>
    `
  }
];

const PROCEDIMENTOS_PROTOCOLS = [
  {
    id: 'sedasia',
    icon: '💤',
    name: 'SEDASIA — Sedação & Monitorização',
    html: `
      <p>Sedação em UTI/emergência — usar escala validada (<strong>RASS</strong>), monitorização contínua e reversores quando indicado.</p>

      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide">
        <form class="calc-form" data-emerg-calc="rass-sedacao" data-emerg-calc-inject="1">
          <button type="submit">Interpretar RASS</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>

      <h4>Escala RASS (referência)</h4>
      <table class="emerg-table">
        <tr><th>RASS</th><th>Descrição</th></tr>
        <tr><td><strong>+4 a +1</strong></td><td>Agitação crescente</td></tr>
        <tr><td><strong>0</strong></td><td>Alerta e calmo</td></tr>
        <tr><td><strong>−1 a −2</strong></td><td>Sedação leve — <strong>meta usual em VM</strong></td></tr>
        <tr><td><strong>−3 a −5</strong></td><td>Sedação moderada a profunda — reavaliar necessidade</td></tr>
      </table>

      <h4>Reversores</h4>
      <table class="emerg-table">
        <tr><th>Agente</th><th>Reversor</th><th>Dose (adulto)</th><th>Alertas</th></tr>
        <tr><td>Benzodiazepínico</td><td><strong>Flumazenil</strong></td><td>0,2 mg EV q1 min (máx. 1 mg)</td><td>Convulsão se dependência · não rotina em VM</td></tr>
        <tr><td>Opioide</td><td><strong>Naloxona</strong></td><td>0,04–0,4 mg EV titulado (máx. 2 mg)</td><td>Abstinência · dor · titular mínimo efetivo</td></tr>
        <tr><td>Rocurônio / vecurônio</td><td><strong>Sugamadex</strong></td><td>2 mg/kg (moderado) · 4 mg/kg (profundo) · 16 mg/kg (imediato)</td><td>Alergia · custo · não reverte succinilcolina</td></tr>
        <tr><td>Bloqueio não despolarizante (alternativa)</td><td>Neostigmina + glicopirrolato</td><td>0,05 mg/kg + 0,01 mg/kg</td><td>Só se TOF ≥ 2 · evitar se BNM profundo</td></tr>
      </table>

      <h4>Monitorização mínima</h4>
      <ul>
        <li><strong>Contínua:</strong> SpO₂ · ECG · PA (q5–15 min ou invasiva se instável)</li>
        <li><strong>VM:</strong> capnografia · volume/min · pressões · RASS q4h</li>
        <li><strong>BNM:</strong> TOF (train-of-four) · meta TOF ≥ 0,9 antes de extubar</li>
        <li><strong>Opcional:</strong> BIS · gasometria se instável · glicemia</li>
      </ul>
      <p class="emerg-note">PADIS / SCCM — daily sedation interruption quando possível · tratar delirium (CAM-ICU) · analgesia-first (analgesia-based sedation).</p>
    `
  },
  {
    id: 'puncao-lombar',
    icon: '🔬',
    name: 'Punção Lombar',
    html: `
      <p>Coleta de LCR — confirmar indicação e ausência de <strong>contraindicações absolutas</strong> antes de posicionar o paciente.</p>

      <h4>Contraindicações absolutas</h4>
      <div class="emerg-rhythm-grid emerg-rhythm-grid-2">
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Contraindicado</span>
          <ul>
            <li><strong>Hipertensão intracraniana</strong> / edema cerebral / lesão ocupante de espaço</li>
            <li><strong>Papiledema</strong> ou sinais neurológicos focais não explicados</li>
            <li><strong>Coagulopatia</strong> — INR &gt; 1,5 · plaquetas &lt; 50.000/mm³ · anticoagulação terapêutica recente</li>
          </ul>
        </div>
        <div class="emerg-rhythm-card emerg-rhythm-card-shock">
          <span class="emerg-rhythm-tag emerg-rhythm-tag-shock">Contraindicado</span>
          <ul>
            <li><strong>Infecção</strong> no local da punção (celulite) ou abscesso epidural/espinhal</li>
            <li><strong>Choque</strong> ou instabilidade hemodinâmica não corrigida</li>
            <li>Sem TC crânio se <strong>suspeita de HIC</strong> (rebaixamento, convulsão nova, imunossupressão, neoplasia)</li>
          </ul>
        </div>
      </div>

      <h4>Posicionamento e técnica</h4>
      <div class="emerg-flow-v">
        <span class="emerg-flow-step">Decúbito lateral (L3–L4 ou L4–L5) ou sentado se normovolêmico</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Assepsia · anestesia local · agulha 22G (diagnóstico) · medir pressão de abertura se indicado</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Coletar tubos <strong>sequenciais</strong> — rotular na ordem · enviar imediato</span>
      </div>

      <h4>Volumes por tubo (adulto — referência)</h4>
      <table class="emerg-table">
        <tr><th>Tubo</th><th>Exames</th><th>Volume mínimo</th></tr>
        <tr><td><strong>1</strong></td><td>Química (glicose, proteína) — descartar se punção traumática suspeita*</td><td>1–2 mL</td></tr>
        <tr><td><strong>2</strong></td><td>Hemograma / citologia (celularidade, diferencial)</td><td>2–3 mL</td></tr>
        <tr><td><strong>3</strong></td><td>Microbiologia (Gram, cultura, PCR conforme suspeita)</td><td>3–5 mL</td></tr>
        <tr><td><strong>4</strong></td><td>Exames adicionais (tinta da China, VDRL, xantocromia, etc.)</td><td>2–3 mL</td></tr>
      </table>
      <p class="muted">*Punção traumática: comparar hemácias tubo 1 vs 4; xantocromia no sobrenadante do tubo 4 após centrifugação.</p>

      <h4>Limites e pós-procedimento</h4>
      <ul>
        <li>Volume total usual <strong>8–15 mL</strong> — evitar retirada excessiva (risco cefaleia/HI)</li>
        <li>Repouso não obrigatório · hidratação · analgesia para cefaleia pós-PL</li>
        <li>TC prévia se imunocomprometido, idoso &gt; 60 com rebaixamento, ou crise convulsiva nova</li>
      </ul>
      <p class="emerg-note">IDSA / neurocrítica — pressão de abertura &gt; 20 mmHg sugere HIC; interromper se LCR turvo ou pressão elevada.</p>
    `
  },
  {
    id: 'iot-covid-safe',
    icon: '🦠',
    name: 'Intubação COVID-safe',
    html: `
      <p>Sequência rápida de intubação em <strong>suspeita/confirmado COVID-19</strong> (ou aerossol de alto risco) — minimizar equipe exposta, filtrar exhalado, EPI completo.</p>

      <h4>EPI — equipe (mínimo)</h4>
      <ul>
        <li><strong>Respirador N95/FFP2</strong> ou PFF2 (teste de vedação) · <strong>sobrepor</strong> máscara cirúrgica se reutilização</li>
        <li>Óculos de proteção ou face shield · capuz · avental impermeável · luvas duplas</li>
        <li>Equipe reduzida — apenas essencial na sala · demais observam via monitor externo</li>
      </ul>

      <div class="emerg-flow-v">
        <span class="emerg-flow-step emerg-flow-shock"><strong>1. Preparo COVID-safe</strong> — checklist drogas, tubo, SGA, filtro HEPA, aspirador fechado</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Intubador mais experiente · videolaringoscopia preferida (distância)</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>2. Pré-oxigenação</strong> — máscara com <strong>filtro HEPA/HME</strong> no circuito · evitar BVM se possível</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Se BVM necessário → técnica dos dois operadores · vedação máxima · filtro entre bolsa e paciente</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>3. Indução + paralisia</strong> — drogas padrão RSI · ver Via Aérea → Sequência Rápida de Intubação</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step"><strong>4. IOT</strong> — conectar tubo com <strong>filtro HEPA</strong> entre Y-piece/circuito e paciente</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step">Confirmar capnografia · cuff insuflado · fixação · <strong>clamp</strong> no tubo se desconectar circuito</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-shock"><strong>5. Pós-IOT</strong> — ventilador com filtro · aspirador closed-system · minimizar desconexões</span>
        <span class="emerg-flow-arrow" aria-hidden="true">↓</span>
        <span class="emerg-flow-step emerg-flow-loop">Descartar EPI com doffing supervisionado · registrar exposição se falha</span>
      </div>

      <h4>Filtro HEPA / HMEF — posicionamento</h4>
      <table class="emerg-table">
        <tr><th>Momento</th><th>Posição do filtro</th></tr>
        <tr><td>Pré-oxigenação / BVM</td><td>Entre máscara e bolsa-valva · ou filtro HME na máscara</td></tr>
        <tr><td>Pós-IOT</td><td>Entre conector do tubo e circuito do ventilador (ou Y-piece)</td></tr>
        <tr><td>Aspirador traqueal</td><td>Sistema <strong>fechado</strong> com filtro inline</td></tr>
      </table>

      <h4>Checklist rápido</h4>
      <ul>
        <li>☐ EPI completo verificado · ☐ Filtro HEPA testado · ☐ Equipe mínima</li>
        <li>☐ Pré-ox sem aerosol desprotegido · ☐ Videolaringoscopia disponível</li>
        <li>☐ SGA plano B · ☐ Capnografia · ☐ Clamp no tubo</li>
        <li>☐ Sala com pressão negativa se disponível · ☐ Tempo limitado na sala</li>
      </ul>
      <p class="emerg-note">WHO / Difficult Airway Society COVID-19 · procedimento gerador de aerossol — priorizar segurança da equipe sem atrasar IOT se hipóxia.</p>
    `
  }
];

const EMERGENCY_TOPICS = [
  {
    id: 'parada-cardio',
    icon: '⚡',
    name: 'Parada Cardiorrespiratória',
    protocols: PARADA_PROTOCOLS
  },
  {
    id: 'sca',
    icon: '❤️‍🔥',
    name: 'Síndromes Coronarianas Agudas',
    protocols: SCA_PROTOCOLS
  },
  {
    id: 'avc',
    icon: '🧠',
    name: 'AVC Isquêmico',
    protocols: AVC_PROTOCOLS
  },
  {
    id: 'sepse',
    icon: '🩸',
    name: 'Sepse & Choque Séptico',
    protocols: SEPSE_PROTOCOLS
  },
  {
    id: 'trauma',
    icon: '🆘',
    name: 'Trauma & Suporte Avançado',
    protocols: TRAUMA_PROTOCOLS
  },
  {
    id: 'via-aerea',
    icon: '🌬️',
    name: 'Via Aérea & Ventilação',
    protocols: VIA_AEREA_PROTOCOLS
  },
  {
    id: 'reacoes-metabolicas',
    icon: '💊',
    name: 'Reações Agudas & Metabólicas',
    protocols: REACOES_METABOLICAS_PROTOCOLS
  },
  {
    id: 'obstetricia',
    icon: '🤰',
    name: 'Obstetrícia de Urgência',
    protocols: OBSTETRICIA_PROTOCOLS
  },
  {
    id: 'pediatrica',
    icon: '👶',
    name: 'Emergências Pediátricas',
    protocols: PEDIATRIC_PROTOCOLS
  },
  {
    id: 'toxicologia',
    icon: '☠️',
    name: 'Toxicologia & Ambientais',
    protocols: TOXICOLOGIA_PROTOCOLS
  },
  {
    id: 'pressao-arritmias',
    icon: '🔺',
    name: 'Pressão & Ritmo Agudo',
    protocols: PRESSAO_RITMO_PROTOCOLS
  },
  {
    id: 'procedimentos',
    icon: '🛠️',
    name: 'Procedimentos & Checklists',
    protocols: PROCEDIMENTOS_PROTOCOLS
  }
];

let currentEmergTopicId = null;
let currentEmergProtocolId = null;

function ensureEmergEcgLightbox () {
  if (document.getElementById('emerg-ecg-lightbox')) return;

  const lb = document.createElement('div');
  lb.id = 'emerg-ecg-lightbox';
  lb.className = 'emerg-ecg-lightbox';
  lb.hidden = true;
  lb.innerHTML = `
    <button type="button" class="emerg-ecg-lightbox-close" aria-label="Fechar">×</button>
    <figure class="emerg-ecg-lightbox-inner">
      <img id="emerg-ecg-lightbox-img" alt="">
      <figcaption id="emerg-ecg-lightbox-caption"></figcaption>
    </figure>
    <p class="emerg-ecg-lightbox-hint">Clique fora ou pressione Esc para fechar</p>`;
  document.body.appendChild(lb);

  const close = () => closeEmergEcgLightbox();
  lb.querySelector('.emerg-ecg-lightbox-close').addEventListener('click', close);
  lb.addEventListener('click', e => {
    if (e.target === lb) close();
  });
  lb.querySelector('.emerg-ecg-lightbox-inner').addEventListener('click', e => e.stopPropagation());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lb.hidden) close();
  });
}

function closeEmergEcgLightbox () {
  const lb = document.getElementById('emerg-ecg-lightbox');
  if (!lb || lb.hidden) return;
  lb.hidden = true;
  document.body.classList.remove('emerg-ecg-lightbox-open');
  const img = document.getElementById('emerg-ecg-lightbox-img');
  if (img) img.removeAttribute('src');
}

function initEmergEcgLightbox (container) {
  if (!container) return;
  ensureEmergEcgLightbox();

  const lb = document.getElementById('emerg-ecg-lightbox');
  const lbImg = document.getElementById('emerg-ecg-lightbox-img');
  const lbCaption = document.getElementById('emerg-ecg-lightbox-caption');

  container.querySelectorAll('.emerg-ecg-img').forEach(img => {
    if (img.dataset.ecgZoomBound) return;
    img.dataset.ecgZoomBound = '1';
    img.classList.add('emerg-ecg-img-clickable');
    img.title = 'Clique para ampliar';
    img.addEventListener('click', () => {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      const caption = img.closest('figure')?.querySelector('figcaption');
      lbCaption.textContent = caption?.textContent?.trim() || img.alt;
      lb.hidden = false;
      document.body.classList.add('emerg-ecg-lightbox-open');
    });
  });
}

function initEmergCalcForms (container) {
  if (!container) return;

  container.querySelectorAll('form[data-emerg-calc]').forEach(form => {
    if (form.dataset.emergCalcBound) return;

    const calcId = form.dataset.emergCalc;
    const calc = typeof CALC_FORMS !== 'undefined'
      ? CALC_FORMS[calcId]
      : null;

    if (calc && form.hasAttribute('data-emerg-calc-inject') && !form.dataset.emergCalcInjected) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const tmp = document.createElement('div');
      tmp.innerHTML = calc.html;
      while (tmp.firstChild) {
        form.insertBefore(tmp.firstChild, submitBtn);
      }
      form.dataset.emergCalcInjected = '1';
    }

    if (calc && typeof calc.onRender === 'function') {
      calc.onRender(form);
    }

    form.dataset.emergCalcBound = '1';

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!calc) return;

      const html = calc.calculate(form);
      const resultEl = form.parentElement.querySelector('.calc-result');
      if (resultEl && typeof html === 'string') {
        resultEl.innerHTML = html;
        resultEl.hidden = false;
        resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

/* Escores citados no texto do protocolo → calculadora correspondente */
const EMERG_SCORE_LIBRARY = [
  { id: 'heart', pattern: /\bHEART\b/i, label: 'HEART Score — probabilidade de SCA na dor torácica' },
  { id: 'grace', pattern: /\bGRACE\b/i, label: 'GRACE — risco e tempo da estratégia invasiva' },
  { id: 'timi-ua', pattern: /TIMI\s*(UA|NSTEMI|\/)/i, label: 'TIMI UA/NSTEMI — risco de eventos em 14 dias' },
  { id: 'timi-stemi', pattern: /TIMI\s*STEMI/i, label: 'TIMI STEMI — mortalidade em 30 dias' },
  { id: 'wells', pattern: /Wells.*(TEP|embolia)|(TEP|embolia).*Wells/i, label: 'Wells (TEP)' },
  { id: 'wells-tvp', pattern: /Wells.*TVP|TVP.*Wells/i, label: 'Wells TVP' },
  { id: 'perc', pattern: /\bPERC\b/i, label: 'PERC — regra de exclusão de TEP' },
  { id: 'qsofa', pattern: /\bqSOFA\b/i, label: 'qSOFA' },
  { id: 'sofa', pattern: /\bSOFA\b/i, label: 'SOFA completo' },
  { id: 'news2', pattern: /\bNEWS ?2?\b/i, label: 'NEWS2 — deterioração clínica' },
  { id: 'curb65', pattern: /CURB[- ]?65/i, label: 'CURB-65 — gravidade da pneumonia' },
  { id: 'psi', pattern: /\bPSI\b|\bPORT\b/i, label: 'PSI/PORT — gravidade da pneumonia' },
  { id: 'abcd2', pattern: /ABCD²|ABCD2/i, label: 'ABCD² — risco pós-AIT' },
  { id: 'chads-vasc', pattern: /CHA₂DS₂|CHADS/i, label: 'CHA₂DS₂-VASc' },
  { id: 'has-bled', pattern: /HAS[- ]?BLED/i, label: 'HAS-BLED' },
  { id: 'alvarado-air', pattern: /Alvarado|\bAIR\b/i, label: 'Alvarado & AIR — apendicite' },
  { id: 'ottawa', pattern: /Ottawa/i, label: 'Ottawa — tornozelo e joelho' },
  { id: 'child-pugh', pattern: /Child[- ]?Pugh/i, label: 'Child-Pugh' },
  { id: 'meld', pattern: /\bMELD\b/i, label: 'MELD-Na / MELD 3.0' }
];

/* Escores citados no protocolo — nunca inventar associação */
const EMERG_PROTOCOL_SCORES = {
  'sca:dor-inicial': ['heart'],
  /* GRACE embutido após as medicações — não injetar antes delas */
  'sca:nstemi-ua': [],
  'sepse:bundle-hora1': ['qsofa', 'sofa'],
  'trauma:atls-abcde': ['gcs', 'rts', 'iss'],
  'avc:trombolise': [],
  'avc:trombectomia': ['nihss'],
  /* Calculadora DKA embutida na 1ª tela — não injetar de novo */
  'reacoes-metabolicas:dka-hhs': [],
  'reacoes-metabolicas:hiponatremia': ['na-reposicao'],
  'obstetricia:preeclampsia-eclampsia': ['hellp']
};

/* Próximo protocolo depois de concluir (ramos clínicos, não sequência cega) */
const EMERG_NEXT_PROTOCOLS = {
  'sca:dor-inicial': [
    { id: 'stemi', label: 'Com supra de ST → STEMI' },
    { id: 'nstemi-ua', label: 'Sem supra → investigar / descarte ou NSTEMI' },
    { action: 'nao-sca', label: 'Já descartado / não cardíaca → voltar às queixas' }
  ],
  'sca:nstemi-ua': [
    { action: 'nao-sca', label: 'Troponinas negativas + ECG sem isquemia → descarte / sem cateterismo' },
    { id: 'ecg-modelos', label: 'Revisar o padrão eletrocardiográfico → modelos de ECG' }
  ],
  'avc:fast': [
    { id: 'trombolise', label: 'Trombólise / dose de alteplase' },
    { id: 'trombectomia', label: 'Abrir trombectomia (LVO / janela estendida)' }
  ],
  'sepse:bundle-hora1': [
    { id: 'norepi-map', label: 'Hipotensão após volume → titular noradrenalina' },
    { id: 'lactato-reavaliacao', label: 'Lactato alto → reavaliação de lactato' },
    { id: 'fournier-fascite', label: 'Períneo/genitais/partes moles necrotizante → Fournier / fascite' }
  ],
  'sepse:fournier-fascite': [
    { id: 'bundle-hora1', label: 'Completar Bundle Hora-1 (sepse)' },
    { id: 'norepi-map', label: 'Choque → titular noradrenalina' }
  ],
  'parada-cardio:acls-adulto': [{ id: 'rosc', label: 'Retorno da circulação → cuidados pós-PCR' }],
  'via-aerea:rsi-7-passos': [
    { id: 'sedacao-manut-pos-iot', label: 'Manutenção da sedação e analgesia pós-intubação' },
    { id: 'dope-pos-iot', label: 'Hipoxemia pós-IOT → DOPE' }
  ],
  'via-aerea:sedacao-manut-pos-iot': [
    { id: 'ventilacao-mecanica', label: 'Ajustar ventilação mecânica' },
    { id: 'dope-pos-iot', label: 'Hipoxemia pós-IOT → DOPE' },
    { topic: 'procedimentos', id: 'sedasia', label: 'Sedação e monitorização — RASS' }
  ],
  'via-aerea:ventilacao-mecanica': [
    { id: 'sedacao-manut-pos-iot', label: 'Manutenção da sedação e analgesia pós-intubação' }
  ],
  'trauma:via-aerea-vortex': [
    { topic: 'via-aerea', id: 'sedacao-manut-pos-iot', label: 'Manutenção da sedação e analgesia pós-intubação' }
  ],
  'procedimentos:iot-covid-safe': [
    { topic: 'via-aerea', id: 'sedacao-manut-pos-iot', label: 'Manutenção da sedação e analgesia pós-intubação' }
  ],
  'procedimentos:sedasia': [
    { topic: 'via-aerea', id: 'sedacao-manut-pos-iot', label: 'Manutenção da sedação e analgesia pós-intubação' }
  ]
};

const EMERG_SEDACAO_SHORTCUT_PROTOCOLS = new Set([
  'via-aerea:rsi-7-passos',
  'via-aerea:ventilacao-mecanica',
  'via-aerea:dope-pos-iot',
  'trauma:via-aerea-vortex',
  'procedimentos:iot-covid-safe',
  'procedimentos:sedasia'
]);

function emergOpenSedacaoProtocol (protocolId, source) {
  const rsiForm = source?.closest('#emerg-topic-content')?.querySelector('form[data-emerg-calc="rsi-farmacos"]');
  const peso = rsiForm?.querySelector('[name="peso"]')?.value || '';
  const idade = rsiForm?.querySelector('[name="idade"]')?.value || '';

  showSection('guia-emergencia');
  if (currentEmergTopicId !== 'via-aerea') showEmergenciaTopic('via-aerea');

  if (protocolId === 'sedacao-manut-pos-iot') {
    const state = emergReadProtocolProgress('via-aerea', protocolId);
    state.page = 0;
    emergSaveProtocolProgress('via-aerea', protocolId, state);
  }
  showEmergenciaProtocol(protocolId);

  const content = document.getElementById('emerg-topic-content');
  const form = content?.querySelector('form[data-emerg-calc="sedacao-manut-iot"]');
  if (form) {
    if (peso) form.querySelector('[name="peso"]').value = peso;
    if (idade) form.querySelector('[name="idade"]').value = idade;
  }
  document.getElementById('emerg-topic-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', event => {
    const open = event.target.closest?.('[data-emerg-sedacao-open]');
    const back = event.target.closest?.('[data-emerg-sedacao-back]');
    if (open) emergOpenSedacaoProtocol('sedacao-manut-pos-iot', open);
    else if (back) emergOpenSedacaoProtocol('rsi-7-passos', back);
  });
}

/* Material de consulta (atlas de ECG): citar escore não significa recalculá-lo aqui */
const EMERG_REFERENCE_PROTOCOLS = new Set(['sca:ecg-modelos']);

function emergProtocolScoreIds (topicId, protocol) {
  if (EMERG_REFERENCE_PROTOCOLS.has(`${topicId}:${protocol.id}`)) return [];
  const ids = [...(EMERG_PROTOCOL_SCORES[`${topicId}:${protocol.id}`] || [])];
  const html = protocol.html || '';
  const text = html.replace(/<[^>]*>/g, ' ');

  EMERG_SCORE_LIBRARY.forEach(score => {
    if (!ids.includes(score.id) && score.pattern.test(text)) ids.push(score.id);
  });

  return ids.filter(id => {
    /* Só oferece o que existe na biblioteca de calculadoras e não está embutido no protocolo */
    if (typeof CALC_FORMS === 'undefined' || !CALC_FORMS[id]) return false;
    return !html.includes(`data-emerg-calc="${id}"`);
  });
}

function emergProtocolScoresHtml (topicId, protocol) {
  const ids = emergProtocolScoreIds(topicId, protocol);
  if (!ids.length) return '';

  const blocks = ids.map(id => {
    const calc = CALC_FORMS[id];
    const hint = EMERG_SCORE_LIBRARY.find(score => score.id === id)?.label || calc.title;
    return `
      <div class="calc-block calc-block-single emerg-calc-block emerg-calc-wide emerg-score-block">
        <p class="emerg-score-title"><strong>${calc.title}</strong> — ${hint}</p>
        <form class="calc-form" data-emerg-calc="${id}" data-emerg-calc-inject="1">
          <button type="submit">Calcular ${calc.title}</button>
        </form>
        <div class="calc-result" hidden></div>
      </div>`;
  }).join('');

  return `
    <h4>Classificar com escores</h4>
    <p class="muted">Calcule antes da conduta específica. Nenhum resultado é assumido automaticamente.</p>
    ${blocks}`;
}

/* Escores entram antes do 1º h4 de conduta — nunca como última página */
function emergMergeProtocolWithScores (topicId, protocol) {
  const scores = emergProtocolScoresHtml(topicId, protocol);
  const html = protocol.html || '';
  if (!scores) return html;
  if (html.includes('data-emerg-calc="heart"') && emergProtocolScoreIds(topicId, protocol).length === 0) {
    return html;
  }
  const h4 = html.search(/<h4[\s>]/i);
  if (h4 >= 0) return html.slice(0, h4) + scores + html.slice(h4);
  return html + scores;
}

function emergAvcLiseReady (picks) {
  const total = picks && picks['avc-nihss-total'];
  return picks && picks['avc-tc-result'] === 'sem-sangramento' && total !== undefined && total !== '';
}

function emergWriteAvcPathway (picks) {
  try {
    sessionStorage.setItem('medhub-avc-pathway', JSON.stringify({
      'avc-tc-result': picks['avc-tc-result'] || '',
      'avc-tc-label': picks['avc-tc-label'] || '',
      'avc-nihss-total': picks['avc-nihss-total'] || '',
      'avc-nihss-result-html': picks['avc-nihss-result-html'] || ''
    }));
  } catch { /* sessão indisponível */ }
}

function emergHydrateAvcPicks (state) {
  if (state.picks['avc-tc-result']) return;
  try {
    const saved = JSON.parse(sessionStorage.getItem('medhub-avc-pathway') || '{}');
    if (saved['avc-tc-result']) Object.assign(state.picks, saved);
  } catch { /* sessão indisponível */ }
}

function emergProtocolNextOptions (topicId, protocolId, picks) {
  const curated = EMERG_NEXT_PROTOCOLS[`${topicId}:${protocolId}`];

  const resolve = entry => {
    if (entry.require === 'avc-lise' && !emergAvcLiseReady(picks || {})) return null;
    if (entry.action === 'nao-sca') {
      return {
        action: 'nao-sca',
        icon: '🩺',
        label: entry.label
      };
    }
    const targetTopicId = entry.topic || topicId;
    const targetTopic = EMERGENCY_TOPICS.find(t => t.id === targetTopicId);
    const target = (targetTopic?.protocols || []).find(p => p.id === entry.id);
    if (!target) return null;
    return {
      topicId: targetTopicId,
      id: target.id,
      icon: target.icon,
      label: entry.label || `Abrir: ${target.name}`
    };
  };

  /*
   * Nunca deduzir o próximo protocolo pela ordem do catálogo. A sequência do
   * array organiza a tela, não representa uma decisão clínica.
   */
  return curated ? curated.map(resolve).filter(Boolean) : [];
}

function emergRememberChestClassification (value) {
  try {
    sessionStorage.setItem('medhub-chest-classification', value);
  } catch { /* sessão indisponível */ }
}

function emergOpenScaBranch (target) {
  if (target === 'nao-sca') {
    emergRememberChestClassification('nao-sca');
    if (typeof showSection === 'function') showSection('novo-atendimento');
    if (typeof novoAtendimentoShowStep === 'function') {
      window.setTimeout(() => novoAtendimentoShowStep('tratamento'), 80);
    }
    return;
  }
  emergRememberChestClassification(target);
  showEmergenciaProtocol(target);
}

function initEmergScaEntryWorkflow (root) {
  if (!root || !root.querySelector('[data-sca-goto]')) return () => {};
  const onClick = event => {
    const btn = event.target.closest('[data-sca-goto]');
    if (!btn || !root.contains(btn)) return;
    emergOpenScaBranch(btn.dataset.scaGoto);
  };
  root.addEventListener('click', onClick);
  /* Sem estado local — reset do protocolo não remove o atalho dos ramos */
  return () => {};
}

function initGuiaEmergencia () {
  if (typeof medhubRegisterVentilacaoEmergProtocol === 'function') {
    medhubRegisterVentilacaoEmergProtocol();
  }

  const grid = document.getElementById('emerg-topic-grid');
  if (!grid) return;

  grid.innerHTML = EMERGENCY_TOPICS.map(topic => `
    <button type="button" class="calc-category-btn" data-emerg-topic="${topic.id}">
      <span class="calc-category-icon">${topic.icon}</span>
      <span class="calc-category-name">${topic.name}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-emerg-topic]').forEach(btn => {
    btn.addEventListener('click', () => showEmergenciaTopic(btn.dataset.emergTopic));
  });
}

function showEmergenciaCategories () {
  const listView = document.getElementById('emerg-categories-view');
  const topicView = document.getElementById('emerg-topic-view');
  if (!listView || !topicView) return;

  currentEmergTopicId = null;
  currentEmergProtocolId = null;
  listView.hidden = false;
  topicView.hidden = true;
}

function showEmergenciaTopic (topicId) {
  const topic = EMERGENCY_TOPICS.find(t => t.id === topicId);
  if (!topic) return;

  currentEmergTopicId = topicId;
  currentEmergProtocolId = null;
  document.getElementById('emerg-categories-view').hidden = true;
  document.getElementById('emerg-topic-view').hidden = false;
  document.getElementById('emerg-topic-title').textContent = `${topic.icon} ${topic.name}`;

  const backBtn = document.getElementById('emerg-topic-back');
  backBtn.textContent = '← Voltar aos protocolos';
  backBtn.onclick = showEmergenciaCategories;

  const contentEl = document.getElementById('emerg-topic-content');
  const protocols = topic.protocols || [];

  if (protocols.length) {
    contentEl.innerHTML = `
      <p class="muted">Escolha o algoritmo que deseja consultar:</p>
      <div class="calc-category-grid">
        ${protocols.map(p => `
          <button type="button" class="calc-category-btn" data-emerg-protocol="${p.id}">
            <span class="calc-category-icon">${p.icon}</span>
            <span class="calc-category-name">${p.name}</span>
          </button>
        `).join('')}
      </div>`;

    contentEl.querySelectorAll('[data-emerg-protocol]').forEach(btn => {
      btn.addEventListener('click', () => showEmergenciaProtocol(btn.dataset.emergProtocol));
    });
    return;
  }

  if (topic.html && topic.html.trim()) {
    contentEl.innerHTML = topic.html;
    initEmergEcgLightbox(contentEl);
    return;
  }

  const expectedProtocols = { 'parada-cardio': 6, 'sca': 4, 'avc': 4, 'sepse': 4, 'trauma': 5, 'via-aerea': 5, 'reacoes-metabolicas': 5, 'obstetricia': 3, 'pediatrica': 3, 'toxicologia': 4, 'pressao-arritmias': 2, 'procedimentos': 3 };
  if (expectedProtocols[topicId]) {
    contentEl.innerHTML = `
      <p class="coming-soon"><strong>Arquivo desatualizado no navegador.</strong> Os protocolos de <em>${topic.name}</em> já existem no projeto, mas o navegador carregou uma versão antiga de <code>emergency-guide.js</code>.</p>
      <ul>
        <li>Feche esta aba e abra de novo: <code>C:\\Users\\User\\Desktop\\meu-app-medico\\app.html</code></li>
        <li>Pressione <strong>Ctrl+F5</strong> (ou abra em aba anônima)</li>
        <li>No menu lateral deve aparecer: <strong>Build 2026.06.08 · AVC</strong></li>
      </ul>
      <p class="emerg-note">Build esperado do guia: <strong>${MEDHUB_EMERG_BUILD}</strong> (arquivo <code>emergency-guide.js</code>)</p>`;
    return;
  }

  contentEl.innerHTML = `
    <p class="coming-soon">Conteúdo em construção — adicione algoritmos em <strong>emergency-guide.js</strong> no array <code>protocols</code> deste tópico.</p>`;
}

const MEDHUB_EMERG_PROGRESS_PREFIX = 'medhub-emerg-progress-v1';

function emergProtocolScope () {
  const patientId = sessionStorage.getItem('medhub-active-paciente-id') || '';
  const patientName = sessionStorage.getItem('medhub-active-paciente') || '';
  const encounter = sessionStorage.getItem('medhub-active-encounter') === '1';
  const identity = patientId || patientName || (encounter ? 'active' : 'no-encounter');
  return identity.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').slice(0, 80);
}

function emergProtocolProgressKey (topicId, protocolId) {
  return `${MEDHUB_EMERG_PROGRESS_PREFIX}:${emergProtocolScope()}:${topicId}:${protocolId}`;
}

function emergReadProtocolProgress (topicId, protocolId) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(emergProtocolProgressKey(topicId, protocolId)) || '{}');
    return {
      checked: saved.checked && typeof saved.checked === 'object' ? saved.checked : {},
      picks: saved.picks && typeof saved.picks === 'object' ? saved.picks : {},
      page: Number.isInteger(saved.page) ? saved.page : 0,
      finished: saved.finished === true
    };
  } catch {
    return { checked: {}, picks: {}, page: 0, finished: false };
  }
}

function emergSaveProtocolProgress (topicId, protocolId, state) {
  try {
    sessionStorage.setItem(emergProtocolProgressKey(topicId, protocolId), JSON.stringify(state));
  } catch { /* sessão sem armazenamento disponível */ }
}

function emergActionKey (text, index) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${index}-${(hash >>> 0).toString(36)}`;
}

/* Pistas da queixa do atendimento para sugerir (nunca decidir) a opção do seletor */
const EMERG_PICKER_QUEIXA_HINTS = {
  'foco-sepse': {
    pulmonar: ['pneumonia', 'tosse', 'dispneia', 'falta de ar', 'expectoracao', 'catarro', 'derrame pleural', 'influenza', 'gripe', 'covid', 'tuberculose'],
    urinario: ['itu', 'infeccao urinaria', 'pielonefrite', 'disuria', 'dor ao urinar', 'cistite', 'polaciuria', 'urina'],
    abdominal: ['abdome', 'abdominal', 'apendicite', 'colecistite', 'diverticulite', 'peritonite', 'colangite', 'diarreia', 'barriga'],
    pele: ['celulite', 'erisipela', 'abscesso', 'ferida', 'lesao de pele', 'furunculo', 'ulcera', 'fasceite', 'fournier', 'perineo', 'escroto'],
    neutropenia: ['neutropenia', 'quimioterapia', 'oncologico', 'leucemia'],
    cateter: ['cateter', 'acesso venoso', 'porto cath', 'dialise', 'flebite'],
    snc: ['meningite', 'encefalite', 'rigidez de nuca', 'cefaleia com febre', 'convulsao com febre']
  }
};

function emergQueixaAtiva () {
  try {
    return sessionStorage.getItem('medhub-active-queixa') || '';
  } catch {
    return '';
  }
}

function emergNormalizeTexto (text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Opção que combina com a queixa ativa, para exibir como sugestão a confirmar */
function emergPickerSuggestion (pickerId, options) {
  const hints = EMERG_PICKER_QUEIXA_HINTS[pickerId];
  const queixa = ` ${emergNormalizeTexto(emergQueixaAtiva())} `;
  if (!hints || queixa.trim().length < 3) return null;

  const encontrada = options.find(option => (hints[option.value] || []).some(hint =>
    queixa.includes(` ${emergNormalizeTexto(hint)} `)
  ));
  return encontrada ? encontrada.value : null;
}

function initEmergProtocolPickers (root, state, persist) {
  const clearAll = [];

  root.querySelectorAll('[data-emerg-picker]').forEach(picker => {
    const pickerId = picker.dataset.emergPicker;
    const options = [...picker.querySelectorAll('[data-picker-value]')].map(node => ({
      value: node.dataset.pickerValue,
      label: node.innerHTML.trim(),
      text: node.textContent.trim()
    }));
    if (!options.length) return;

    picker.classList.add('emerg-picker');
    picker.innerHTML = `
      <div class="emerg-picker-head">
        <div class="emerg-picker-info">
          <strong>${picker.dataset.pickerLabel || 'Escolher opção'}</strong>
          <p class="emerg-picker-hint">${picker.dataset.pickerHint || ''}</p>
          <p class="emerg-picker-summary" aria-live="polite"></p>
        </div>
        <button type="button" class="emerg-picker-toggle" aria-expanded="false"></button>
      </div>
      <div class="emerg-picker-panel" hidden>
        <div class="emerg-picker-grid" role="radiogroup">
          ${options.map(option => `
            <button type="button" class="emerg-picker-option" role="radio" aria-checked="false" data-picker-value="${option.value}">
              ${option.label}
            </button>`).join('')}
        </div>
        <button type="button" class="emerg-picker-clear">Limpar escolha</button>
      </div>`;

    const summary = picker.querySelector('.emerg-picker-summary');
    const toggle = picker.querySelector('.emerg-picker-toggle');
    const panel = picker.querySelector('.emerg-picker-panel');
    const buttons = [...picker.querySelectorAll('.emerg-picker-option')];
    const emptyLabel = picker.dataset.pickerEmpty || 'Nenhuma opção escolhida ainda.';
    const suggested = emergPickerSuggestion(pickerId, options);
    const suggestedText = suggested
      ? options.find(option => option.value === suggested)?.text || ''
      : '';

    function setPanel (open) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open
        ? 'Fechar opções'
        : (state.picks[pickerId] ? 'Trocar escolha' : 'Escolher');
    }

    function applyPick (value) {
      const option = options.find(entry => entry.value === value);
      picker.classList.toggle('is-answered', !!option);
      summary.textContent = option
        ? `${picker.dataset.pickerPrefix || 'Selecionado'}: ${option.text}`
        : (suggestedText ? `Sugestão pela queixa: ${suggestedText} — confirme antes de seguir.` : emptyLabel);

      buttons.forEach(button => {
        const selected = !!option && button.dataset.pickerValue === option.value;
        button.classList.toggle('is-selected', selected);
        button.classList.toggle('is-suggested', !option && button.dataset.pickerValue === suggested);
        button.setAttribute('aria-checked', selected ? 'true' : 'false');
      });

      root.querySelectorAll('[data-foco]').forEach(target => {
        const tags = target.dataset.foco.split(/\s+/);
        target.classList.toggle('is-foco-match', !!option && tags.includes(option.value));
      });
    }

    toggle.addEventListener('click', () => setPanel(panel.hidden));

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        state.picks[pickerId] = button.dataset.pickerValue;
        applyPick(state.picks[pickerId]);
        setPanel(false);
        persist();
      });
    });

    picker.querySelector('.emerg-picker-clear').addEventListener('click', () => {
      delete state.picks[pickerId];
      applyPick(null);
      setPanel(true);
      persist();
    });

    clearAll.push(() => {
      applyPick(null);
      setPanel(false);
    });

    applyPick(state.picks[pickerId]);
    setPanel(false);
  });

  return () => clearAll.forEach(clear => clear());
}

/**
 * Marca blocos de opções (grids explícitos e listas 1ª linha/alternativa).
 * Continuam clicáveis, mas entram como “opções disponíveis”, não como
 * checklist sequencial de condutas do fluxo.
 */
function initEmergOptionGroups (root) {
  const candidates = [...root.querySelectorAll('.emerg-choice-grid, ul, ol')];

  candidates.forEach((container, index) => {
    const children = [...container.children].filter(node =>
      node.matches?.('.emerg-flow-step, li')
    );
    if (children.length < 2) return;

    const isChoiceGrid = container.classList.contains('emerg-choice-grid');
    const optionPattern = /^(1ª|1a|primeira|2ª|2a|segunda)\s+linha\b|^alternativa\b|^al[eé]rgic|^refrat|^opç[aã]o\b/i;
    const optionLike = children.filter(node =>
      optionPattern.test(node.textContent.replace(/\s+/g, ' ').trim())
    );
    if (!isChoiceGrid && optionLike.length < 2) return;

    container.classList.add('emerg-option-group');
    container.setAttribute('role', 'group');
    container.setAttribute('aria-label', 'Opções disponíveis desta etapa');
    children.forEach(node => {
      node.dataset.emergOption = `${index}`;
      node.classList.add('emerg-option-choice');
    });

    if (container.previousElementSibling?.classList.contains('emerg-option-hint')) return;
    const hint = document.createElement('p');
    hint.className = 'emerg-option-hint';
    hint.textContent = 'Opções desta etapa — marque o que está disponível ou foi realizado. Nada é escolhido automaticamente.';
    container.before(hint);
  });
}

function emergBindOptionToggle (action, key, state, topicId, protocolId, onChange) {
  action.dataset.emergAction = key;
  action.classList.add('emerg-action');
  if (action.dataset.emergOption != null) action.classList.add('emerg-option-choice');
  action.setAttribute('role', 'checkbox');
  action.setAttribute('tabindex', '0');

  const marker = document.createElement('span');
  marker.className = 'emerg-action-marker';
  marker.setAttribute('aria-hidden', 'true');
  action.prepend(marker);

  const applyChecked = checked => {
    action.classList.toggle('is-checked', checked);
    action.setAttribute('aria-checked', checked ? 'true' : 'false');
    marker.textContent = checked ? '✓' : '';
  };
  applyChecked(state.checked[key] === true);

  const toggle = event => {
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    const closestAction = event.target.closest?.('[data-emerg-action]');
    if (closestAction && closestAction !== action) return;
    if (event.type === 'keydown') event.preventDefault();
    const checked = action.getAttribute('aria-checked') !== 'true';
    state.checked[key] = checked;
    state.finished = false;
    applyChecked(checked);
    onChange();
    emergSaveProtocolProgress(topicId, protocolId, state);
  };
  action.addEventListener('click', toggle);
  action.addEventListener('keydown', toggle);

  return () => applyChecked(false);
}

const EMERG_STEMI_ABSOLUTE_CONTRAINDICATIONS = [
  'Hemorragia intracraniana prévia, em qualquer momento',
  'Lesão vascular cerebral estrutural conhecida (ex.: MAV)',
  'Neoplasia intracraniana maligna conhecida',
  'AVC isquêmico nos últimos 3 meses (exceto AVC isquêmico agudo dentro da janela específica)',
  'Suspeita de dissecção aguda de aorta',
  'Sangramento ativo ou diátese hemorrágica (exceto menstruação)',
  'Trauma craniano ou facial fechado significativo nos últimos 3 meses',
  'Cirurgia intracraniana ou intraespinal nos últimos 2 meses',
  'PA >180/110 mmHg persistente, sem resposta ao tratamento de emergência'
];

function emergStemiPatientAge () {
  try {
    const draft = JSON.parse(sessionStorage.getItem('medhub-new-encounter-draft') || 'null');
    const age = parseInt(String(draft?.idade || '').replace(/\D/g, ''), 10);
    return Number.isFinite(age) ? age : null;
  } catch {
    return null;
  }
}

function emergStemiP2y12Dose (drug, strategy, age) {
  if (strategy === 'lysis') {
    return {
      title: 'Clopidogrel — fibrinólise',
      dose: age !== null && age >= 75
        ? '75 mg VO agora, sem dose de ataque; depois 75 mg VO 1×/dia.'
        : '300 mg VO de ataque; depois 75 mg VO 1×/dia.',
      prep: 'Comprimidos por via oral — não diluir.',
      warning: 'Na fibrinólise, clopidogrel é o P2Y12 indicado. Não substituir por ticagrelor ou prasugrel no momento da lise.'
    };
  }

  const options = {
    clopidogrel: {
      title: 'Clopidogrel — ICP primária',
      dose: '600 mg VO de ataque; depois 75 mg VO 1×/dia.',
      prep: 'Comprimidos por via oral — não diluir.',
      warning: 'Alternativa quando ticagrelor/prasugrel não estão disponíveis ou são contraindicados.'
    },
    ticagrelor: {
      title: 'Ticagrelor — ICP primária',
      dose: '180 mg VO de ataque; depois 90 mg VO a cada 12 h.',
      prep: 'Comprimidos por via oral — não diluir.',
      warning: 'Evitar em sangramento ativo ou antecedente de hemorragia intracraniana; pode causar dispneia e bradicardia.'
    },
    prasugrel: {
      title: 'Prasugrel — ICP primária',
      dose: '60 mg VO de ataque; manutenção usual 10 mg VO 1×/dia.',
      prep: 'Comprimidos por via oral — não diluir.',
      warning: 'Somente com anatomia coronariana conhecida e ICP definida. Contraindicado após AVC/AIT; em ≥75 anos geralmente evitar; se peso <60 kg, manutenção 5 mg/dia.'
    }
  };
  return options[drug];
}

function emergStemiFibrinolyticDose (drug, weight, age) {
  if (drug === 'streptokinase') {
    return {
      title: 'Estreptoquinase',
      dose: '1.500.000 UI EV em 60 minutos.',
      prep: 'Reconstituir sem agitar e diluir em 100 mL de SF 0,9% ou SG 5%; infundir em bomba.',
      warning: 'Não reutilizar se exposição prévia recente ou alergia. Preferir fibrinolítico fibrinoespecífico quando disponível.'
    };
  }
  if (drug === 'reteplase') {
    return {
      title: 'Reteplase',
      dose: '10 U EV em 2 minutos; repetir 10 U EV após 30 minutos.',
      prep: 'Reconstituir cada frasco de 10 U com o diluente do fabricante (volume final usual 10 mL). Não misturar com heparina na mesma via.',
      warning: 'Administrar em dois bolus; confirmar permeabilidade da via antes de cada dose.'
    };
  }
  if (!Number.isFinite(weight) || weight < 30 || weight > 250) return null;

  if (drug === 'tenecteplase') {
    let fullDose;
    if (weight < 60) fullDose = 30;
    else if (weight < 70) fullDose = 35;
    else if (weight < 80) fullDose = 40;
    else if (weight < 90) fullDose = 45;
    else fullDose = 50;
    const dose = age !== null && age >= 75 ? fullDose / 2 : fullDose;
    return {
      title: 'Tenecteplase',
      dose: `${dose} mg (${dose / 5} mL) EV em bolus único de 5–10 segundos.`,
      prep: 'Reconstituir com o diluente do kit para concentração final de 5 mg/mL; aspirar o volume calculado. Não usar solução glicosada na mesma via.',
      warning: age !== null && age >= 75
        ? `Paciente ≥75 anos: aplicada meia dose (dose integral pelo peso seria ${fullDose} mg). Confirmar protocolo institucional.`
        : 'Dose definida pela faixa de peso. Associar antitrombóticos conforme protocolo.'
    };
  }

  if (drug === 'alteplase') {
    const second = Math.min(50, 0.75 * weight);
    const third = Math.min(35, 0.5 * weight);
    const total = 15 + second + third;
    return {
      title: 'Alteplase — esquema acelerado',
      dose: `15 mg EV em bolus; depois ${second.toFixed(1)} mg em 30 min; depois ${third.toFixed(1)} mg em 60 min. Total: ${total.toFixed(1)} mg.`,
      prep: 'Reconstituir para 1 mg/mL. Separar 15 mL para o bolus e programar os volumes restantes em bomba; dose total máxima 100 mg.',
      warning: weight >= 67
        ? 'Para peso ≥67 kg: esquema máximo 15 + 50 + 35 mg.'
        : 'Dose das infusões ajustada ao peso informado.'
    };
  }
  return null;
}

function initEmergStemiWorkflow (root, state, persist) {
  if (!root?.querySelector('[data-stemi-open]')) return () => {};
  const age = emergStemiPatientAge();
  const triggers = [...root.querySelectorAll('[data-stemi-open]')];
  const panels = [...root.querySelectorAll('[data-stemi-panel]')];

  const closePanels = except => {
    panels.forEach(panel => {
      if (panel !== except) panel.hidden = true;
    });
  };

  const resultCard = result => `
    <div class="emerg-stemi-dose" role="status" aria-live="polite">
      <strong>${result.title}</strong>
      <p class="emerg-stemi-dose-main">${result.dose}</p>
      <p><strong>Preparo:</strong> ${result.prep}</p>
      <p class="emerg-stemi-warning">${result.warning}</p>
    </div>`;

  function renderContra (panel) {
    const status = state.picks['stemi-contra'] || '';
    panel.innerHTML = `
      <div class="emerg-stemi-panel-head">
        <strong>Confirmar elegibilidade para fibrinólise</strong>
        <button type="button" data-stemi-close aria-label="Fechar">×</button>
      </div>
      <p>Indicação usual: sintomas há <strong>menos de 12 horas</strong>. Revise a lista; se qualquer item estiver presente, <strong>não fibrinolise</strong> e priorize transferência para ICP.</p>
      <ul class="emerg-stemi-contra-list">
        ${EMERG_STEMI_ABSOLUTE_CONTRAINDICATIONS.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <div class="emerg-stemi-confirm-actions">
        <button type="button" class="emerg-stemi-safe" data-stemi-contra="clear">✓ Sintomas &lt;12 h e nenhuma contraindicação</button>
        <button type="button" class="emerg-stemi-block" data-stemi-contra="present">Há contraindicação — não fibrinolisar</button>
      </div>
      <p class="emerg-stemi-inline-status ${status ? `is-${status}` : ''}" aria-live="polite">
        ${status === 'clear' ? 'Fibrinólise liberada para escolha da droga.' : ''}
        ${status === 'present' ? 'Fibrinólise bloqueada. Acione transferência para ICP.' : ''}
      </p>`;
  }

  function renderP2y12 (panel, strategy) {
    const drugs = strategy === 'lysis'
      ? [{ id: 'clopidogrel', label: 'Clopidogrel', note: age !== null && age >= 75 ? 'Sem ataque (≥75 anos)' : 'Ataque 300 mg' }]
      : [
          { id: 'clopidogrel', label: 'Clopidogrel', note: 'Ataque 600 mg' },
          { id: 'ticagrelor', label: 'Ticagrelor', note: 'Ataque 180 mg' },
          { id: 'prasugrel', label: 'Prasugrel', note: 'Ataque 60 mg' }
        ];
    panel.innerHTML = `
      <div class="emerg-stemi-panel-head">
        <strong>Escolha o P2Y12 disponível</strong>
        <button type="button" data-stemi-close aria-label="Fechar">×</button>
      </div>
      ${age !== null ? `<p class="emerg-stemi-patient">Idade considerada: <strong>${age} anos</strong></p>` : ''}
      <div class="emerg-stemi-drug-grid">
        ${drugs.map(drug => `
          <button type="button" data-stemi-p2="${drug.id}" data-stemi-strategy="${strategy}">
            <strong>${drug.label}</strong><span>${drug.note}</span>
          </button>`).join('')}
      </div>
      <div data-stemi-result></div>`;
  }

  function renderFibrinolytic (panel) {
    const weight = Number(state.picks['stemi-weight']) || '';
    panel.innerHTML = `
      <div class="emerg-stemi-panel-head">
        <strong>Escolha o fibrinolítico disponível</strong>
        <button type="button" data-stemi-close aria-label="Fechar">×</button>
      </div>
      <label class="emerg-stemi-weight">
        Peso para cálculo automático (kg)
        <input type="number" min="30" max="250" step="0.1" inputmode="decimal" data-stemi-weight value="${weight}" placeholder="Ex.: 70">
      </label>
      ${age !== null ? `<p class="emerg-stemi-patient">Idade considerada: <strong>${age} anos</strong>${age >= 75 ? ' — meia dose de tenecteplase' : ''}</p>` : ''}
      <div class="emerg-stemi-drug-grid">
        <button type="button" data-stemi-fibrinolytic="tenecteplase"><strong>Tenecteplase</strong><span>Bolus único · por peso</span></button>
        <button type="button" data-stemi-fibrinolytic="alteplase"><strong>Alteplase</strong><span>Infusão acelerada · por peso</span></button>
        <button type="button" data-stemi-fibrinolytic="reteplase"><strong>Reteplase</strong><span>2 bolus · dose fixa</span></button>
        <button type="button" data-stemi-fibrinolytic="streptokinase"><strong>Estreptoquinase</strong><span>Infusão · dose fixa</span></button>
      </div>
      <div data-stemi-result></div>`;
  }

  /* Cores do fluxo: verde feito · amarelo aguardando · vermelho impedido */
  function refreshContraState () {
    const status = state.picks['stemi-contra'];
    const clear = status === 'clear';
    const contraTrigger = root.querySelector('[data-stemi-open="contra"]');
    contraTrigger?.classList.toggle('is-done', clear);
    contraTrigger?.classList.toggle('is-blocked', status === 'present');

    const fibrinolyticTrigger = root.querySelector('[data-stemi-open="fibrinolytic"]');
    fibrinolyticTrigger?.setAttribute('aria-disabled', clear ? 'false' : 'true');
    fibrinolyticTrigger?.classList.toggle('is-locked', !clear);
    fibrinolyticTrigger?.classList.toggle('is-done', clear && !!state.picks['stemi-fibrinolytic']);

    ['pci', 'lysis'].forEach(strategy => {
      root.querySelector(`[data-stemi-open="p2y12-${strategy}"]`)
        ?.classList.toggle('is-done', !!state.picks[`stemi-p2-${strategy}`]);
    });
  }

  function markChosen (panel, selector, value) {
    panel.querySelectorAll(selector).forEach(button => {
      button.classList.toggle('is-chosen', button.dataset[value.attr] === value.chosen);
    });
  }

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.stemiOpen;
      if (id === 'fibrinolytic' && state.picks['stemi-contra'] !== 'clear') {
        const contraPanel = root.querySelector('[data-stemi-panel="contra"]');
        renderContra(contraPanel);
        closePanels(contraPanel);
        contraPanel.hidden = false;
        contraPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      const panel = root.querySelector(`[data-stemi-panel="${id}"]`);
      if (!panel) return;
      if (id === 'contra') renderContra(panel);
      if (id === 'p2y12-pci' || id === 'p2y12-lysis') {
        const strategy = id === 'p2y12-pci' ? 'pci' : 'lysis';
        renderP2y12(panel, strategy);
        markChosen(panel, '[data-stemi-p2]', {
          attr: 'stemiP2',
          chosen: state.picks[`stemi-p2-${strategy}`]
        });
      }
      if (id === 'fibrinolytic') {
        renderFibrinolytic(panel);
        markChosen(panel, '[data-stemi-fibrinolytic]', {
          attr: 'stemiFibrinolytic',
          chosen: state.picks['stemi-fibrinolytic']
        });
      }
      closePanels(panel);
      panel.hidden = false;
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  root.addEventListener('click', event => {
    const close = event.target.closest('[data-stemi-close]');
    if (close) {
      close.closest('[data-stemi-panel]').hidden = true;
      return;
    }

    const contra = event.target.closest('[data-stemi-contra]');
    if (contra) {
      state.picks['stemi-contra'] = contra.dataset.stemiContra;
      persist();
      renderContra(contra.closest('[data-stemi-panel]'));
      refreshContraState();
      return;
    }

    const p2 = event.target.closest('[data-stemi-p2]');
    if (p2) {
      const result = emergStemiP2y12Dose(p2.dataset.stemiP2, p2.dataset.stemiStrategy, age);
      state.picks[`stemi-p2-${p2.dataset.stemiStrategy}`] = p2.dataset.stemiP2;
      state.picks[`stemi-dose-p2-${p2.dataset.stemiStrategy}`] = `${result.title}: ${result.dose}`;
      persist();
      const p2Panel = p2.closest('[data-stemi-panel]');
      p2Panel.querySelector('[data-stemi-result]').innerHTML = resultCard(result);
      markChosen(p2Panel, '[data-stemi-p2]', { attr: 'stemiP2', chosen: p2.dataset.stemiP2 });
      refreshContraState();
      return;
    }

    const fibrinolytic = event.target.closest('[data-stemi-fibrinolytic]');
    if (fibrinolytic) {
      const panel = fibrinolytic.closest('[data-stemi-panel]');
      const input = panel.querySelector('[data-stemi-weight]');
      const weight = Number(input.value);
      const result = emergStemiFibrinolyticDose(fibrinolytic.dataset.stemiFibrinolytic, weight, age);
      if (!result) {
        input.setCustomValidity('Informe o peso entre 30 e 250 kg para calcular esta dose.');
        input.reportValidity();
        input.focus();
        return;
      }
      input.setCustomValidity('');
      state.picks['stemi-weight'] = weight || '';
      state.picks['stemi-fibrinolytic'] = fibrinolytic.dataset.stemiFibrinolytic;
      state.picks['stemi-dose-fibrinolytic'] = `${result.title}: ${result.dose}`;
      persist();
      panel.querySelector('[data-stemi-result]').innerHTML = resultCard(result);
      markChosen(panel, '[data-stemi-fibrinolytic]', {
        attr: 'stemiFibrinolytic',
        chosen: fibrinolytic.dataset.stemiFibrinolytic
      });
      refreshContraState();
    }
  });

  refreshContraState();
  return () => {
    Object.keys(state.picks)
      .filter(key => key.startsWith('stemi-'))
      .forEach(key => delete state.picks[key]);
    panels.forEach(panel => {
      panel.hidden = true;
      panel.innerHTML = '';
    });
    triggers.forEach(trigger => trigger.classList.remove('is-done', 'is-blocked'));
    refreshContraState();
  };
}

const EMERG_AVC_ABS = [
  'TC: hemorragia intracraniana ou sangramento ativo',
  'AVC isquêmico nos últimos 3 meses',
  'Trauma craniano grave ou AVC hemorrágico prévio',
  'Neoplasia intracraniana ou MAV conhecida',
  'Cirurgia intracraniana / espinhal recente',
  'PA > 185/110 mmHg refratária ao tratamento',
  'Plaquetas < 100 000/mm³ · INR > 1,7 · TP > 15 s (varfarina)',
  'Uso de DOAC com efeito anticoagulante relevante (protocolo local)',
  'Glicemia < 50 ou > 400 mg/dL',
  'Infarto multilobar (> 1/3 território ACM na TC)',
  'Dissecção aórtica · endocardite · plaquetopenia / coagulopatia grave'
];

const EMERG_AVC_REL = [
  'AVC leve com recuperação rápida (TIA) — não indicar lise de rotina',
  'Gravidez · cirurgia maior recente · sangramento GI/urinário < 21 dias',
  'IAM recente · punção arterial não compressível < 7 dias',
  'Convulsão no início se o déficit persiste'
];

const EMERG_AVC_REL_EXTENDED = [
  'Idade > 80 anos',
  'Anticoagulação oral (independente do INR)',
  'NIHSS > 25',
  'História prévia de AVC + diabetes mellitus'
];

const EMERG_AVC_TC_OPTIONS = [
  {
    id: 'sem-sangramento',
    label: 'TC sem sangramento',
    note: 'Pode avaliar trombólise se demais critérios ok',
    safe: true
  },
  {
    id: 'hemorragia',
    label: 'Hemorragia intracraniana',
    note: 'ABS — não trombolisar',
    safe: false
  },
  {
    id: 'incerto',
    label: 'Achado incerto / repetir',
    note: 'Repetir TC/RM antes de decidir',
    safe: false
  }
];

function initEmergAvcTromboliseWorkflow (root, state, persist, protocolId) {
  if (!root?.querySelector('[data-avc-panel]')) return () => {};

  emergHydrateAvcPicks(state);

  const panels = [...root.querySelectorAll('[data-avc-panel]')];
  const tcGate = root.querySelector('[data-avc-gate="tc"]');
  const nihssGate = root.querySelector('[data-avc-gate="nihss"]');
  const gates = root.querySelector('.emerg-avc-gates');
  let gatesExpanded = protocolId !== 'trombolise' || !state.picks['avc-tc-result'];

  function markChosen (panel, selector, value) {
    panel.querySelectorAll(selector).forEach(button => {
      button.classList.toggle('is-chosen', button.dataset[value.attr] === value.chosen);
    });
  }

  function renderTcResult () {
    const panel = root.querySelector('[data-avc-panel="tc-result"]');
    if (!panel) return;
    const current = state.picks['avc-tc-result'] || '';
    panel.innerHTML = `
      <div class="emerg-stemi-drug-grid">
        ${EMERG_AVC_TC_OPTIONS.map(option => `
          <button type="button" data-avc-tc="${option.id}" class="${option.safe ? 'emerg-stemi-safe' : 'emerg-stemi-block'}">
            <strong>${option.label}</strong><span>${option.note}</span>
          </button>`).join('')}
      </div>
      <p class="emerg-stemi-inline-status ${current ? `is-${current === 'sem-sangramento' ? 'clear' : 'present'}` : ''}" aria-live="polite">
        ${current === 'sem-sangramento'
          ? 'TC sem sangramento — pode seguir para dose/ABS. NIHSS opcional.'
          : ''}
        ${current === 'hemorragia'
          ? 'Hemorragia na TC — trombólise contraindicada. Acionar neurocirurgia/neurologia.'
          : ''}
        ${current === 'incerto'
          ? 'Imagem incerta — repetir TC/RM antes de infundir alteplase.'
          : ''}
      </p>`;
    markChosen(panel, '[data-avc-tc]', { attr: 'avcTc', chosen: current });
  }

  function nihssCta (html) {
    if (protocolId === 'trombolise') return html;
    return `${html}
      <p><button type="button" class="emerg-avc-open-lise" data-avc-goto="trombolise">Abrir trombólise / dose</button></p>
      <p class="muted">Dose de alteplase na 1ª tela — TC e ABS ainda obrigatórios antes de infundir.</p>`;
  }

  function renderNihss () {
    const panel = root.querySelector('[data-avc-panel="nihss"]');
    if (!panel) return;
    const tc = state.picks['avc-tc-result'] || '';
    const tcNote = tc === 'sem-sangramento'
      ? ''
      : `<p class="emerg-avc-locked">TC ainda não confirmada como sem sangramento — pode pontuar, mas <strong>não infunda</strong> alteplase sem TC ok.</p>`;

    const savedTotal = state.picks['avc-nihss-total'];
    const savedHtml = state.picks['avc-nihss-result-html'] || '';
    panel.innerHTML = `
      ${tcNote}
      <form class="calc-form emerg-avc-nihss-form" data-avc-nihss-form>
        ${typeof NIHSS_FORM_HTML !== 'undefined'
          ? NIHSS_FORM_HTML
          : '<p class="muted">Recarregue a página para carregar a calculadora NIHSS.</p>'}
        <button type="submit">Calcular NIHSS e ver conduta</button>
      </form>
      <div class="calc-result emerg-avc-nihss-result" ${savedHtml ? '' : 'hidden'}>${nihssCta(savedHtml)}</div>
      ${savedTotal !== undefined && savedTotal !== ''
        ? `<p class="emerg-stemi-inline-status is-clear" aria-live="polite">NIHSS registrado: <strong>${savedTotal}/42</strong></p>`
        : ''}`;
  }

  function renderAvcDose () {
    const out = root.querySelector('[data-avc-dose-out]');
    const input = root.querySelector('[data-avc-weight]');
    if (!out || !input) return;
    const weight = Number(state.picks['avc-weight'] || input.value);
    if (Number.isFinite(weight) && weight >= 30 && weight <= 200) {
      input.value = String(weight);
    }
    if (!Number.isFinite(weight) || weight < 30 || weight > 200) {
      out.hidden = true;
      out.innerHTML = '';
      return;
    }
    const total = Math.min(90, Math.round(weight * 0.9 * 10) / 10);
    const bolus = Math.round(total * 0.1 * 10) / 10;
    const infusion = Math.round((total - bolus) * 10) / 10;
    const fmt = n => String(n).replace('.', ',');
    out.hidden = false;
    out.innerHTML = `
      <strong>Alteplase — ${fmt(weight)} kg</strong>
      <p class="emerg-stemi-dose-main"><strong>${fmt(total)} mg</strong> total (máx. 90) · bolus <strong>${fmt(bolus)} mg</strong> · infusão <strong>${fmt(infusion)} mg</strong> em 60 min</p>
      <p>Reconstituir 1 mg/mL. Bolus EV em 1 min; restante em bomba. PA &lt; 185/110 antes de iniciar.</p>`;
  }

  function refreshAvcState () {
    const tc = state.picks['avc-tc-result'] || '';
    tcGate?.classList.toggle('is-done', tc === 'sem-sangramento');
    tcGate?.classList.toggle('is-blocked', tc === 'hemorragia' || tc === 'incerto');
    nihssGate?.classList.toggle('is-locked', false);
    nihssGate?.classList.toggle('is-done', state.picks['avc-nihss-total'] !== undefined && state.picks['avc-nihss-total'] !== '');
    const contraTrigger = root.querySelector('[data-avc-open="contra"]');
    const contra = state.picks['avc-contra'] || '';
    contraTrigger?.classList.toggle('is-done', contra === 'clear');
    contraTrigger?.classList.toggle('is-blocked', contra === 'abs');
    syncRecap();
  }

  function syncRecap () {
    if (!gates || protocolId !== 'trombolise') return;
    const canRecap = !!state.picks['avc-tc-result'] && !gatesExpanded;
    gates.classList.toggle('is-recap', canRecap);
    let recap = gates.querySelector('[data-avc-recap]');
    if (!canRecap) {
      recap?.remove();
      return;
    }
    const nihss = state.picks['avc-nihss-total'];
    const html = `<strong>Já definido na admissão:</strong> ${state.picks['avc-tc-label'] || state.picks['avc-tc-result']}${nihss ? ` · NIHSS ${nihss}/42` : ''} <button type="button" data-avc-expand-gates>Alterar TC ou NIHSS</button>`;
    if (!recap) {
      recap = document.createElement('p');
      recap.className = 'emerg-avc-recap';
      recap.dataset.avcRecap = '1';
      gates.prepend(recap);
    }
    recap.innerHTML = html;
  }

  function renderContra () {
    const panel = root.querySelector('[data-avc-panel="contra"]');
    if (!panel) return;
    const status = state.picks['avc-contra'] || '';
    const nihss = Number(state.picks['avc-nihss-total']);
    const nihssNote = Number.isFinite(nihss)
      ? `<p>NIHSS desta admissão: <strong>${nihss}/42</strong>${nihss > 25 ? ' — exclusão relativa extra na janela 3–4 h 30.' : ''}.</p>`
      : '';
    panel.innerHTML = `
      <div class="emerg-stemi-panel-head">
        <strong>Contraindicações da trombólise IV</strong>
        <button type="button" data-avc-close aria-label="Fechar">×</button>
      </div>
      ${nihssNote}
      <p><strong>Absolutas (ABS)</strong> — qualquer item presente impede alteplase.</p>
      <ul class="emerg-stemi-contra-list">
        ${EMERG_AVC_ABS.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <p><strong>Relativas (REL)</strong> — individualizar; não são bloqueio automático.</p>
      <ul class="emerg-stemi-contra-list emerg-avc-rel-list">
        ${EMERG_AVC_REL.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <p><strong>Exclusões extras só na janela 3 – 4 h 30</strong></p>
      <ul class="emerg-stemi-contra-list emerg-avc-rel-list">
        ${EMERG_AVC_REL_EXTENDED.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <div class="emerg-stemi-confirm-actions">
        <button type="button" class="emerg-stemi-safe" data-avc-contra="clear">✓ Sem ABS — pode avaliar a dose</button>
        <button type="button" class="emerg-stemi-block" data-avc-contra="abs">Há ABS — não trombolisar</button>
        <button type="button" data-avc-contra="rel">Só REL — decidir com neurologia</button>
      </div>
      <p class="emerg-stemi-inline-status ${status ? `is-${status === 'abs' ? 'present' : 'clear'}` : ''}" aria-live="polite">
        ${status === 'clear' ? 'Sem contraindicação absoluta. Siga para a dose se a janela e a TC permitirem.' : ''}
        ${status === 'abs' ? 'Trombólise contraindicada. Não infundir alteplase. Avaliar trombectomia se LVO.' : ''}
        ${status === 'rel' ? 'Há contraindicação relativa — individualizar; não avançar a dose automaticamente.' : ''}
      </p>`;
  }

  function persistAvc () {
    emergWriteAvcPathway(state.picks);
    persist();
  }

  root.addEventListener('click', event => {
    const expand = event.target.closest('[data-avc-expand-gates]');
    if (expand) {
      gatesExpanded = true;
      refreshAvcState();
      return;
    }
    const openContra = event.target.closest('[data-avc-open="contra"]');
    if (openContra) {
      renderContra();
      const panel = root.querySelector('[data-avc-panel="contra"]');
      if (panel) {
        panel.hidden = false;
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }
    const closePanel = event.target.closest('[data-avc-close]');
    if (closePanel) {
      closePanel.closest('[data-avc-panel]').hidden = true;
      return;
    }
    const contraPick = event.target.closest('[data-avc-contra]');
    if (contraPick) {
      state.picks['avc-contra'] = contraPick.dataset.avcContra;
      persistAvc();
      renderContra();
      refreshAvcState();
      return;
    }
    const gotoLise = event.target.closest('[data-avc-goto="trombolise"]');
    if (gotoLise) {
      persistAvc();
      showEmergenciaProtocol('trombolise');
      return;
    }

    const calcDose = event.target.closest('[data-avc-calc-dose]');
    if (calcDose) {
      const input = root.querySelector('[data-avc-weight]');
      const weight = Number(input?.value);
      if (!Number.isFinite(weight) || weight < 30 || weight > 200) {
        const out = root.querySelector('[data-avc-dose-out]');
        if (out) {
          out.hidden = false;
          out.innerHTML = '<strong>Informe o peso</strong><p class="emerg-stemi-dose-main">Use um valor entre 30 e 200 kg.</p>';
        }
        return;
      }
      state.picks['avc-weight'] = String(weight);
      persistAvc();
      renderAvcDose();
      return;
    }

    const tcBtn = event.target.closest('[data-avc-tc]');
    if (!tcBtn) return;
    const value = tcBtn.dataset.avcTc;
    const option = EMERG_AVC_TC_OPTIONS.find(entry => entry.id === value);
    state.picks['avc-tc-result'] = value;
    state.picks['avc-tc-label'] = option ? option.label : value;
    persistAvc();
    renderTcResult();
    renderNihss();
    refreshAvcState();
  });

  root.addEventListener('input', event => {
    const weightInput = event.target.closest('[data-avc-weight]');
    if (!weightInput || !root.contains(weightInput)) return;
    state.picks['avc-weight'] = weightInput.value;
  });

  root.addEventListener('submit', event => {
    const form = event.target.closest('[data-avc-nihss-form]');
    if (!form) return;
    event.preventDefault();
    if (typeof calculateNihssResult !== 'function') return;

    const formLookup = {};
    form.querySelectorAll('[name]').forEach(el => {
      formLookup[el.name] = el;
    });
    const html = calculateNihssResult(formLookup);
    const totalMatch = html.match(/NIHSS total:<\/strong>\s*(\d+)\/42/i);
    state.picks['avc-nihss-total'] = totalMatch ? totalMatch[1] : '';
    state.picks['avc-nihss-result-html'] = html;
    persistAvc();

    const resultEl = form.closest('[data-avc-panel]')?.querySelector('.emerg-avc-nihss-result');
    if (resultEl) {
      resultEl.innerHTML = nihssCta(html);
      resultEl.hidden = false;
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    refreshAvcState();
  });

  renderTcResult();
  renderNihss();
  renderAvcDose();
  refreshAvcState();

  return () => {
    Object.keys(state.picks)
      .filter(key => key.startsWith('avc-'))
      .forEach(key => delete state.picks[key]);
    try { sessionStorage.removeItem('medhub-avc-pathway'); } catch { /* ignore */ }
    panels.forEach(panel => { panel.innerHTML = ''; });
    renderTcResult();
    renderNihss();
    renderAvcDose();
    refreshAvcState();
  };
}

/* Fechamento do protocolo: o que precisa estar confirmado antes de documentar */
const EMERG_CLOSING_CONFIRMATIONS_SCA = [
  { id: 'medicacao', label: 'Medicações administradas', hint: 'Antiagregante, anticoagulante e sintomáticos conforme escolhido' },
  { id: 'hemodinamica', label: 'Hemodinâmica acionada', hint: 'Cateterismo/ICP comunicado, com horário registrado' },
  { id: 'transferencia', label: 'Transferência acionada', hint: 'Unidade de destino, transporte e vaga confirmados' },
  { id: 'reavaliacao', label: 'Monitorização e reavaliação definidas', hint: 'Monitor, exames seriados e horário da reavaliação' }
];

const EMERG_CLOSING_CONFIRMATIONS_AVC = [
  { id: 'codigo-avc', label: 'Código AVC acionado', hint: 'Neurologia/radiologia avisados e TC priorizada' },
  { id: 'destino-avc', label: 'Destino definido', hint: 'UTI, unidade de AVC ou transferência se o serviço não trombolisa' },
  { id: 'neurochecks', label: 'Neurochecks definidos', hint: 'Reavaliação neurológica e horário registrados' }
];

const EMERG_CLOSING_CONFIRMATIONS_AVC_LISE = [
  { id: 'alteplase', label: 'Alteplase decidida', hint: 'Infusão iniciada ou lise formalmente não indicada' },
  { id: 'destino-avc', label: 'Internação UTI / unidade AVC', hint: 'Destino e horário de transferência interna' },
  { id: 'neurochecks', label: 'Neurochecks na infusão', hint: 'q 15 min durante a lise; depois conforme protocolo' }
];

const EMERG_CLOSING_CONFIRMATIONS_DEFAULT = [
  { id: 'medicacao', label: 'Medicações administradas', hint: 'Doses e horários conforme o protocolo' },
  { id: 'transferencia', label: 'Destino definido', hint: 'Internação, observação ou transferência confirmadas' },
  { id: 'reavaliacao', label: 'Reavaliação definida', hint: 'Monitorização e horário da próxima avaliação' }
];

function emergClosingConfirmations (topicId, protocolId) {
  if (topicId === 'sca') return EMERG_CLOSING_CONFIRMATIONS_SCA;
  if (topicId === 'avc' && protocolId === 'trombolise') return EMERG_CLOSING_CONFIRMATIONS_AVC_LISE;
  if (topicId === 'avc') return EMERG_CLOSING_CONFIRMATIONS_AVC;
  return EMERG_CLOSING_CONFIRMATIONS_DEFAULT;
}

function emergConfirmProtocolFinish (protocolName) {
  let patientName = '';
  try {
    const draft = JSON.parse(sessionStorage.getItem('medhub-new-encounter-draft') || 'null');
    patientName = String(draft?.nome || '').trim();
  } catch { /* atendimento sem rascunho */ }

  const patient = patientName ? ` do paciente ${patientName}` : ' deste paciente';
  return window.confirm(
    `Tem certeza que quer finalizar o atendimento${patient} e o protocolo ${protocolName}?\n\n` +
    'O atendimento deixará de aparecer como “em andamento” e será salvo em Atendimentos realizados.'
  );
}

function emergPersistFinishedProtocol (protocol, html, extra) {
  const context = emergSummaryContext();
  const textHolder = document.createElement('div');
  textHolder.innerHTML = html || '';
  const summaryText = (textHolder.innerText || textHolder.textContent || '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (typeof consultasRegisterEmergencyProtocol !== 'function') {
    return Promise.resolve(null);
  }

  return consultasRegisterEmergencyProtocol({
    sourceId: `emergency:${protocol.id}:${context.startedIso || context.patientNameRaw || Date.now()}`,
    protocolo: protocol.name,
    pacienteId: context.patientIdRaw,
    pacienteNome: context.patientNameRaw || 'Paciente não informado',
    data: context.startedAt,
    queixa: context.complaintRaw,
    medico: context.doctorRaw,
    crm: context.crmRaw,
    reperfusao: extra?.reperfusao || '',
    summaryHtml: html || '',
    summaryText: summaryText || protocol.name,
    notas: extra?.notas || 'Atendimento finalizado automaticamente pelo Guia de emergência.'
  });
}

function emergEndActiveEncounter () {
  if (typeof novoAtendimentoFinishEncounter === 'function') {
    novoAtendimentoFinishEncounter();
  } else if (typeof novoAtendimentoClear === 'function') {
    novoAtendimentoClear();
  } else {
    sessionStorage.removeItem('medhub-new-encounter-draft');
    if (typeof clinicalEndEncounter === 'function') {
      clinicalEndEncounter();
    } else {
      [
        'medhub-active-encounter',
        'medhub-active-paciente-id',
        'medhub-active-paciente',
        'medhub-active-queixa',
        'medhub-active-idade'
      ].forEach(key => sessionStorage.removeItem(key));
    }
  }
  if (typeof novoAtendimentoRenderResume === 'function') novoAtendimentoRenderResume();
}

function emergSummaryEscape (value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function emergSummaryContext () {
  let draft = null;
  try {
    draft = JSON.parse(sessionStorage.getItem('medhub-new-encounter-draft') || 'null');
  } catch { /* atendimento sem rascunho */ }

  let profile = null;
  try {
    if (typeof medhubLoadUserProfile === 'function') profile = medhubLoadUserProfile();
  } catch { /* perfil local indisponível */ }

  const crmNumber = String(profile?.crmNumber || '').replace(/\D/g, '');
  let crm = crmNumber
    ? `CRM-${String(profile?.crmUf || 'SP').toUpperCase()} ${crmNumber}`
    : '';
  if (!crm && typeof rxGetStoredCrmDisplay === 'function') {
    try { crm = rxGetStoredCrmDisplay(); } catch { /* sem CRM legado */ }
  }

  const started = draft?.startedAt ? new Date(draft.startedAt) : null;
  const startedLabel = started && !Number.isNaN(started.getTime())
    ? started.toLocaleString('pt-BR')
    : new Date().toLocaleString('pt-BR');

  return {
    patient: [
      draft?.nome,
      draft?.idade
        ? (/\banos?\b/i.test(String(draft.idade)) ? draft.idade : `${draft.idade} anos`)
        : '',
      draft?.sexo,
      (draft?.queixas || []).join(' · ')
    ].filter(Boolean).map(emergSummaryEscape).join(' · '),
    allergies: emergSummaryEscape(draft?.alergias || 'Não informadas'),
    doctor: emergSummaryEscape(profile?.rxDisplayName || 'Médico(a) responsável'),
    crm: emergSummaryEscape(crm || 'CRM não informado'),
    startedAt: emergSummaryEscape(startedLabel),
    finishedAt: emergSummaryEscape(new Date().toLocaleString('pt-BR')),
    patientNameRaw: String(draft?.nome || ''),
    patientIdRaw: String(sessionStorage.getItem('medhub-active-paciente-id') || ''),
    complaintRaw: (draft?.queixas || []).join(' · '),
    doctorRaw: String(profile?.rxDisplayName || 'Médico(a) responsável'),
    crmRaw: crm || 'CRM não informado',
    startedIso: String(draft?.startedAt || '')
  };
}

function emergPrintSummary (title, html) {
  const win = typeof window.open === 'function'
    ? window.open('', '_blank', 'width=820,height=900')
    : null;
  if (!win) {
    window.print?.();
    return;
  }
  const safeTitle = emergSummaryEscape(title);
  win.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${safeTitle}</title>
    <style>
      @page { size: A4; margin: 15mm; }
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; color: #111; background: #fff; }
      body { font-family: Arial, Helvetica, sans-serif; font-size: 11pt; line-height: 1.4; }
      .print-document { width: 100%; min-height: 267mm; display: flex; flex-direction: column; }
      h1 { font-size: 15pt; margin: 0 0 8px; border-bottom: 1px solid #999; padding-bottom: 5px; }
      h2 { font-size: 12pt; margin: 18px 0 6px; border-bottom: 1px solid #999; padding-bottom: 3px; }
      ul { margin: 4px 0 0 18px; padding: 0; }
      li { margin: 3px 0; }
      p { margin: 5px 0; }
      .meta { color: #333; font-size: 9.5pt; }
      .doc-sign { margin-top: auto; padding-top: 18mm; break-inside: avoid; page-break-inside: avoid; }
      .doc-sign p { margin: 3px 0; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: 5px 0; text-align: left; vertical-align: top; }
      @media screen {
        body { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 15mm; }
      }
      @media print {
        .print-document { min-height: 267mm; }
        h1, h2, .doc-sign { break-after: avoid; }
        li, p { orphans: 3; widows: 3; }
      }
    </style></head><body><main class="print-document">${html}</main></body></html>`);
  win.document.close();
  win.focus();
  win.print?.();
}

function initEmergProtocolExperience (root, topicId, protocol) {
  if (!root || root.dataset.emergInteractive === '1') return;
  root.dataset.emergInteractive = '1';

  const state = emergReadProtocolProgress(topicId, protocol.id);
  const closingItems = emergClosingConfirmations(topicId, protocol.id);
  initEmergOptionGroups(root);

  /* Sequência do fluxo (A → B → C), sem grids/listas de alternativas */
  const sequenceActions = [...root.querySelectorAll(
    '.emerg-flow-step:not([data-emerg-picker]):not([data-emerg-option]), .emerg-steps > li:not([data-emerg-picker]):not([data-emerg-option])'
  )];
  /* Opções disponíveis (1ª linha / alternativa / choice-grid) — clicáveis, fora da sequência */
  const optionActions = [...root.querySelectorAll('[data-emerg-option]:not([data-emerg-picker])')];
  const resetHandlers = [];
  let updateStatus = () => {};

  const bindAll = (nodes, keyPrefix) => {
    nodes.forEach((action, index) => {
      const key = emergActionKey(`${keyPrefix}:${action.textContent.trim()}`, index);
      resetHandlers.push(emergBindOptionToggle(
        action,
        key,
        state,
        topicId,
        protocol.id,
        () => updateStatus()
      ));
    });
  };
  bindAll(sequenceActions, 'step');
  bindAll(optionActions, 'opt');
  const actions = [...sequenceActions, ...optionActions];

  const originalNodes = [...root.children];
  const preamble = [];
  const headedGroups = [];
  let group = null;

  originalNodes.forEach(node => {
    if (node.tagName === 'H4') {
      group = { title: node.textContent.trim(), nodes: [node] };
      headedGroups.push(group);
    } else if (group) {
      group.nodes.push(node);
    } else {
      preamble.push(node);
    }
  });

  const preambleHasWorkflow = preamble.some(node =>
    node.matches?.('.emerg-flow-v, .emerg-steps, .emerg-table, .calc-block, .emerg-flowcharts-row')
  );
  const groups = [];
  if (preamble.length && (preambleHasWorkflow || !headedGroups.length)) {
    groups.push({ title: 'Condutas iniciais', nodes: preamble });
  } else if (preamble.length && headedGroups.length) {
    headedGroups[0].nodes.unshift(...preamble);
  }
  groups.push(...headedGroups);
  if (!groups.length) groups.push({ title: 'Protocolo', nodes: originalNodes });

  /* Escore é decisão de entrada — nunca pode ser a última etapa do protocolo */
  const scoreGroupIndex = groups.findIndex(entry => /Classificar com escores/i.test(entry.title));
  if (scoreGroupIndex > 0 && scoreGroupIndex === groups.length - 1) {
    groups.unshift(...groups.splice(scoreGroupIndex, 1));
  }

  const toolbar = document.createElement('div');
  toolbar.className = 'emerg-protocol-toolbar';
  const hasOptions = optionActions.length > 0;
  toolbar.innerHTML = `
    <div>
      <strong>${actions.length ? 'Checklist do atendimento' : 'Protocolo por etapas'}</strong>
      <p>${actions.length
        ? (hasOptions
          ? 'Marque as condutas do fluxo e, nas alternativas, só o que está disponível. Nada vem pré-selecionado; itens desmarcados não impedem avançar.'
          : 'Marque apenas o que foi realizado ou está disponível. Itens desmarcados não impedem avançar.')
        : 'Avance pelas etapas para consultar todo o conteúdo deste protocolo.'}</p>
    </div>
    ${actions.length
      ? '<button type="button" class="emerg-progress-reset">Limpar marcações</button>'
      : ''}`;

  const pager = document.createElement('div');
  pager.className = 'emerg-protocol-pager';
  const pageStatus = document.createElement('div');
  pageStatus.className = 'emerg-page-status';
  pageStatus.setAttribute('aria-live', 'polite');
  const pages = document.createElement('div');
  pages.className = 'emerg-protocol-pages';

  groups.forEach((entry, index) => {
    const page = document.createElement('section');
    page.className = 'emerg-protocol-page';
    page.dataset.emergPage = String(index);
    page.hidden = true;
    entry.nodes.forEach(node => page.appendChild(node));
    pages.appendChild(page);
  });

  const controls = document.createElement('div');
  controls.className = 'emerg-page-controls';
  controls.innerHTML = `
    <button type="button" class="secondary emerg-page-prev">← Anterior</button>
    <button type="button" class="emerg-page-next"></button>`;

  let nextOptions = emergProtocolNextOptions(topicId, protocol.id, state.picks);
  const nextPanel = document.createElement('div');
  nextPanel.className = 'emerg-protocol-next';
  nextPanel.hidden = true;

  function bindNextPanel () {
    nextOptions = emergProtocolNextOptions(topicId, protocol.id, state.picks);
    if (!nextOptions.length) {
      nextPanel.innerHTML = '';
      return;
    }
    nextPanel.innerHTML = `
      <strong>Continuar o atendimento em:</strong>
      <div class="emerg-next-grid">
        ${nextOptions.map((option, index) => `
          <button type="button" class="emerg-next-btn" data-emerg-next="${index}">
            <span aria-hidden="true">${option.icon || '➡️'}</span> ${option.label}
          </button>
        `).join('')}
      </div>`;
    nextPanel.querySelectorAll('[data-emerg-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        const option = nextOptions[Number(btn.dataset.emergNext)];
        if (!option) return;
        if (option.action === 'nao-sca') {
          emergOpenScaBranch('nao-sca');
          return;
        }
        if (topicId === 'sca' && protocol.id === 'dor-inicial') {
          emergRememberChestClassification(option.id);
        }
        if (option.topicId !== topicId) {
          showEmergenciaTopic(option.topicId);
        }
        showEmergenciaProtocol(option.id);
      });
    });
  }
  bindNextPanel();

  const closurePanel = document.createElement('section');
  closurePanel.className = 'emerg-protocol-closure';
  closurePanel.hidden = true;
  closurePanel.innerHTML = `
    <div class="emerg-closure-head">
      <strong>Confirmar condutas antes de fechar</strong>
      <p>Toque no que já foi feito. O resumo sai pronto para imprimir ou colar no prontuário.</p>
    </div>
    <div class="emerg-closure-grid">
      ${closingItems.map(item => `
        <button type="button" class="emerg-closure-btn" data-emerg-closure="${item.id}" aria-pressed="false">
          <strong>${item.label}</strong><span>${item.hint}</span>
        </button>`).join('')}
    </div>
    <div class="emerg-closure-actions">
      <button type="button" data-emerg-summary>
        ${topicId === 'sca' && protocol.id === 'stemi'
          ? 'Gerar resumo das condutas'
          : 'Fechar protocolo e gerar resumo'}
      </button>
    </div>
    <div class="emerg-summary" data-emerg-summary-out hidden></div>
    ${topicId === 'sca' && protocol.id === 'stemi' ? `
      <section class="emerg-reperfusion" data-emerg-reperfusion hidden>
        <button type="button" class="emerg-reperfusion-open" data-emerg-reperfusion-open>
          Avaliar critérios de reperfusão
        </button>
        <div class="emerg-reperfusion-panel" data-emerg-reperfusion-panel hidden>
          <strong>Confirmar resultado da reperfusão</strong>
          <div class="emerg-reperfusion-criteria">
            <div>
              <strong>Após fibrinólise — repetir ECG em 60–90 min</strong>
              <ul>
                <li>Sucesso: redução ≥50% do supra de ST na derivação com maior elevação</li>
                <li>Achados de apoio: alívio da dor e arritmia de reperfusão</li>
                <li>Falha: redução &lt;50%, dor persistente/recorrente ou instabilidade → ICP de resgate imediata</li>
              </ul>
            </div>
            <div>
              <strong>Após ICP primária</strong>
              <ul>
                <li>Fluxo coronariano final TIMI 3 e redução do supra de ST</li>
                <li>Estabilidade clínica e ausência de isquemia recorrente</li>
                <li>Falha/recorrência → reavaliação hemodinâmica imediata</li>
              </ul>
            </div>
          </div>
          <div class="emerg-reperfusion-choices">
            <button type="button" data-emerg-reperfusion-value="success">✓ Reperfusão satisfatória</button>
            <button type="button" data-emerg-reperfusion-value="failure">Falha ou suspeita de falha</button>
          </div>
          <p class="emerg-reperfusion-status" data-emerg-reperfusion-status></p>
        </div>
        <button type="button" class="emerg-finalize-protocol" data-emerg-finalize hidden>
          Finalizar protocolo
        </button>
        <p class="emerg-finalized-status" data-emerg-finalized-status hidden>
          Protocolo STEMI finalizado e documentado ✓
        </p>
      </section>` : ''}`;

  root.append(toolbar, pager, pages, controls, closurePanel, nextPanel);

  const prevButton = controls.querySelector('.emerg-page-prev');
  const nextButton = controls.querySelector('.emerg-page-next');
  const resetButton = toolbar.querySelector('.emerg-progress-reset');
  const summaryOut = closurePanel.querySelector('[data-emerg-summary-out]');
  const reperfusionSection = closurePanel.querySelector('[data-emerg-reperfusion]');

  function countChecked (nodes) {
    return nodes.reduce((n, node) =>
      n + (node.getAttribute('aria-checked') === 'true' ? 1 : 0), 0);
  }

  function collectChecked (nodes) {
    return nodes
      .filter(node => node.getAttribute('aria-checked') === 'true')
      .map(node => node.textContent.replace(/^✓/, '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  }

  function summaryBlock (title, items) {
    if (!items.length) return '';
    return `<h2>${title}</h2><ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
  }

  function buildSummaryHtml () {
    const context = emergSummaryContext();
    const condutas = collectChecked(sequenceActions);
    const opcoes = collectChecked(optionActions);
    const seletores = [...root.querySelectorAll('.emerg-picker.is-answered .emerg-picker-summary')]
      .map(node => node.textContent.trim())
      .filter(Boolean);

    const decisoes = [];
    if (state.picks['stemi-contra'] === 'clear') {
      decisoes.push('Fibrinólise: sintomas &lt; 12 h e sem contraindicações absolutas na revisão.');
    }
    if (state.picks['stemi-contra'] === 'present') {
      decisoes.push('Fibrinólise contraindicada — priorizada transferência para ICP.');
    }
    Object.keys(state.picks)
      .filter(key => key.startsWith('stemi-dose-'))
      .forEach(key => decisoes.push(state.picks[key]));

    if (state.picks['avc-tc-label']) {
      decisoes.push(`TC de crânio: ${state.picks['avc-tc-label']}.`);
    }
    if (state.picks['avc-nihss-total'] !== undefined && state.picks['avc-nihss-total'] !== '') {
      decisoes.push(`NIHSS na admissão: ${state.picks['avc-nihss-total']}/42.`);
    }
    if (state.picks['avc-contra'] === 'clear') {
      decisoes.push('Contraindicações ABS revisadas: nenhuma absoluta; dose liberada para avaliação.');
    }
    if (state.picks['avc-contra'] === 'abs') {
      decisoes.push('Contraindicação absoluta presente — alteplase não indicada.');
    }
    if (state.picks['avc-contra'] === 'rel') {
      decisoes.push('Apenas contraindicação relativa — decisão individualizada com neurologia.');
    }

    const reperfusion = [];
    if (state.picks['stemi-reperfusion']) {
      if (state.picks['stemi-fibrinolytic']) {
        reperfusion.push('Após fibrinólise: ECG repetido em 60–90 min; avaliar redução ≥50% do supra de ST, alívio da dor e arritmia de reperfusão.');
      } else {
        reperfusion.push('Após ICP primária: avaliar fluxo coronariano TIMI 3, redução do supra de ST, estabilidade e ausência de isquemia recorrente.');
      }
      reperfusion.push(state.picks['stemi-reperfusion'] === 'success'
        ? 'Resultado: reperfusão satisfatória.'
        : 'Resultado: falha ou suspeita de falha — indicada ICP de resgate/reavaliação hemodinâmica imediata.');
    }

    const confirmacoes = closingItems
      .filter(item => state.picks[`close:${item.id}`] === true)
      .map(item => item.label);

    const pendentes = sequenceActions.length - condutas.length;
    return `
      <h1>${protocol.name} — resumo do atendimento</h1>
      <p class="meta"><strong>Paciente:</strong> ${context.patient || 'Não informado'}</p>
      <p class="meta"><strong>Alergias:</strong> ${context.allergies}</p>
      <p class="meta"><strong>Médico(a):</strong> ${context.doctor} · <strong>${context.crm}</strong></p>
      <p class="meta"><strong>Data do atendimento:</strong> ${context.startedAt} · <strong>Finalizado:</strong> ${context.finishedAt}</p>
      ${summaryBlock('Condutas realizadas', condutas)}
      ${summaryBlock('Opções escolhidas', opcoes)}
      ${summaryBlock('Definições do fluxo', seletores)}
      ${summaryBlock('Medicação e doses calculadas', decisoes)}
      ${summaryBlock('Critérios de reperfusão', reperfusion)}
      ${summaryBlock('Confirmações de fechamento', confirmacoes)}
      <p class="meta">${pendentes > 0
        ? `${pendentes} conduta(s) do fluxo não foram marcadas.`
        : 'Todas as condutas do fluxo foram marcadas.'}</p>
      <div class="doc-sign">
        <p>______________________________</p>
        <p><strong>Médico(a) responsável</strong></p>
        <p>${context.doctor}</p>
        <p><strong>CRM:</strong> ${context.crm}</p>
      </div>`;
  }

  function renderSummary () {
    const html = buildSummaryHtml();
    summaryOut.hidden = false;
    const stemiNeedsFinalize = topicId === 'sca' && protocol.id === 'stemi' &&
      state.picks['stemi-finalized'] !== true;
    summaryOut.innerHTML = `
      <div class="emerg-summary-body">${html}</div>
      ${stemiNeedsFinalize
        ? '<p class="emerg-summary-pending">Avalie os critérios de reperfusão e finalize o protocolo para liberar a impressão.</p>'
        : ''}
      <div class="emerg-summary-actions${stemiNeedsFinalize ? ' is-pending' : ''}">
        <button type="button" data-emerg-print>Imprimir / salvar PDF</button>
        <button type="button" class="secondary" data-emerg-copy>Copiar texto</button>
      </div>`;
    summaryOut.querySelector('[data-emerg-print]').addEventListener('click', () => {
      emergPrintSummary(`${protocol.name} — resumo`, html);
    });
    summaryOut.querySelector('[data-emerg-copy]').addEventListener('click', event => {
      const body = summaryOut.querySelector('.emerg-summary-body');
      navigator.clipboard?.writeText((body.innerText || body.textContent).trim());
      event.currentTarget.textContent = 'Texto copiado ✓';
    });
    if (reperfusionSection) reperfusionSection.hidden = false;
    summaryOut.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return html;
  }

  if (reperfusionSection) {
    const openButton = reperfusionSection.querySelector('[data-emerg-reperfusion-open]');
    const panel = reperfusionSection.querySelector('[data-emerg-reperfusion-panel]');
    const status = reperfusionSection.querySelector('[data-emerg-reperfusion-status]');
    const finalizeButton = reperfusionSection.querySelector('[data-emerg-finalize]');
    const finalizedStatus = reperfusionSection.querySelector('[data-emerg-finalized-status]');
    const choiceButtons = [...reperfusionSection.querySelectorAll('[data-emerg-reperfusion-value]')];

    const applyReperfusion = () => {
      const value = state.picks['stemi-reperfusion'] || '';
      choiceButtons.forEach(button => {
        const selected = button.dataset.emergReperfusionValue === value;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      status.className = `emerg-reperfusion-status${value ? ` is-${value}` : ''}`;
      status.textContent = value === 'success'
        ? 'Reperfusão satisfatória registrada.'
        : (value === 'failure'
            ? 'Falha registrada — acionar ICP de resgate/reavaliação hemodinâmica.'
            : '');
      finalizeButton.hidden = !value || state.picks['stemi-finalized'] === true;
      finalizedStatus.hidden = state.picks['stemi-finalized'] !== true;
      openButton.classList.toggle('is-done', !!value);
    };

    openButton.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    choiceButtons.forEach(button => {
      button.addEventListener('click', () => {
        state.picks['stemi-reperfusion'] = button.dataset.emergReperfusionValue;
        state.picks['stemi-finalized'] = false;
        emergSaveProtocolProgress(topicId, protocol.id, state);
        applyReperfusion();
        if (!summaryOut.hidden) renderSummary();
      });
    });

    finalizeButton.addEventListener('click', async () => {
      if (!emergConfirmProtocolFinish(protocol.name)) return;

      state.picks['stemi-finalized'] = true;
      emergSaveProtocolProgress(topicId, protocol.id, state);
      applyReperfusion();
      const html = renderSummary();
      finalizedStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      /* Clique do usuário permite abrir a janela sem bloqueio do navegador */
      emergPrintSummary(`${protocol.name} — resumo do atendimento`, html);

      finalizeButton.disabled = true;
      const savePromise = emergPersistFinishedProtocol(protocol, html, {
        reperfusao: state.picks['stemi-reperfusion'],
        notas: 'Atendimento finalizado automaticamente pelo Guia de emergência.'
      });

      emergEndActiveEncounter();
      const saved = await savePromise;
      finalizedStatus.textContent = saved?.cloudSaved
        ? 'Protocolo STEMI finalizado · PDF gerado · atendimento salvo na nuvem ✓'
        : (saved?.ok
            ? 'Protocolo STEMI finalizado · PDF gerado · salvo localmente (sincronização com a nuvem pendente)'
            : 'Protocolo STEMI finalizado e PDF gerado ✓');
    });

    applyReperfusion();
  }

  closurePanel.querySelectorAll('[data-emerg-closure]').forEach(button => {
    const key = `close:${button.dataset.emergClosure}`;
    const apply = () => {
      const active = state.picks[key] === true;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.classList.toggle('is-confirmed', active);
    };
    button.addEventListener('click', () => {
      state.picks[key] = state.picks[key] !== true;
      apply();
      emergSaveProtocolProgress(topicId, protocol.id, state);
      if (!summaryOut.hidden) renderSummary();
    });
    apply();
  });

  closurePanel.querySelector('[data-emerg-summary]').addEventListener('click', () => {
    const isStemi = topicId === 'sca' && protocol.id === 'stemi';
    if (isStemi) {
      renderSummary();
      return;
    }
    if (!emergConfirmProtocolFinish(protocol.name)) return;
    const html = renderSummary();
    const persist = emergPersistFinishedProtocol(protocol, html);
    emergEndActiveEncounter();
    persist.then(saved => {
      if (!summaryOut || summaryOut.hidden) return;
      const note = document.createElement('p');
      note.className = 'emerg-summary-pending';
      note.textContent = saved?.cloudSaved
        ? 'Atendimento salvo em Pacientes atendidos e sincronizado com a nuvem ✓'
        : (saved?.ok
            ? 'Atendimento salvo em Pacientes atendidos (sincronização com a nuvem pendente)'
            : 'Não foi possível salvar em Pacientes atendidos. Exporte o PDF e registre manualmente se necessário.');
      summaryOut.appendChild(note);
    }).catch(() => {});
  });

  updateStatus = () => {
    const parts = [];
    if (sequenceActions.length) {
      parts.push(`${countChecked(sequenceActions)} de ${sequenceActions.length} condutas`);
    }
    if (optionActions.length) {
      parts.push(`${countChecked(optionActions)} de ${optionActions.length} opções`);
    }
    const suffix = parts.length ? ` · ${parts.join(' · ')}` : '';
    pageStatus.textContent = `Etapa ${state.page + 1} de ${groups.length}: ${groups[state.page].title}${suffix}`;
    pager.classList.toggle('is-finished', state.finished);
  };

  function showPage (index, scroll) {
    state.page = Math.max(0, Math.min(index, groups.length - 1));
    pages.querySelectorAll('.emerg-protocol-page').forEach((page, pageIndex) => {
      page.hidden = pageIndex !== state.page;
    });
    prevButton.hidden = state.page === 0;
    const isLast = state.page === groups.length - 1;
    nextButton.textContent = isLast
      ? (state.finished ? 'Condutas em confirmação ✓' : 'Concluir e confirmar condutas')
      : `Próximo: ${groups[state.page + 1].title} →`;
    nextButton.classList.toggle('is-finished', isLast && state.finished);
    bindNextPanel();
    closurePanel.hidden = !(isLast && state.finished);
    nextPanel.hidden = !(isLast && state.finished && nextOptions.length > 0);
    updateStatus();
    emergSaveProtocolProgress(topicId, protocol.id, state);
    if (scroll) toolbar.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  pager.appendChild(pageStatus);
  if (EMERG_SEDACAO_SHORTCUT_PROTOCOLS.has(`${topicId}:${protocol.id}`)) {
    const shortcut = document.createElement('div');
    shortcut.className = 'emerg-sedacao-shortcut';
    shortcut.innerHTML = '<button type="button" class="emerg-next-btn" data-emerg-sedacao-open>Manutenção da sedação e analgesia pós-intubação →</button>';
    pager.appendChild(shortcut);
  }
  prevButton.addEventListener('click', () => showPage(state.page - 1, true));
  nextButton.addEventListener('click', () => {
    if (state.page < groups.length - 1) {
      showPage(state.page + 1, true);
      return;
    }
    state.finished = true;
    showPage(state.page, false);
    /* Nada abre sozinho: o protocolo fecha com confirmação e resumo documentável */
    closurePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  const persistProtocol = () => {
    emergSaveProtocolProgress(topicId, protocol.id, state);
    bindNextPanel();
  };
  const clearPickers = initEmergProtocolPickers(root, state, persistProtocol);
  const clearStemiWorkflow = initEmergStemiWorkflow(root, state, persistProtocol);
  const clearAvcWorkflow = initEmergAvcTromboliseWorkflow(root, state, persistProtocol, protocol.id);
  const clearScaEntry = initEmergScaEntryWorkflow(root);

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      state.checked = {};
      state.picks = {};
      state.finished = false;
      resetHandlers.forEach(reset => reset());
      clearPickers();
      clearStemiWorkflow();
      clearAvcWorkflow();
      clearScaEntry();
      summaryOut.hidden = true;
      summaryOut.innerHTML = '';
      if (reperfusionSection) reperfusionSection.hidden = true;
      closurePanel.querySelectorAll('[data-emerg-closure]').forEach(button => {
        button.setAttribute('aria-pressed', 'false');
        button.classList.remove('is-confirmed');
      });
      showPage(0, false);
    });
  }

  showPage(state.page, false);
}

function showEmergenciaProtocol (protocolId) {
  const topic = EMERGENCY_TOPICS.find(t => t.id === currentEmergTopicId);
  if (!topic) return;

  const protocol = (topic.protocols || []).find(p => p.id === protocolId);
  if (!protocol) return;

  currentEmergProtocolId = protocolId;
  document.getElementById('emerg-topic-title').textContent = `${protocol.icon} ${protocol.name}`;

  const backBtn = document.getElementById('emerg-topic-back');
  backBtn.textContent = '← Voltar aos algoritmos';
  backBtn.onclick = () => showEmergenciaTopic(currentEmergTopicId);

  const contentEl = document.getElementById('emerg-topic-content');
  contentEl.innerHTML = `
    <div class="emerg-algo-block emerg-algo-single">
      ${emergMergeProtocolWithScores(currentEmergTopicId, protocol)}
    </div>`;
  initEmergProtocolExperience(
    contentEl.querySelector('.emerg-algo-block'),
    currentEmergTopicId,
    protocol
  );
  initEmergEcgLightbox(contentEl);
  initEmergCalcForms(contentEl);
  if (protocolId === 'ventilacao-mecanica' && typeof medhubBindVmCalcForm === 'function') {
    medhubBindVmCalcForm(contentEl);
  }
}
