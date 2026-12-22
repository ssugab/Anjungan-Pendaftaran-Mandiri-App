---
name: apm-privacy
description: Audit privasi APM, minimisasi data pasien sintetis, kebocoran lintas sesi dan batas integrasi demo. Gunakan untuk review aliran data dan risiko tampilan.
---

# Privasi dan isolasi sesi

Ikuti [AGENTS.md](../../../AGENTS.md) di root proyek. Gunakan bahasa Indonesia dan simulasi lokal sintetis. Periksa perubahan lokal dan izin sebelum mengedit file.

Gunakan [PRD](../../../PRD.md) khususnya R-01–04, R-08–10 dan NFR-03/07, [keputusan](../../../DECISIONS.md), [agenda Senior IT](../../../docs/PERTANYAAN_MENTOR_DAN_SENIOR_IT.md) dan [matriks uji](../../../TEST_MATRIX.md). Audit hanya artefak proyek atau demo lokal yang diizinkan. Jangan mengakses layanan nyata, kredensial, data pasien atau perangkat biometrik.

1. Petakan setiap data dari input ke tampilan, penyimpanan, log, URL, riwayat, permintaan jaringan dan penghapusan. Gunakan bukti rekaan atau tersamar. Hindari menyalin nilai sensitif ke laporan.
2. Kode booking mengidentifikasi kunjungan. Pastikan lookup yang ditolak tidak mengungkap detail. APM-04 hanya memuat tujuh data sintetis D-06. Tandai penampilan nama lengkap dan poli sebelum biometrik untuk validasi mentor. Jangan mengumpulkan NIK, foto atau template sidik jari.
3. Telusuri batal, idle, selesai, Back dan hasil terlambat dari sesi A ketika sesi B aktif. Pastikan UI bersih dan identitas sesi serta operasi diperiksa. Pertahankan status transaksi mock minimum untuk rekonsiliasi tanpa memunculkan detail lama.
4. Periksa dependensi jaringan, panel pengembang dan izin perangkat. Gunakan TC-07, TC-19 dan TC-23–29. Bila menjumpai data nyata, hentikan pemeriksaan bagian tersebut dan laporkan lokasinya tanpa isi.

Urutkan temuan menurut dampak. Cantumkan aliran data, bukti aman, konsekuensi, mitigasi dan uji ulang. Pisahkan asumsi SOP dari temuan terverifikasi.
