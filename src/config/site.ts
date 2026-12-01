/**
 * Configuração central da marca Tchin Digital.
 * Todo dado institucional editável fica aqui. Campos vazios ("") não são
 * renderizados no site.
 */

export const siteConfig = {
  name: "Tchin Digital",
  shortName: "Tchin",
  tagline: "Seu negócio, novos mercados, infinitas possibilidades.",
  description:
    "Agência digital: e-commerce e lojas virtuais, landing pages, sites institucionais, gestão de redes sociais e design de marca. Atendimento remoto para todo o Brasil.",
  institutional:
    "Unimos tecnologia, design e estratégia para criar lojas virtuais, sites e marcas que valorizam o seu negócio e transformam oportunidades em vendas.",
  serviceArea: "Atendimento para todo o Brasil",
  locale: "pt_BR",

  contact: {
    /** Número no formato internacional, somente dígitos (usado no wa.me). */
    whatsappNumber: "5512987063836",
    /** Número formatado para exibição. */
    whatsappDisplay: "(12) 98706-3836",
    /** Número no formato E.164 (usado em dados estruturados). */
    whatsappE164: "+55-12-98706-3836",
    email: "agenciatchin@gmail.com",
    /** Perfil do Instagram (exibição). */
    instagramHandle: "@tchindigital",
    /** Mensagem padrão do botão flutuante e dos links diretos de WhatsApp. */
    whatsappDefaultMessage:
      "Olá! Conheci a Tchin Digital pelo site e gostaria de saber mais sobre os serviços.",
  },

  /** Redes sociais. Só são exibidos os links preenchidos. */
  social: {
    instagram: "https://www.instagram.com/tchindigital/",
    linkedin: "",
    facebook: "",
    github: "",
  },

  legal: {
    /** TODO: preencher (opcional). CNPJ ou CPF do responsável. Não é exibido enquanto vazio. */
    document: "",
    /** Data da última atualização da Política de Privacidade (AAAA-MM-DD). */
    privacyPolicyUpdatedAt: "2026-11-20",
  },
} as const;

export type SocialNetwork = keyof typeof siteConfig.social;

/** Links do menu principal (âncoras das seções da landing page). */
export const navItems = [
  { id: "inicio", label: "Início" },
  { id: "solucoes", label: "Serviços" },
  { id: "loja-virtual", label: "Loja virtual" },
  { id: "modelos", label: "Modelos" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "contato", label: "Contato" },
  { id: "sobre", label: "Sobre a Tchin" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

/** Âncora do formulário de orçamento. */
export const QUOTE_ANCHOR = "orcamento";
