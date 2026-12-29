'use client'

import { IconCheck, IconCopy } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import styles from './CommandCopy.module.css'

type CopyStatus = 'idle' | 'copied' | 'error'

const STATUS_MESSAGE: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied to clipboard.',
  error: 'Could not copy. Select the command and copy it manually.',
}

export default function CommandCopy({ command }: { command: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle')

  useEffect(() => {
    if (status !== 'copied') return

    const timeout = window.setTimeout(() => setStatus('idle'), 2000)
    return () => window.clearTimeout(timeout)
  }, [status])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.command}>
        <code translate="no">{command}</code>
        <button type="button" onClick={handleCopy} aria-label="Copy command">
          {status === 'copied' ? (
            <IconCheck aria-hidden="true" />
          ) : (
            <IconCopy aria-hidden="true" />
          )}
        </button>
      </div>
      <p className={styles.status} role="status">
        {STATUS_MESSAGE[status]}
      </p>
    </div>
  )
}
