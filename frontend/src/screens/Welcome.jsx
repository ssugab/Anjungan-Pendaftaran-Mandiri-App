import { Keyboard, ScanBarcode, ScanLine, ShieldCheck } from 'lucide-react'
import { KioskLayout } from '../components/kiosk/KioskLayout'

const choices = [
  { method: 'scan', title: 'Pindai Barcode', icon: ScanBarcode, actionIcon: ScanLine,
    description: 'Gunakan barcode dari Mobile JKN atau bukti pendaftaran.', action: 'Pilih Pindai Barcode' },
  { method: 'manual', title: 'Masukkan Kode Booking', icon: Keyboard, actionIcon: Keyboard,
    description: 'Gunakan kode booking jika barcode tidak dapat dipindai.', action: 'Ketik Kode Booking' },
]

export function Welcome({ onStart }) {
  return (
    <KioskLayout>
      <section className="mx-auto grid w-full max-w-[1344px] gap-[clamp(24px,4vh,48px)] text-center">
        <div className="grid justify-items-center gap-3">
          <p className="flex items-center gap-2 rounded-full border border-primary bg-secondary px-5 py-2 text-lg font-semibold text-secondary-foreground">
            <ShieldCheck aria-hidden="true" /> Untuk pasien yang sudah memiliki jadwal kunjungan
          </p>
          <h1 className="text-[clamp(36px,5vh,56px)] leading-tight font-bold tracking-tight">Selamat Datang di RSUD Eka Candrarini</h1>
          <p className="text-2xl text-muted-foreground">Pilih cara check-in di bawah ini untuk memulai.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {choices.map(({ method, title, icon: Icon, actionIcon: ActionIcon, description, action }) => (
            <button key={method} type="button" onClick={() => onStart(method)} aria-label={action}
              aria-describedby={method}
              className="flex cursor-pointer flex-col items-center justify-between gap-3 rounded-[20px] border-2 border-slate-200 bg-white px-5 py-4 hover:border-primary focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary active:bg-teal-50 [@media(min-height:861px)]:gap-7 [@media(min-height:861px)]:p-10">
              <span className="relative grid size-[84px] place-items-center rounded-[20px] border-2 border-primary/20 bg-secondary text-secondary-foreground [@media(min-height:861px)]:size-40">
                <Icon aria-hidden="true" className="size-2/3" strokeWidth={1.6} />
                {method === 'scan' && <span className="absolute h-1 w-1/2 rounded bg-destructive" />}
              </span>
              <span className="grid gap-2">
                <span className="text-3xl font-bold">{title}</span>
                <span id={method} className="text-xl text-muted-foreground">{description}</span>
              </span>
              <span className={`flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border-2 border-primary text-2xl font-semibold [@media(min-height:861px)]:min-h-20 ${method === 'scan' ? 'bg-primary text-white' : 'text-primary'}`}>
                <ActionIcon size={30} aria-hidden="true" />{action}
              </span>
            </button>
          ))}
        </div>
      </section>
    </KioskLayout>
  )
}
