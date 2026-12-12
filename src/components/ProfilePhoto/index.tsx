import { ROUTES } from '@/routes/routes'
import Link from 'next/link'
import type { JSX } from 'react'
import styles from './ProfilePhoto.module.css'

export default function ProfilePhoto(): JSX.Element {
  return (
    <div className={styles.container}>
      <Link
        href={ROUTES.CONTACT.path}
        className={styles.profile}
        aria-label="Contact Lucas Maués">
        <span className={styles.greeting}>Hey, let's talk</span>
        <img alt="" src="https://github.com/lucasm.png" />
      </Link>
    </div>
  )
}
