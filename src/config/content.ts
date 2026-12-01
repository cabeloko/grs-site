/**
 * Textos das seções da landing page.
 * Edite aqui para alterar o conteúdo sem mexer nos componentes.
 */

export const heroContent = {
  eyebrow: "Agência digital",
  title: "Seu negócio, novos mercados, infinitas possibilidades.",
  subtitle:
    "Criamos lojas virtuais, sites, landing pages, identidades de marca e cuidamos das suas redes sociais. Tecnologia, design e estratégia para o seu negócio vender mais no digital.",
  support: "Atendimento para todo o Brasil.",
  primaryCta: "Vamos conversar",
  secondaryCta: "Conheça os serviços",
};

/** Itens da faixa animada abaixo do Hero. */
export const marqueeItems = [
  "E-commerce",
  "Loja virtual",
  "Landing page",
  "Site institucional",
  "One-page",
  "Redes sociais",
  "Branding",
  "Marketplaces",
];

export type ServiceIcon = "store" | "target" | "monitor" | "megaphone" | "pen-tool";

export type Service = {
  title: string;
  description: string;
  icon: ServiceIcon;
  /** Âncora opcional para saber mais (ex.: seção da loja virtual). */
  href?: string;
};

export const solutionsContent = {
  eyebrow: "Serviços",
  title: "O que a Tchin Digital faz pelo seu negócio",
  subtitle:
    "Da loja virtual à identidade da marca: soluções digitais pensadas para valorizar o seu negócio e gerar resultados.",
  scopeNote:
    "O escopo de cada projeto é definido no orçamento, de acordo com as necessidades do seu negócio.",
  moreLabel: "Saiba mais",
  services: [
    {
      title: "E-commerce e Loja Virtual",
      description:
        "Lojas virtuais modernas, seguras e estratégicas, com meios de pagamento, frete e integração com marketplaces.",
      icon: "store",
      href: "#loja-virtual",
    },
    {
      title: "Landing Page",
      description:
        "Páginas focadas em conversão para apresentar ofertas, lançar produtos e gerar contatos.",
      icon: "target",
    },
    {
      title: "Site Institucional e One-Page",
      description:
        "Sites responsivos e personalizados que apresentam sua empresa com credibilidade, em várias páginas ou em uma só.",
      icon: "monitor",
    },
    {
      title: "Gestão de Redes Sociais",
      description:
        "Planejamento, criação de conteúdo e acompanhamento das suas redes para fortalecer a presença da marca.",
      icon: "megaphone",
    },
    {
      title: "Design e Desenvolvimento de Marca",
      description:
        "Logotipo, paleta de cores e identidade visual que traduzem a essência do seu negócio.",
      icon: "pen-tool",
    },
  ] satisfies Service[],
};

/** Seção "Como funcionamos": e-commerce e loja virtual. */
export const ecommerceContent = {
  eyebrow: "Como funcionamos",
  title: "Transformamos sua loja em um negócio sem fronteiras.",
  paragraphs: [
    "Desenvolvemos lojas virtuais modernas, intuitivas e estratégicas, projetadas para proporcionar uma excelente experiência de compra e potencializar suas vendas no ambiente digital.",
    "Na Tchin Digital, unimos tecnologia, design e estratégia comercial para criar e-commerces personalizados, responsivos e preparados para acompanhar o crescimento do seu negócio.",
    "Além do desenvolvimento da sua loja virtual, trabalhamos com a integração aos principais marketplaces do mercado, como Mercado Livre, Shopee e TikTok Shop, conforme as necessidades da sua operação, ampliando seus canais de venda e as possibilidades de alcançar novos consumidores.",
    "Nosso compromisso vai além da criação de um site: entregamos soluções digitais que valorizam sua marca, facilitam sua operação e transformam oportunidades em vendas.",
  ],
  marketplacesLabel: "Integração com marketplaces",
  marketplaces: ["Mercado Livre", "Shopee", "TikTok Shop"],
  solutionsTitle: "Nossas soluções",
  solutions: [
    "Desenvolvimento personalizado de lojas virtuais",
    "Integração com marketplaces",
    "Design profissional e responsivo",
    "Integração com meios de pagamento e frete",
    "Otimização para mecanismos de busca (SEO)",
    "Estrutura estratégica voltada à conversão",
    "Experiência de compra intuitiva e segura",
  ],
  closingTitle: "Sua marca, novos mercados, infinitas possibilidades.",
  closingText:
    "Dê o próximo passo na transformação digital do seu negócio com a Tchin Digital.",
  cta: "Quero criar minha loja virtual",
  whatsappMessage:
    "Olá! Vim pelo site da Tchin Digital e quero criar minha loja virtual.",
};

export type DifferentialIcon =
  | "smartphone"
  | "gauge"
  | "palette"
  | "code"
  | "compass"
  | "search"
  | "plug"
  | "handshake"
  | "globe";

