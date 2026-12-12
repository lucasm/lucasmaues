'use client'

import { useId, useState, type ReactNode } from 'react'
import styles from './CryptoEncoderDecoder.module.css'

interface ClipboardFeedback {
  value: string
  message: string
  error: boolean
}

interface TextPanelProps {
  title: string
  value: string
  onChange?: (value: string) => void
  onClear?: () => void
  placeholder?: string
  children?: ReactNode
}

export default function TextPanel({
  title,
  value,
  onChange,
  onClear,
  placeholder,
  children,
}: TextPanelProps) {
  const textareaId = useId()
  const [clipboardFeedback, setClipboardFeedback] =
    useState<ClipboardFeedback | null>(null)

  async function handlePaste() {
    try {
      if (!navigator.clipboard?.readText || !onChange) {
        throw new Error('Clipboard access is not available in this browser.')
      }

      const pastedValue = await navigator.clipboard.readText()
      onChange(pastedValue)
      setClipboardFeedback({
        value: pastedValue,
        message: 'Pasted from clipboard.',
        error: false,
      })
    } catch (cause) {
      if (!(cause instanceof Error)) {
        throw cause
      }

      setClipboardFeedback({
        value,
        message:
          'Could not read the clipboard. You can paste directly into the field.',
        error: true,
      })
    }
  }

  async function handleCopy() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is not available in this browser.')
      }

      await navigator.clipboard.writeText(value)
      setClipboardFeedback({
        value,
        message: 'Copied to clipboard.',
        error: false,
      })
    } catch (cause) {
      if (!(cause instanceof Error)) {
        throw cause
      }

      setClipboardFeedback({
        value,
        message:
          'Could not write to the clipboard. Select and copy the result manually.',
        error: true,
      })
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <label className={styles.panelTitle} htmlFor={textareaId}>
          {title}
        </label>
        <div className={styles.panelActions}>
          {onChange ? (
            <>
              <button
                type="button"
                className={styles.panelButton}
                onClick={() => void handlePaste()}>
                Paste
              </button>
              <button
                type="button"
                className={styles.panelButton}
                onClick={() => {
                  onClear ? onClear() : onChange('')
                  setClipboardFeedback(null)
                }}>
                Clear
              </button>
            </>
          ) : (
            <button
              type="button"
              className={styles.panelButton}
              onClick={() => void handleCopy()}
              disabled={!value}>
              Copy
            </button>
          )}
        </div>
      </div>
      <textarea
        id={textareaId}
        value={value}
        onChange={(event) => {
          onChange?.(event.target.value)
          setClipboardFeedback(null)
        }}
        placeholder={placeholder}
        readOnly={!onChange}
        spellCheck={false}
        aria-live={onChange ? undefined : 'polite'}
      />
      {children}
      {clipboardFeedback?.value === value && (
        <p
          className={
            clipboardFeedback.error ? styles.error : styles.clipboardStatus
          }
          role={clipboardFeedback.error ? 'alert' : 'status'}>
          {clipboardFeedback.message}
        </p>
      )}
    </div>
  )
}
