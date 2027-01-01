import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createInitialState, fingerprintValid, kioskReducer } from '../domain/kioskReducer'
import { createBookingService } from './mockBookingService'

let service
let state
let sequence

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(0)
  service = createBookingService()
  sequence = 0
})
afterEach(() => vi.useRealTimers())

function send(type, fields = {}) {
  state = kioskReducer(state, { type, sessionId: 'A', ...fields })
}

function lookup(code, method) {
  state = createInitialState()
  send('START_SESSION')
  send('LOOKUP_STARTED', { operationId: 'lookup' })
  service.lookup(code, result => send('LOOKUP_FINISHED', { operationId: 'lookup', result }), method)
  vi.advanceTimersByTime(1000)
}

function begin(stage) {
  send('VERIFY_STARTED', {
    stage, operationId: ++sequence, bookingId: state.session.booking.id, now: Date.now(),
  })
}

function verify(stage) {
  begin(stage)
  expect(state.session.operationId).toBe(sequence)
  service.verify(state.session, event => send(event.type, event))
  vi.advanceTimersByTime(3000)
}

test('konfirmasi pembatalan menahan hasil dan reset menolak respons sesi sebelumnya', () => {
  lookup('DEMO-VALID-01')
  begin('fingerprint')
  const result = { operationId: sequence, stage: 'fingerprint', bookingId: 'DEMO-VALID-01', status: 'MATCH', now: Date.now() }
  send('REQUEST_CANCEL')
  expect(state.session.cancelRequested).toBe(true)
  send('VERIFY_FINISHED', result)
  expect(state.session.fingerprint.attempts).toBe(0)
  send('RESET_SESSION')
  send('START_SESSION', { sessionId: 'B', method: 'manual' })
  send('VERIFY_FINISHED', result)
  expect(state.session.screen).toBe('IDENTIFICATION')
  expect(state.session.booking).toBeNull()
})

test('kedaluwarsa saat menunggu wajah menghentikan verifikasi', () => {
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  const verified = state.session.fingerprint.verifiedAt
  send('FINGERPRINT_EXPIRED', { now: verified + 119000 })
  expect(state.session.screen).toBe('FACE')
  send('FINGERPRINT_EXPIRED', { now: verified + 120000 })
  expect(state.session.screen).toBe('HELP')
  expect(state.session.error).toBe('EXPIRED')
})

test('T11 menolak ketukan ganda dan hasil verifikasi dari operasi lama', () => {
  lookup('DEMO-FP-04')
  verify('fingerprint')
  const previous = sequence
  begin('fingerprint')
  const pending = state
  begin('fingerprint')
  expect(state).toBe(pending)
  send('VERIFY_FINISHED', {
    operationId: previous, stage: 'fingerprint', bookingId: 'DEMO-FP-04', status: 'MATCH', now: Date.now(),
  })
  expect(state).toBe(pending)
  service.verify(state.session, event => send(event.type, event))
  vi.advanceTimersByTime(3000)
  expect(state.session.screen).toBe('FACE')
  expect(state.session.fingerprint.attempts).toBe(2)
})

test('wajah sebelum sidik jari dan hasil booking lain diabaikan', () => {
  lookup('DEMO-VALID-01')
  const initial = state
  begin('face')
  expect(state).toBe(initial)
  begin('fingerprint')
  const pending = state
  send('VERIFY_FINISHED', { operationId: sequence, stage: 'fingerprint', bookingId: 'other', status: 'MATCH', now: 1 })
  expect(state).toBe(pending)
  service.verify(state.session, event => send(event.type, event))
  send('RESET_SESSION')
  send('START_SESSION', { sessionId: 'B' })
  const fresh = state
  vi.advanceTimersByTime(3000)
  expect(state).toBe(fresh)
})

test.each([
  ['DEMO-FP-11', 'fingerprint', 3],
  ['DEMO-FACE-12', 'face', 3],
  ['DEMO-FP-13', 'fingerprint', 0],
  ['DEMO-FACE-14', 'face', 0],
])('batas percobaan dan gangguan %s', (code, stage, attempts) => {
  lookup(code)
  if (stage === 'face') verify('fingerprint')
  for (let i = 0; i < (attempts || 1); i++) verify(stage)
  expect(state.session[stage].attempts).toBe(attempts)
  expect(state.session.screen).toBe('HELP')
  begin(stage)
  expect(state.session.operationId).toBeNull()
})

test('ulang wajah tanpa mengulang sidik jari', () => {
  lookup('DEMO-FACE-05')
  verify('fingerprint')
  verify('face')
  verify('face')
  expect(state.session.screen).toBe('VERIFIED')
  expect(state.session.fingerprint.attempts).toBe(1)
})

