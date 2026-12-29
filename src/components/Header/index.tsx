'use client'

import { ROUTES } from '@/routes/routes'
import {
  IconAt,
  IconHash,
  IconHome,
  IconMenu2,
  IconRocket,
  IconShoppingBag,
  IconSparkle,
  IconX,
} from '@tabler/icons-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type ReactElement } from 'react'
import Style from './Header.module.css'

interface HeaderLink {
  url: string
  text: string
  icon: ReactElement
}

const LINKS: HeaderLink[] = [
  // The home page is the about page
  {
    url: ROUTES.HOME.path,
    text: ROUTES.ABOUT.title,
    icon: <IconHome />,
  },
  {
    url: ROUTES.WORK.path,
    text: ROUTES.WORK.title,
    icon: <IconHash />,
  },
  {
    url: ROUTES.SHOP.path,
    text: ROUTES.SHOP.title,
    icon: <IconShoppingBag />,
  },
  {
    url: ROUTES.MENTORSHIP.path,
    text: ROUTES.MENTORSHIP.title,
    icon: <IconRocket />,
  },
  {
    url: ROUTES.TOOLS.path,
    text: ROUTES.TOOLS.title,
    icon: <IconSparkle />,
  },
  {
    url: ROUTES.CONTACT.path,
    text: ROUTES.CONTACT.title,
    icon: <IconAt />,
  },
]

export default function Header() {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDialogElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const closeMenu = () => menuRef.current?.close()

  // The router keeps the scroll position when the link is the current page
  const handleLinkClick = (url: string) => {
    closeMenu()
    if (url === pathname) window.scrollTo({ top: 0 })
  }

  const getCurrent = (url: string) =>
    pathname === url || (url !== '/' && pathname.startsWith(`${url}/`))
      ? 'page'
      : undefined

  // On wide screens the header turns into a floating bar once the page scrolls
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // The menu is hidden on wide screens: close it so the page is not left inert
  useEffect(() => {
    const wideScreen = window.matchMedia('(min-width: 700px)')
    wideScreen.addEventListener('change', closeMenu)
    return () => wideScreen.removeEventListener('change', closeMenu)
  }, [])

  return (
    <header className={`${Style.header} ${isScrolled ? Style.scrolled : ''}`}>
      <div className={Style.bar}>
        <Link href={ROUTES.HOME.path} className={Style.logo} translate="no">
          {ROUTES.HOME.title}
        </Link>

        <nav className={Style.nav} aria-label="Main navigation">
          <ul>
            {LINKS.map((link) => (
              <li key={link.url}>
                <Link
                  href={link.url}
                  aria-current={getCurrent(link.url)}
                  onClick={() => handleLinkClick(link.url)}
                  translate="no">
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={Style.menuButton}
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menuRef.current?.showModal()}>
          <IconMenu2 />
        </button>
      </div>

      <dialog ref={menuRef} className={Style.menu} aria-label="Menu">
        <div className={Style.bar}>
          <Link
            href={ROUTES.HOME.path}
            className={Style.logo}
            onClick={closeMenu}
            translate="no">
            {ROUTES.HOME.title}
          </Link>

          <button
            type="button"
            className={Style.menuButton}
            aria-label="Close menu"
            onClick={closeMenu}>
            <IconX />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          <ul>
            {LINKS.map((link) => (
              <li key={link.url}>
                <Link
                  href={link.url}
                  aria-current={getCurrent(link.url)}
                  onClick={() => handleLinkClick(link.url)}>
                  {link.icon}
                  <span translate="no">{link.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  )
}
