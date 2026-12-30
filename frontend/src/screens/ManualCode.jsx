import { Delete, Eraser, Search } from 'lucide-react'
import { KioskButton } from '../components/kiosk/KioskButton'
import { bookingLimit, keyboardRows, normalizeBooking, validDemoCode } from '../config/booking'

export function ManualCode({ nik, code, setCode, error, send, inputRef }) {
  const limit = nik ? 16 : bookingLimit
  const normalize = nik ? value => value.replace(/[^0-9]/g, '').slice(0, 16) : normalizeBooking

  function edit(update) {
    setCode(previous => normalize(update(previous)))
    if (error) send('CODE_EDITED')
  }

  function submit(e) {
    e.preventDefault()
    const valid = nik ? code.length === 16 : validDemoCode(code)
    if (code) send(valid ? 'LOOKUP_STARTED' : 'INVALID_CODE')
  }

  return (
    <div className="grid gap-4 [@media(min-height:861px)]:gap-10">
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <h1 className="text-3xl font-bold">{nik ? 'Masukkan NIK' : 'Masukkan Kode Booking'}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{nik ? 'Simulasi saja. Gunakan 16 angka nol. Jangan ketik NIK asli.' : 'Ketik kode sesuai bukti pendaftaran.'}</p>
        </div>
        <form onSubmit={submit} className="grid min-w-0 gap-1">
          <div className="flex gap-4">
            <input ref={inputRef} type={nik ? 'password' : 'text'} inputMode={nik ? 'numeric' : 'text'}
              aria-label={nik ? 'NIK simulasi' : 'Kode booking'} aria-describedby="code-info" aria-invalid={!!error}
              autoComplete="off" spellCheck={false} placeholder={nik ? '16 digit NIK simulasi' : 'Ketik kode booking'}
              value={code} maxLength={limit} onChange={e => {
                const value = e.target.value
                edit(() => value)
              }}
              onPaste={e => {
                e.preventDefault()
                const { selectionStart, selectionEnd } = e.currentTarget
                const pasted = normalize(e.clipboardData.getData('text'))
                const available = limit - code.length + selectionEnd - selectionStart
                edit(() => code.slice(0, selectionStart) + pasted.slice(0, available) + code.slice(selectionEnd))
              }}
              className="min-h-16 min-w-0 flex-1 rounded-2xl border-2 border-slate-500 bg-white px-5 text-2xl font-semibold placeholder:text-slate-600 focus:outline-4 focus:outline-primary" />
            <KioskButton type="submit" disabled={nik ? code.length !== 16 : !code} className="disabled:cursor-default disabled:opacity-50"><Search aria-hidden="true" />Cari Kunjungan</KioskButton>
          </div>
          <div id="code-info" className="flex justify-between gap-3 text-lg text-muted-foreground">
            {error ? <span role="alert" className="text-destructive">
              {nik ? 'Tidak dapat melanjutkan. Periksa input atau hubungi petugas.' : error === 'INVALID_FORMAT' ? 'Periksa format kode pada bukti pendaftaran.' : 'Kode tidak ditemukan. Periksa kembali kode Anda.'}
            </span> : <span>{nik ? 'Hanya angka' : 'Huruf, angka, dan tanda hubung'}</span>}
            <span aria-live="polite">{code.length}/{limit} karakter</span>
          </div>
        </form>
      </div>
      {nik ? (
        <section aria-label="Papan angka" className="mx-auto grid w-full max-w-lg grid-cols-3 gap-2">
          {[...'123456789'].map(key => (
            <KioskButton secondary key={key} disabled={code.length === limit} onClick={() => edit(prev => prev + key)}>{key}</KioskButton>
          ))}
          <KioskButton secondary onClick={() => edit(() => '')}>Bersihkan</KioskButton>
          <KioskButton secondary disabled={code.length === limit} onClick={() => edit(prev => prev + '0')}>0</KioskButton>
          <KioskButton secondary onClick={() => edit(prev => prev.slice(0, -1))}>Hapus</KioskButton>
        </section>
      ) : <section aria-label="Papan ketik layar sentuh" className="grid gap-2 rounded-[20px] border-2 border-slate-200 bg-white p-3 [@media(min-height:861px)]:gap-4 [@media(min-height:861px)]:p-6">
        {keyboardRows.map(({ keys, columns, action }) => (
          <div key={keys} className={`grid gap-2 [@media(min-height:861px)]:gap-4 ${columns === 11 ? 'grid-cols-11' : 'grid-cols-10'}`}>
            {[...keys].map(key => (
              <KioskButton key={key} secondary disabled={code.length >= bookingLimit}
                className="rounded-xl border-slate-300 bg-slate-100 px-0 text-2xl text-foreground active:bg-secondary disabled:cursor-default disabled:opacity-50 [@media(min-height:861px)]:min-h-[68px]"
                onClick={() => edit(previous => previous + key)}>{key}</KioskButton>
            ))}
            {action === 'backspace' && (
              <KioskButton secondary className="col-span-2 rounded-xl border-amber-500 bg-amber-100 px-1 text-amber-950"
                onClick={() => edit(previous => previous.slice(0, -1))}><Delete aria-hidden="true" />Backspace</KioskButton>
            )}
            {action === 'clear' && (
              <KioskButton secondary className="col-span-3 rounded-xl border-red-400 bg-red-100 px-2 text-red-900"
                onClick={() => edit(() => '')}><Eraser aria-hidden="true" />Bersihkan Semua</KioskButton>
            )}
          </div>
        ))}
      </section>}
    </div>
  )
}
