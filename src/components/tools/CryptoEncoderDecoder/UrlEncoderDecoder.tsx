'use client'

import { useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'

export default function UrlEncoderDecoder() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  function transform(operation: 'encode' | 'decode') {
    try {
      setOutput(
        operation === 'encode'
          ? encodeURIComponent(input)
          : decodeURIComponent(input)
      )
      setError('')
    } catch (cause) {
      if (!(cause instanceof URIError)) {
        throw cause
      }

      setOutput('')
      setError('The input contains an invalid URL-encoded sequence.')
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
          placeholder="Enter text or a URL"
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
