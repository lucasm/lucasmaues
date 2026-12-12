'use client'

import { useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'

function isJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function decodeBase64Url(segment: string) {
  if (!segment || !/^[\w-]+$/.test(segment)) {
    throw new Error('The token contains an invalid Base64URL segment.')
  }

  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
  let binary: string

  try {
    binary = atob(padded)
  } catch (cause) {
    if (cause instanceof DOMException) {
      throw new Error('The token contains invalid Base64URL data.')
    }

    throw cause
  }

  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch (cause) {
    if (cause instanceof TypeError) {
      throw new Error('The token contains a segment that is not valid UTF-8.')
    }

    throw cause
  }
}

function decodeJsonSegment(segment: string): Record<string, unknown> {
  let value: unknown

  try {
    value = JSON.parse(decodeBase64Url(segment))
  } catch (cause) {
    if (cause instanceof SyntaxError) {
      throw new Error('The token header or payload is not valid JSON.')
    }

    throw cause
  }

  if (!isJsonObject(value)) {
    throw new Error('The token header and payload must be JSON objects.')
  }

  return value
}

function decodeJwt(token: string) {
  const segments = token.trim().split('.')

  if (segments.length !== 3) {
    throw new Error('A JWT must contain three dot-separated segments.')
  }
  if (segments[2] && !/^[\w-]+$/.test(segments[2])) {
    throw new Error('The token contains an invalid Base64URL signature.')
  }

  return JSON.stringify(
    {
      header: decodeJsonSegment(segments[0]),
      payload: decodeJsonSegment(segments[1]),
      signature: segments[2] || '(empty signature)',
    },
    null,
    2
  )
}

export default function JwtTokenDecoder() {
  const [token, setToken] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  function handleDecode() {
    try {
      setOutput(decodeJwt(token))
      setError('')
    } catch (cause) {
      if (!(cause instanceof Error)) {
        throw cause
      }

      setOutput('')
      setError(cause.message)
    }
  }

  return (
    <div className={styles.tool}>
      <div className={styles.fields}>
        <TextPanel
          title="JWT Token"
          value={token}
          onChange={(value) => {
            setToken(value)
            setOutput('')
            setError('')
          }}
          placeholder="Paste a JWT token"
        />
        <TextPanel title="Decoded Token" value={output} />
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={handleDecode}>
          Decode
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p className={styles.notice}>
        Decoding only: the signature is not verified, and the token claims are
        untrusted.
      </p>
    </div>
  )
}
