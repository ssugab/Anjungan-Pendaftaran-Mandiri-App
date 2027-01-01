import { fixtures, visit } from '../mocks/bookings'
import { timings } from '../config/timings'
import { fingerprintValid } from '../domain/kioskReducer'

// NIK sintetis saja (16 angka nol). Satu NIK dapat memiliki lebih dari satu kunjungan hari ini (D-41).
const demoNik = new Map([
  ['0000000000000000', ['DEMO-VALID-01']],
  ['0000000000000001', ['DEMO-FACE-12']],
  ['0000000000000003', ['DEMO-VALID-01', 'DEMO-NIK-03']],
])
const hospitalDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' })

export function createBookingService() {
  const arrivals = new Map([['DEMO-DONE-03', { status: 'COMMITTED' }]])
  const unresolved = new Map()
  let demoNumber = 1

  function fixtureFor(bookingId) {
    return fixtures.find(entry => entry.code === bookingId?.split(':')[0])
  }

  function verify(session, onResult) {
    const stage = session.screen === 'CONFIRMATION' ? 'fingerprint' : 'face'
    const bookingId = session.booking?.id
    const item = fixtureFor(bookingId)
    if (!session.id || !session.operationId || !item || item.status ||
        !['CONFIRMATION', 'FACE'].includes(session.screen)) throw new Error('Tahap verifikasi tidak valid')
    const status = item[stage]?.[session[stage].attempts] ?? 'MATCH'
    const timer = setTimeout(() => onResult({
      type: 'VERIFY_FINISHED', stage, bookingId, status, now: Date.now(),
      sessionId: session.id, operationId: session.operationId,
    }), timings[stage])
    return () => clearTimeout(timer)
  }

  function commit(session, operationId) {
    const bookingId = session.booking?.id
    const item = fixtureFor(bookingId)
    const finalizing = session.screen === 'FINALIZING' && session.operationId === operationId
    if (!session.id || !operationId || session.cancelRequested || !item || item.status || (!finalizing && session.screen !== 'VERIFIED') ||
        !Number.isFinite(session.face.verifiedAt) || session.face.verifiedAt < session.fingerprint.verifiedAt ||
        session.face.verifiedAt > Date.now() || !fingerprintValid(session, Date.now())) return 'REJECTED'
    if (session.booking.date !== hospitalDate.format(Date.now())) return 'NOT_VISIT_DAY'
    if (item.referral === 'INACTIVE') return 'INELIGIBLE'
    if (item.recheck) return item.recheck
    if (arrivals.has(bookingId)) return 'ALREADY_COMMITTED'
    if (unresolved.has(bookingId)) return 'UNKNOWN'
    if (item.reconciliation) {
      unresolved.set(bookingId, { sessionId: session.id, operationId, status: item.reconciliation, rejection: item.rejection })
      return 'UNKNOWN'
    }
    if (item.repeatable) demoNumber += 1
    arrivals.set(bookingId, { sessionId: session.id, operationId, status: 'COMMITTED' })
    return item.commit ?? 'COMMITTED'
  }

  function checkStatus(bookingId, sessionId, operationId) {
    const record = arrivals.get(bookingId) ?? unresolved.get(bookingId)
    if (!sessionId || !operationId || record?.sessionId !== sessionId ||
        record.operationId !== operationId) return 'UNKNOWN'
    return record.status
  }

  function finalize(session, onResult) {
    const { id: sessionId, operationId, screen } = session
    const checking = screen === 'CHECKING_ARRIVAL'
    if (!checking && screen !== 'FINALIZING') throw new Error('Tahap finalisasi tidak valid')
    const timer = setTimeout(() => {
      const status = checking ? checkStatus(session.booking.id, sessionId, operationId)
        : fingerprintValid(session, Date.now()) ? commit(session, operationId) : 'EXPIRED'
      const rejection = checking && status === 'REJECTED' ? unresolved.get(session.booking.id)?.rejection : undefined
      onResult({ type: checking ? 'COMMIT_CHECKED' : 'COMMIT_FINISHED', sessionId, operationId, status, rejection })
    }, checking ? timings.statusCheck : timings.finalization)
    return () => clearTimeout(timer)
  }

  async function print({ session, arrival, document }, signal) {
    const code = session.booking?.id
    const record = arrivals.get(code)
    if (session.screen !== 'PRINTING' || !session.operationId || arrival.status !== 'COMMITTED' ||
        checkStatus(code, session.id, arrival.operationId) !== 'COMMITTED' || signal?.aborted) return 'BLOCKED'
    const item = fixtureFor(code)
    if (!record.document) {
      if (item.issue) return item.issue
      const { queue, clinic, date, time } = session.booking
      record.document = { receipt: record.operationId, queue, clinic, date, time, attempts: 0, status: 'READY' }
    }
    const sheet = record.document
    if (sheet.attempts !== document.reprintCount || sheet.attempts >= 2 ||
        !['READY', 'FAILED'].includes(sheet.status)) return 'BLOCKED'
    sheet.status = 'PRINTING'
    sheet.operationId = session.operationId
    const outcome = item.print?.[sheet.attempts] ?? 'SUCCESS'
    sheet.attempts += 1
    await new Promise(resolve => {
      const timer = setTimeout(() => {
        signal?.removeEventListener('abort', cancel)
        resolve()
      }, timings.print)
      function cancel() {
        clearTimeout(timer)
        resolve()
      }
      signal?.addEventListener('abort', cancel, { once: true })
    })
    sheet.status = signal?.aborted ? 'UNKNOWN' : outcome
    return sheet.status
  }

  function checkPrint(session) {
    const code = session.booking?.id
    const record = arrivals.get(code)
    if (!session.id || !session.operationId || record?.sessionId !== session.id ||
        record.document?.operationId !== session.operationId) return 'UNKNOWN'
    const sheet = record.document
    if (sheet.status === 'UNKNOWN') {
      sheet.status = fixtureFor(code).printCheck ?? 'UNKNOWN'
    }
    return sheet.status
  }

  function describe(key) {
    const item = fixtures.find(entry => entry.code === key)
    if (!item) return { status: key ? 'NOT_FOUND' : 'EMPTY' }
    const date = hospitalDate.format(Date.now() + (item.dayOffset ?? 0) * 86400000)
    if (date !== hospitalDate.format(Date.now())) return { status: 'NOT_VISIT_DAY', date }
    // Kode latihan menunjuk booking baru setelah kedatangan sebelumnya tercatat.
    const id = item.repeatable && demoNumber > 1 ? key + ':' + demoNumber : key
    if (arrivals.has(id)) return { status: 'ALREADY_COMMITTED' }
    if (unresolved.has(key)) {
      const { status, rejection } = unresolved.get(key)
      return { status, rejection }
    }
    if (item.status) return { status: item.status }
    return {
      status: 'ELIGIBLE',
      booking: { ...visit, ...item.visit, id, date, referral: item.referral ?? 'ACTIVE', maskedCode: 'DEMO-••••-' + key.slice(-2) },
    }
  }

  function lookup(code, onResult, method) {
    const keys = method === 'nik' ? (demoNik.get(code) ?? []) : [code.trim().toUpperCase()]
    const timer = setTimeout(() => {
      if (method !== 'nik') return onResult(describe(keys[0]))
      if (keys.length === 0) return onResult({ status: 'NOT_FOUND' })
      const results = keys.map(describe)
      const eligible = results.filter(result => result.status === 'ELIGIBLE')
      if (eligible.length === 0) return onResult(results[0])
      if (eligible.length === 1) return onResult(eligible[0])
      onResult({ status: 'ELIGIBLE', bookings: eligible.map(result => result.booking) })
    }, timings.lookup)
    return () => clearTimeout(timer)
  }

  return { lookup, verify, commit, checkStatus, finalize, print, checkPrint }
}

export const bookingService = createBookingService()
