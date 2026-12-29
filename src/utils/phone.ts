// Masks a phone as the person types: (11) 91234-5678 or (11) 3123-4567.
// Numbers that start with another country code only keep the + and the digits.
export function maskPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '')
  const hasCountryCode = value.trim().startsWith('+')

  if (hasCountryCode && !digits.startsWith('55')) {
    return `+${digits.slice(0, 15)}`
  }

  // Autofill and paste can bring the country code: +55 11... or 5511...
  const isBrazilianCode = hasCountryCode || /^55\d{11}$/.test(digits)
  const national = (isBrazilianCode ? digits.slice(2) : digits)
    .replace(/^0+/, '')
    .slice(0, 11)

  if (!national) return ''

  const areaCode = national.slice(0, 2)
  const number = national.slice(2)
  if (!number) return `(${areaCode}`

  // Mobile numbers start with 9 and have one more digit than landlines
  const splitAt = number.startsWith('9') || number.length > 8 ? 5 : 4
  const start = number.slice(0, splitAt)
  const end = number.slice(splitAt)

  return `(${areaCode}) ${start}${end && `-${end}`}`
}

// Same formats as the mask, for the pattern attribute of the input
export const PHONE_PATTERN = String.raw`\([1-9]{2}\) (9\d{4}|[2-8]\d{3})-\d{4}|\+\d{10,15}`

// Masks the input in place, keeping the caret after the same digit
export function applyPhoneMask(input: HTMLInputElement): string {
  const { value, selectionStart } = input
  const masked = maskPhoneBR(value)
  if (masked === value) return masked

  const caret = selectionStart ?? value.length
  input.value = masked

  if (caret < value.length) {
    let remaining = value.slice(0, caret).replace(/[^\d+]/g, '').length
    let position = 0
    while (remaining > 0 && position < masked.length) {
      if (/[\d+]/.test(masked[position])) remaining--
      position++
    }
    input.setSelectionRange(position, position)
  }

  return masked
}
