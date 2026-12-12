import {
  IconAbout,
  IconContent,
  IconMentor,
  IconStore,
} from '@/components/Svgs'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { ROUTES } from '../../routes/routes'

import { IconHash, IconSparkle } from '@tabler/icons-react'
import ProfilePhoto from '../ProfilePhoto'
import Style from './Header.module.css'

interface HeaderLink {
  url: string
  text: string
  icon: ReactElement
}

const HeaderLinks: HeaderLink[] = [
  {
    url: '/',
    text: ROUTES.ABOUT.title,
    icon: <IconAbout />,
  },
  {
    url: ROUTES.WORK.path,
    text: ROUTES.WORK.title,
    icon: <IconHash />,
  },
  {
    url: ROUTES.STORE.path,
    text: ROUTES.STORE.title,
    icon: <IconStore />,
  },
  {
    url: ROUTES.MENTORSHIP.path,
    text: ROUTES.MENTORSHIP.title,
    icon: <IconMentor />,
  },
  {
    url: ROUTES.TOOLS.path,
    text: ROUTES.TOOLS.title,
    icon: <IconSparkle />,
  },
  {
    url: ROUTES.CONTACT.path,
    text: ROUTES.CONTACT.title,
    icon: <IconContent />,
  },
]

export default function Header() {
  return (
    <>
      <header className={Style.header}>
        <div className={Style.headerContainer}>
          <Link href="/" className={Style.logo}>
            {ROUTES.HOME.title}
          </Link>

          <ProfilePhoto />
        </div>
      </header>

      <nav className={Style.nav} aria-label="Main navigation">
        <ul>
          {HeaderLinks.map((link: HeaderLink) => (
            <li key={link.url}>
              <Link href={link.url}>
                {link.icon}
                <span translate="no">{link.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
