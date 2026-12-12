'use client'

import { useRef, useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'
import { hmacSha256Hex } from './webCrypto'

export default function HmacSha256() {
  const [input, setInput] = useState('')
  const [secret, setSecret] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const operationId = useRef(0)

  function clearResult() {
    operationId.current += 1
    setOutput('')
    setError('')
  }

  async function handleSign() {
    const currentOperationId = ++operationId.current

    if (!secret) {
      setOutput('')
      setError('Enter a secret key to calculate the HMAC.')
      return
    }

    try {
      const signature = await hmacSha256Hex(input, secret)
      if (operationId.current !== currentOperationId) return

      setOutput(signature)
      setError('')
    } catch (cause) {
      if (!(cause instanceof Error)) {
        throw cause
      }

      if (operationId.current !== currentOperationId) return
      setOutput('')
      setError(cause.message)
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
            clearResult()
          }}
          onClear={() => {
            operationId.current += 1
            setInput('')
            setSecret('')
            setOutput('')
            setError('')
          }}
          placeholder="Enter text to sign">
          <label className={styles.secretField}>
            <span>Secret Key / Passphrase</span>
            <input
              type="password"
              autoComplete="off"
              value={secret}
              onChange={(event) => {
                setSecret(event.target.value)
                clearResult()
              }}
            />
          </label>
        </TextPanel>
        <TextPanel title="HMAC-SHA-256 (hex)" value={output} />
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => void handleSign()}>
          Calculate HMAC
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p className={styles.notice}>
        The secret key is encoded as UTF-8 and used locally to calculate an
        HMAC-SHA-256 signature.
      </p>
    </div>
  )
}
