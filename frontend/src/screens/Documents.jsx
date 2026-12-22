import { CircleCheck, Printer } from 'lucide-react'
import { KioskButton } from '../components/kiosk/KioskButton'
import { KioskLayout } from '../components/kiosk/KioskLayout'
import { timings } from '../config/timings'

export function Documents({ session, send, cancel }) {
  const done = session.screen === 'SUCCESS'
  const retry = session.screen === 'PRINT_FAILED'
  const checking = session.screen === 'CHECKING_PRINT'
  const Icon = done ? CircleCheck : Printer
  return (
    <KioskLayout step={4} footerActions={retry && cancel}>
      <section className="mx-auto grid w-full max-w-3xl justify-items-center gap-3 rounded-[20px] border-2 border-slate-200 bg-white p-5 text-center [@media(min-height:861px)]:gap-5 [@media(min-height:861px)]:p-8">
        <Icon size={72} aria-hidden="true" className="text-primary" />
        <h1 role="status" className="text-4xl font-bold">
          {done ? 'Check-in selesai' : retry ? 'Bukti gagal dicetak' :
            checking ? 'Memeriksa status cetak…' : 'Mencetak bukti dan nomor antrean…'}
        </h1>
        <p className="text-xl">Kedatangan sudah tercatat.</p>
        {done && <>
          <div className="grid gap-1 rounded-xl bg-secondary px-12 py-4 text-secondary-foreground">
            <span className="text-xl">Nomor antrean</span>
            <strong className="text-5xl">{session.booking.queue}</strong>
          </div>
          <p className="text-xl">Silakan ambil satu lembar bukti check-in dan nomor antrean.</p>
          <KioskButton onClick={() => send('RESET_SESSION')}>Selesai</KioskButton>
          <p>Kembali ke layar utama dalam {session.successSecondsLeft ?? timings.successReset / 1000} detik</p>
        </>}
        {retry && <>
          <p className="text-xl">Anda dapat mencetak ulang satu kali tanpa mengulangi check-in.</p>
          <KioskButton onClick={() => send('PRINT_STARTED')}>Cetak Ulang</KioskButton>
        </>}
        {!done && !retry && <p className="text-xl">Mohon tunggu sebentar.</p>}
      </section>
    </KioskLayout>
  )
}
