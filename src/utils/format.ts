export const truncate = (value: string, visibleChars = 4): string => {
  if (value.length <= visibleChars * 2) return value
  return `${value.slice(0, visibleChars)}....${value.slice(-visibleChars)}`
}

const KEY_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789'

export const generateApiKey = (length = 32): string =>
  Array.from({ length }, () => KEY_CHARS[Math.floor(Math.random() * KEY_CHARS.length)]).join('')
