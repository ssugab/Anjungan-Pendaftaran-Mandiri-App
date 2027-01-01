import { afterEach, expect, test, vi } from 'vitest'
import { createInitialState, kioskReducer } from './kioskReducer'
import { bookingService } from '../services/mockBookingService'

const start = sessionId => kioskReducer(createInitialState(), { type: 'START_SESSION', sessionId })
const event = (type, fields = {}) => ({ type, sessionId: 'A', ...fields })
const lookup = event('LOOKUP_STARTED', { operationId: 1 })
afterEach(() => vi.useRealTimers())

test('timer pindai tidak memulai lookup saat konfirmasi batal atau setelah beralih ke manual', () => {
  const scan = kioskReducer(createInitialState(), event('START_SESSION', { method: 'scan' }))
  const paused = kioskReducer(scan, event('REQUEST_CANCEL'))
  const delayed = { ...lookup, method: 'scan' }
  expect(kioskReducer(paused, delayed)).toBe(paused)
  const resumed = kioskReducer(paused, event('RESUME_IDENTIFICATION'))
  expect(kioskReducer(resumed, delayed).session.screen).toBe('LOOKUP_PENDING')
  const manual = kioskReducer(resumed, event('CHANGE_METHOD', { method: 'manual' }))
  expect(manual.session.fromScan).toBe(true)
  expect(kioskReducer(manual, delayed)).toBe(manual)
})

test.each(['scan', 'manual'])('jalur %s memakai lookup yang sama dan hilang saat reset', method => {
  const active = kioskReducer(createInitialState(), event('START_SESSION', { method }))
  expect(active.session.method).toBe(method)
  const pending = kioskReducer(active, lookup)
  expect(pending.session.screen).toBe('LOOKUP_PENDING')
  const reset = kioskReducer(pending, event('RESET_SESSION'))
  expect(reset).toEqual(createInitialState())
  expect(kioskReducer(reset, lookup)).toBe(reset)
})

test('objek bersarang tidak dibagi antar sesi', () => {
  const a = start('A')
  const b = start('B')
  a.session.fingerprint.attempts++
  expect(b.session.fingerprint.attempts).toBe(0)
  expect(a.document).not.toBe(b.document)
})

test('mulai lagi tidak mengganti sesi aktif atau membatalkan lookup', () => {
  const pending = kioskReducer(start('A'), lookup)
  const repeated = kioskReducer(pending, { type: 'START_SESSION', sessionId: 'B' })
  expect(repeated).toBe(pending)
  expect(repeated.session.id).toBe('A')
})

test('transisi konsisten dan klik ganda diabaikan', () => {
  const a = start('A')
  const pending = kioskReducer(a, lookup)
  expect(a.session.screen).toBe('IDENTIFICATION')
  expect(kioskReducer(a, lookup)).toEqual(pending)
  expect(kioskReducer(pending, lookup)).toBe(pending)
})

test('respons usang dan timer lama tidak mengubah sesi baru', () => {
  const pending = kioskReducer(start('A'), lookup)
  const reset = kioskReducer(pending, event('RESET_SESSION'))
  expect(reset).toEqual(createInitialState())
  const b = kioskReducer(reset, { type: 'START_SESSION', sessionId: 'B' })
  const late = event('LOOKUP_FINISHED', { operationId: 1, result: { status: 'NOT_FOUND' } })
  expect(kioskReducer(b, late)).toBe(b)
  expect(kioskReducer(b, event('IDLE_TICK', { elapsed: 90000 }))).toBe(b)
  expect(kioskReducer(pending, { ...late, operationId: 2 })).toBe(pending)
})

test('batas waktu diam dan lanjut sesi', () => {
  const a = start('A')
  const tick = elapsed => kioskReducer(a, event('IDLE_TICK', { elapsed }))
  expect(tick(74000)).toBe(a)
  expect(tick(75000).session.idleSecondsLeft).toBe(15)
  expect(kioskReducer(tick(75000), event('CONTINUE'))).toEqual(a)
  expect(tick(90000)).toEqual(createInitialState())
})

test.each([
  ['DEMO-VALID-01', 'CONFIRMATION', null],
  ['DEMO-LATE-02', 'HELP', 'INELIGIBLE'],
  ['DEMO-DONE-03', 'HELP', 'ALREADY_COMMITTED'],
  ['DEMO-CANCEL-08', 'HELP', 'CANCELLED'],
  ['DEMO-OFFLINE-09', 'HELP', 'UNAVAILABLE'],
  ['DEMO-UNKNOWN-10', 'HELP', 'UNCERTAIN'],
  [' ', 'IDENTIFICATION', 'EMPTY'],
  ['abc', 'IDENTIFICATION', 'NOT_FOUND'],
])('lookup %s', (code, screen, error) => {
  vi.useFakeTimers()
  let state = kioskReducer(start('A'), lookup)
  bookingService.lookup(code, result => {
    state = kioskReducer(state, event('LOOKUP_FINISHED', { operationId: 1, result }))
  })
  vi.advanceTimersByTime(999)
  expect(state.session.screen).toBe('LOOKUP_PENDING')
  vi.advanceTimersByTime(1)
  expect(state.session).toMatchObject({ screen, error, operationId: null })
  if (error) expect(state.session.booking).toBeNull()
  else expect(state.session.booking.maskedCode).toBe('DEMO-••••-01')
})

test('pembatalan membersihkan timer lookup', () => {
  vi.useFakeTimers()
  const cancel = bookingService.lookup('DEMO-VALID-01', vi.fn())
  cancel()
  expect(vi.getTimerCount()).toBe(0)
})
