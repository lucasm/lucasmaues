export function normalizeUrl(value: string): string | null {
  const input = value.trim()
  if (!input) return null

  try {
    const url = new URL(
      /^https?:\/\//i.test(input) ? input : `https://${input}`
    )
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      !url.hostname.includes('.')
    ) {
      return null
    }

    return url.toString()
  } catch {
    return null
  }
}
