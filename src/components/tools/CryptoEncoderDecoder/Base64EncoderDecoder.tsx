'use client'

import { useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'

function encodeBase64(value: string) {
  const bytes = new TextEncoder().encode(value)
  let binary = ''

  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000))
  }

  return btoa(binary)
}

function decodeBase64(value: string) {
  const binary = atob(value)
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))

  return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
}

export default function Base64EncoderDecoder() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  function transform(operation: 'encode' | 'decode') {
    try {
      setOutput(
        operation === 'encode' ? encodeBase64(input) : decodeBase64(input)
      )
      setError('')
    } catch (cause) {
      if (!(cause instanceof DOMException) && !(cause instanceof TypeError)) {
        throw cause
      }

      setOutput('')
      setError('Enter valid Base64 data containing UTF-8 text.')
    }
  }

  return (
    <div className={styles.tool}>
      <div className={styles.fields}>
        <TextPanel
          title="Input"
          value={input}
          onChange={(value) => {
            setInput(value)
            setOutput('')
            setError('')
          }}
          placeholder="Enter text or Base64"
        />
        <TextPanel title="Output" value={output} />
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => transform('encode')}>
          Encode
        </button>
        <button type="button" onClick={() => transform('decode')}>
          Decode
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
