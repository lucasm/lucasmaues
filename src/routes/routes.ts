const DEFAULT_IMAGE = 'https://lucasmaues.com/share.png'

export const SHOP_FILTER_LABELS = {
  ALL_CATEGORIES: 'Categorias',
  ALL_BRANDS: 'Marcas',
} as const

export const ROUTES = {
  HOME: {
    path: '/',
    title: 'Lucas Maués',
    description:
      'Lucas Maués is a Brazilian Founder, Tech Lead, and Senior Software Engineer with 10+ years of experience specializing in AI, Frontend, and Banking platforms.',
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
  SHOP: {
    path: '/shop',
    title: 'Shop',
    description:
      'Meus produtos e livros recomendados, para você comprar com segurança e confiança.',
    image: DEFAULT_IMAGE,
  },
  MENTORSHIP: {
    path: '/mentor',
    title: 'Mentoria',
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
      'Free skills & tools to audit your Web Apps for AI readiness, SEO, performance, security, accessibility, and more.',
    title: 'AI Skills & Tools',
    image: DEFAULT_IMAGE,
  },
  LEGAL: {
    path: '/legal',
    title: 'Privacy Policy & Terms of Use',
    description:
      'Legal information about the website lucasmaues.com, including privacy policy and terms of use.',
    image: DEFAULT_IMAGE,
  },
}
