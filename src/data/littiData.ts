export const LITTI_CONTACT = {
  instagramHandle: "@litti.lab",
  instagramUrl: "https://www.instagram.com/litti.lab/",
  whatsappDisplay: "(21) 99379-0835",
  /** Apenas dígitos: DDI + DDD + número (ex.: "5521993790835"). */
  whatsappNumber: "5521993790835",
} as const;

export type ShowcaseCategory =
  | "Tudo"
  | "Criar"
  | "Experimentar"
  | "Desenvolver"
  | "Conectar";

export interface WorkbenchPiece {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tag: string;
  kind: "swatch" | "postcard" | "badge3d" | "tabletag" | "pattern" | "hybrid";
  /** Scattered artistic position on desktop workbench */
  scattered: { x: number; y: number; rotate: number };
  /** Curated aligned grid offset when "Organizar mesa" is active */
  organized: { x: number; y: number; rotate: number };
  curiosityTitle: string;
  curiosityBody: string;
  materialSpec: string;
}

export const WORKBENCH_PIECES: WorkbenchPiece[] = [
  {
    id: "swatch-identidade",
    code: "LL-01",
    title: "Cores com memória e presença",
    subtitle: "Aubergine, Creme, Rosa encontro e Laranja surpresa",
    tag: "Identidade",
    kind: "swatch",
    scattered: { x: -300, y: -65, rotate: -7 },
    organized: { x: -310, y: -115, rotate: 0 },
    curiosityTitle: "Estética expressiva sem infantilizar",
    curiosityBody:
      "Aubergine e Creme sustentam a composição com respiro e leitura. Rosa encontro e Laranja surpresa acendem os pontos de energia, enquanto o Rosa acolhimento apoia cartões e encontros.",
    materialSpec: "Paleta oficial Litti Lab • Contraste & respiro",
  },
  {
    id: "cartao-manifesto",
    code: "LL-02",
    title: "Onde ideias encontram forma.",
    subtitle: "Cartão-manifesto do Litti Lab",
    tag: "Manifesto",
    kind: "postcard",
    scattered: { x: -18, y: -92, rotate: 4.5 },
    organized: { x: 0, y: -115, rotate: 0 },
    curiosityTitle: "Criatividade possível, sem precisar saber fazer",
    curiosityBody:
      "Nunca fez? Talvez seja por aí que tudo começa. No Litti Lab existe espaço para iniciantes e para quem já cria — para quem busca um produto especial e para quem quer colocar a mão na massa.",
    materialSpec: "Curiosa • Inventiva • Acolhedora",
  },
  {
    id: "selo-novos-materiais",
    code: "LL-03",
    title: "Papel, 3D e novas técnicas",
    subtitle: "Experimentação além de um único formato",
    tag: "Novos Materiais",
    kind: "badge3d",
    scattered: { x: 285, y: -58, rotate: -5.5 },
    organized: { x: 310, y: -115, rotate: 0 },
    curiosityTitle: "Liberdade para explorar novas possibilidades",
    curiosityBody:
      "A pergunta por aqui é simples: como dar a melhor forma para cada ideia? Exploramos papel estruturado, impressão 3D, novas técnicas e combinações híbridas com atenção a cada detalhe.",
    materialSpec: "Papelaria • Impressão 3D • Protótipos",
  },
  {
    id: "tag-experiencias",
    code: "LL-04",
    title: "Criatividade que se vive",
    subtitle: "Oficinas, workshops e encontros criativos",
    tag: "Experimentar",
    kind: "tabletag",
    scattered: { x: -275, y: 125, rotate: 6 },
    organized: { x: -310, y: 118, rotate: 0 },
    curiosityTitle: "O processo também faz parte da criação",
    curiosityBody:
      "Oficinas práticas, workshops e encontros em grupo pensados para mulheres descobrirem novas técnicas, testarem possibilidades e saírem inspiradas — sozinhas ou com amigas.",
    materialSpec: "Vivências sob consulta • Rio de Janeiro",
  },
  {
    id: "seda-estampa",
    code: "LL-05",
    title: "O brilho entre duas partes",
    subtitle: "Símbolo oficial & estampa Encontros repetidos",
    tag: "Encontro Criativo",
    kind: "pattern",
    scattered: { x: 16, y: 132, rotate: -3.5 },
    organized: { x: 0, y: 118, rotate: 0 },
    curiosityTitle: "Tríade do Lab: ideia, encontro e forma",
    curiosityBody:
      "Duas formas se encaixam e revelam um brilho de quatro pontas no espaço entre elas. É a ideia de alguém encontrando o olhar criativo do Lab — e desse encontro nasce algo pessoal.",
    materialSpec: "Padrão oficial • Espaço negativo preservado",
  },
  {
    id: "ficha-desenvolver",
    code: "LL-06",
    title: "Feito junto para pessoas e marcas",
    subtitle: "Projetos sob medida e colaborações",
    tag: "Desenvolver",
    kind: "hybrid",
    scattered: { x: 295, y: 120, rotate: 5 },
    organized: { x: 310, y: 118, rotate: 0 },
    curiosityTitle: "Começamos ouvindo a ideia antes do formato",
    curiosityBody:
      "Do presente pensado para contar uma história aos brindes e ativações para empresas: escutamos o contexto, exploramos caminhos juntos e executamos cada detalhe com clareza.",
    materialSpec: "Briefing próximo • Entrega cuidadosa",
  },
];

