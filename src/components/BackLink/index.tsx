'use client'

import { IconArrowLeft } from '@tabler/icons-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import styles from './BackLink.module.css'

interface BackLinkProps {
  href: string
  children: ReactNode
  /** Larger space below the link */
  spacious?: boolean
}

// Browsers without the Navigation API return false, and follow the link as usual
const isPreviousPage = (href: string) => {
  const navigation = window.navigation as Navigation | undefined
  const index = navigation?.currentEntry?.index ?? 0
  const previousUrl = navigation?.entries()[index - 1]?.url

  return previousUrl ? new URL(previousUrl).pathname === href : false
}

export default function BackLink({
  href,
  children,
  spacious = false,
}: BackLinkProps) {
  const router = useRouter()

  // Going back, instead of opening the list again, keeps its scroll and filters
  const handleNavigate = (event: { preventDefault: () => void }) => {
    if (!isPreviousPage(href)) return

    event.preventDefault()
    router.back()
  }

  return (
    <Link
      href={href}
      onNavigate={handleNavigate}
      className={`${styles.back} ${spacious ? styles.spacious : ''}`}>
      <IconArrowLeft aria-hidden />
      {children}
    </Link>
  )
}