test('lanjut sesi tidak memperpanjang sidik jari dan hasil wajah terlambat ditolak', () => {
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  send('IDLE_TICK', { elapsed: 75000 })
  send('CONTINUE')
  vi.advanceTimersByTime(119000)
  expect(fingerprintValid(state.session, Date.now())).toBe(true)
  expect(fingerprintValid(state.session, Date.now() + 1000)).toBe(false)
  verify('face')
  expect(state.session.error).toBe('EXPIRED')
  expect(service.commit(state.session, 'op')).toBe('REJECTED')
})

test('finalisasi tepat pada detik 120 ditolak', () => {
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  verify('face')
  vi.advanceTimersByTime(117000)
  expect(service.commit(state.session, 'op')).toBe('REJECTED')
})

test.each([
  ['DEMO-CHANGED-15', 'INELIGIBLE'],
  ['DEMO-UNCERTAIN-16', 'UNCERTAIN'],
])('periksa ulang kelayakan %s', (code, status) => {
  lookup(code)
  verify('fingerprint')
  verify('face')
  expect(service.commit(state.session, 'op')).toBe(status)
  expect(service.checkStatus(code, 'A', 'op')).toBe('UNKNOWN')
})

test('respons hilang, status tetap dapat diperiksa setelah reset tanpa duplikasi', () => {
  const code = 'DEMO-TIMEOUT-07'
  lookup(code)
  verify('fingerprint')
  verify('face')
  expect(service.commit(state.session, 'op')).toBe('UNKNOWN')
  expect(service.commit(state.session, 'other')).toBe('ALREADY_COMMITTED')
  send('RESET_SESSION')
  expect(service.checkStatus(code, 'B', 'op')).toBe('UNKNOWN')
  expect(service.checkStatus(code, 'A', 'other')).toBe('UNKNOWN')
  expect(service.checkStatus(code, 'A', 'op')).toBe('COMMITTED')
  lookup(code)
  expect(state.session.error).toBe('ALREADY_COMMITTED')
  expect(state.session.booking).toBeNull()
})

test.each([
  ['DEMO-VALID-01', 'COMMITTED', 'DOCUMENT'],
  ['DEMO-CHANGED-15', 'INELIGIBLE', 'HELP'],
  ['DEMO-UNCERTAIN-16', 'UNCERTAIN', 'HELP'],
  ['DEMO-TIMEOUT-07', 'COMMITTED', 'DOCUMENT'],
  ['DEMO-PENDING-22', 'UNKNOWN', 'HELP'],
  ['DEMO-REJECT-23', 'REJECTED', 'HELP'],
])('finalisasi dua detik dan pemeriksaan operasi yang sama %s', (code, status, screen) => {
  lookup(code)
  verify('fingerprint')
  verify('face')
  const operationId = 'arrival'
  send('COMMIT_STARTED', { operationId, now: Date.now() })
  const pending = state
  send('COMMIT_STARTED', { operationId: 'duplicate', now: Date.now() })
  send('REQUEST_CANCEL')
  send('COMMIT_FINISHED', { operationId: 'old', status: 'COMMITTED' })
  expect(state).toBe(pending)
  const receive = event => send(event.type, event)
  service.finalize(state.session, receive)
  vi.advanceTimersByTime(1999)
  expect(state.session.screen).toBe('FINALIZING')
  vi.advanceTimersByTime(1)
  if (['DEMO-TIMEOUT-07', 'DEMO-PENDING-22', 'DEMO-REJECT-23'].includes(code)) {
    expect(state.session.screen).toBe('CHECKING_ARRIVAL')
    expect(state.session.operationId).toBe(operationId)
    service.finalize(state.session, receive)
    vi.advanceTimersByTime(1000)
  }
  expect(state.session.screen).toBe(screen)
  expect(state.arrival).toEqual({ operationId, status })
  expect(vi.getTimerCount()).toBe(0)
  if (status === 'UNKNOWN' || status === 'REJECTED') {
    if (status === 'REJECTED') expect(state.session.rejection).toBe('SCHEDULE_CANCELLED')
    lookup(code)
    expect(state.session.error).toBe(status)
    if (status === 'REJECTED') expect(state.session.rejection).toBe('SCHEDULE_CANCELLED')
  }
})

test('TC-26 hasil finalisasi sesi lama tidak membuka dokumen sesi baru', () => {
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  verify('face')
  send('COMMIT_STARTED', { operationId: 'first', now: Date.now() })
  service.finalize(state.session, event => send(event.type, event))
  send('RESET_SESSION')
  send('START_SESSION', { sessionId: 'B', method: 'manual' })
  const fresh = state
  vi.advanceTimersByTime(2000)
  expect(state).toBe(fresh)
  expect(service.checkStatus('DEMO-VALID-01', 'A', 'first')).toBe('COMMITTED')
  expect(service.checkStatus('DEMO-VALID-01', 'B', 'first')).toBe('UNKNOWN')
})

