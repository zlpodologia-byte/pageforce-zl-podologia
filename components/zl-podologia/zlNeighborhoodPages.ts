import { makeNeighborhoodPage } from "@/components/zl-podologia/zlNeighborhoodPageFactory";

export const zlAldeotaPage = makeNeighborhoodPage({
  path: "/podologia-aldeota",
  h1: "Podologia para pacientes da Aldeota",
  title: "Podologia para Aldeota em Fortaleza | ZL Podologia",
  description:
    "Atendimento podológico na Parquelândia para pacientes da Aldeota. Cuidados com dor, unha encravada, fungos, calosidades e manutenção.",
  ctaSource: "neighborhood_aldeota",
  neighborhoodName: "Aldeota",
  sourceAngle: "pacientes da Aldeota que procuram podologia em Fortaleza",
  intro:
    "Se o sapato aperta ou a unha incomoda, consulte a equipe antes de sair da Aldeota. O atendimento é com hora marcada na Parquelândia.",
  primaryChecklist: {
    title: "Queixas comuns",
    items: [
      "Dor ao caminhar ou usar calçado fechado.",
      "Unha encravada ou canto sensível.",
      "Calosidades por atrito e rotina intensa.",
      "Manutenção preventiva de unhas e pés.",
    ],
  },
  secondaryChecklist: {
    title: "Antes de sair da Aldeota",
    tone: "clinical",
    items: [
      "Confirme horário pelo WhatsApp.",
      "Confira rota até a Av. Bezerra de Menezes, 2203.",
      "Envie foto se houver dor ou inflamação.",
      "Evite cortar profundamente a unha dolorida em casa.",
    ],
  },
  faqs: [
    {
      question: "A ZL tem unidade na Aldeota?",
      answer:
        "Não. A clínica atende na Parquelândia, na Av. Bezerra de Menezes, 2203.",
    },
    {
      question: "Quem mora na Aldeota pode agendar?",
      answer:
        "Sim. A ZL atende pacientes de vários bairros de Fortaleza mediante agendamento.",
    },
    {
      question: "O que fazer com dor no sapato fechado?",
      answer:
        "Procure avaliação podológica para entender unha, calosidade, atrito ou outro ponto de pressão.",
    },
    {
      question: "Como confirmar um horário antes de sair da Aldeota?",
      answer:
        "Pelo WhatsApp da ZL Podologia, (85) 99435-8505. Informe o que está incomodando e o dia de preferência. Aguarde a confirmação do horário na Parquelândia antes de sair.",
    },
  ],
});

export const zlCentroPage = makeNeighborhoodPage({
  path: "/podologia-centro-fortaleza",
  h1: "Podologia para pacientes do Centro de Fortaleza",
  title: "Podologia para Centro de Fortaleza | ZL Podologia",
  description:
    "Podologia na Parquelândia para pacientes do Centro de Fortaleza. Atendimento para dor, calos, unha encravada e cuidados preventivos.",
  ctaSource: "neighborhood_centro_fortaleza",
  neighborhoodName: "Centro de Fortaleza",
  sourceAngle:
    "pacientes do Centro de Fortaleza que podem se deslocar até a clínica",
  intro:
    "Trabalha no Centro e passa o dia em pé? Consulte os horários de limpeza dos pés ou de avaliação de calos antes de seguir para a Parquelândia.",
  primaryChecklist: {
    title: "Rotina de muito deslocamento",
    items: [
      "Calos e calosidades por pressão.",
      "Dor nas unhas depois de horas em pé.",
      "Pés cansados por caminhada e transporte.",
      "Manutenção para evitar piora no trabalho.",
    ],
  },
  secondaryChecklist: {
    title: "Transparência",
    tone: "clinical",
    items: [
      "Não há unidade da ZL no Centro.",
      "O atendimento é presencial na Parquelândia.",
      "A avaliação identifica a causa do incômodo.",
      "O cuidado depende da queixa e do estado do pé.",
    ],
  },
  faqs: [
    {
      question: "A clínica fica no Centro?",
      answer: "Não. A ZL Podologia fica na Parquelândia.",
    },
    {
      question: "Atende quem trabalha no Centro?",
      answer:
        "Sim. O atendimento é aberto para pacientes de qualquer bairro de Fortaleza, com agendamento.",
    },
    {
      question: "Podologia ajuda quem fica em pé o dia todo?",
      answer:
        "Pode ajudar quando há calosidades, unhas pressionando, fissuras ou excesso de atrito.",
    },
    {
      question: "Quanto custa a limpeza dos pés para quem trabalha no Centro?",
      answer:
        "Na ZL Podologia, a podoprofilaxia custa R$ 100 no Pix ou em dinheiro e R$ 105 no cartão. O atendimento é na Parquelândia, com hora marcada.",
    },
  ],
});

