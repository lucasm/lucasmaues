'use client'

import * as RadioGroup from '@radix-ui/react-radio-group'
import type { ReactNode } from 'react'
import styles from './Radio.module.css'

interface RadioProps {
  value: string
  children: ReactNode
}

export default function Radio({ value, children }: RadioProps) {
  return (
    <RadioGroup.Item className={styles.radio} value={value} translate="no">
      <RadioGroup.Indicator className={styles.indicator} />
      <span>{children}</span>
    </RadioGroup.Item>
  )
}
