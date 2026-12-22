import { useEffect, useReducer, useRef, useState } from 'react'
import { createInitialState, kioskReducer } from './domain/kioskReducer'
import { bookingService } from './services/mockBookingService'
import { timings } from './config/timings'
import { ArrowRight, CalendarDays, Clock, Fingerprint, Hospital, ListOrdered, Stethoscope, Ticket, UserRound } from 'lucide-react'
import { KioskLayout } from '@/components/kiosk/KioskLayout'
import { KioskDialog } from '@/components/kiosk/KioskDialog'
import { KioskButton } from '@/components/kiosk/KioskButton'

import { Welcome } from './screens/Welcome'
import { Identification } from './screens/Identification'

export default function App({ Lab }) {
  const [state, dispatch] = useReducer(kioskReducer, undefined, createInitialState)
  const { id, screen, method, operationId, booking, idleSecondsLeft, error, cancelRequested } = state.session
  const [code, setCode] = useState('')
  const lastActivity = useRef(null)
  const [handledGuide, setHandledGuide] = useState(null)

  function send(type, method) {
    const sessionId = id ?? crypto.randomUUID()
    lastActivity.current = Date.now()
    if (type === 'CHANGE_METHOD' || type === 'RETRY_SCAN') setCode('')
    if (type === 'RESET_SESSION') {
      setCode('')
      setHandledGuide(null)
    }
    dispatch({ type, sessionId, method, operationId: type === 'LOOKUP_STARTED' ? crypto.randomUUID() : null })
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
    if (!operationId || screen !== 'LOOKUP_PENDING') return
    return bookingService.lookup(method === 'scan' ? 'DEMO-VALID-01' : code, result => {
      dispatch({ type: 'LOOKUP_FINISHED', sessionId: id, operationId, result })
    })
  }, [method, id, operationId, code, screen])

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
  if (screen === 'CONFIRMATION') {
    return <VisitScreen booking={booking} guideId={handledGuide === id ? null : id}
      markHandled={setHandledGuide} onEnd={() => send('RESET_SESSION')} />
  }
  if (Lab && !method) return <Lab session={state.session} send={send} code={code} setCode={setCode} />
  if (screen === 'WELCOME') return <Welcome onStart={choice => send('START_SESSION', choice)} />
  if (screen === 'IDENTIFICATION' || (screen === 'LOOKUP_PENDING' && method === 'scan')) {
    return <Identification session={state.session} code={code} setCode={setCode} send={send} />
  }
  if (screen === 'LOOKUP_PENDING') {
    return <KioskLayout step={1}><p role="status" className="text-center text-2xl">Mencari kunjungan…</p></KioskLayout>
  }
  return (
    <KioskLayout step={1}>
      <div role="alert" className="grid justify-items-center gap-6 text-center">
        <h1 className="text-4xl font-bold">{state.session.error === 'ALREADY_COMMITTED'
          ? 'Kedatangan sudah tercatat' : 'Check-in belum dapat dilanjutkan'}</h1>
        <p className="text-xl">Silakan hubungi petugas di sebelah anjungan.</p>
        <KioskButton onClick={() => send('RESET_SESSION')}>Akhiri Sesi</KioskButton>
      </div>
    </KioskLayout>
  )
}

export function VisitScreen({ booking, guideId, markHandled, onEnd }) {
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
  const visit = [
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
    <KioskLayout step={dialog === 'frista' ? 2 : 1}>
      <section className="mx-auto grid w-full max-w-6xl gap-5">
        <div>
          <h1 className="text-4xl font-bold">Informasi Kunjungan Pasien</h1>
          <p className="mt-2 text-xl text-muted-foreground">Periksa data kunjungan Anda sebelum melanjutkan verifikasi.</p>
        </div>
        <dl className="grid gap-3 rounded-[20px] border border-slate-200 bg-white p-4 lg:grid-cols-4">
          {visit.map(([Icon, label, value]) => (
            <div key={label} className="rounded-xl bg-slate-100 p-4 first:bg-secondary lg:first:col-span-2">
              <dt className="flex items-center gap-2 text-lg text-muted-foreground"><Icon size={22} aria-hidden="true" />{label}</dt>
              <dd className="mt-1 text-2xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
          <KioskButton secondary onClick={e => openDialog(e, 'cancel')}>Data Tidak Sesuai</KioskButton>
          <KioskButton ref={fristaButton} className="min-h-20 text-2xl" onClick={e => openDialog(e, 'frista')}>
            <Fingerprint size={32} aria-hidden="true" /> Lanjut Verifikasi FRISTA <ArrowRight aria-hidden="true" />
          </KioskButton>
        </div>
      </section>
      {dialog && (
        <KioskDialog
          title={dialog === 'frista' ? 'Simulasi FRISTA' : 'Akhiri sesi ini?'}
          description={dialog === 'frista'
            ? 'Pratinjau tanpa akses sensor atau kamera. Check-in belum tersedia.'
            : 'Data akan hilang dari layar. Jadwal kunjungan Anda tetap tersedia.'}
          onClose={() => setDialog(null)}
          returnFocus={trigger}
        >
          {dialog === 'frista' ? (
            <>
              <div className="grid justify-items-center gap-3 rounded-xl bg-secondary p-5 text-secondary-foreground">
                <Fingerprint size={64} aria-hidden="true" />
                <p className="text-2xl font-semibold">Sidik jari · 1 dari 2</p>
                <p className="text-lg">Pastikan tangan bersih dan kering. Verifikasi wajah menyusul setelah sidik jari berhasil.</p>
              </div>
              <KioskButton onClick={() => setDialog(null)}>Tutup Pratinjau</KioskButton>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <KioskButton onClick={() => setDialog(null)}>Lanjutkan Sesi</KioskButton>
              <KioskButton secondary onClick={onEnd}>Akhiri Sesi</KioskButton>
            </div>
          )}
        </KioskDialog>
      )}
    </KioskLayout>
  )
}
