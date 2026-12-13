const DEFAULT_IMAGE = 'https://lucasmaues.com/share.png'

export const STORE_FILTER_LABELS = {
  ALL_CATEGORIES: 'Categorias',
  ALL_BRANDS: 'Marcas',
} as const

export const ROUTES = {
  HOME: {
    path: '/',
    title: 'Lucas Maués',
    description:
      'Lucas Maués is a Brazilian Tech Lead, Senior Software Engineer, and Founder with 10+ years of experience building AI products, Frontend systems, and Banking platforms.',
    seo: 'Tech Lead & Senior AI Software Engineer',
    image: DEFAULT_IMAGE,
  },
  ABOUT: {
    path: '/#about',
    title: 'About',
  },
  WORK: {
    path: '/work',
    title: 'Work',
    description:
      'Leading teams in building scalable AI products and platforms.',
    image: DEFAULT_IMAGE,
  },
  STORE: {
    path: '/store',
    title: 'Store',
    description:
      'Minha seleção de produtos e livros essenciais. Compre com segurança e confiança.',
    image: DEFAULT_IMAGE,
  },
  MENTORSHIP: {
    path: '/mentor',
    title: 'Mentor',
    description: 'Mentoria para profissionais de TI se destacarem no mercado.',
    image: DEFAULT_IMAGE,
  },
  CONTACT: {
    path: '/contact',
    description:
      'Let’s talk about your next project—or just say hello. I’m looking forward to hearing from you.',
    title: 'Contact',
    image: DEFAULT_IMAGE,
  },
  TOOLS: {
    path: '/tools',
    description:
      'Test and audit websites and web apps for AI readiness, SEO, performance, security, accessibility, and more.',
    title: 'Tools',
    image: DEFAULT_IMAGE,
  },
  LEGAL: {
    path: '/legal',
    title: 'Privacy Policy & Terms of Service',
    description:
      'Legal information about the website lucasmaues.com, including privacy policy and terms of service.',
    image: DEFAULT_IMAGE,
  },
}
