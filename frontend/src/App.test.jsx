import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App, { PickBooking, VisitScreen } from './App'
import { fixtures, visit } from './mocks/bookings'
import { normalizeBooking, keyboardRows, validDemoCode } from './config/booking'
import { Assistance } from './screens/Assistance'
import { ManualCode } from './screens/ManualCode'
import { Documents } from './screens/Documents'

test.each(['PRINTING', 'CHECKING_PRINT', 'PRINT_FAILED', 'SUCCESS'])('instruksi dokumen sesuai status %s', screen => {
  const html = renderToStaticMarkup(<Documents session={{ screen, booking: visit }} />)
  expect(html.includes('Silakan ambil')).toBe(screen === 'SUCCESS')
  for (const detail of [visit.queue, visit.clinic, visit.date, visit.time]) {
    expect(html.includes(detail)).toBe(screen === 'SUCCESS')
  }
  expect(html).not.toContain(visit.name)
  expect(html.includes('Cetak Ulang')).toBe(screen === 'PRINT_FAILED')
})

test('penolakan tanpa alasan tidak menyimpulkan pembatalan jadwal', () => {
  const html = renderToStaticMarkup(<Assistance reason="REJECTED" step={3} />)
  expect(html).toContain('Alasan penolakan belum tersedia')
  expect(html).not.toContain('dibatalkan')
})

test('kode kosong diblokir dan format demo berbeda dari keberadaan booking', () => {
  const html = renderToStaticMarkup(<ManualCode code="" />)
  expect(html).toMatch(/<button type="submit"[^>]*disabled/)
  expect(fixtures.every(item => validDemoCode(item.code))).toBe(true)
  expect(validDemoCode('DEMO-NONE-99')).toBe(true)
  expect(validDemoCode('DEMO-123')).toBe(false)
  expect(validDemoCode('')).toBe(false)
})

test.each([
  ['CANCELLED', 'Jadwal kunjungan dibatalkan'],
  ['INELIGIBLE', 'belum memenuhi syarat'],
  ['UNCERTAIN', 'Status kunjungan belum pasti'],
  ['UNAVAILABLE', 'Layanan anjungan sedang tidak tersedia'],
  ['ALREADY_COMMITTED', 'Kedatangan sudah tercatat'],
])('APM-10 memberi arahan tanpa data pasien atau verifikasi untuk %s', (reason, message) => {
  const html = renderToStaticMarkup(<Assistance reason={reason} />)
  expect(html).toContain(message)
  expect(html).toContain('petugas pendaftaran di sebelah anjungan')
  expect(html).toContain('Kembali ke Layar Utama')
  expect(html).not.toMatch(/FRISTA|Cetak Ulang|Coba Lagi|<dt /)
  expect(html).not.toContain(visit.name)
})

test('kode booking dibatasi 20 karakter setelah normalisasi', () => {
  expect(normalizeBooking('demo-valid-01 !')).toBe('DEMO-VALID-01')
  expect(normalizeBooking('123456789012345678901')).toBe('12345678901234567890')
  expect(normalizeBooking('DEMO-123456789012345Z')).toBe('DEMO-123456789012345')
  expect(keyboardRows.map(row => row.keys).join('').split('').sort().join('')).toBe('-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ')
})

test('Welcome menampilkan dua jalur tanpa tahap atau data kunjungan', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('Pilih Pasien BPJS')
  expect(html).toContain('Pilih Pasien Umum')
  expect(html).not.toContain('Untuk pasien yang sudah memiliki jadwal kunjungan')
  expect(html).not.toContain('Tahap check-in')
  expect(html).not.toContain(visit.name)
})

test('konfirmasi menampilkan tujuh data hasil lookup', () => {
  const html = renderToStaticMarkup(<VisitScreen booking={{ ...visit, maskedCode: 'DEMO-••••-01' }} />)
  expect(html).not.toContain('Mode simulasi')
  expect(html).not.toContain('Data Tidak Sesuai')
  expect(html).toContain('Cek Rujukan')
  expect(html).toContain('Informasi Kunjungan Pasien')
  expect(html.match(/<li /g)).toHaveLength(3)
  expect(html).not.toContain('>Check-in<')
  expect(html.match(/<dt /g)).toHaveLength(7)
  expect(html).toContain('Ayu Larasati Contoh')
  expect(html).toContain('DEMO-••••-01')
  expect(html).toContain('Lanjut Verifikasi FRISTA')
  expect(html).not.toContain('NIK')
  expect(html).not.toContain('Simulasi FRISTA')
  expect(html).toContain('aria-current="step"')
})

test('jalur NIK sebelum verifikasi hanya menampilkan identitas, tanggal, dan status', () => {
  const html = renderToStaticMarkup(<VisitScreen booking={{ ...visit, maskedCode: 'DEMO-••••-01' }} restricted />)
  expect(html.match(/<dt /g)).toHaveLength(3)
  expect(html).toContain(visit.date)
  expect(html).toContain('Layak check-in hari ini')
  for (const detail of [visit.name, visit.queue, visit.clinic, visit.doctor, visit.time]) {
    expect(html).not.toContain(detail)
  }
})

test('pilih kunjungan tidak menampilkan poli atau jam sebelum verifikasi', () => {
  const candidates = [{ ...visit, id: 'A' }, { ...visit, id: 'B', clinic: 'Poli Penyakit Dalam', time: '13.00–14.00 WIB' }]
  const html = renderToStaticMarkup(<PickBooking candidates={candidates} onSelect={() => {}} />)
  expect(html).toContain('Kunjungan 1')
  expect(html).toContain('Kunjungan 2')
  expect(html).not.toContain('Poli Mata')
  expect(html).not.toContain('13.00–14.00')
})