export const zlCidadeDosFuncionariosPage = makeNeighborhoodPage({
  path: "/podologia-cidade-dos-funcionarios",
  h1: "Podologia para pacientes da Cidade dos Funcionários",
  title: "Podologia para Cidade dos Funcionários | ZL Podologia",
  description:
    "Atendimento podológico na Parquelândia para pacientes da Cidade dos Funcionários. Cuidados com unhas, fungos, calos e prevenção.",
  ctaSource: "neighborhood_cidade_dos_funcionarios",
  neighborhoodName: "Cidade dos Funcionários",
  sourceAngle:
    "pacientes da Cidade dos Funcionários que buscam podologia em Fortaleza",
  intro:
    "Para agendar o cuidado dos pés de um familiar, fale com a equipe pelo WhatsApp. Confira o valor para idosos e a rota até a Parquelândia.",
  primaryChecklist: {
    title: "Perfil preventivo",
    items: [
      "Unhas difíceis de cortar.",
      "Fungos ou mudança de cor na unha.",
      "Calos recorrentes e pele ressecada.",
      "Atenção extra para idosos.",
    ],
  },
  secondaryChecklist: {
    title: "Cuidado antes de complicar",
    tone: "clinical",
    items: [
      "Evite cortes caseiros profundos.",
      "Observe dor, fissuras e sensibilidade.",
      "Leve histórico de diabetes ou circulação.",
      "Defina manutenção conforme avaliação presencial.",
    ],
  },
  faqs: [
    {
      question: "Atende idosos da Cidade dos Funcionários?",
      answer: "Sim, mediante agendamento na unidade da Parquelândia.",
    },
    {
      question: "Existe atendimento domiciliar no bairro?",
      answer: "Consulte disponibilidade pelo WhatsApp antes de agendar.",
    },
    {
      question: "Quando fazer manutenção?",
      answer:
        "Quando há unhas difíceis de cortar, calos recorrentes, pele ressecada, dor ou necessidade de prevenção.",
    },
    {
      question: "Quanto custa o atendimento para idosos na ZL?",
      answer:
        "O valor varia de R$ 100 a R$ 180, conforme o caso. Antes de sair da Cidade dos Funcionários com seu familiar, confirme o procedimento e o horário pelo WhatsApp.",
    },
  ],
});

export const zlMarapongaPage = makeNeighborhoodPage({
  path: "/podologia-maraponga",
  h1: "Podologia para pacientes da Maraponga",
  title: "Podologia para Maraponga | ZL Podologia",
  description:
    "Podologia na Parquelândia para pacientes da Maraponga. Atendimento para unhas, fungos, calosidades, dor e manutenção dos pés.",
  ctaSource: "neighborhood_maraponga",
  neighborhoodName: "Maraponga",
  sourceAngle: "pacientes da Maraponga que procuram atendimento podológico",
  intro:
    "Se você sai da Maraponga, confirme primeiro o valor por unha e por sessão. O atendimento para fungos acontece na Parquelândia.",
  primaryChecklist: {
    title: "Unhas alteradas",
    items: [
      "Mudança de cor, espessura ou formato.",
      "Unha com aparência de fungo.",
      "Pressão no calçado e dor no canto.",
      "Calosidades por rotina e atrito.",
    ],
  },
  secondaryChecklist: {
    title: "Evite piorar",
    tone: "clinical",
    items: [
      "Não corte profundamente unha dolorida.",
      "Não tente remover unha grossa sem avaliação.",
      "Envie foto pelo WhatsApp quando ajudar.",
      "A conduta depende da avaliação presencial.",
    ],
  },
  faqs: [
    {
      question: "A ZL fica na Maraponga?",
      answer: "Não. A unidade fica na Parquelândia.",
    },
    {
      question: "Podologia trata unha com aparência de fungo?",
      answer:
        "Pode auxiliar no cuidado da unha e orientar o paciente; diagnóstico e medicação cabem a profissional habilitado.",
    },
    {
      question: "Unha grossa sempre é fungo?",
      answer:
        "Não. Pode ter relação com trauma, pressão do calçado, idade ou outras causas.",
    },
    {
      question: "Quanto custa uma sessão para fungos nas unhas?",
      answer:
        "O tratamento custa R$ 100 por unha, por sessão. O protocolo avançado custa R$ 100 por sessão. Confirme com a equipe qual opção se aplica e quantas unhas serão atendidas antes de sair da Maraponga.",
    },
  ],
});

export const zlMessejanaPage = makeNeighborhoodPage({
  path: "/podologia-messejana",
  h1: "Podologia para pacientes de Messejana",
  title: "Podologia para Messejana | ZL Podologia",
  description:
    "Atendimento podológico na Parquelândia para pacientes de Messejana. Cuidados com dor, unha encravada, calos e saúde dos pés.",
  ctaSource: "neighborhood_messejana",
  neighborhoodName: "Messejana",
  sourceAngle: "pacientes de Messejana interessados em atendimento podológico",
  intro:
    "A unha incomoda ao calçar o sapato? Antes de sair de Messejana, confirme o horário e o preço inicial do atendimento na Parquelândia.",
  primaryChecklist: {
    title: "Dor e unha encravada",
    items: [
      "Dor na lateral da unha.",
      "Vermelhidão ou pressão no calçado.",
      "Incômodo ao caminhar.",
      "Calosidades por deslocamento diário.",
    ],
  },
  secondaryChecklist: {
    title: "Antes de tentar em casa",
    tone: "alert",
    items: [
      "Não corte profundamente sem avaliação.",
      "Dor forte ou secreção pede triagem cuidadosa.",
      "O procedimento depende do grau do problema.",
      "A unidade presencial fica na Parquelândia.",
    ],
  },
  faqs: [
    {
      question: "A ZL atende em Messejana?",
      answer:
        "Não há unidade em Messejana. O atendimento presencial acontece na Parquelândia.",
    },
    {
      question: "Podologia ajuda com unha encravada?",
      answer:
        "Sim, a avaliação podológica pode indicar o melhor cuidado conforme o caso.",
    },
    {
      question: "Devo cortar a unha encravada em casa?",
      answer:
        "Não é recomendado cortar profundamente sem avaliação, pois pode piorar dor, inflamação ou ferimentos.",
    },
    {
      question: "Quanto custa cuidar de uma unha encravada na ZL?",
      answer:
        "O valor começa em R$ 150 para grau 1 e em R$ 200 para graus 2 e 3. A podóloga confirma o grau e o valor na avaliação presencial na Parquelândia.",
    },
  ],
});