export interface StoryAct {
  number: string;
  eyebrow: string;
  title: string;
  quote: string;
  body: string;
  highlights: string[];
  accent: "rosa" | "laranja" | "creme";
}

export const STORY_ACTS: StoryAct[] = [
  {
    number: "01",
    eyebrow: "Ponto de partida • Ideia",
    title: "A gente acredita que ideias não foram feitas para ficar guardadas.",
    quote: "Toda ideia começa de algum lugar — de uma vontade clara ou de uma curiosidade.",
    body: "Às vezes chega um pedido definido; outras vezes, uma referência solta, uma necessidade prática ou algo que você ainda está tentando imaginar. Começamos escutando, fazendo perguntas e pesquisando caminhos sem exigir experiência prévia.",
    highlights: [
      "Escuta próxima antes de definir qualquer formato",
      "Abertura tanto para ideias prontas quanto para curiosidades iniciais",
      "Atenção ao contexto, às referências e ao significado de cada pedido",
    ],
    accent: "creme",
  },
  {
    number: "02",
    eyebrow: "Co-criação • Encontro",
    title: "Criar junto muda tudo.",
    quote: "A criatividade não precisa ser complicada nem reservada a quem já sabe fazer.",
    body: "Existe algo especial em imaginar, experimentar, descobrir e transformar junto. Seja em um projeto sob medida ou em uma oficina prática, criamos um espaço acolhedor para inspirar mulheres em diferentes fases a testar, trocar repertório e se permitir começar.",
    highlights: [
      "Co-criação, conversa aberta e troca de repertório",
      "Oficinas e vivências que valorizam o processo, sem perfeccionismo",
      "Inspiração como sensação central: vontade de experimentar e continuar",
    ],
    accent: "rosa",
  },
  {
    number: "03",
    eyebrow: "Materialização • Forma",
    title: "Uma ideia pode virar muitas coisas.",
    quote: "Produto, presente, papelaria, projeto, solução, oficina, experiência ou memória.",
    body: "O Litti Lab reúne produtos personalizados e experiências criativas com o mesmo protagonismo. Organizamos nosso universo em quatro pilares — Criar, Experimentar, Desenvolver e Conectar — mantendo o cuidado em cada escolha de material, acabamento e entrega.",
    highlights: [
      "Criar & Desenvolver: brindes, papelaria, peças 3D e projetos sob medida",
      "Experimentar & Conectar: oficinas, workshops, encontros e colaborações",
      "Repertório aberto a novos materiais, técnicas e colaborações",
    ],
    accent: "laranja",
  },
];

