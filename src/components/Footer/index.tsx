import ButtonCookies from '@/components/ButtonCookies'
import ButtonTheme from '@/components/ButtonTheme'
import { IconLucasMaues } from '@/components/Svgs'
import Link from 'next/link'
import { ROUTES } from '../../routes/routes'
import styles from './Footer.module.css'

export default function Footer() {
  const getYear = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <ul className={styles.footerLinks}>
          <li>
            <div className={styles.copyright}>
              <div className={styles.linkSvg}>
                <IconLucasMaues />
              </div>
              <span>
                <Link href={ROUTES.HOME.path}>{ROUTES.HOME.title}</Link>{' '}
                Copyright © {getYear}. All rights reserved. Made in Brazil.
              </span>
            </div>
          </li>
          <li>
            <Link href="/">{ROUTES.ABOUT.title}</Link>
          </li>
          <li>
            <Link href={ROUTES.WORK.path}>{ROUTES.WORK.title}</Link>
          </li>
          <li>
            <Link href={ROUTES.SHOP.path}>{ROUTES.SHOP.title}</Link>
          </li>
          <li>
            <Link href={ROUTES.MENTORSHIP.path}>{ROUTES.MENTORSHIP.title}</Link>
          </li>
          <li>
            <Link href={ROUTES.TOOLS.path}>{ROUTES.TOOLS.title}</Link>
          </li>
          <li>
            <Link href={ROUTES.CONTACT.path}>{ROUTES.CONTACT.title}</Link>
          </li>
          <li>
            <Link href={ROUTES.LEGAL.path}>{ROUTES.LEGAL.title}</Link>
          </li>
          <li>
            <ButtonCookies />
          </li>

          <li>
            <ButtonTheme />
          </li>
        </ul>
      </div>
    </footer>
  )
}
