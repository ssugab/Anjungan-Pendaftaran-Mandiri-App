import { useEffect, useState } from 'react'
import { Check, CircleHelp, Cross } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const stages = ['Identifikasi', 'Verifikasi', 'Check-in', 'Dokumen']
const date = new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'Asia/Jakarta' })
const time = new Intl.DateTimeFormat('id-ID', { timeStyle: 'short', timeZone: 'Asia/Jakarta' })

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <time dateTime={now.toISOString()} className="text-right text-lg font-semibold">
      {date.format(now)}
      <span className="block font-normal text-muted-foreground">{time.format(now)} WIB</span>
    </time>
  )
}

export function KioskLayout({ step, children, headerAction, footerActions }) {
  return (
    <div className="kiosk min-h-dvh flex flex-col bg-background text-foreground">
      <header className="flex flex-wrap items-center gap-5 border-b border-slate-200 bg-white px-[4vw] py-4">
        <div className="flex flex-1 items-center gap-4">
          <div className="rounded-2xl bg-secondary p-3 text-primary">
            <Cross size={36} strokeWidth={3} aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-bold">RSUD Eka Candrarini</p>
            <p className="text-lg text-muted-foreground">Anjungan Pendaftaran Mandiri (APM)</p>
          </div>
        </div>
        <Badge className="border-amber-300 bg-amber-50 px-4 py-1 text-lg text-amber-900">Mode simulasi</Badge>
        <Clock />
        {headerAction}
      </header>
      {step && (
        <ol aria-label="Tahap check-in" className="grid grid-cols-4 gap-3 border-b border-slate-200 bg-white px-[4vw] py-3">
          {stages.map((label, i) => {
            const active = step === i + 1
            const complete = step > i + 1
            return (
              <li key={label} aria-current={active ? 'step' : undefined}
                className={`flex items-center gap-3 px-4 py-2 text-lg font-semibold ${active ? 'bg-primary text-white' : complete ? 'bg-green-100 text-green-900' : 'bg-slate-100 text-slate-600'}`}>
                {complete ? <><Check aria-hidden="true" /><span className="sr-only">Selesai</span></> :
                  <span className="grid size-8 place-items-center rounded bg-white text-primary">{i + 1}</span>}
                {label}
              </li>
            )
          })}
        </ol>
      )}
      <main className="flex flex-1 flex-col justify-center px-[4vw] py-5">{children}</main>
      <footer className="flex items-center gap-3 border-t border-slate-200 bg-white px-[4vw] py-4 text-lg">
        {footerActions}
        <CircleHelp className={footerActions ? 'ml-auto text-primary' : 'text-primary'} aria-hidden="true" />
        Butuh bantuan? Silakan minta bantuan petugas di sebelah anjungan.
        {!step && <span className="ml-auto text-muted-foreground">RSUD Eka Candrarini • Surabaya</span>}
      </footer>
    </div>
  )
}
