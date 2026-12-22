import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App, { VisitScreen } from './App'
import { visit } from './mocks/bookings'
import { normalizeBooking, keyboardRows } from './config/booking'

test('kode booking dibatasi 20 karakter setelah normalisasi', () => {
  expect(normalizeBooking('demo-valid-01 !')).toBe('DEMO-VALID-01')
  expect(normalizeBooking('123456789012345678901')).toBe('12345678901234567890')
  expect(normalizeBooking('DEMO-123456789012345Z')).toBe('DEMO-123456789012345')
  expect(keyboardRows.map(row => row.keys).join('').split('').sort().join('')).toBe('-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ')
})

test('Welcome menampilkan dua jalur tanpa tahap atau data kunjungan', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('Pilih Pindai Barcode')
  expect(html).toContain('Ketik Kode Booking')
  expect(html).not.toContain('Tahap check-in')
  expect(html).not.toContain(visit.name)
})

test('konfirmasi menampilkan tujuh data hasil lookup', () => {
  const html = renderToStaticMarkup(<VisitScreen booking={{ ...visit, maskedCode: 'DEMO-••••-01' }} />)
  expect(html).toContain('Mode simulasi')
  expect(html).toContain('Informasi Kunjungan Pasien')
  expect(html.match(/<dt /g)).toHaveLength(7)
  expect(html).toContain('Ayu Larasati Contoh')
  expect(html).toContain('DEMO-••••-01')
  expect(html).toContain('Lanjut Verifikasi FRISTA')
  expect(html).not.toContain('NIK')
  expect(html).not.toContain('Simulasi FRISTA')
  expect(html).toContain('aria-current="step"')
})