test('sidik jari kedaluwarsa saat finalisasi tidak menghasilkan kedatangan', () => {
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  verify('face')
  vi.advanceTimersByTime(116000)
  send('COMMIT_STARTED', { operationId: 'op', now: Date.now() })
  service.finalize(state.session, event => send(event.type, event))
  vi.advanceTimersByTime(2000)
  expect(state.session.error).toBe('EXPIRED')
  lookup('DEMO-VALID-01')
  expect(state.session.screen).toBe('CONFIRMATION')
})

test('wajah cocok siap difinalisasi langsung dan hanya sekali', () => {
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  verify('face')
  expect(state.session.screen).toBe('VERIFIED')
  expect(state.session.face.verifiedAt).toBe(Date.now())
  send('COMMIT_STARTED', { operationId: 'first', now: Date.now() })
  send('COMMIT_STARTED', { operationId: 'duplicate', now: Date.now() })
  expect(state.session.screen).toBe('FINALIZING')
  expect(state.arrival.operationId).toBe('first')
})

test('kode demo bisa digunakan lagi tanpa menduplikasi booking lama', async () => {
  const code = 'DEMO-VALID-01'
  prepareDocument(code)
  const first = state.session.booking.id
  await printOnce('first')
  send('RESET_SESSION')
  lookup(code)
  expect(state.session.screen).toBe('CONFIRMATION')
  expect(state.session.booking.id).not.toBe(first)
  expect(service.checkStatus(first, 'A', 'arrival')).toBe('COMMITTED')
  lookup('DEMO-DONE-03')
  expect(state.session.error).toBe('ALREADY_COMMITTED')
})

function prepareDocument(code) {
  lookup(code)
  verify('fingerprint')
  verify('face')
  const operationId = 'arrival'
  send('COMMIT_STARTED', { operationId, now: Date.now() })
  const status = service.commit(state.session, operationId)
  send('COMMIT_FINISHED', { operationId, status })
  if (status === 'UNKNOWN') {
    send('PRINT_STARTED', { operationId: 'early' })
    expect(state.session.screen).toBe('CHECKING_ARRIVAL')
    send('COMMIT_CHECKED', { operationId, status: service.checkStatus(code, 'A', operationId) })
  }
  expect(state.session.screen).toBe('DOCUMENT')
}

async function printOnce(operationId) {
  send('PRINT_STARTED', { operationId })
  const pending = state
  send('PRINT_STARTED', { operationId: 'duplicate' })
  expect(state).toBe(pending)
  const result = service.print(state)
  await vi.advanceTimersByTimeAsync(3000)
  send('PRINT_FINISHED', { operationId, status: await result })
}

test.each([
  ['DEMO-PRINT-06', 'SUCCESS'],
  ['DEMO-PRINT-17', 'HELP'],
])('satu cetak ulang saja %s', async (code, screen) => {
  prepareDocument(code)
  const arrival = state.arrival
  await printOnce('first')
  expect(state.session.screen).toBe('PRINT_FAILED')
  await printOnce('retry')
  expect(state.session.screen).toBe(screen)
  expect(state.document.reprintCount).toBe(1)
  expect(state.arrival).toBe(arrival)
  const finished = state
  send('PRINT_STARTED', { operationId: 'third' })
  expect(state).toBe(finished)
  send('RESET_SESSION')
  lookup(code)
  expect(state.session.error).toBe('ALREADY_COMMITTED')
})

test.each([
  ['DEMO-PRINT-19', 'HELP'],
  ['DEMO-PRINT-20', 'PRINT_FAILED'],
  ['DEMO-PRINT-21', 'SUCCESS'],
])('cek hasil tidak pasti sebelum cetak ulang %s', async (code, screen) => {
  prepareDocument(code)
  await printOnce('print')
  send('PRINT_STARTED', { operationId: 'early' })
  expect(state.session.screen).toBe('CHECKING_PRINT')
  expect(service.checkPrint({ ...state.session, id: 'B' })).toBe('UNKNOWN')
  send('PRINT_CHECKED', { operationId: 'print', status: service.checkPrint(state.session) })
  expect(state.session.screen).toBe(screen)
  if (screen === 'PRINT_FAILED') {
    await printOnce('retry')
    expect(state.session.screen).toBe('SUCCESS')
  }
})

