export const CRYPTO_MODE_IDS = {
  URL: 'url',
  BASE64: 'base64',
  JWT: 'jwt',
  HTML_ENTITIES: 'html-entities',
  SHA_256: 'sha-256',
  HMAC: 'hmac',
  AES_GCM: 'aes-gcm',
} as const

export type CryptoModeId =
  (typeof CRYPTO_MODE_IDS)[keyof typeof CRYPTO_MODE_IDS]

export const CRYPTO_MODE_QUERY_PARAMETER = 'mode'

export function isCryptoModeId(value: string | null): value is CryptoModeId {
  return Object.values(CRYPTO_MODE_IDS).some((modeId) => modeId === value)
}
