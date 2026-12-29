'use client'
import { useCookiesConsent } from '@/contexts/CookiesConsentContext'
import { useEffect, useRef } from 'react'
import styles from './CookieBanner.module.css'

const ANIMATION_DURATION = 350 // ms — synced with CSS slideDownFadeOut

const CookieBanner = () => {
  const { isAccepted, isHydrated, accept, reject } = useCookiesConsent()
  const bannerRef = useRef<HTMLDivElement>(null)
  const isHidingRef = useRef(false)

  // Reset hiding flag when banner is reopened
  useEffect(() => {
    if (isAccepted === null) {
      isHidingRef.current = false
      if (bannerRef.current) {
        bannerRef.current.classList.remove(styles.slideDown)
        bannerRef.current.classList.add(styles.slideUp)
        bannerRef.current.style.pointerEvents = 'auto'
      }
    }
  }, [isAccepted])

  if (!isHydrated) return null
  if (isAccepted !== null) return null

  const handleClose = (action: () => void) => {
    if (isHidingRef.current) return
    isHidingRef.current = true
    if (bannerRef.current) {
      bannerRef.current.style.pointerEvents = 'none'
      bannerRef.current.classList.add(styles.slideDown)
      bannerRef.current.classList.remove(styles.slideUp)
    }
    const timer = setTimeout(() => {
      action()
    }, ANIMATION_DURATION)
    return () => clearTimeout(timer)
  }

  return (
    <div
      data-testid="cookie-banner"
      ref={bannerRef}
      className={`${styles.cookieBanner} ${styles.slideUp}`}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie Consent">
      <p className={styles.message}>
        Cookies help us improve your experience, analyze traffic, and measure
        ads. Learn more in our{' '}
        <a href="/legal" className={styles.link}>
          Privacy Policy
        </a>
        .
      </p>
      <div className={styles.buttonGroup}>
        <button
          data-testid="reject-button"
          type="button"
          className={`${styles.btn} ${styles.btnReject}`}
          onClick={() => handleClose(reject)}>
          Reject
        </button>
        <button
          data-testid="accept-button"
          type="button"
          className={`${styles.btn} ${styles.btnAccept}`}
          onClick={() => handleClose(accept)}>
          Accept
        </button>
      </div>
    </div>
  )
}

export default CookieBanner
