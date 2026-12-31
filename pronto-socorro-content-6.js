/* Pronto Socorro — conteúdo clínico (lote 6 — condições de plantão) */

const PS_CONTENT_6 = {
  caxumba: `
    <p class="muted">Parotidite aguda por paramyxovírus. Conduta de suporte. Isolamento e notificação. Orquite, meningite ou pancreatite mudam o destino.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer</strong> — febre, mal-estar e aumento doloroso da parótida, uni ou bilateral, com orelha empurrada. Pode haver dor ao mastigar. Diagnóstico clínico.</li>
      <li><strong>Suporte</strong> —
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> dipirona 500 mg ou 1 g VO 6/6 h, ou paracetamol 500–750 mg VO 6/6 h</li>
          <li><strong>Local:</strong> compressa, hidratação e dieta pastosa</li>
        </ul>
        Não há antiviral específico. Antibiótico só se houver infecção bacteriana secundária.
      </li>
      <li><strong>Isolamento</strong> — precaução por gotículas até 5 dias após o início do aumento da parótida. Ministério da Saúde, Guia de Vigilância.</li>
      <li><strong>Complicação</strong> — orquite (em geral após a parotidite), dor abdominal com vômitos (pancreatite), cefaleia com rigidez de nuca, surdez. Internar se vômitos incoercíveis, toxemia ou suspeita de meningite.</li>
      <li><strong>Notificar</strong> a vigilância. Contactantes suscetíveis: vacina tríplice viral conforme o calendário, se não houver contraindicação.</li>
    </ol>
    <h4>Alta / ambulatorial</h4>
    <ul>
      <li>Quadro leve, hidratado, sem complicação: analgesia, isolamento e retorno se piora.</li>
      <li>Orquite intensa, vômitos ou sinal neurológico: observação ou internação.</li>
    </ul>
    <p class="emerg-note">Ministério da Saúde, Guia de Vigilância em Saúde — caxumba. Conteúdo educacional.</p>
  `,

  varicela: `
    <p class="muted">Varicela no adulto. Vesículas em vários estágios. Isolamento. Aciclovir conforme o Guia de Vigilância. Herpes-zóster é outra ficha.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer</strong> — febre e vesículas em surtos, inclusive no couro cabeludo, em vários estágios ao mesmo tempo.</li>
      <li><strong>Sintomático</strong> —
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> paracetamol 500–750 mg VO 6/6 h ou dipirona 500 mg ou 1 g VO 6/6 h</li>
          <li><strong>Prurido:</strong> anti-histamínico, se disponível no serviço</li>
        </ul>
        Não usar ácido acetilsalicílico. Evitar anti-inflamatório se houver infecção de pele.
      </li>
      <li><strong>Aciclovir</strong> — Ministério da Saúde, Guia de Vigilância:
        <ul class="ps-med-options">
          <li><strong>Adulto sem imunossupressão:</strong> aciclovir 800 mg VO 5 vezes ao dia por 7 dias. Maior efeito se iniciado nas primeiras 24 h; a indicação fica a critério médico.</li>
          <li><strong>Imunossuprimido ou grave:</strong> aciclovir 10–15 mg/kg EV 8/8 h por no mínimo 7 dias. Internar.</li>
        </ul>
        Gestante: não recomendar aciclovir de rotina. Pneumonite ou complicação: considerar via venosa e obstetrícia.
      </li>
      <li><strong>Isolamento</strong> — contato e aerossol até todas as lesões em crosta.</li>
      <li><strong>Alarme</strong> — dispneia, cefaleia intensa, lesão hemorrágica, toxemia, gestação, recém-nascido exposto. Notificar conforme a vigilância local.</li>
    </ol>
    <p class="emerg-note">Ministério da Saúde, Guia de Vigilância em Saúde — varicela. Conteúdo educacional.</p>
  `,

  sarampo: `
    <p class="muted">Febre, tosse, coriza, conjuntivite e exantema que começa na face. Isolamento respiratório, notificação imediata e vitamina A na criança.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Suspeita</strong> — febre e exantema maculopapular, com tosse, coriza ou conjuntivite. Manchas de Koplik reforçam. Não esperar o resultado para isolar.</li>
      <li><strong>Isolamento</strong> — precaução por aerossol desde a suspeita, até 4 dias após o início do exantema.</li>
      <li><strong>Suporte</strong> —
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> paracetamol 500–750 mg VO 6/6 h ou dipirona 500 mg ou 1 g VO 6/6 h</li>
          <li><strong>Hidratação</strong> e cuidado ocular</li>
        </ul>
        Não há antiviral. Antibiótico só se infecção bacteriana secundária.
      </li>
      <li><strong>Vitamina A</strong> — o Ministério da Saúde indica palmitato de retinol para crianças com suspeita. No adulto, suporte; vitamina A não é a conduta de rotina desta ficha.</li>
      <li><strong>Notificar imediatamente</strong> e coletar sorologia/swab conforme a vigilância. Internar se pneumonia, estridor, desidratação ou toxemia.</li>
    </ol>
    <p class="emerg-note">Ministério da Saúde, Guia de Vigilância em Saúde — sarampo, 2024. Conteúdo educacional.</p>
  `,

  rubeola: `
    <p class="muted">Exantema róseo com linfonodo retroauricular ou occipital. O ponto crítico no plantão é a gestante, pelo risco de rubéola congênita.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer</strong> — febre baixa, exantema que começa na face e adenomegalia retroauricular, occipital ou cervical. Artralgia é comum no adulto.</li>
      <li><strong>Suporte</strong> — paracetamol 500–750 mg VO 6/6 h. Não há antiviral.</li>
      <li><strong>Isolamento</strong> — gotículas até 7 dias após o início do exantema. Afastar gestante suscetível.</li>
      <li><strong>Gestante</strong> — teste de gravidez se houver dúvida. Suspeita em gestante: notificar, sorologia e pré-natal de alto risco no mesmo dia. Não vacinar gestante.</li>
      <li><strong>Notificar</strong> a vigilância.</li>
    </ol>
    <p class="emerg-note">Ministério da Saúde, Guia de Vigilância em Saúde — rubéola. Conteúdo educacional.</p>
  `,

  zika: `
    <p class="muted">Arbovirose com febre baixa, exantema, conjuntivite e artralgia. Conduta sintomática. Gestante precisa de notificação e seguimento.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer</strong> — febre baixa ou ausente, exantema pruriginoso, conjuntivite não purulenta, artralgia. Diferenciar de dengue e chikungunya.</li>
      <li><strong>Enquanto dengue não estiver afastada</strong> — não usar AAS nem anti-inflamatório. Hidratar.
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> paracetamol 500–750 mg VO 6/6 h ou dipirona 500 mg ou 1 g VO 6/6 h</li>
        </ul>
      </li>
      <li><strong>Gestante</strong> — notificar, sorologia ou PCR conforme a vigilância e encaminhar ao pré-natal. Zika na gestação associa-se a síndrome congênita.</li>
      <li><strong>Alarme</strong> — fraqueza ascendente (pensar em Guillain-Barré), sangramento ou dor abdominal intensa: reavaliar e não liberar como zika simples.</li>
      <li><strong>Notificar</strong> conforme a vigilância local.</li>
    </ol>
    <p class="emerg-note">Ministério da Saúde, vigilância de arboviroses. Conteúdo educacional.</p>
  `,

  'acidente-aranha': `
    <p class="muted">Armadeira (Phoneutria), marrom (Loxosceles) e viúva-negra (Latrodectus). Soro só no quadro moderado ou grave, nas doses do Ministério da Saúde. A quantidade de ampolas não muda no adulto.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Geral</strong> — lavar, analgesia, sem torniquete, corte ou sucção. Levar o animal só se for seguro.
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> dipirona 1 g VO/EV/IM 6/6 h ou paracetamol 750 mg VO 6/6 h</li>
        </ul>
      </li>
      <li><strong>Armadeira</strong> — dor local intensa. Leve: analgesia, sem soro. Moderado (taquicardia, vômito, agitação, hipertensão): soro antiaracnídico 3 ampolas. Grave (choque, edema pulmonar, priapismo): 6 ampolas. Criança grave pode precisar de soro mesmo com quadro local.</li>
      <li><strong>Marrom</strong> — lesão dolorosa que escurece. Leve: sem soro. Moderado: soro antiloxoscélico 5 ampolas. Grave, com hemólise: 10 ampolas. Se o antiloxoscélico faltar, soro antiaracnídico na mesma quantidade de ampolas do quadro. Loxoscelismo cutâneo-hemolítico: associar corticoide conforme o guia do Ministério da Saúde.</li>
      <li><strong>Viúva-negra</strong> — dor, sudorese e contratura. Moderado: soro antilatrodéctico 1 ampola. Grave: 2 ampolas.</li>
      <li><strong>Soro</strong> — via venosa, com material para anafilaxia. Observar. Internar o grave.</li>
    </ol>
    <p class="emerg-note">Ministério da Saúde, Guia de Vigilância de Acidentes por Animais Peçonhentos. Conteúdo educacional.</p>
  `,

  'escroto-agudo': `
    <p class="muted">Dor testicular súbita é torção até prova em contrário. O tempo até a cirurgia define a viabilidade. Fournier é outra ficha, quando há necrose e toxemia.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer torção</strong> — dor súbita, náusea, testículo elevado ou horizontal, reflexo cremastérico ausente. Pode ocorrer no adolescente e no adulto jovem.</li>
      <li><strong>Não atrasar a cirurgia</strong> por ultrassom se a suspeita clínica for alta. Acionar urologia.</li>
      <li><strong>Analgesia enquanto prepara</strong> —
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> dipirona 1 g EV/IM 6/6 h ou paracetamol 750 mg VO/EV</li>
          <li><strong>Dor intensa:</strong> tramadol 50–100 mg EV lento</li>
        </ul>
      </li>
      <li><strong>Diferencial</strong> — orquiepididimite dói mais aos poucos e pode ter sintoma urinário, mas não exclui torção no início. Edema de bolsa com febre e toxemia: reavaliar Fournier.</li>
      <li><strong>Não liberar</strong> dor testicular aguda sem avaliação urológica.</li>
    </ol>
    <p class="emerg-note">Conduta de plantão: torção é emergência cirúrgica. Conteúdo educacional.</p>
  `,

  'abscesso-dentario': `
    <p class="muted">Dor de dente com inchaço. O tratamento é a drenagem dentária. Antibiótico não substitui o dentista. Trismo ou falta de ar é emergência de via aérea.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Analgesia</strong> —
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> dipirona 500 mg ou 1 g VO 6/6 h ou paracetamol 750 mg VO 6/6 h</li>
          <li><strong>Alternativa:</strong> ibuprofeno 400 mg VO 8/8 h, se não houver contraindicação</li>
        </ul>
      </li>
      <li><strong>Sem febre e sem celulite</strong> — dentista em 24–48 h. Não prescrever antibiótico de rotina.</li>
      <li><strong>Febre, celulite facial ou sem dentista no mesmo dia</strong> —
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> amoxicilina 500 mg VO 8/8 h</li>
          <li><strong>Alternativa:</strong> amoxicilina-clavulanato 875/125 mg VO 12/12 h</li>
        </ul>
        As mesmas doses adultas já usadas nesta aba para infecção odontogênica e de pele.
      </li>
      <li><strong>Alarme</strong> — trismo, voz abafada, falta de ar, inchaço do soalho da boca, toxemia: via aérea, antibiótico venoso e cirurgia bucomaxilofacial. Não deitar o paciente se a via aérea estiver ameaçada.</li>
    </ol>
    <p class="emerg-note">Antibiótico adulto conforme as doses já usadas no Pronto-socorro. Conteúdo educacional.</p>
  `,

  'gravidez-ectopica': `
    <p class="muted">Dor abdominal ou sangramento na primeira metade da gestação pode ser ectópica. Instável é emergência cirúrgica. Não liberar sangramento na gravidez sem excluir ectópica.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Pensar em ectópica</strong> — atraso menstrual, dor pélvica, sangramento, síncope ou ombro doloroso. Toda mulher em idade fértil com dor abdominal: β-hCG.</li>
      <li><strong>Instável</strong> — dois acessos, volume, tipagem e cirurgia imediata. Não esperar ultrassom se houver choque e β-hCG positivo.</li>
      <li><strong>Estável</strong> — β-hCG quantitativo e ultrassom. Sem saco intrauterino e β-hCG acima do limiar do serviço: ectópica até prova em contrário. Ginecologia.</li>
      <li><strong>Ameaça de aborto</strong> com saco intrauterino e colo fechado é outra ficha. Colo aberto ou aborto incompleto: ginecologia.</li>
      <li><strong>Metotrexato</strong> só com critério de estabilidade, β-hCG e ultrassom definidos pela ginecologia. Não iniciar metotrexato só com esta ficha.</li>
      <li><strong>Rh negativo</strong> — imunoglobulina anti-D conforme o protocolo obstétrico do serviço.</li>
    </ol>
    <p class="emerg-note">Conduta de plantão. Critério fino de metotrexato é da ginecologia. Conteúdo educacional.</p>
  `,

  dip: `
    <p class="muted">Doença inflamatória pélvica. Tratar cedo, mesmo com suspeita leve. Excluir gravidez ectópica e apendicite.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Suspeita</strong> — dor pélvica, dor à mobilização do colo, corrimento ou febre. β-hCG em toda mulher em idade fértil.</li>
      <li><strong>Ambulatorial, quadro leve</strong> — PCDT IST 2022, Ministério da Saúde:
        <ul class="ps-med-options">
          <li><strong>1ª linha:</strong> ceftriaxona 500 mg IM dose única + doxiciclina 100 mg VO 12/12 h por 14 dias + metronidazol 500 mg VO 12/12 h por 14 dias</li>
          <li><strong>Alternativa:</strong> cefotaxima 500 mg IM dose única, com a mesma doxiciclina e o mesmo metronidazol</li>
        </ul>
        O PCDT escreve metronidazol 250 mg, 2 comprimidos, 12/12 h. Não usar quinolona. Doxiciclina é contraindicada na gravidez. Sem álcool durante o metronidazol e por 24 h depois.
      </li>
      <li><strong>Internar</strong> se abscesso tubo-ovariano, gravidez, vômitos, febre alta, falha em 72 h ou dúvida com emergência cirúrgica. Esquema hospitalar do PCDT: ceftriaxona 1 g EV 1 vez ao dia + doxiciclina 100 mg VO 12/12 h + metronidazol 400 mg EV 12/12 h.</li>
      <li><strong>Parceiro</strong> e rastreio de HIV, sífilis e hepatites. Reavaliar em 72 h.</li>
    </ol>
    <p class="emerg-note">Ministério da Saúde, PCDT de IST 2022, tratamento de DIP. Conteúdo educacional.</p>
  `,

  pneumotorax: `
    <p class="muted">Ar no espaço pleural. Hipertensivo é emergência: descompressão, sem esperar radiografia. O pequeno e estável pode observar.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer</strong> — dor torácica súbita e dispneia. Hipertensivo: hipotensão, turgência jugular, desvio de traqueia, murmúrio abolido de um lado.</li>
      <li><strong>Oxigênio</strong> se hipoxemia. Monitor. Acesso.</li>
      <li><strong>Hipertensivo</strong> — descompressão imediata com agulha ou dreno, conforme o protocolo de trauma do serviço, e dreno em seguida. Não atrasar por imagem.</li>
      <li><strong>Estável</strong> — radiografia. Pneumotórax pequeno, primeiro episódio, paciente estável: observação e oxigênio conforme o serviço. Maior, secundário ou sintomático: dreno e internação.</li>
      <li><strong>Analgesia</strong> — dipirona 1 g EV/VO 6/6 h. Evitar alta se houver dispneia em repouso ou queda de saturação.</li>
    </ol>
    <p class="emerg-note">Conduta de plantão alinhada ao ABCDE do trauma. Conteúdo educacional.</p>
  `,

  hdb: `
    <p class="muted">Sangramento digestivo baixo: hematoquezia ou enterorragia. Estabilizar primeiro. Melena pode vir de sangramento alto — a ficha de HDA continua disponível.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>ABC</strong> — acesso calibroso, cristaloide se hipovolemia, tipagem e prova cruzada se sangramento importante. Monitor.</li>
      <li><strong>Avaliar</strong> — volume, uso de anticoagulante, dor, massa, cirurgia recente. Toque retal. Hematócrito, coagulograma, função renal.</li>
      <li><strong>Instável ou sangramento alto possível</strong> — tratar como emergência. Melena ou hematêmese: abrir também a ficha de hemorragia digestiva alta.</li>
      <li><strong>Estável</strong> — colonoscopia após preparo, conforme gastroenterologia. Divertículo e angiodisplasia são causas comuns; não fechar o diagnóstico só pela idade.</li>
      <li><strong>Não liberar</strong> sangramento ativo, hipotensão, queda importante de hemoglobina ou anticoagulante sem plano de observação.</li>
    </ol>
    <p class="emerg-note">Conduta inicial de plantão. Endoscopia e cirurgia seguem o serviço. Conteúdo educacional.</p>
  `,

  'retencao-urinaria': `
    <p class="muted">Bexigoma e incapacidade de urinar. Alívio com cateter. Procurar causa: próstata, fecaloma, fármaco, cálculo, infecção ou compressão medular.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Confirmar</strong> — dor hipogástrica, globo vesical, diurese em gotas. Ultrassom à beira do leito se houver dúvida.</li>
      <li><strong>Alívio</strong> — cateter vesical de demora, técnica asséptica. Se não passar, não forçar: urologia. Registrar o volume drenado.</li>
      <li><strong>Causa</strong> — toque retal, fecaloma, anticolinérgico, infecção, hematúria com coágulo. Fraqueza de pernas, anestesia em sela ou incontinência fecal: síndrome da cauda equina, imagem e cirurgia.</li>
      <li><strong>Analgesia</strong> — dipirona 1 g VO/EV 6/6 h após o alívio, se ainda houver dor.</li>
      <li><strong>Destino</strong> — primeiro episódio, causa tratável e diurese restabelecida: alta com retorno urológico. Falha, infecção febril, insuficiência renal ou suspeita neurológica: observação ou internação.</li>
    </ol>
    <p class="emerg-note">Conduta de plantão. Conteúdo educacional.</p>
  `,

  'profilaxia-tetano': `
    <p class="muted">Profilaxia antitetânica após ferida. Mesmas doses já usadas no tratamento hospitalar desta aplicação. A vacina e o soro dependem da carteira e do tipo de ferida.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Ferida</strong> — lavar, retirar corpo estranho e tecido desvitalizado. Não fechar ferida suja ou puntiforme sem avaliação.</li>
      <li><strong>Vacina</strong> — esquema vacinal completo e último reforço há menos de 10 anos (menos de 5 anos se ferida tetanígena): em geral não precisa reforço. Reforço atrasado: vacina antitetânica (dT/dTpa) 0,5 mL IM no deltoide.</li>
      <li><strong>Ferida tetanígena e vacina incompleta, desconhecida ou sem reforço</strong> —
        <ul class="ps-med-options">
          <li><strong>Soro:</strong> soro antitetânico 500 UI IM ou EV, ou imunoglobulina antitetânica humana 250 UI IM</li>
          <li><strong>Vacina:</strong> dT/dTpa 0,5 mL IM no outro braço</li>
        </ul>
      </li>
      <li><strong>Analgesia da ferida</strong> — dipirona 1 g VO/IM 6/6 h.</li>
      <li>Raiva é outra ficha, se a ferida for mordedura.</li>
    </ol>
    <p class="emerg-note">Doses já registradas no tratamento hospitalar de profilaxia antitetânica. Conferir o calendário e o protocolo municipal. Conteúdo educacional.</p>
  `,

  'hiv-adulto': `
    <p class="muted">Ficha de plantão, não o PCDT completo de HIV. Testar, tratar a emergência do dia e encaminhar. Exposição recente: profilaxia pós-exposição.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Quando pensar</strong> — pneumonia grave, tuberculose, candidíase persistente, diarreia prolongada, herpes extenso, perda de peso ou IST de repetição.</li>
      <li><strong>Exposição de risco há menos de 72 h</strong> — abrir a ficha de violência sexual / profilaxia pós-exposição e iniciar o esquema do serviço. Não esperar o resultado do teste da fonte para a primeira dose, se a exposição for de risco.</li>
      <li><strong>Teste</strong> — oferecer teste rápido. Resultado reagente: confirmar conforme o fluxo local e encaminhar ao serviço de HIV no mesmo dia, se possível.</li>
      <li><strong>Já em tratamento</strong> — não suspender antirretroviral por vômito ou internação sem orientação do serviço.</li>
      <li><strong>Não iniciar esquema completo de antirretroviral no plantão</strong> só com esta ficha. Infecção oportunista grave: tratar a emergência e internar.</li>
      <li><strong>Notificar</strong> conforme a vigilância e proteger exposição ocupacional se houver acidente com pérfuro.</li>
    </ol>
    <p class="emerg-note">Conduta de plantão. O esquema de profilaxia está na ficha de violência sexual. Conteúdo educacional.</p>
  `,

  parafimose: `
    <p class="muted">Prepúcio retraído que não volta e estrangula a glande. Redução urgente. A ficha de balanopostite já descreve a redução; esta ficha abre pelo nome parafimose.</p>
    <h4>Prescrições de pronto-socorro</h4>
    <ol class="emerg-steps">
      <li><strong>Reconhecer</strong> — glande exposta, anel de prepúcio atrás da coroa, edema e dor. Não é só balanopostite.</li>
      <li><strong>Analgesia</strong> — dipirona 1 g VO/IM ou paracetamol 750 mg VO. Lidocaína gel 2% tópica antes da redução, a mesma orientação da ficha de balanopostite.</li>
      <li><strong>Redução manual</strong> — comprimir a glande e o edema e trazer o prepúcio para a frente, como já descrito na balanopostite.</li>
      <li><strong>Falha, necrose ou dor que não cede</strong> — urologia para redução com bloqueio ou incisão dorsal.</li>
      <li>Depois de reduzida, não retrair de novo sem necessidade. Orientar retorno se novo edema ou retenção urinária.</li>
    </ol>
    <p class="emerg-note">Redução conforme a ficha de balanopostite deste Pronto-socorro. Conteúdo educacional.</p>
  `
};
