import { CircleAlert, House, PersonStanding } from 'lucide-react'
import { KioskButton } from '../components/kiosk/KioskButton'
import { KioskLayout } from '../components/kiosk/KioskLayout'

const reasons = {
  UNKNOWN: ['Status kedatangan belum pasti', 'Jangan ulangi check-in. Minta petugas memeriksa apakah kedatangan sudah tercatat.'],
  REJECTED: ['Check-in ditolak', 'Kedatangan belum tercatat. Alasan penolakan belum tersedia. Minta petugas memeriksa kunjungan Anda.'],
  SCHEDULE_CANCELLED: ['Check-in ditolak', 'Jadwal kunjungan sudah dibatalkan. Kedatangan belum tercatat. Minta petugas memeriksa jadwal Anda.'],
  ISSUE_FAILED: ['Bukti belum dapat diterbitkan', 'Kedatangan sudah tercatat. Minta bantuan petugas untuk mendapatkan bukti dan nomor antrean.'],
  FAILED: ['Cetak ulang gagal', 'Kedatangan sudah tercatat. Minta bukti dan nomor antrean kepada petugas.'],
  PRINT_UNKNOWN: ['Status cetak belum pasti', 'Kedatangan sudah tercatat. Minta petugas memeriksa hasil cetak.'],
  MISMATCH: ['Verifikasi belum berhasil', 'Tiga percobaan sudah dilakukan. Petugas akan membantu Anda.'],
  DEVICE_ERROR: ['Alat verifikasi belum siap', 'Verifikasi belum dapat dilanjutkan di anjungan ini.'],
  EXPIRED: ['Waktu verifikasi sidik jari sudah habis', 'Minta petugas membantu Anda melakukan verifikasi ulang.'],
  ALREADY_COMMITTED: ['Kedatangan sudah tercatat', 'Anda tidak perlu melakukan check-in lagi.'],
  CANCELLED: ['Jadwal kunjungan dibatalkan', 'Minta petugas memeriksa jadwal kunjungan Anda.'],
  INELIGIBLE: ['Check-in tidak dapat dilanjutkan', 'Kunjungan ini belum memenuhi syarat untuk check-in di anjungan.'],
  UNCERTAIN: ['Status kunjungan belum pasti', 'Minta petugas memeriksa status kunjungan sebelum melanjutkan.'],
  UNAVAILABLE: ['Layanan anjungan sedang tidak tersedia', 'Anjungan belum dapat memeriksa kode booking Anda.'],
}

export function Assistance({ reason, onHome, cancel, step = 1 }) {
  const [title, detail] = step === 2 && reason === 'UNAVAILABLE'
    ? ['Layanan verifikasi belum tersedia', 'Verifikasi belum dapat dilanjutkan.']
    : reasons[reason] ?? ['Check-in belum dapat dilanjutkan', 'Minta petugas memeriksa kunjungan Anda.']
  return (
    <KioskLayout step={step} footerActions={cancel}>
      <section className="mx-auto grid w-full max-w-4xl gap-5 rounded-[20px] border-2 border-slate-200 bg-white p-7 text-center">
        <div role="alert" className="grid justify-items-center gap-3">
          <CircleAlert size={60} className="text-destructive" aria-hidden="true" />
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-2xl text-muted-foreground">{detail}</p>
          <p className="flex items-center gap-3 rounded-xl border border-amber-500 bg-amber-100 p-5 text-xl font-semibold text-amber-950">
            <PersonStanding size={32} aria-hidden="true" />
            Silakan temui petugas pendaftaran di sebelah anjungan.
          </p>
        </div>
        <KioskButton onClick={onHome}><House aria-hidden="true" />Kembali ke Layar Utama</KioskButton>
      </section>
    </KioskLayout>
  )
}
