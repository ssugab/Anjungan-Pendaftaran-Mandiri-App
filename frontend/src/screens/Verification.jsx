import { CircleCheck, Fingerprint, ScanFace } from 'lucide-react'
import { KioskLayout } from '../components/kiosk/KioskLayout'
import { KioskButton } from '../components/kiosk/KioskButton'

export function Verification({ session, send, cancel }) {
  const done = session.screen === 'VERIFIED'
  const face = session.screen === 'FACE'
  const busy = !!session.operationId
  const retry = session.error === 'MISMATCH'
  const attempts = face ? session.face.attempts : session.fingerprint.attempts
  const Icon = done ? CircleCheck : face ? ScanFace : Fingerprint
  const label = face ? 'Wajah' : 'Sidik Jari'

  return (
    <KioskLayout step={2} footerActions={cancel}>
      <section className="mx-auto grid w-full max-w-3xl justify-items-center gap-4 rounded-[20px] border-2 border-slate-200 bg-white p-7 text-center">
        <p className="text-xl font-semibold text-primary">Simulasi FRISTA · {face || done ? 2 : 1} dari 2</p>
        <Icon className="rounded-3xl bg-secondary p-4 text-primary" size={112} aria-hidden="true" />
        <h1 className="text-3xl font-bold">{done ? 'Verifikasi simulasi berhasil' : 'Verifikasi ' + label}</h1>
        {done ? <>
          <p role="status" className="text-xl">Sidik jari dan wajah cocok dalam simulasi. Kedatangan belum dicatat.</p>
          <KioskButton onClick={() => send('COMMIT_STARTED')}>Catat Kedatangan</KioskButton>
        </> : <>
          <p className="text-xl">{face ? 'Sidik jari sudah cocok. Hadapkan wajah ke depan.' : 'Pastikan tangan bersih dan kering sebelum menyentuh pemindai.'}</p>
          <p className="text-lg text-muted-foreground">Simulasi tanpa sensor atau kamera · Percobaan {attempts + 1} dari 3</p>
          {busy ? <p role="status" className="py-3 text-2xl font-semibold text-primary">Sedang memeriksa {label.toLowerCase()}…</p> :
            <>
              {retry && <p role="alert" className="text-xl font-semibold text-destructive">{label} belum cocok. Silakan coba lagi.</p>}
              <KioskButton onClick={() => send('VERIFY_STARTED')}>{retry ? 'Ulangi Verifikasi ' : 'Mulai Simulasi '}{label}</KioskButton>
            </>}
        </>}
      </section>
    </KioskLayout>
  )
}
