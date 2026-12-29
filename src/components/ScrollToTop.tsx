'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export default function ScrollToTop() {
  const pathname = usePathname()
  const isHistoryNavigation = useRef(false)

  useEffect(() => {
    const handlePopState = () => {
      isHistoryNavigation.current = true
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    // Back and forward return to where the visitor was, like in the shop list
    if (isHistoryNavigation.current) {
      isHistoryNavigation.current = false
      return
    }

    // Links to a section, like /#about, keep their own scroll position
    if (window.location.hash) return

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
