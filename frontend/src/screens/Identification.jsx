import { ArrowLeft, Keyboard, Lightbulb, ScanLine } from 'lucide-react'
import { KioskLayout } from '../components/kiosk/KioskLayout'
import { KioskDialog } from '../components/kiosk/KioskDialog'
import { KioskButton } from '../components/kiosk/KioskButton'
import { ManualCode } from './ManualCode'
import scanner from './scanner.svg'

function BarcodeScan({ pending, error, send }) {
  return (
    <div className="grid gap-4 [@media(min-height:861px)]:gap-8">
      <div>
        <h1 className="text-4xl font-bold">Pindai Barcode Anda</h1>
        <p className="mt-2 text-xl text-muted-foreground">Arahkan barcode pada layar ponsel atau kertas pendaftaran ke alat pemindai.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[7fr_5fr]">
        <section className="grid content-center justify-items-center gap-3 rounded-[20px] border-2 border-slate-200 bg-white p-4 text-center [@media(min-height:861px)]:p-8">
          <div className="grid h-40 w-full max-w-[460px] place-items-center rounded-2xl border-2 border-slate-200 bg-slate-100 p-3 [@media(min-height:861px)]:h-[280px]">
            <img alt="" src={scanner} className="h-full min-h-0 w-full object-contain" />
          </div>
          <h2 className="text-2xl font-bold">Posisikan Barcode Menghadap ke Bawah</h2>
          <p className="max-w-xl text-lg text-muted-foreground">Pastikan layar ponsel terang dan kertas tidak terlipat.</p>
        </section>
        <section className="grid content-center gap-4 rounded-[20px] border-2 border-slate-200 bg-white p-5 [@media(min-height:861px)]:gap-7 [@media(min-height:861px)]:p-8">
          <div role="status" className="grid gap-3">
            <div className="flex items-center gap-3 text-2xl font-bold text-primary">
              <ScanLine size={36} aria-hidden="true" />
              {pending ? 'Membaca Barcode…' : error ? 'Barcode Belum Terbaca' : 'Menunggu Barcode…'}
            </div>
            <p className="text-lg">{pending ? 'Mohon tunggu, data kunjungan sedang diperiksa.' :
              error ? 'Periksa posisi barcode dan coba kembali.' : 'Simulasi pemindaian berjalan otomatis dalam 2 detik.'}</p>
          </div>
          {error ? <KioskButton onClick={() => send('RETRY_SCAN')}>Coba Pindai Lagi</KioskButton> :
            <p className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 p-3 text-lg">
              <Lightbulb className="shrink-0 text-primary" aria-hidden="true" />
              Naikkan kecerahan layar ponsel dan tahan posisi sejenak.
            </p>}
          {!pending && <div className="grid gap-2 border-t border-slate-200 pt-3">
            <p className="text-lg">Barcode tetap tidak terbaca?</p>
            <KioskButton secondary onClick={() => send('CHANGE_METHOD', 'manual')}><Keyboard aria-hidden="true" />Masukkan Kode Booking</KioskButton>
          </div>}
        </section>
      </div>
    </div>
  )
}

export function Identification({ session, code, setCode, send, cancel, inputRef }) {
  const scan = session.method === 'scan'
  const bookingError = ['UNREADABLE', 'NOT_FOUND', 'INVALID_FORMAT'].includes(session.error) && session.method !== 'nik'
  const retry = () => send(scan ? 'RETRY_SCAN' : 'CODE_EDITED')
  const pending = session.screen === 'LOOKUP_PENDING'
  const endSession = () => session.payer ? send('CHANGE_METHOD', 'choose') : send('RESET_SESSION')
  const back = !scan && session.fromScan ? () => send('CHANGE_METHOD', 'scan') : endSession
  return (
    <KioskLayout step={1}
      footerActions={<>
        <KioskButton secondary onClick={back}><ArrowLeft aria-hidden="true" />Kembali</KioskButton>
        {!scan && <KioskButton secondary onClick={() => send('CHANGE_METHOD', 'scan')}><ScanLine aria-hidden="true" />Pindai Barcode</KioskButton>}
        {cancel}
      </>}>
      <div className="mx-auto w-full max-w-[1344px]">
        {scan ? <BarcodeScan pending={pending} error={session.error} send={send} /> :
          <ManualCode nik={session.method === 'nik'} code={code} setCode={setCode} error={session.error} send={send} inputRef={inputRef} />}
      </div>
      {bookingError && !session.cancelRequested && (
        <KioskDialog
          title={scan ? 'Barcode tidak dapat digunakan' : 'Periksa kode booking'}
          description="Cek kembali kode atau barcode di Mobile JKN atau tiket booking."
          onClose={scan ? endSession : retry}
          returnFocus={scan ? undefined : inputRef}
        >
          <KioskButton onClick={retry}>{scan ? 'Coba Pindai Lagi' : 'Periksa Kode'}</KioskButton>
          {scan && <KioskButton secondary onClick={() => send('CHANGE_METHOD', 'manual')}>Masukkan Kode Booking</KioskButton>}
        </KioskDialog>
      )}
    </KioskLayout>
  )
}
