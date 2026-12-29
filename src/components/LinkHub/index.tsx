import ProfilePhoto from '@/components/ProfilePhoto'
import { IconTalito } from '@/components/Svgs'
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
    title: 'WhatsApp',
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
    url: ROUTES.MENTORSHIP.path,
    title: 'Mentoria carreira tech',
    icon: <IconRocket />,
  },
  {
    url: ROUTES.TOOLS.path,
    title: 'Free web apps audit tools',
    icon: <IconSparkle />,
  },
  {
    url: ROUTES.SHOP.path,
    title: 'Produtos recomendados',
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
