import { timings } from '../config/timings'

export function fingerprintValid(session, now) {
  const { verifiedAt } = session.fingerprint
  return Number.isFinite(verifiedAt) && now >= verifiedAt && now - verifiedAt < timings.fingerprintValidity
}

export function createInitialState() {
  return {
    session: {
      id: null, screen: 'WELCOME', booking: null, operationId: null,
      idleSecondsLeft: null, error: null,
      fingerprint: { attempts: 0, verifiedAt: null },
      face: { attempts: 0, verifiedAt: null },
    },
    arrival: { status: 'IDLE' },
    document: { status: 'IDLE', reprintCount: 0 },
  }
}

export function kioskReducer(state, event) {
  const { session } = state
  if (event.type === 'START_SESSION') {
    if (session.id || !event.sessionId) return state
    return { ...state, session: { ...session, id: event.sessionId, payer: event.payer, method: event.method, screen: 'IDENTIFICATION' } }
  }
  if (!session.id || event.sessionId !== session.id) return state

  switch (event.type) {
    case 'COMMIT_STARTED':
      if (session.screen !== 'VERIFIED' || session.cancelRequested || !event.operationId ||
          session.idleSecondsLeft !== null || !session.booking || !Number.isFinite(session.face.verifiedAt) ||
          session.face.verifiedAt < session.fingerprint.verifiedAt || session.face.verifiedAt > event.now) return state
      if (!fingerprintValid(session, event.now)) {
        return { ...state, session: { ...session, screen: 'HELP', error: 'EXPIRED' } }
      }
      return { ...state, session: { ...session, screen: 'FINALIZING', operationId: event.operationId },
        arrival: { status: 'PENDING', operationId: event.operationId } }
    case 'COMMIT_FINISHED':
    case 'COMMIT_CHECKED': {
      const expected = event.type === 'COMMIT_FINISHED' ? 'FINALIZING' : 'CHECKING_ARRIVAL'
      if (session.screen !== expected || session.operationId !== event.operationId) return state
      const arrival = { ...state.arrival, status: event.status }
      if (event.status === 'UNKNOWN' && expected === 'FINALIZING') {
        return { ...state, arrival, session: { ...session, screen: 'CHECKING_ARRIVAL' } }
      }
      if (event.status === 'NOT_VISIT_DAY') {
        return { ...state, arrival, session: { ...session, screen: 'WRONG_DAY', scheduledDate: session.booking.date, operationId: null } }
      }
      const ok = event.status === 'COMMITTED'
      return { ...state, arrival, session: { ...session, operationId: null,
        screen: ok ? 'DOCUMENT' : 'HELP', error: ok ? null : event.status, rejection: event.rejection } }
    }
    case 'PRINT_STARTED': {
      const retry = session.screen === 'PRINT_FAILED' && state.document.status === 'FAILED' &&
        state.document.reprintCount === 0 && event.operationId !== state.document.operationId
      if (state.arrival.status !== 'COMMITTED' || session.cancelRequested || !event.operationId || session.idleSecondsLeft !== null ||
          (session.screen !== 'DOCUMENT' && !retry)) return state
      return { ...state, session: { ...session, screen: 'PRINTING', operationId: event.operationId },
        document: { status: 'PRINTING', operationId: event.operationId, reprintCount: retry ? 1 : 0 } }
    }
    case 'PRINT_FINISHED':
    case 'PRINT_CHECKED': {
      const expected = event.type === 'PRINT_FINISHED' ? 'PRINTING' : 'CHECKING_PRINT'
      if (session.screen !== expected || session.operationId !== event.operationId) return state
      const document = { ...state.document, status: event.status }
      if (event.status === 'UNKNOWN' && expected === 'PRINTING') {
        return { ...state, document, session: { ...session, screen: 'CHECKING_PRINT' } }
      }
      let screen = 'HELP'
      if (event.status === 'SUCCESS') screen = 'SUCCESS'
      if (event.status === 'FAILED' && document.reprintCount === 0) screen = 'PRINT_FAILED'
      return { ...state, document, session: { ...session, screen, operationId: null,
        error: screen === 'HELP' ? event.status : null } }
    }
    case 'RESET_SESSION':
      return createInitialState()
    case 'SUCCESS_TICK':
      if (session.screen !== 'SUCCESS' || event.operationId !== state.document.operationId) return state
      if (event.elapsed >= timings.successReset) return createInitialState()
      return { ...state, session: { ...session,
        successSecondsLeft: Math.ceil((timings.successReset - event.elapsed) / 1000) } }
    case 'IDLE_TICK': {
      if (event.elapsed >= timings.idleReset) return createInitialState()
      if (event.elapsed < timings.idleWarning) return state
      const idleSecondsLeft = Math.ceil((timings.idleReset - event.elapsed) / 1000)
      return { ...state, session: { ...session, idleSecondsLeft } }
    }
    case 'CONTINUE':
      return { ...state, session: { ...session, idleSecondsLeft: null } }
    case 'VERIFY_STARTED': {
      const { stage, operationId, now } = event
      if (!operationId || session.operationId || session.cancelRequested || session.idleSecondsLeft !== null ||
          !session.booking || session.booking.id !== event.bookingId) return state
      const expected = session.screen === 'CONFIRMATION' ? 'fingerprint' : 'face'
      if (!['CONFIRMATION', 'FACE'].includes(session.screen) || stage !== expected) return state
      if (stage === 'face' && !fingerprintValid(session, now)) {
        return { ...state, session: { ...session, screen: 'HELP', error: 'EXPIRED' } }
      }
      return { ...state, session: { ...session, operationId, error: null } }
    }
    case 'VERIFY_FINISHED': {
      const { stage, status, now } = event
      if (session.cancelRequested || !session.operationId || session.operationId !== event.operationId ||
          !session.booking || session.booking.id !== event.bookingId || !Number.isFinite(now)) return state
      if (session.screen !== (stage === 'fingerprint' ? 'CONFIRMATION' : 'FACE') ||
          !['fingerprint', 'face'].includes(stage)) return state
      const next = { ...session, operationId: null }
      if (stage === 'face' && !fingerprintValid(session, now)) {
        return { ...state, session: { ...next, screen: 'HELP', error: 'EXPIRED' } }
      }
      if (status !== 'MATCH' && status !== 'MISMATCH') {
        return { ...state, session: { ...next, screen: 'HELP', error: status } }
      }
      const attempts = session[stage].attempts + 1
      next[stage] = { attempts, verifiedAt: status === 'MATCH' ? now : null }
      if (status === 'MATCH') next.screen = stage === 'fingerprint' ? 'FACE' : 'VERIFIED'
      else {
        next.error = 'MISMATCH'
        if (attempts >= 3) next.screen = 'HELP'
      }
      return { ...state, session: next }
    }
    case 'FINGERPRINT_EXPIRED':
      if (!['FACE', 'VERIFIED'].includes(session.screen) || fingerprintValid(session, event.now)) return state
      return { ...state, session: { ...session, screen: 'HELP', operationId: null, error: 'EXPIRED' } }
    case 'SELECT_BOOKING': {
      const booking = session.candidates?.[event.index]
      if (session.screen !== 'PICK_BOOKING' || session.cancelRequested || !booking) return state
      return { ...state, session: { ...session, screen: 'CONFIRMATION', booking, candidates: null } }
    }
    case 'REQUEST_CANCEL':
    case 'RESUME_IDENTIFICATION':
      if (!['IDENTIFICATION', 'LOOKUP_PENDING', 'PICK_BOOKING', 'CONFIRMATION', 'FACE', 'VERIFIED', 'PRINT_FAILED', 'HELP'].includes(session.screen)) return state
      return { ...state, session: { ...session, cancelRequested: event.type === 'REQUEST_CANCEL' } }
    case 'CHANGE_METHOD':
      if (session.screen !== 'IDENTIFICATION' || !['scan', 'manual', 'nik', 'choose'].includes(event.method)) return state
      return { ...state, session: { ...session, method: event.method, fromScan: session.method === 'scan', error: null } }
    case 'INVALID_CODE':
    case 'CODE_EDITED':
    case 'RETRY_SCAN':
    case 'SCAN_FAILED':
      if (session.screen !== 'IDENTIFICATION' || session.cancelRequested) return state
      if (event.type === 'SCAN_FAILED' && session.method !== 'scan') return state
      return { ...state, session: { ...session, error: event.type === 'INVALID_CODE' ? 'INVALID_FORMAT' :
        event.type === 'SCAN_FAILED' ? 'UNREADABLE' : null } }
    case 'LOOKUP_STARTED':
      if (session.screen !== 'IDENTIFICATION' || session.cancelRequested || !event.operationId ||
          (event.method && session.method !== event.method)) return state
      return { ...state, session: {
        ...session, screen: 'LOOKUP_PENDING', operationId: event.operationId, error: null,
      } }
    case 'LOOKUP_FINISHED': {
      if (session.cancelRequested || session.screen !== 'LOOKUP_PENDING' || session.operationId !== event.operationId) return state
      const { status, booking, bookings } = event.result
      const next = { ...session, operationId: null }
      if (status === 'ELIGIBLE' && bookings) {
        return { ...state, session: { ...next, screen: 'PICK_BOOKING', candidates: bookings } }
      }
      if (status === 'ELIGIBLE' && booking) {
        return { ...state, session: { ...next, screen: 'CONFIRMATION', booking } }
      }
      if (status === 'NOT_VISIT_DAY') {
        return { ...state, session: { ...next, screen: 'WRONG_DAY', scheduledDate: event.result.date } }
      }
      const retry = status === 'EMPTY' || status === 'NOT_FOUND'
      return { ...state, session: {
        ...next, screen: retry ? 'IDENTIFICATION' : 'HELP', error: status, rejection: event.result.rejection,
      } }
    }
    default:
      return state
  }
}