test('respons cetak pertama yang terlambat tidak menyelesaikan cetak ulang', async () => {
  prepareDocument('DEMO-PRINT-06')
  await printOnce('first')
  send('PRINT_STARTED', { operationId: 'retry' })
  const retry = state
  send('PRINT_FINISHED', { operationId: 'first', status: 'SUCCESS' })
  expect(state).toBe(retry)
  const result = service.print(state)
  await vi.advanceTimersByTimeAsync(3000)
  send('PRINT_FINISHED', { operationId: 'retry', status: await result })
  expect(state.session.screen).toBe('SUCCESS')
  expect(state.arrival).toBe(retry.arrival)
})

test('gagal terbit tidak menjalankan timer cetak', async () => {
  prepareDocument('DEMO-ISSUE-18')
  send('PRINT_STARTED', { operationId: 'print' })
  const status = await service.print(state)
  send('PRINT_FINISHED', { operationId: 'print', status })
  expect(state.session.screen).toBe('HELP')
  expect(state.document.status).toBe('ISSUE_FAILED')
  expect(state.arrival.status).toBe('COMMITTED')
  expect(vi.getTimerCount()).toBe(0)
})

test('reset membersihkan timer cetak tanpa menghapus kedatangan', async () => {
  prepareDocument('DEMO-VALID-01')
  send('PRINT_STARTED', { operationId: 'print' })
  const controller = new AbortController()
  const result = service.print(state, controller.signal)
  expect(await service.print(state)).toBe('BLOCKED')
  send('RESET_SESSION')
  controller.abort()
  send('START_SESSION', { sessionId: 'B' })
  const fresh = state
  send('PRINT_FINISHED', { operationId: 'print', status: await result })
  expect(state).toBe(fresh)
  expect(vi.getTimerCount()).toBe(0)
  expect(service.checkStatus('DEMO-VALID-01', 'A', 'arrival')).toBe('COMMITTED')
})

test('setelah rekonsiliasi, reset sukses pada detik 15', async () => {
  prepareDocument('DEMO-TIMEOUT-07')
  await printOnce('print')
  send('SUCCESS_TICK', { operationId: 'print', elapsed: 14000 })
  expect(state.session.successSecondsLeft).toBe(1)
  send('SUCCESS_TICK', { operationId: 'print', elapsed: 15000 })
  expect(state).toEqual(createInitialState())
})

test.each([
  ['DEMO-TOMORROW-24', '29 Desember 2026'],
  ['DEMO-YESTERDAY-25', '27 Desember 2026'],
])('tolak jadwal di luar hari WIB %s', (code, date) => {
  vi.setSystemTime(new Date('2026-12-27T17:01:00Z'))
  lookup(code)
  expect(state.session).toMatchObject({ screen: 'WRONG_DAY', scheduledDate: date, booking: null })
})

test('cek hari lagi saat finalisasi melewati tengah malam WIB', () => {
  vi.setSystemTime(new Date('2026-12-28T16:59:50Z'))
  lookup('DEMO-VALID-01')
  verify('fingerprint')
  verify('face')
  vi.advanceTimersByTime(4000)
  expect(service.commit(state.session, 'arrival')).toBe('NOT_VISIT_DAY')
})

test('NIK sintetis berbeda gagal wajah tiga kali tanpa kedatangan', () => {
  lookup('0000000000000001', 'nik')
  verify('fingerprint')
  for (let i = 0; i < 3; i++) verify('face')
  expect(state.session).toMatchObject({ screen: 'HELP', error: 'MISMATCH' })
  expect(state.arrival.status).toBe('IDLE')
})

test('NIK asing tidak memberi detail dan rujukan tidak aktif memblokir commit', () => {
  lookup('0000000000000002', 'nik')
  expect(state.session).toMatchObject({ screen: 'IDENTIFICATION', booking: null, error: 'NOT_FOUND' })
  lookup('DEMO-REFERRAL-26')
  verify('fingerprint')
  verify('face')
  expect(service.commit(state.session, 'arrival')).toBe('INELIGIBLE')
})

test('NIK dengan dua kunjungan hari ini meminta pemilihan, pilihan menentukan booking', () => {
  lookup('0000000000000003', 'nik')
  expect(state.session).toMatchObject({ screen: 'PICK_BOOKING', booking: null })
  expect(state.session.candidates).toHaveLength(2)
  send('SELECT_BOOKING', { index: 1 })
  expect(state.session).toMatchObject({ screen: 'CONFIRMATION' })
  expect(state.session.booking).toMatchObject({ id: 'DEMO-NIK-03', queue: 'B-017', clinic: 'Poli Penyakit Dalam' })
})

test('NIK dengan satu kunjungan langsung ke konfirmasi tanpa pemilihan', () => {
  lookup('0000000000000000', 'nik')
  expect(state.session.screen).toBe('CONFIRMATION')
  expect(state.session.candidates).toBeUndefined()
})
