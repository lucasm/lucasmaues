'use client'

import { useEffect, useState, type ReactNode } from 'react'
import AesGcm from './AesGcm'
import Base64EncoderDecoder from './Base64EncoderDecoder'
import HmacSha256 from './HmacSha256'
import HtmlEntitiesEncoderDecoder from './HtmlEntitiesEncoderDecoder'
import {
  CRYPTO_MODE_IDS,
  CRYPTO_MODE_QUERY_PARAMETER,
  isCryptoModeId,
  type CryptoModeId,
} from './constants'
import JwtTokenDecoder from './JwtTokenDecoder'
import ModeSelector from './ModeSelector'
import Sha256Hasher from './Sha256Hasher'
import UrlEncoderDecoder from './UrlEncoderDecoder'
import styles from './CryptoEncoderDecoder.module.css'

function renderMode(mode: CryptoModeId): ReactNode {
  switch (mode) {
    case CRYPTO_MODE_IDS.URL:
      return <UrlEncoderDecoder />
    case CRYPTO_MODE_IDS.BASE64:
      return <Base64EncoderDecoder />
    case CRYPTO_MODE_IDS.JWT:
      return <JwtTokenDecoder />
    case CRYPTO_MODE_IDS.HTML_ENTITIES:
      return <HtmlEntitiesEncoderDecoder />
    case CRYPTO_MODE_IDS.SHA_256:
      return <Sha256Hasher />
    case CRYPTO_MODE_IDS.HMAC:
      return <HmacSha256 />
    case CRYPTO_MODE_IDS.AES_GCM:
      return <AesGcm />
  }

  const unsupportedMode: never = mode
  throw new Error(`Unsupported crypto encoder mode: ${unsupportedMode}`)
}

export default function CryptoEncoderDecoder() {
  const [mode, setMode] = useState<CryptoModeId>(CRYPTO_MODE_IDS.URL)

  function handleModeChange(nextMode: CryptoModeId) {
    setMode(nextMode)

    const url = new URL(window.location.href)
    url.searchParams.set(CRYPTO_MODE_QUERY_PARAMETER, nextMode)
    window.history.replaceState(window.history.state, '', url)
  }

  useEffect(() => {
    const requestedMode = new URLSearchParams(window.location.search).get(
      CRYPTO_MODE_QUERY_PARAMETER
    )

    if (isCryptoModeId(requestedMode)) {
      setMode(requestedMode)
    }
  }, [])

  return (
    <div className={styles.encoder}>
      <ModeSelector value={mode} onValueChange={handleModeChange} />
      {renderMode(mode)}
    </div>
  )
}