export type Differential = {
  title: string;
  description: string;
  icon: DifferentialIcon;
  /** Tamanho no bento grid. */
  size: "lg" | "md" | "sm" | "wide";
  /** Ilustração opcional exibida no card. */
  visual?: "responsive" | "performance" | "remote";
};

export const differentialsContent = {
  eyebrow: "Diferenciais",
  title: "Atenção aos detalhes em cada etapa",
  subtitle:
    "Cada projeto é construído para representar bem a sua marca e facilitar a vida de quem compra de você.",
  items: [
    {
      title: "Experiência adaptada ao celular",
      icon: "smartphone",
      description:
        "Layouts pensados primeiro para telas pequenas e ajustados para tablets e computadores.",
      size: "lg",
      visual: "responsive",
    },
    {
      title: "Boas práticas de desempenho",
      icon: "gauge",
      description:
        "Imagens otimizadas, código enxuto e carregamento rápido para não perder visitantes.",
      size: "md",
      visual: "performance",
    },
    {
      title: "Design moderno e profissional",
      icon: "palette",
      description: "Visual alinhado à identidade da sua marca.",
      size: "sm",
    },
    {
      title: "Desenvolvimento personalizado",
      icon: "code",
      description: "Estrutura criada a partir das necessidades do seu negócio.",
      size: "sm",
    },
    {
      title: "Navegação intuitiva",
      icon: "compass",
      description: "Informações organizadas para o visitante encontrar o que procura.",
      size: "sm",
    },
    {
      title: "Estrutura preparada para SEO",
      icon: "search",
      description:
        "Base técnica que ajuda os mecanismos de busca a entender seu site.",
      size: "sm",
    },
    {
      title: "Integração com canais de contato",
      icon: "plug",
      description: "WhatsApp, Instagram e e-mail a um clique.",
      size: "sm",
    },
    {
      title: "Acompanhamento de cada projeto",
      icon: "handshake",
      description: "Comunicação próxima do primeiro contato à publicação.",
      size: "sm",
    },
    {
      title: "Atendimento remoto para todo o Brasil",
      icon: "globe",
      description:
        "Todo o processo acontece on-line, onde quer que sua empresa esteja.",
      size: "wide",
      visual: "remote",
    },
  ] satisfies Differential[],
};

export const processContent = {
  eyebrow: "Como funciona",
  title: "Um processo claro, do primeiro contato à publicação",
  steps: [
    {
      number: "01",
      title: "Entendimento do projeto",
      description: "Conversamos sobre seu negócio, objetivos e necessidades.",
    },
    {
      number: "02",
      title: "Planejamento",
      description: "Definimos estrutura, conteúdo e direção visual.",
    },
    {
      number: "03",
      title: "Desenvolvimento",
      description:
        "Construímos a solução com foco em design, usabilidade e funcionamento.",
    },
    {
      number: "04",
      title: "Revisão e publicação",
      description:
        "Realizamos os ajustes finais e preparamos o site para publicação.",
    },
  ],
  ctaTitle: "Vamos conversar sobre o seu projeto?",
  ctaButton: "Fale conosco",
};

export const portfolioContent = {
  eyebrow: "Modelos",
  title: "Modelos de site",
  subtitle:
    "Exemplos de layout que podem ser personalizados com a identidade, os textos e as fotos do seu negócio.",
  /** Aviso obrigatório: os modelos usam conteúdo de demonstração. */
  disclaimer:
    "Os nomes, endereços, números, depoimentos e fotos dos modelos são fictícios ou de banco de imagens, apenas para demonstração.",
  visitLabel: "Ver modelo",
};

export const contactContent = {
  eyebrow: "Contato",
  title: "Solicite seu orçamento sem compromisso",
  subtitle:
    "Preencha os campos abaixo e sua mensagem chega pronta no nosso WhatsApp.",
  alternativesTitle: "Prefere falar diretamente?",
  submitLabel: "Enviar orçamento pelo WhatsApp",
  submitHint:
    "Ao clicar, o WhatsApp será aberto com sua mensagem pronta. Basta revisar e confirmar o envio.",
  privacyNotice:
    "Os dados preenchidos são usados apenas para compor sua mensagem e não ficam armazenados neste site. O envio acontece pelo WhatsApp.",
};

export type FaqItem = { question: string; answer: string };

