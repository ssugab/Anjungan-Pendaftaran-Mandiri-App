import { fixtures } from '../mocks/bookings'

export default function SessionLab({ session, send, code, setCode }) {
  const { id, screen, error } = session
  return (
    <main className="mx-auto grid max-w-xl gap-5 p-8 text-xl [&_button]:min-h-14 [&_button]:rounded-xl [&_button]:bg-teal-800 [&_button]:text-white">
      <h1 className="text-3xl font-bold">T09 · Mode simulasi pengembang</h1>
      <p role="status">{screen} {error}</p>
      {!id && <button onClick={() => send('START_SESSION')}>Mulai sesi</button>}
      {screen === 'IDENTIFICATION' && (
        <>
          <select className="min-h-14 border" aria-label="Skenario" value={code}
            onChange={event => setCode(event.target.value)}>
            <option value="">Kode kosong</option>
            {fixtures.map(item => <option key={item.code}>{item.code}</option>)}
            <option>DEMO-NONE-99</option>
          </select>
          <button onClick={() => send('LOOKUP_STARTED')}>Cari booking</button>
          <button disabled={!fixtures.some(item => item.code === code)} onClick={() => {
            send('CHANGE_METHOD', 'scan')
            setCode(code)
          }}>Pindai skenario terpilih</button>
          <button onClick={() => {
            send('CHANGE_METHOD', 'scan')
            setCode('UNREADABLE')
          }}>Uji barcode tidak terbaca</button>
        </>
      )}
      {id && <button onClick={() => send('RESET_SESSION')}>Akhiri sesi</button>}
    </main>
  )
}
