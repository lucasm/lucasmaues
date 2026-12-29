import { IconArrowLeft } from '@tabler/icons-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from './BackLink.module.css'

interface BackLinkProps {
  href: string
  children: ReactNode
  /** Larger space below the link */
  spacious?: boolean
}

export default function BackLink({
  href,
  children,
  spacious = false,
}: BackLinkProps) {
  return (
    <Link
      href={href}
      className={`${styles.back} ${spacious ? styles.spacious : ''}`}>
      <IconArrowLeft aria-hidden />
      {children}
    </Link>
  )
}