/** TODO: revisar textos. Respostas sem preços, prazos fixos ou garantias. */
export const faqContent = {
  eyebrow: "Dúvidas frequentes",
  title: "Perguntas frequentes",
  items: [
    {
      question: "Quanto custa desenvolver um site ou uma loja virtual?",
      answer:
        "O valor depende do tipo de projeto, da quantidade de páginas, das funcionalidades e dos serviços complementares escolhidos. Por isso, cada orçamento é feito sob medida, depois de entendermos as necessidades do seu negócio. Preencha o formulário e enviaremos uma proposta personalizada.",
    },
    {
      question: "Quanto tempo leva para criar meu site?",
      answer:
        "O prazo varia conforme o escopo do projeto e a disponibilidade dos conteúdos, como textos, imagens e logotipo. Uma estimativa de prazo é apresentada junto com o orçamento.",
    },
    {
      question: "Meu site funcionará no celular?",
      answer:
        "Sim. Todos os sites são desenvolvidos de forma responsiva, com o layout adaptado para celulares, tablets e computadores.",
    },
    {
      question: "Posso utilizar meu próprio domínio?",
      answer:
        "Sim. Se você já tem um domínio, ele pode ser configurado no novo site. Se ainda não tem, podemos orientar no registro e na configuração, conforme o escopo contratado.",
    },
    {
      question: "Meu site poderá aparecer no Google?",
      answer:
        "O site é desenvolvido com boas práticas técnicas de SEO e pode ser cadastrado no Google Search Console para acompanhar a indexação. O posicionamento nos resultados de busca depende de vários fatores externos, como concorrência e conteúdo, então não é possível garantir uma posição específica.",
    },
    {
      question: "Como funciona o processo de contratação?",
      answer:
        "Você envia sua solicitação pelo formulário ou pelo WhatsApp, conversamos para entender o projeto e enviamos uma proposta com escopo, prazo estimado e valores. Com a proposta aprovada, iniciamos o planejamento e o desenvolvimento.",
    },
    {
      question: "Posso solicitar alterações ou novas funcionalidades posteriormente?",
      answer:
        "Sim. Depois da publicação, ajustes e novas funcionalidades podem ser solicitados e serão avaliados e orçados de acordo com cada necessidade.",
    },
    {
      question: "Minha loja virtual pode vender também nos marketplaces?",
      answer:
        "Sim. Trabalhamos com a integração aos principais marketplaces, como Mercado Livre, Shopee e TikTok Shop, conforme as necessidades da sua operação. As integrações são definidas no orçamento.",
    },
    {
      question: "Vocês também cuidam das redes sociais e da identidade visual?",
      answer:
        "Sim. Além de sites e lojas virtuais, oferecemos gestão de redes sociais e design e desenvolvimento de marca, que podem ser contratados separadamente ou junto com o seu projeto.",
    },
    {
      question: "Vocês atendem a minha cidade?",
      answer:
        "Sim. O atendimento é remoto para todo o Brasil. Todas as etapas, da conversa inicial à publicação, acontecem on-line.",
    },
  ] satisfies FaqItem[],
};

export const aboutContent = {
  eyebrow: "Sobre a Tchin",
  title: "Grandes ideias nascem de verdadeiras conexões.",
  paragraphs: [
    "A Tchin Digital nasceu da amizade entre dois profissionais que, movidos pela paixão, pela criatividade e pelo espírito empreendedor, decidiram unir seus talentos com um propósito em comum: transformar marcas e impulsionar negócios no universo digital.",
    "Mais do que uma agência de marketing e tecnologia, somos o resultado de uma parceria verdadeira, que acredita no poder das conexões, da inovação e da estratégia para transformar ideias em resultados.",
    "Combinamos criatividade, conhecimento técnico e visão estratégica para desenvolver soluções em sites institucionais, e-commerce, landing pages, redes sociais, publicidade e identidade visual. Cada projeto é desenvolvido de forma personalizada, respeitando a essência, as necessidades e os objetivos dos nossos clientes.",
    "Acreditamos que o sucesso de uma marca começa na forma como ela se conecta com as pessoas. Por isso, construímos experiências digitais autênticas, relevantes e impactantes, capazes de fortalecer marcas e criar novas oportunidades de crescimento.",
    "Carregamos em nossa essência a energia de quem sonha alto, a criatividade de quem pensa diferente e o comprometimento de quem busca a excelência em cada projeto.",
  ],
  closing:
    "Somos a Tchin Digital. Uma amizade que se tornou propósito, uma parceria que transforma ideias e uma agência que impulsiona negócios.",
  mission: {
    title: "Nossa missão",
    text: "Conectar marcas e pessoas por meio da criatividade, da estratégia e da tecnologia, desenvolvendo soluções digitais que agregam valor, fortalecem negócios e geram resultados.",
  },
  vision: {
    title: "Nossa visão",
    text: "Ser referência em soluções digitais, reconhecida pela excelência, pela inovação e pela capacidade de transformar desafios em oportunidades de crescimento para os nossos clientes.",
  },
  values: {
    title: "Nossos valores",
    items: [
      "Criatividade com propósito",
      "Inovação constante",
      "Excelência em cada projeto",
      "Ética e transparência",
      "Comprometimento com resultados",
      "Conexões e parcerias verdadeiras",
      "Paixão pelo que fazemos",
    ],
  },
};
