export const LITTI_CONTACT = {
  instagramHandle: "@litti.lab",
  instagramUrl: "https://www.instagram.com/litti.lab/",
  /** Apenas dígitos: DDI + DDD + número (ex.: "5521999999999"). */
  whatsappNumber: "5521971045154",
} as const;

export type ShowcaseCategory =
  | "Tudo"
  | "Brindes & Kits"
  | "Impressão 3D"
  | "Papelaria Criativa"
  | "Mesa Posta & Datas";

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
    id: "swatch-papel",
    code: "AM-01",
    title: "Escala Tátil & Cores com Memória",
    subtitle: "Papéis de alta gramatura + paleta autoral",
    tag: "Papelaria Autoral",
    kind: "swatch",
    scattered: { x: -300, y: -65, rotate: -7 },
    organized: { x: -310, y: -115, rotate: 0 },
    curiosityTitle: "Imaginar começa com curiosidade",
    curiosityBody:
      "Um material, uma cor ou uma textura podem despertar caminhos diferentes. Aqui, referências e experimentos ajudam cada pessoa a descobrir o que pode criar.",
    materialSpec: "Papéis 240g a 360g • Corte de precisão",
  },
  {
    id: "cartao-encontro",
    code: "AM-02",
    title: "Criar abre possibilidades",
    subtitle: "Cartão-manifesto com borda serrilhada",
    tag: "Histórias Reais",
    kind: "postcard",
    scattered: { x: -18, y: -92, rotate: 4.5 },
    organized: { x: 0, y: -115, rotate: 0 },
    curiosityTitle: "Pessoas vêm antes do objeto",
    curiosityBody:
      "Produtos, projetos e soluções criativas ganham forma com atenção às pessoas, aos usos e às histórias por trás de cada pedido.",
    materialSpec: "Tipografia expressiva • Acabamento fosco",
  },
  {
    id: "selo-3d",
    code: "AM-03",
    title: "Relevo & Volume em Impressão 3D",
    subtitle: "Camadas precisas que saem do plano",
    tag: "Impressão 3D",
    kind: "badge3d",
    scattered: { x: 285, y: -58, rotate: -5.5 },
    organized: { x: 310, y: -115, rotate: 0 },
    curiosityTitle: "Experimentar novos caminhos",
    curiosityBody:
      "Com papel, impressão 3D e outros recursos, testamos formas, materiais e técnicas para desenvolver peças, projetos e experiências.",
    materialSpec: "Polímero PLA/Silk • Camadas de 0.16mm",
  },
  {
    id: "tag-mesa",
    code: "AM-04",
    title: "Reservado para boas conversas",
    subtitle: "Recorte arquitetônico para mesa posta",
    tag: "Mesa Posta",
    kind: "tabletag",
    scattered: { x: -275, y: 125, rotate: 6 },
    organized: { x: -310, y: 118, rotate: 0 },
    curiosityTitle: "Criar também é compartilhar",
    curiosityBody:
      "Oficinas, workshops e encontros aproximam pessoas, compartilham aprendizados e abrem espaço para criar em conjunto.",
    materialSpec: "Dupla camada + Ilhós / Encaixe seco",
  },
  {
    id: "seda-estampa",
    code: "AM-05",
    title: "Estampa Encontros Repetidos",
    subtitle: "Ritmo gráfico para envolver cada entrega",
    tag: "Identidade Tátil",
    kind: "pattern",
    scattered: { x: 16, y: 132, rotate: -3.5 },
    organized: { x: 0, y: 118, rotate: 0 },
    curiosityTitle: "O brilho no espaço entre duas partes",
    curiosityBody:
      "Nosso símbolo une duas formas curvas que, ao se encontrarem, revelam uma estrela de quatro pontas no centro vazado. Na seda e nos versos, ele se repete com respiro e leveza.",
    materialSpec: "Padrão oficial Litti Lab • Respiro generoso",
  },
  {
    id: "ficha-hibrida",
    code: "AM-06",
    title: "Ensaio Híbrido: Papel + 3D",
    subtitle: "Caixa estruturada + peça rígida sob medida",
    tag: "Brindes & Kits",
    kind: "hybrid",
    scattered: { x: 295, y: 120, rotate: 5 },
    organized: { x: 310, y: 118, rotate: 0 },
    curiosityTitle: "Ideias que viram projetos",
    curiosityBody:
      "Desenvolvemos projetos sob medida para pessoas, marcas e comunidades, combinando escuta, repertório criativo e diferentes materiais.",
    materialSpec: "Projeto multimaterial • Rio de Janeiro",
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
    eyebrow: "Inspirar • Imaginar possibilidades",
    title: "Toda criação começa com curiosidade",
    quote: "Nunca fez? Talvez seja por aí que tudo começa.",
    body: "Acreditamos que toda pessoa tem ideias que merecem espaço para existir. Inspiração, ferramentas, conhecimento e outras pessoas ajudam a descobrir novas formas de fazer acontecer.",
    highlights: [
      "Referências que despertam novas possibilidades",
      "Espaço para explorar materiais, técnicas e ideias",
      "Criatividade acessível para quem está começando",
    ],
    accent: "creme",
  },
  {
    number: "02",
    eyebrow: "Criar • Desenvolver ideias",
    title: "Ideias ganham forma no fazer",
    quote: "O que podemos criar hoje?",
    body: "Somos um laboratório de criação e experiências. Desenvolvemos produtos, projetos e soluções sob medida, unindo experimentação, conhecimento e cuidado em cada etapa.",
    highlights: [
      "Litti Cria: produtos, presentes e projetos autorais",
      "Litti Experiências: oficinas, workshops e encontros",
      "Litti Desenvolve: soluções criativas para marcas",
    ],
    accent: "rosa",
  },
  {
    number: "03",
    eyebrow: "Compartilhar • Criar em comunidade",
    title: "Juntas, as ideias vão mais longe",
    quote: "Uma ideia puxa outra.",
    body: "Criar também é trocar. A Litti Comunidade reúne encontros, aprendizados e iniciativas colaborativas para que mais mulheres explorem a criatividade e façam juntas.",
    highlights: [
      "Encontros e experiências para criar em conjunto",
      "Troca de saberes, referências e descobertas",
      "Um espaço acolhedor para experimentar e aprender",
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
    id: "kit-experiencia-hibrido",
    title: "Caixa-Experiência Híbrida (Papel + 3D)",
    category: "Brindes & Kits",
    secondaryTag: "Multimaterial",
    summary:
      "Embalagem estruturada em papel de alta gramatura combinada a objetos funcionais e tags em relevo produzidos em impressão 3D.",
    editorialNote: "Acervo Litti Lab • Espaço editorial para fotografia da edição",
    span: "wide",
    visualVariant: "caixa-hibrida",
    materials: [
      "Caixa ou luva estruturada em papel 300g+",
      "Peça autoral ou emblema em impressão 3D com acabamento acetinado",
      "Papel de seda com estampa Encontros repetidos",
      "Cartão numerado ou nominal com corte especial",
    ],
    customizable: [
      "Paleta alinhada à identidade da marca ou anfitrião",
      "Formato do objeto 3D (suporte, chaveiro escultural, marcador, selo)",
      "Mensagem individual por convidado ou cliente",
      "Tiragens enxutas ou lotes corporativos sob consulta",
    ],
    idealFor: "Boas-vindas de clientes e times, lançamentos criativos, convites de padrinhos e agradecimentos marcantes.",
    prefill: {
      occasion: "Marca & Corporativo",
      universe: "Mistura dos dois (Híbrido)",
      mood: "Sofisticado & Intenso",
      prompt: "Gostaria de criar um kit híbrido unindo papelaria estruturada e uma peça exclusiva em impressão 3D.",
    },
  },
  {
    id: "tags-relevos-3d",
    title: "Tags Esculturais & Identificadores em 3D",
    category: "Impressão 3D",
    secondaryTag: "Volume & Textura",
    summary:
      "Peças tridimensionais com tipografia tátil, iniciais, símbolos ou formas orgânicas para personalizar embalagens, malas e presentes.",
    editorialNote: "Série Polímero • Moldura pronta para foto macro de camadas",
    span: "tall",
    visualVariant: "relevo-3d",
    materials: [
      "Impressão 3D bicolor ou monocromática de alta definição",
      "Furo arquitetônico com cordão encerado, fita gorgurão ou fecho",
      "Cartela-base em papel contrastante para entrega individual",
    ],
    customizable: [
      "Nomes individuais, monogramas ou ícone da ocasião",
      "Combinação dupla de cores com relevo real (sem pintura frágil)",
      "Espessura, contorno e sistema de fixação",
    ],
    idealFor: "Viagens em grupo, eventos intimistas, identificação de brindes e lembranças duráveis.",
    prefill: {
      occasion: "Evento & Festa",
      universe: "Impressão 3D",
      mood: "Vibrante & Solar",
      prompt: "Quero desenvolver tags ou peças personalizadas em impressão 3D com nomes e cores específicas.",
    },
  },
  {
    id: "mesa-posta-autoral",
    title: "Cena Completa de Mesa Posta & Receber",
    category: "Mesa Posta & Datas",
    secondaryTag: "Anfitriões & Jantares",
    summary:
      "Menus em camadas, marcadores de lugar com base em impressão 3D e porta-guardanapos desenhados sob medida para a ocasião.",
    editorialNote: "Estúdio de Mesa • Composição pronta para registro de cena",
    span: "regular",
    visualVariant: "mesa-celebracao",
    materials: [
      "Menus recortados em arco ou silhueta orgânica (papel 250g/300g)",
      "Porta-guardanapos ou apoios de cartão impressos em 3D",
      "Tags de bebida e pequenos cartões de conversa à mesa",
    ],
    customizable: [
      "Nome de cada convidado aplicado individualmente",
      "Gastronomia/cardápio do dia diagramado com respiro editorial",
      "Peça 3D que o convidado leva consigo ao final do encontro",
    ],
    idealFor: "Jantares comemorativos, aniversários adultos, almoços de marca, Natal, Páscoa e celebrações em família.",
    prefill: {
      occasion: "Mesa posta & Receber",
      universe: "Mistura dos dois (Híbrido)",
      mood: "Delicado & Acolhedor",
      prompt: "Estou planejando uma mesa posta especial e quero combinar menus em papel com detalhes em impressão 3D.",
    },
  },
  {
    id: "papelaria-afetiva-editorial",
    title: "Papelaria Criativa em Camadas & Datas",
    category: "Papelaria Criativa",
    secondaryTag: "Papelaria criativa",
    summary:
      "Cartões em camadas, envelopes, convites e embalagens criativas desenvolvidos para diferentes ocasiões e projetos.",
    editorialNote: "Corte & Dobra • Espaço editorial para fotografia de detalhe",
    span: "regular",
    visualVariant: "papelaria-identidade",
    materials: [
      "Sobreposição de papéis coloridos na massa (sem bordas brancas)",
      "Relevos secos, janelas vazadas e selos geométricos",
      "Envelopes artesanais com forro coordenado",
    ],
    customizable: [
      "Texto autoral, dedicatória interna e paleta da pessoa presenteada",
      "Formatos especiais para vales-experiência, convites ou cartas",
      "Kits coordenados de cartões e tags pessoais",
    ],
    idealFor: "Presentes singulares, datas afetivas do calendário, papelaria pessoal e embalagens que já são metade do presente.",
    prefill: {
      occasion: "Presente especial",
      universe: "Papel & Recorte",
      mood: "Vibrante & Solar",
      prompt: "Procuro uma criação em papelaria autoral com camadas e acabamento especial para presentear.",
    },
  },
  {
    id: "objetos-bancada-3d",
    title: "Objetos de Bancada, Suportes & Peças 3D",
    category: "Impressão 3D",
    secondaryTag: "Design Utilitário",
    summary:
      "Bandejas de apoio, suportes de cartão/celular, organizadores geométricos e objetos decorativos pensados para o dia a dia.",
    editorialNote: "Linha Objetos • Moldura editorial pronta para foto em luz natural",
    span: "regular",
    visualVariant: "objetos-bancada-3d",
    materials: [
      "Filamentos selecionados com textura fosca, seda ou marmorizada",
      "Base antiderrapante opcional e embalagem em papelaria Litti Lab",
      "Personalização discreta em baixo ou alto-relevo na peça",
    ],
    customizable: [
      "Dimensões ajustadas ao uso (mesa de escritório, hall, estúdio)",
      "Assinatura da marca ou iniciais integradas ao desenho da peça",
      "Acompanha cartão explicativo do projeto",
    ],
    idealFor: "Press kits, presentes de escritório, arquitetos, estúdios criativos e uso próprio.",
    prefill: {
      occasion: "Para mim",
      universe: "Impressão 3D",
      mood: "Sofisticado & Intenso",
      prompt: "Tenho interesse em objetos utilitários/decorativos em impressão 3D com embalagem personalizada.",
    },
  },
  {
    id: "brindes-corporativos-autorais",
    title: "Brindes de Marca Fora do Lugar-Comum",
    category: "Brindes & Kits",
    secondaryTag: "Projetos B2B & Estúdios",
    summary:
      "Criamos séries sob medida que levam a identidade da sua marca a brindes, kits e experiências com cuidado autoral.",
    editorialNote: "Projetos Sob Medida • Espaço editorial para acervo B2B",
    span: "wide",
    visualVariant: "kit-boas-vindas",
    materials: [
      "Curadoria combinando papelaria fina + item autoral 3D + itens parceiros",
      "Cintas, tags, selos e fechamento manual cuidadoso",
      "Prototipagem visual prévia de cores e proporções",
    ],
    customizable: [
      "Adaptação fiel à paleta da sua marca ou campanha",
      "Personalização nominal para cada destinatário da lista",
      "Desenvolvimento desde 10 unidades até ações maiores",
    ],
    idealFor: "Agências, consultórios, marcas independentes, eventos corporativos e fim de ano com identidade.",
    prefill: {
      occasion: "Marca & Corporativo",
      universe: "Ainda quero descobrir",
      mood: "Cores da minha marca / festa",
      prompt: "Quero desenvolver brindes personalizados com cara autoral para clientes/equipe da minha marca.",
    },
  },
];

export const OCCASION_OPTIONS = [
  "Produtos e presentes personalizados",
  "Projeto para minha marca",
  "Oficina ou workshop",
  "Encontro ou comunidade",
  "Presente especial",
  "Evento & Festa",
  "Marca & Corporativo",
  "Mesa posta & Receber",
  "Para mim",
];

export const UNIVERSE_OPTIONS = [
  "Papel & Recorte",
  "Impressão 3D",
  "Mistura dos dois (Híbrido)",
  "Mesa Posta completa",
  "Ainda quero descobrir",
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
    note: "Presença marcante em Aubergine criação + Creme respiro",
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
  "60+ unidades (lote)",
];

export const SPARK_PROMPTS = [
  "Quero criar produtos ou presentes personalizados.",
  "Quero desenvolver um projeto criativo para minha marca.",
  "Quero participar de uma oficina, workshop ou encontro criativo.",
];
