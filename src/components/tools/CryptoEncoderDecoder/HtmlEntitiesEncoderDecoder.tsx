'use client'

import { useState } from 'react'
import styles from './CryptoEncoderDecoder.module.css'
import TextPanel from './TextPanel'

const ENCODED_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  apos: "'",
  bull: '\u2022',
  cent: '\u00a2',
  copy: '\u00a9',
  deg: '\u00b0',
  divide: '\u00f7',
  euro: '\u20ac',
  gt: '>',
  hellip: '\u2026',
  ldquo: '\u201c',
  lt: '<',
  lsquo: '\u2018',
  mdash: '\u2014',
  micro: '\u00b5',
  middot: '\u00b7',
  nbsp: '\u00a0',
  ndash: '\u2013',
  pound: '\u00a3',
  plusmn: '\u00b1',
  quot: '"',
  raquo: '\u00bb',
  reg: '\u00ae',
  sect: '\u00a7',
  times: '\u00d7',
  trade: '\u2122',
  yen: '\u00a5',
}

function encodeHtmlEntities(value: string) {
  return value.replace(/[&<>"']/g, (character) => ENCODED_ENTITIES[character])
}

function decodeHtmlEntities(value: string) {
  return value.replace(
    /&(#(?:x[\da-f]+|\d+)|[a-z][a-z\d]+);/gi,
    (entity, name: string) => {
      if (name.startsWith('#')) {
        const codePoint =
          name[1]?.toLowerCase() === 'x'
            ? Number.parseInt(name.slice(2), 16)
            : Number.parseInt(name.slice(1), 10)

        if (
          !Number.isInteger(codePoint) ||
          codePoint < 0 ||
          codePoint > 0x10ffff ||
          (codePoint >= 0xd800 && codePoint <= 0xdfff)
        ) {
          return entity
        }

        return String.fromCodePoint(codePoint)
      }

      return NAMED_ENTITIES[name.toLowerCase()] ?? entity
    }
  )
}

export default function HtmlEntitiesEncoderDecoder() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  function transform(operation: 'encode' | 'decode') {
    setOutput(
      operation === 'encode'
        ? encodeHtmlEntities(input)
        : decodeHtmlEntities(input)
    )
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
          }}
          placeholder="Enter text or HTML entities"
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
    </div>
  )
}
