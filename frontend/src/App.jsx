import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { createInitialState, kioskReducer } from './domain/kioskReducer'
import { bookingService } from './services/mockBookingService'
import { timings } from './config/timings'
import { ArrowRight, LoaderCircle, CalendarDays, Clock, Fingerprint, Hospital, ListOrdered, ShieldCheck, Stethoscope, Ticket, UserRound, X } from 'lucide-react'
import { Verification } from './screens/Verification'
import { Documents } from './screens/Documents'
import { KioskLayout } from '@/components/kiosk/KioskLayout'
import { KioskDialog } from '@/components/kiosk/KioskDialog'
import { KioskButton } from '@/components/kiosk/KioskButton'

import { Welcome } from './screens/Welcome'
import { Assistance } from './screens/Assistance'
import { Identification } from './screens/Identification'

export default function App({ Lab }) {
  const [state, dispatch] = useReducer(kioskReducer, undefined, createInitialState)
  const { id, screen, method, operationId, booking, idleSecondsLeft, error, cancelRequested } = state.session
  const [code, setCode] = useState('')
  const lastActivity = useRef(null)
  const bookingInput = useRef(null)
  const idleSelection = useRef(null)
  const [handledGuide, setHandledGuide] = useState(null)

  function send(type, method, payer) {
    const sessionId = id ?? crypto.randomUUID()
    lastActivity.current = Date.now()
    if (type === 'CHANGE_METHOD' || type === 'RETRY_SCAN') setCode('')
    if (type === 'REQUEST_CANCEL') setHandledGuide(id)
    if (type === 'PRINT_STARTED') {
      dispatch({ type, sessionId, operationId: crypto.randomUUID(), now: Date.now() })
      return
    }
    if (type === 'RESET_SESSION') {
      setCode('')
      setHandledGuide(null)
      dispatch({ type: 'RESET_SESSION', sessionId })
      return
    }
    if (type === 'VERIFY_STARTED') {
      dispatch({ type, sessionId, bookingId: booking.id, operationId: crypto.randomUUID(),
        stage: screen === 'FACE' ? 'face' : 'fingerprint', now: Date.now() })
      return
    }
    dispatch({ type, sessionId, method, payer, operationId: type === 'LOOKUP_STARTED' ? crypto.randomUUID() : null })
  }

  useEffect(() => {
    if (method !== 'scan' || screen !== 'IDENTIFICATION' || error || cancelRequested) return
    const timer = setTimeout(() => {
      if (Lab && code === 'UNREADABLE') dispatch({ type: 'SCAN_FAILED', sessionId: id })
      else dispatch({ type: 'LOOKUP_STARTED', method, sessionId: id, operationId: crypto.randomUUID() })
    }, timings.scan)
    return () => clearTimeout(timer)
  }, [method, screen, id, error, cancelRequested, Lab, code])

  useEffect(() => {
    if (cancelRequested || !operationId || screen !== 'LOOKUP_PENDING') return
    const lookupCode = method === 'scan' && !code ? 'DEMO-VALID-01' : code
    return bookingService.lookup(lookupCode, result => {
      dispatch({ type: 'LOOKUP_FINISHED', sessionId: id, operationId, result })
      if (method === 'nik') setCode('')
    }, method)
  }, [method, id, operationId, code, screen, cancelRequested])

  useEffect(() => {
    if (!operationId || cancelRequested || !['CONFIRMATION', 'FACE'].includes(screen)) return
    return bookingService.verify(state.session, dispatch)
  }, [state.session, operationId, cancelRequested, screen])

  useEffect(() => {
    if (screen === 'VERIFIED' && !cancelRequested && idleSecondsLeft === null) {
      dispatch({ type: 'COMMIT_STARTED', sessionId: id, operationId: crypto.randomUUID(), now: Date.now() })
    }
  }, [id, screen, cancelRequested, idleSecondsLeft])

  const verifiedAt = state.session.fingerprint.verifiedAt
  const printId = state.document.operationId
  useEffect(() => {
    if (screen === 'DOCUMENT') {
      dispatch({ type: 'PRINT_STARTED', sessionId: id, operationId: crypto.randomUUID() })
    }
    if (screen === 'PRINTING') {
      const controller = new AbortController()
      bookingService.print(state, controller.signal).then(status => {
        if (!controller.signal.aborted) dispatch({ type: 'PRINT_FINISHED', sessionId: id, operationId, status })
      })
      return () => controller.abort()
    }
    if (screen === 'CHECKING_PRINT') {
      const timer = setTimeout(() => dispatch({
        type: 'PRINT_CHECKED', sessionId: id, operationId, status: bookingService.checkPrint(state.session),
      }), timings.statusCheck)
      return () => clearTimeout(timer)
    }
  }, [screen, id, operationId, state])

  useEffect(() => {
    if (screen !== 'SUCCESS') return
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      if (elapsed >= timings.successReset) {
        setCode('')
        setHandledGuide(null)
      }
      dispatch({ type: 'SUCCESS_TICK', sessionId: id, operationId: printId, elapsed })
    }, 1000)
    return () => clearInterval(timer)
  }, [screen, id, printId])
  const finalizing = screen === 'FINALIZING' || screen === 'CHECKING_ARRIVAL'
  useEffect(() => {
    if (finalizing) return bookingService.finalize(state.session, dispatch)
  }, [finalizing, state.session])

  useEffect(() => {
    if (!['FACE', 'VERIFIED'].includes(screen)) return
    const remaining = verifiedAt + timings.fingerprintValidity - Date.now()
    const timer = setTimeout(() => dispatch({
      type: 'FINGERPRINT_EXPIRED', sessionId: id, now: Date.now(),
    }), Math.max(0, remaining))
    return () => clearTimeout(timer)
  }, [id, screen, verifiedAt])

  useEffect(() => {
    if (!id) return
    lastActivity.current = Date.now()
    function activity() {
      const now = Date.now()
      if (now - lastActivity.current < timings.idleWarning) lastActivity.current = now
    }
    window.addEventListener('pointerdown', activity)
    window.addEventListener('keydown', activity)
    const timer = setInterval(() => {
      const elapsed = Date.now() - lastActivity.current
      const input = bookingInput.current
      if (elapsed >= timings.idleWarning && input && input === document.activeElement) {
        idleSelection.current = [input.selectionStart, input.selectionEnd, input.selectionDirection]
      }
      if (elapsed >= timings.idleReset) {
        setCode('')
        setHandledGuide(null)
      }
      dispatch({ type: 'IDLE_TICK', sessionId: id, elapsed })
    }, 1000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('pointerdown', activity)
      window.removeEventListener('keydown', activity)
    }
  }, [id])

  useLayoutEffect(() => {
    if (idleSecondsLeft !== null) return
    const input = bookingInput.current
    if (input && idleSelection.current) {
      input.focus()
      input.setSelectionRange(...idleSelection.current)
    }
    idleSelection.current = null
  }, [idleSecondsLeft, id])

  if (idleSecondsLeft !== null) {
    return (
      <KioskLayout>
        <KioskDialog title="Masih menggunakan anjungan?"
          description={`Sesi berakhir dalam ${idleSecondsLeft} detik.`} onClose={() => {}}>
          <KioskButton onClick={() => send('CONTINUE')}>Lanjutkan Sesi</KioskButton>
          <KioskButton secondary onClick={() => send('RESET_SESSION')}>Akhiri Sesi</KioskButton>
        </KioskDialog>
      </KioskLayout>
    )
  }
  const cancel = <CancelSession open={cancelRequested} send={send} />
  if (['DOCUMENT', 'PRINTING', 'CHECKING_PRINT', 'PRINT_FAILED', 'SUCCESS'].includes(screen)) {
    return <Documents session={state.session} send={send} cancel={cancel} />
  }
  if (finalizing || screen === 'VERIFIED') {
    return (
      <KioskLayout step={2}>
        <section className="mx-auto grid w-full max-w-3xl justify-items-center gap-6 rounded-[20px] border-2 border-slate-200 bg-white p-10 text-center">
          <LoaderCircle size={72} className="motion-safe:animate-spin text-primary" aria-hidden="true" />
          <h1 role="status" className="text-4xl font-bold">
            {screen === 'CHECKING_ARRIVAL'
              ? 'Memeriksa status kedatangan…' : 'Memproses check-in…'}
          </h1>
          <p className="text-xl">Verifikasi berhasil. Mohon tunggu selama kami memeriksa status kedatangan.</p>
        </section>
      </KioskLayout>
    )
  }
  if (screen === 'FACE' ||
      (screen === 'CONFIRMATION' && (operationId || state.session.fingerprint.attempts))) {
    return <Verification session={state.session} send={send} cancel={cancel} />
  }
  if (screen === 'WRONG_DAY') {
    const home = () => send('RESET_SESSION')
    return <KioskLayout step={1}>
      <KioskDialog title="Jadwal kunjungan bukan hari ini" onClose={home}
        description={`Check-in hanya dapat dilakukan pada tanggal kunjungan yang telah dijadwalkan, yaitu ${state.session.scheduledDate}. Silakan periksa kembali jadwal Anda atau hubungi petugas pendaftaran.`}>
        <KioskButton onClick={home}>Kembali ke Layar Utama</KioskButton>
      </KioskDialog>
    </KioskLayout>
  }
  if (screen === 'PICK_BOOKING') {
    return <PickBooking candidates={state.session.candidates}
      onSelect={index => dispatch({ type: 'SELECT_BOOKING', sessionId: id, index })} cancel={cancel} />
  }
  if (screen === 'CONFIRMATION') {
    return <VisitScreen booking={booking} general={state.session.payer === 'general'} restricted={method === 'nik'}
      guideId={handledGuide === id || cancelRequested || state.session.payer === 'general' || booking.referral === 'INACTIVE' ? null : id}
      markHandled={setHandledGuide} send={send} cancel={cancel} />
  }
  if (screen === 'HELP') {
    const reason = printId && error === 'UNKNOWN' ? 'PRINT_UNKNOWN' : state.session.rejection ?? error
    return <Assistance reason={reason} step={printId ? 3 : booking ? 2 : 1}
      cancel={cancel} onHome={() => send('RESET_SESSION')} />
  }
  if (Lab && !method) return <Lab session={state.session} send={send} code={code} setCode={setCode} />
  if (screen === 'WELCOME') return <Welcome onStart={payer => send('START_SESSION', 'choose', payer)} />
  if (method === 'choose') return <Welcome payer={state.session.payer} cancel={cancel}
    onBack={() => send('RESET_SESSION')} onStart={choice => send('CHANGE_METHOD', choice)} />
  if (screen === 'IDENTIFICATION' || (screen === 'LOOKUP_PENDING' && method === 'scan')) {
    return <Identification session={state.session} code={code} setCode={setCode} send={send} cancel={cancel} inputRef={bookingInput} />
  }
  if (screen === 'LOOKUP_PENDING') {
    return <KioskLayout step={1} footerActions={cancel}><p role="status" className="text-center text-2xl">Mencari kunjungan…</p></KioskLayout>
  }
  return <Assistance onHome={() => send('RESET_SESSION')} />
}

