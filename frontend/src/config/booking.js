export const bookingLimit = 20
export const validDemoCode = code => code.length <= bookingLimit && /^DEMO-[A-Z]+-[0-9]{2}$/.test(code)
export const keyboardRows = [
  { keys: '1234567890-', columns: 11 },
  { keys: 'QWERTYUIOP', columns: 10 },
  { keys: 'ASDFGHJKL', columns: 11, action: 'backspace' },
  { keys: 'ZXCVBNM', columns: 10, action: 'clear' },
]

export function normalizeBooking(value) {
  return value.replace(/[^a-zA-Z0-9-]/g, '').toUpperCase().slice(0, bookingLimit)
}
