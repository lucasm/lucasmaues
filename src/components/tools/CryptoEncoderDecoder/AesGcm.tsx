'use client'

import { useRef, useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'
import { decryptAesGcm, encryptAesGcm } from './webCrypto'

type AesOperation = 'encrypt' | 'decrypt'

export default function AesGcm() {
  const [operation, setOperation] = useState<AesOperation>('encrypt')
  const [input, setInput] = useState('')
  const [passphrase, setPassphrase] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const operationId = useRef(0)

  function clearResult() {
    operationId.current += 1
    setOutput('')
    setError('')
  }

  function changeOperation(nextOperation: AesOperation) {
    setOperation(nextOperation)
    clearResult()
  }

  async function handleTransform() {
    const currentOperationId = ++operationId.current

    if (!passphrase) {
      setOutput('')
      setError('Enter a secret key or passphrase to continue.')
      return
    }

    try {
      const result =
        operation === 'encrypt'
          ? await encryptAesGcm(input, passphrase)
          : await decryptAesGcm(input, passphrase)

      if (operationId.current !== currentOperationId) return
      setOutput(result)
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
          title={operation === 'encrypt' ? 'Plaintext' : 'Encrypted value'}
          value={input}
          onChange={(value) => {
            setInput(value)
            clearResult()
          }}
          onClear={() => {
            operationId.current += 1
            setInput('')
            setPassphrase('')
            setOutput('')
            setError('')
          }}
          placeholder={
            operation === 'encrypt'
              ? 'Enter text to encrypt'
              : 'Paste an AES-GCM v1 encrypted value'
          }>
          <label className={styles.secretField}>
            <span>Secret Key / Passphrase</span>
            <input
              type="password"
              autoComplete="off"
              value={passphrase}
              onChange={(event) => {
                setPassphrase(event.target.value)
                clearResult()
              }}
            />
          </label>
          <div
            className={styles.operationToggle}
            role="group"
            aria-label="AES-GCM operation">
            <button
              type="button"
              aria-pressed={operation === 'encrypt'}
              onClick={() => changeOperation('encrypt')}>
              Encrypt
            </button>
            <button
              type="button"
              aria-pressed={operation === 'decrypt'}
              onClick={() => changeOperation('decrypt')}>
              Decrypt
            </button>
          </div>
        </TextPanel>
        <TextPanel
          title={operation === 'encrypt' ? 'Encrypted value' : 'Plaintext'}
          value={output}
        />
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => void handleTransform()}>
          Run AES-GCM
        </button>
      </div>
      <p className={styles.notice}>
        AES-GCM uses PBKDF2-SHA-256 (250,000 iterations) with a random salt and
        IV. The output includes both values so it can be decrypted here.
      </p>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
