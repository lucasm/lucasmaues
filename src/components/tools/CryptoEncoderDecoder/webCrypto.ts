const AES_ENVELOPE_PREFIX = 'aes-gcm:v1'
const AES_SALT_LENGTH = 16
const AES_IV_LENGTH = 12
const AES_TAG_LENGTH = 128
const PBKDF2_ITERATIONS = 250_000

function getSubtleCrypto() {
  const subtle = window.crypto?.subtle

  if (!subtle) {
    throw new Error('Web Crypto is unavailable. Use a secure HTTPS connection.')
  }

  return subtle
}

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(
    ''
  )
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength)
  copy.set(bytes)
  return copy.buffer
}

function toBase64Url(bytes: Uint8Array) {
  let binary = ''

  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000))
  }

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(value: string) {
  if (!/^[\w-]+$/.test(value) || value.length % 4 === 1) {
    throw new Error('The encrypted value has an invalid Base64URL segment.')
  }

  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
  let binary: string

  try {
    binary = atob(padded)
  } catch (cause) {
    if (cause instanceof DOMException) {
      throw new Error('The encrypted value has invalid Base64URL data.')
    }

    throw cause
  }

  return Uint8Array.from(binary, (character) => character.charCodeAt(0))
}

async function deriveAesKey(passphrase: string, salt: Uint8Array) {
  const subtle = getSubtleCrypto()
  const material = await subtle.importKey(
    'raw',
    new TextEncoder().encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey']
  )

  return subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: toArrayBuffer(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  )
}

export async function sha256Hex(value: string) {
  const digest = await getSubtleCrypto().digest(
    'SHA-256',
    new TextEncoder().encode(value)
  )

  return toHex(new Uint8Array(digest))
}

export async function hmacSha256Hex(value: string, secret: string) {
  const subtle = getSubtleCrypto()
  const key = await subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(value)
  )

  return toHex(new Uint8Array(signature))
}

export async function encryptAesGcm(value: string, passphrase: string) {
  const subtle = getSubtleCrypto()
  const salt = window.crypto.getRandomValues(new Uint8Array(AES_SALT_LENGTH))
  const iv = window.crypto.getRandomValues(new Uint8Array(AES_IV_LENGTH))
  const key = await deriveAesKey(passphrase, salt)
  const ciphertext = await subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: AES_TAG_LENGTH },
    key,
    new TextEncoder().encode(value)
  )

  return [
    AES_ENVELOPE_PREFIX,
    toBase64Url(salt),
    toBase64Url(iv),
    toBase64Url(new Uint8Array(ciphertext)),
  ].join(':')
}

export async function decryptAesGcm(envelope: string, passphrase: string) {
  const [prefix, version, saltValue, ivValue, ciphertextValue, ...extra] =
    envelope.trim().split(':')

  if (
    prefix !== 'aes-gcm' ||
    version !== 'v1' ||
    !saltValue ||
    !ivValue ||
    !ciphertextValue ||
    extra.length > 0
  ) {
    throw new Error('Expected an AES-GCM v1 encrypted value.')
  }

  const salt = fromBase64Url(saltValue)
  const iv = fromBase64Url(ivValue)
  const ciphertext = fromBase64Url(ciphertextValue)

  if (
    salt.length !== AES_SALT_LENGTH ||
    iv.length !== AES_IV_LENGTH ||
    ciphertext.length < AES_TAG_LENGTH / 8
  ) {
    throw new Error('The encrypted value has invalid salt, IV, or ciphertext.')
  }

  const subtle = getSubtleCrypto()
  const key = await deriveAesKey(passphrase, salt)

  try {
    const plaintext = await subtle.decrypt(
      { name: 'AES-GCM', iv, tagLength: AES_TAG_LENGTH },
      key,
      ciphertext
    )

    return new TextDecoder('utf-8', { fatal: true }).decode(plaintext)
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'OperationError') {
      throw new Error(
        'Decryption failed. Check the passphrase and encrypted value.'
      )
    }

    if (cause instanceof TypeError) {
      throw new Error('The decrypted value is not valid UTF-8 text.')
    }

    throw cause
  }
}
