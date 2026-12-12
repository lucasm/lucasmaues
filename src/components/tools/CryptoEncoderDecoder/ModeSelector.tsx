'use client'

import Radio from '@/components/tools/Radio'
import * as RadioGroup from '@radix-ui/react-radio-group'
import { CRYPTO_MODE_IDS, isCryptoModeId, type CryptoModeId } from './constants'

interface ModeSelectorProps {
  value: CryptoModeId
  onValueChange: (value: CryptoModeId) => void
}

export default function ModeSelector({
  value,
  onValueChange,
}: ModeSelectorProps) {
  return (
    <RadioGroup.Root
      value={value}
      onValueChange={(nextValue) => {
        if (isCryptoModeId(nextValue)) {
          onValueChange(nextValue)
        }
      }}
      aria-label="Encoder type">
      <Radio value={CRYPTO_MODE_IDS.URL}>URL</Radio>
      <Radio value={CRYPTO_MODE_IDS.BASE64}>Base64</Radio>
      <Radio value={CRYPTO_MODE_IDS.JWT}>JWT Token</Radio>
      <Radio value={CRYPTO_MODE_IDS.HTML_ENTITIES}>HTML Entities</Radio>
      <Radio value={CRYPTO_MODE_IDS.SHA_256}>SHA-256</Radio>
      <Radio value={CRYPTO_MODE_IDS.HMAC}>HMAC-SHA-256</Radio>
      <Radio value={CRYPTO_MODE_IDS.AES_GCM}>AES-GCM</Radio>
    </RadioGroup.Root>
  )
}