// Pencarian NIK dengan lebih dari satu kunjungan hari ini (D-41). Sebelum verifikasi hanya tanggal yang ditampilkan.
export function PickBooking({ candidates, onSelect, cancel }) {
  return (
    <KioskLayout step={1} footerActions={cancel}>
      <section className="mx-auto grid w-full max-w-4xl gap-5">
        <div>
          <h1 className="text-4xl font-bold">Pilih kunjungan Anda hari ini</h1>
          <p className="mt-2 text-xl text-muted-foreground">Ada lebih dari satu jadwal untuk identitas ini. Pilih satu untuk melanjutkan.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {candidates.map((item, index) => (
            <KioskButton key={item.id} secondary className="min-h-24 flex-col text-2xl font-bold" onClick={() => onSelect(index)}>
              <span>Kunjungan {index + 1}</span>
              <span className="text-lg font-normal text-muted-foreground">{item.date} · Siap diverifikasi</span>
            </KioskButton>
          ))}
        </div>
      </section>
    </KioskLayout>
  )
}

function CancelSession({ open, send }) {
  const trigger = useRef(null)
  const resume = () => send('RESUME_IDENTIFICATION')
  return <>
    <KioskButton ref={trigger} onClick={() => send('REQUEST_CANCEL')}
      className="border-destructive bg-destructive text-white active:bg-red-800">
      <X aria-hidden="true" />Batalkan
    </KioskButton>
    {open && <KioskDialog title="Batalkan proses check-in?" returnFocus={trigger} onClose={resume}
      description="Data akan dibersihkan dari layar. Jadwal kunjungan Anda tetap tersedia.">
      <KioskButton onClick={resume}>Lanjutkan</KioskButton>
      <KioskButton secondary onClick={() => send('RESET_SESSION')}>Ya, Batalkan</KioskButton>
    </KioskDialog>}
  </>
}