export interface ShowcaseProject {
  id: string;
  title: string;
  category: Exclude<ShowcaseCategory, "Tudo">;
  secondaryTag: string;
  summary: string;
  editorialNote: string;
  /** Caminho opcional para foto real do produto (ex.: "/images/kit-hibrido.jpg"). */
  imageUrl?: string;
  span: "wide" | "tall" | "regular";
  visualVariant:
    | "kit-boas-vindas"
    | "relevo-3d"
    | "mesa-celebracao"
    | "caixa-hibrida"
    | "papelaria-identidade"
    | "objetos-bancada-3d";
  materials: string[];
  customizable: string[];
  idealFor: string;
  prefill: {
    occasion: string;
    universe: string;
    mood: string;
    prompt: string;
  };
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "produtos-brindes-kits",
    title: "Presentes, Brindes & Kits Personalizados",
    category: "Criar",
    secondaryTag: "Ideias que ganham forma",
    summary:
      "Presentes pensados para contar uma história e kits personalizados com a identidade de quem presenteia — combinando papelaria estruturada, detalhes táteis e novas matérias.",
    editorialNote: "Pilar Criar • Moldura editorial pronta para foto do acervo",
    span: "wide",
    visualVariant: "caixa-hibrida",
    materials: [
      "Caixas, luvas e cartões em papéis de alta gramatura",
      "Combinação com tags, objetos ou peças autorais em 3D",
      "Papel de seda com estampa Encontros repetidos",
      "Acabamento manual conferido peça por peça",
    ],
    customizable: [
      "Paleta alinhada à identidade de quem vai receber ou da marca",
      "Nomes individuais, dedicatórias e seleção dos itens do kit",
      "Embalagem pensada para fazer parte da experiência de abrir",
      "Desenvolvimento de unidade especial a lotes sob consulta",
    ],
    idealFor: "Presentes com significado, boas-vindas de clientes e equipes, convites especiais e datas comemorativas.",
    prefill: {
      occasion: "Presente ou brinde personalizado",
      universe: "Produtos, brindes e kits",
      mood: "Vibrante & Solar",
      prompt: "Quero desenvolver um presente ou kit personalizado que carregue a história de quem vai receber.",
    },
  },
  {
    id: "papelaria-festas-celebracoes",
    title: "Papelaria Personalizada, Festas & Mesa",
    category: "Criar",
    secondaryTag: "Detalhes com significado",
    summary:
      "Menus, marcadores de lugar, papelaria temática, convites e embalagens em camadas que transformam encontros e celebrações em experiências completas.",
    editorialNote: "Pilar Criar • Espaço editorial para foto de cena real",
    span: "tall",
    visualVariant: "papelaria-identidade",
    materials: [
      "Recortes precisos em papéis coloridos na massa e texturizados",
      "Composição em camadas, vincos limpos e dobras estruturadas",
      "Envelopes, selos geométricos e detalhes coordenados de mesa",
    ],
    customizable: [
      "Diagramação com o nome de cada convidado ou cardápio do dia",
      "Tema, tipografia e paleta construídos sob medida para a ocasião",
      "Possibilidade de integrar marcadores ou apoios em impressão 3D",
    ],
    idealFor: "Aniversários, jantares especiais, almoços entre amigas, celebrações sazonais e festas com identidade.",
    prefill: {
      occasion: "Festa ou celebração",
      universe: "Papelaria, festas e mesa",
      mood: "Delicado & Acolhedor",
      prompt: "Estou planejando uma celebração e quero pensar na papelaria personalizada e nos detalhes de mesa.",
    },
  },
  {
    id: "oficinas-workshops-criativos",
    title: "Oficinas Práticas & Workshops Criativos",
    category: "Experimentar",
    secondaryTag: "Criatividade que se vive",
    summary:
      "Uma experiência para experimentar uma técnica nova, criar com as próprias mãos e sair inspirada. Você não precisa chegar sabendo: a proposta é aprender no processo.",
    editorialNote: "Pilar Experimentar • Agenda e formatos sob consulta",
    span: "regular",
    visualVariant: "mesa-celebracao",
    materials: [
      "Curadoria de materiais adequados para cada atividade prática",
      "Orientação atenta, ritmo acolhedor e espaço para dúvidas",
      "Preparação para que cada participante saia com sua própria criação",
    ],
    customizable: [
      "Formatos introdutórios de curta duração ou encontros temáticos",
      "Turmas fechadas entre amigas, aniversários criativos ou equipes",
      "Combinação de técnicas de papel, personalização e experimentação",
    ],
    idealFor: "Mulheres que querem aprender algo novo, sair da rotina ou viver uma experiência criativa sozinhas ou em grupo.",
    prefill: {
      occasion: "Oficina ou encontro criativo",
      universe: "Oficinas e experiências práticas",
      mood: "Vibrante & Solar",
      prompt: "Tenho interesse em participar ou organizar uma oficina/workshop criativo com o Litti Lab.",
    },
  },
  {
    id: "objetos-novos-materiais-3d",
    title: "Peças Autorais, Impressão 3D & Novos Materiais",
    category: "Criar",
    secondaryTag: "Novos formatos & 3D",
    summary:
      "Exploramos impressão 3D e combinações multimateriais para criar tags em relevo, suportes, marcadores e objetos funcionais que vão além do plano.",
    editorialNote: "Pilar Criar • Espaço para foto macro das peças e texturas",
    span: "regular",
    visualVariant: "relevo-3d",
    materials: [
      "Impressão 3D monocromática ou bicolor com relevo real",
      "Acabamento cuidadoso com texturas fosca, seda ou contrastante",
      "Integração com embalagens e cartões em papelaria autoral",
    ],
    customizable: [
      "Nomes, iniciais, símbolos ou formatos desenhados para o projeto",
      "Combinação de cores e dimensões ajustadas ao uso",
      "Associação com fitas, cordões ou bases em papel estruturado",
    ],
    idealFor: "Identificadores duráveis, lembranças de viagem, apoios de mesa e objetos personalizados para o dia a dia.",
    prefill: {
      occasion: "Presente ou brinde personalizado",
      universe: "Impressão 3D e novos materiais",
      mood: "Sofisticado & Intenso",
      prompt: "Quero explorar peças personalizadas em impressão 3D ou combinar 3D com papelaria.",
    },
  },
  {
    id: "projetos-sob-medida-marcas",
    title: "Projetos Sob Medida para Marcas & Empresas",
    category: "Desenvolver",
    secondaryTag: "Ideias que viram projetos",
    summary:
      "Desenvolvemos soluções criativas, kits de relacionamento e ativações personalizadas a partir do objetivo da sua marca — da conversa inicial até a entrega.",
    editorialNote: "Pilar Desenvolver • Espaço para portfólio de projetos e marcas",
    span: "regular",
    visualVariant: "kit-boas-vindas",
    materials: [
      "Proposta clara com conceito, entregáveis, prazos e etapas",
      "Prototipagem visual de cores, formatos e acabamentos antes de produzir",
      "Execução integrada com papelaria, brindes e peças especiais",
    ],
    customizable: [
      "Fidelidade à paleta e ao posicionamento da sua marca",
      "Personalização individual por cliente, parceiro ou equipe",
      "Escopo planejado conforme quantidade, data e faixa de investimento",
    ],
    idealFor: "Empresas, estúdios, consultórios, lançamentos e ações de relacionamento que buscam fugir do brinde genérico.",
    prefill: {
      occasion: "Projeto para marca ou empresa",
      universe: "Projeto sob medida / ativação",
      mood: "Cores da minha marca / festa",
      prompt: "Quero conversar sobre um projeto sob medida ou brindes personalizados para minha marca/empresa.",
    },
  },
  {
    id: "encontros-mulheres-comunidade",
    title: "Encontros para Mulheres, Grupos & Colaborações",
    category: "Conectar",
    secondaryTag: "Criar é conectar",
    summary:
      "Iniciativas colaborativas, encontros para criar e conversar e parcerias com outras criadoras, marcas e espaços que acreditam na força de pensar junto.",
    editorialNote: "Pilar Conectar • Registro de encontros e parcerias",
    span: "wide",
    visualVariant: "objetos-bancada-3d",
    materials: [
      "Curadoria pensada para gerar acolhimento, troca e inspiração",
      "Desenvolvimento conjunto do conceito e do roteiro do encontro",
      "Peças e materiais preparados especialmente para o grupo",
    ],
    customizable: [
      "Encontros entre amigas, comunidades locais ou eventos de marca",
      "Parcerias de conteúdo, co-criação de produtos e edições sazonais",
      "Experiências presenciais no Rio de Janeiro sob planejamento prévio",
    ],
    idealFor: "Grupos de amigas, comunidades femininas, criadoras independentes e marcas abertas a colaborações.",
    prefill: {
      occasion: "Parceria ou colaboração",
      universe: "Ainda quero explorar caminhos",
      mood: "Delicado & Acolhedor",
      prompt: "Quero conversar sobre um encontro em grupo ou uma colaboração criativa com o Litti Lab.",
    },
  },
];

