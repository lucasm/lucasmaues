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
      'Lucas Maués de Menezes is a Brazilian Founder, Tech Lead, Senior Frontend & AI Engineer, with 10+ years of experience.',
    seo: 'Tech Lead and Senior Software Engineer',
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
    description: 'Os melhores produtos para produtividade e dia a dia.',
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
      'Let’s talk about your next project — Or just say hello. I’m looking forward to hearing from you.',
    title: 'Contact',
    image: DEFAULT_IMAGE,
  },
  TOOLS: {
    path: '/tools',
    description:
      'Free tools to test and audit websites and web apps for SEO, AI readiness, performance, security, accessibility, and more.',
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
