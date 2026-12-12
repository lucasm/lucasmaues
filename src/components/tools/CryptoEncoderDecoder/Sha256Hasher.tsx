'use client'

import { useRef, useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'
import { sha256Hex } from './webCrypto'

export default function Sha256Hasher() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const operationId = useRef(0)

  function clearResult() {
    operationId.current += 1
    setOutput('')
    setError('')
  }

  async function handleHash() {
    const currentOperationId = ++operationId.current

    try {
      const hash = await sha256Hex(input)
      if (operationId.current !== currentOperationId) return

      setOutput(hash)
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
          placeholder="Enter text to hash"
        />
        <TextPanel title="SHA-256 hash (hex)" value={output} />
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => void handleHash()}>
          Hash SHA-256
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
