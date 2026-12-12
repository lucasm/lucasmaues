'use client'

import Button from '@/components/Button'
import { useCookiesConsent } from '@/contexts/CookiesConsentContext'

import { IconCookie } from '@tabler/icons-react'

export default function ButtonCookies() {
  const { isAccepted, isHydrated, openPopup } = useCookiesConsent()

  const statusLabel = !isHydrated
    ? 'Pending'
    : isAccepted === true
      ? 'On'
      : isAccepted === false
        ? 'Off'
        : 'Not set'

  return (
    <Button
      variant="blackBorder"
      size="small"
      onClick={openPopup}
      translate="no">
      <IconCookie />
      Cookies: {statusLabel}
    </Button>
  )
}
