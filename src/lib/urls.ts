export function formatDisplayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/mailto:/, '')
    .replace(/\/$/, '')
}

export function formatWhatsAppNumber(phone: string): string {
  const number = phone.replace(/\D/g, '')
  if (number.startsWith('0')) {
    return `62${number.slice(1)}`
  }
  return number
}

export function isExternalUrl(href: string): boolean {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href)
}