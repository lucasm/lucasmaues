import ProfilePhoto from '@/components/ProfilePhoto'
import { IconAspiral, IconTalito } from '@/components/Svgs'
import { CONTACTS, WHATSAPP_PROJECT_URL } from '@/data/contacts'
import { ROUTES } from '@/routes/routes'
import { IconRocket, IconShoppingBag, IconSparkle } from '@tabler/icons-react'
import Link from 'next/link'
import type { ReactElement } from 'react'
import styles from './LinkHub.module.css'

interface HubLink {
  url: string
  title: string
  icon?: ReactElement
  isExternal?: boolean
}

// Ordered by priority
const HUB_LINKS: HubLink[] = [
  {
    url: WHATSAPP_PROJECT_URL,
    title: 'Chat on WhatsApp',
    icon: CONTACTS.whatsapp.icon,
    isExternal: true,
  },
  {
    url: 'https://talito.com.br/?utm_source=lucasmaues.com',
    title: 'Talito — Segurança e Inteligência Financeira',
    icon: IconTalito,
    isExternal: true,
  },
  {
    url: 'https://aspiral.app/?utm_source=lucasmaues.com',
    title: 'Aspiral — O Melhor da Internet',
    icon: IconAspiral,
    isExternal: true,
  },
  {
    url: ROUTES.MENTORSHIP.path,
    title: 'Mentoria Carreira Tech',
    icon: <IconRocket />,
  },
  {
    url: ROUTES.TOOLS.path,
    title: 'AI Skills & Web Apps Tools',
    icon: <IconSparkle />,
  },
  {
    url: ROUTES.SHOP.path,
    title: 'Produtos Recomendados',
    icon: <IconShoppingBag />,
  },
]

const SOCIAL_LINKS = [
  CONTACTS.linkedin,
  CONTACTS.github,
  CONTACTS.youtube,
  CONTACTS.instagram,
  CONTACTS.x,
  CONTACTS.email,
]

export default function LinkHub() {
  return (
    <div className={styles.hub}>
      <div className={styles.identity}>
        <ProfilePhoto />
        <div>
          <h1 translate="no">{ROUTES.HOME.title}</h1>
          <p>Founder, Tech Lead, and Senior Software Engineer</p>
        </div>
      </div>

      <ul className={styles.social}>
        {SOCIAL_LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.title}
              title={link.title}>
              {link.icon}
            </a>
          </li>
        ))}
      </ul>

      <ul className={styles.links}>
        {HUB_LINKS.map((link) => (
          <li key={link.url}>
            <Link
              href={link.url}
              target={link.isExternal ? '_blank' : undefined}
              rel={link.isExternal ? 'noopener noreferrer' : undefined}>
              {link.icon}
              <span>{link.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