export const OCCASION_OPTIONS = [
  "Presente ou brinde personalizado",
  "Festa ou celebração",
  "Oficina ou encontro criativo",
  "Projeto para marca ou empresa",
  "Parceria ou colaboração",
];

export const UNIVERSE_OPTIONS = [
  "Produtos, brindes e kits",
  "Papelaria, festas e mesa",
  "Impressão 3D e novos materiais",
  "Oficinas e experiências práticas",
  "Projeto sob medida / ativação",
  "Ainda quero explorar caminhos",
];

export interface MoodOption {
  id: string;
  label: string;
  note: string;
  swatches: string[];
  stampColor: string;
  cardAccent: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: "Vibrante & Solar",
    label: "Vibrante & Solar",
    note: "Energia do Rosa encontro + calor do Laranja surpresa",
    swatches: ["#FF3A6B", "#FF6B0A", "#FFF8F2"],
    stampColor: "#FF3A6B",
    cardAccent: "#FF6B0A",
  },
  {
    id: "Sofisticado & Intenso",
    label: "Sofisticado & Intenso",
    note: "Presença marcante em Aubergine + Creme respiro",
    swatches: ["#48105B", "#FFF8F2", "#FF6B0A"],
    stampColor: "#48105B",
    cardAccent: "#48105B",
  },
  {
    id: "Delicado & Acolhedor",
    label: "Delicado & Acolhedor",
    note: "Suavidade em Rosa acolhimento + tons claros táteis",
    swatches: ["#FFE1E9", "#FFF8F2", "#48105B"],
    stampColor: "#48105B",
    cardAccent: "#FF3A6B",
  },
  {
    id: "Cores da minha marca / festa",
    label: "Cores da minha marca / festa",
    note: "Partimos da sua identidade visual ou tema do encontro",
    swatches: ["#48105B", "#FF3A6B", "#FFE1E9"],
    stampColor: "#FF6B0A",
    cardAccent: "#FF3A6B",
  },
];

export const QUANTITY_OPTIONS = [
  "Peça única / até 5 un.",
  "6 a 25 unidades",
  "25 a 60 unidades",
  "Grupo / turma sob consulta",
];

export const SPARK_PROMPTS = [
  "Quero criar um presente personalizado com identidade para uma ocasião especial.",
  "Gostaria de conhecer as opções de oficina ou encontro criativo para um grupo de amigas.",
  "Preciso desenvolver brindes ou uma experiência criativa sob medida para a minha marca.",
];