export function VisitScreen({ booking, general, restricted, guideId, markHandled, send, cancel }) {
  const [dialog, setDialog] = useState(null)
  const trigger = useRef(null)
  const fristaButton = useRef(null)
  useEffect(() => {
    if (!guideId || dialog) return
    const timer = setTimeout(() => {
      markHandled(guideId)
      trigger.current = fristaButton.current
      setDialog('frista')
    }, timings.fristaGuide)
    return () => clearTimeout(timer)
  }, [guideId, markHandled, dialog])
  const inactive = booking.referral === 'INACTIVE'
  const visit = restricted ? [
    [UserRound, 'Identitas', 'Menunggu verifikasi'],
    [CalendarDays, 'Tanggal kunjungan', booking.date],
    [ShieldCheck, 'Status', 'Layak check-in hari ini'],
  ] : [
    [UserRound, 'Nama pasien', booking.name],
    [Ticket, 'Kode booking', booking.maskedCode],
    [ListOrdered, 'Nomor antrean', booking.queue],
    [Hospital, 'Poli tujuan', booking.clinic],
    [Stethoscope, 'Dokter', booking.doctor],
    [CalendarDays, 'Tanggal kunjungan', booking.date],
    [Clock, 'Jam layanan', booking.time],
  ]

  function openDialog(event, name) {
    if (guideId) markHandled(guideId)
    trigger.current = event.currentTarget
    setDialog(name)
  }

  return (
    <KioskLayout step={dialog === 'frista' ? 2 : 1} footerActions={cancel}>
      <section className="mx-auto grid w-full max-w-6xl gap-5 [@media(max-height:800px)]:gap-3">
        <div>
          <h1 className="text-4xl font-bold">Informasi Kunjungan Pasien</h1>
          <p className="mt-2 text-xl text-muted-foreground">{general ? 'Untuk pasien umum, lanjutkan check-in bersama petugas pendaftaran.' :
            restricted ? 'Detail kunjungan disembunyikan sampai identitas terverifikasi.' : 'Periksa data kunjungan Anda sebelum melanjutkan verifikasi.'}</p>
        </div>
        <dl className="grid gap-3 rounded-[20px] border border-slate-200 bg-white p-4 lg:grid-cols-4 [@media(max-height:800px)]:p-2">
          {visit.map(([Icon, label, value]) => (
            <div key={label} className="rounded-xl bg-slate-100 p-4 [@media(max-height:800px)]:py-2 first:bg-secondary lg:first:col-span-2">
              <dt className="flex items-center gap-2 text-lg text-muted-foreground"><Icon size={22} aria-hidden="true" />{label}</dt>
              <dd className="mt-1 text-2xl font-bold [@media(max-height:800px)]:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
        {general ? <KioskButton onClick={() => send('RESET_SESSION')}>Kembali ke Layar Utama</KioskButton> :
          <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
            <KioskButton secondary onClick={e => openDialog(e, 'referral')}>Cek Rujukan</KioskButton>
            {inactive ? <p role="alert" className="text-xl">Rujukan tidak aktif. Silakan temui petugas pendaftaran.</p> :
              <KioskButton ref={fristaButton} className="min-h-20 text-2xl" onClick={e => openDialog(e, 'frista')}>
                <Fingerprint size={32} aria-hidden="true" /> Lanjut Verifikasi FRISTA <ArrowRight aria-hidden="true" />
              </KioskButton>}
          </div>}
      </section>
      {dialog === 'referral' && (
        <KioskDialog title="Status rujukan" onClose={() => setDialog(null)} returnFocus={trigger}
          description={inactive ? 'Rujukan tidak aktif. Silakan temui petugas pendaftaran.' : 'Rujukan aktif untuk kunjungan ini (simulasi).'}>
          <KioskButton onClick={() => setDialog(null)}>Kembali ke Informasi Kunjungan</KioskButton>
        </KioskDialog>
      )}
      {dialog === 'frista' && (
        <KioskDialog title="Simulasi FRISTA"
          description="Verifikasi BPJS menggunakan aplikasi terpisah. Latihan ini tidak menggunakan sensor atau kamera."
          onClose={() => setDialog(null)} returnFocus={trigger}>
          <div className="grid justify-items-center gap-3 rounded-xl bg-secondary p-5 text-secondary-foreground">
            <Fingerprint size={64} aria-hidden="true" />
            <p className="text-2xl font-semibold">Sidik jari · 1 dari 2</p>
            <p className="text-lg">Pastikan tangan bersih dan kering. Verifikasi wajah menyusul setelah sidik jari berhasil.</p>
          </div>
          <KioskButton onClick={() => send('VERIFY_STARTED')}>Mulai Simulasi Sidik Jari</KioskButton>
          <KioskButton secondary onClick={() => setDialog(null)}>Periksa Kembali Data</KioskButton>
        </KioskDialog>
      )}
    </KioskLayout>
  )
}
