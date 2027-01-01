# Rencana kerja prototipe APM

Lihat [progres terbaru](PROJECT_STATUS.md) dan [hasil regresi T15](docs/T15/README.md). Review mentor masih terbuka.

**Draf 0.1 · 21 Desember 2026 · Fase review UI/UX**

**T09 dievaluasi dan T10 berjalan.** APM-01 menjadi halaman awal. Dua jalur simulasi menuju APM-04 tersedia. Lihat [hasil evaluasi](docs/CODEX_HANDOFF.md) untuk batas pengujian. Review mentor, aksesibilitas dan pengecualian demo tetap terbuka.

## Acuan kerja

- [PRD v0.2](PRD.md) menetapkan kebutuhan dan kriteria penerimaan. [Keputusan D-01–39](DECISIONS.md) mencatat revisi tim. Ikuti [AGENTS.md](AGENTS.md) saat bekerja.
- [DESIGN.md](DESIGN.md) dan [DESIGN_HANDOFF.md](DESIGN_HANDOFF.md) tersedia sebagai draf. Audit HTML [10 layar Stitch](https://stitch.google.com/projects/2207828674042396479) sudah dilakukan. Persetujuan visual masih terbuka.
- [System Design v0.3](APM_System_Design.docx) menjelaskan alur dan batas sistem. [Panduan SDLC v0.1](docs/Panduan_APM_dan_SDLC_v0.1.docx) menjadi acuan latihan dua pengembang. Untuk keputusan setelah putaran 3 gunakan DECISIONS.md, khususnya 7D dan 8A.
- [Agenda mentor dan Senior IT](docs/PERTANYAAN_MENTOR_DAN_SENIOR_IT.md) memisahkan konfirmasi proses loket dari pembahasan teknis. [Matriks uji](TEST_MATRIX.md) memuat langkah dan bukti kelulusan.

## 1. Sebelum coding

| ID | Status dan penanggung jawab | Prasyarat | Pekerjaan dan bukti selesai |
|---|---|---|---|
| T01 | Terbuka · Tim dan mentor | Agenda tersedia | Telusuri satu kunjungan normal dan satu kegagalan dengan data sintetis. Catat jawaban M01–M18, sumber, tanggal, dampak layar dan AC. Tandai pertanyaan operasional yang masih terbuka. |
| T02 | Sebagian · Tim desain | Draf desain tersedia | 20/20 PNG awal ditinjau. Lengkapi variasi gagal, dialog, fokus, kontras, ukuran kontrol dan pengurangan gerak sesuai TC-31–33. |
| T03 | Berjalan · Kedua pengembang | T01 dan T02 untuk penutupan | [Revisi responsif T03](DESIGN_HANDOFF.md#hasil-revisi-t03) ditinjau, 20/20 tampilan awal utuh. Selesaikan review F-26, F-30–31, F-36–42. Sepakati redaksi, privasi, logo, arahan pascacetak dan pengecualian demo. |
| T04 | Disetujui · Pemilik proyek | Baseline T03 | 21 Desember 2026. Izin memulai T07. Review mentor, kondisi gagal, dialog, aksesibilitas dan konfirmasi SOP tetap terbuka. |
| T05 | Direncanakan · Tim dan mentor | Izin dokumentasi lanjutan | Siapkan LEARNING.md dan enam skill D-39. Bahas satu latihan per fitur dari input dan pseudocode hingga debugging dan uji regresi. |
| T06 | Terbuka · Senior IT | Agenda teknis tersedia | Bahas S01–S06, Q23–33 dan infrastruktur. Pisahkan kebutuhan status hadir di HINTS dari keputusan database. Catat pemilik status, D-18, kontrak FRISTA, perangkat, rujukan dan SOP dokumen. |

T05 dan T06 dapat berjalan paralel. Keputusan integrasi yang belum tersedia tidak menghalangi demo lokal selama asumsi dicatat. Jika jawaban mengubah perilaku demo, minta keputusan pemilik dan selaraskan PRD, keputusan, handoff serta kasus uji terkait.

## 2. Frontend lokal setelah T04

Pembagian berikut usulan untuk dua pengembang. A memimpin tampilan dan aksesibilitas, B memimpin aturan alur dan simulasi. Keduanya saling meninjau hasil dan bergantian menjelaskan satu skenario gagal.

| ID | PIC | Setelah | Hasil yang harus dapat didemonstrasikan | Uji terkait |
|---|---|---|---|---|
| T07 | Selesai | T04 | 21 Desember 2026. Node 22.13.1, npm 11.21.1, lockfile, React JSX, Vite, Tailwind, Badge shadcn/ui dan Inter lokal. Oxlint, satu tes render Vitest, build dan pemeriksaan DOM Chrome lulus. | TC-29 dan TC-34 lengkap menunggu T09 |
| T08 | Selesai · kerangka | T07 | Layout, jam WIB, indikator, bantuan, dialog, tombol dan contoh APM-04 revisi D-06. Lint, tes render, build dan Chrome dua ukuran lulus. | TC-30–33 parsial |
| T09 | B | T07 | Pisahkan input lokal, reducer murni, operasi async, konfigurasi waktu dan store mock. Siapkan tujuh fixture PRD, varian gagal dan panel pengembang terpisah. Terapkan reset dan penolakan respons usang sejak awal. | TC-23–29, TC-34 |
| T10 | A + B | T08, T09 | APM-01–04 dan bantuan kontekstual APM-10. Scan dan keyboard memakai lookup yang sama. Tampilkan tujuh data hanya bila layak. | TC-01–08, TC-30 |
| T11 | A + B | T10 | APM-05–06. Verifikasi berurutan, tiga percobaan, masa berlaku dan pembatalan aman. | TC-09–14, TC-23–25 |
| T12 | B + A | T11 | APM-07. Periksa ulang kelayakan, cegah pencatatan ganda, pulihkan status tidak pasti dan pertahankan transaksi setelah reset. | TC-15–19, TC-26 |
| T13 | A + B | T12 | APM-08–10. Pisahkan penerbitan dan pencetakan dari kedatangan. Sediakan satu cetak ulang dan akhiri sesi sesuai hasil aktual. | TC-20–22, TC-27, TC-30 |
| T14 | A + B | T13 | Jalankan kedua perjalanan lengkap, uji batas waktu dan dua sesi berurutan. Periksa privasi, jaringan, memori dan interaksi. Catat hasil aktual serta bukti tiap kasus. | TC-01–36 |
| T15 | Tim + mentor | T14 | Perbaiki penyebab kegagalan, tambahkan uji regresi dan ulangi kasus terdampak. Presentasikan alur normal, respons tidak pasti dan cetak gagal. Catat hasil review mentor. | AC-01–08 |

## 3. Kapan pekerjaan selesai

- **Per fitur** catat input sintetis, keadaan awal, kejadian, hasil yang diharapkan dan aktual. Jika berbeda, telusuri transisi pertama yang salah. Lampirkan bukti dan hasil uji ulang.
- **Per demo** seluruh Must dan AC-01–08 lulus dengan bukti, desain disetujui, masalah kritis ditutup, pertanyaan terbuka tercatat dan mentor sudah meninjau hasil. Jangan menandai lulus hanya karena tampilan tersedia.
- **Di luar fase ini** Laravel, PostgreSQL, integrasi HINTS, SIMRS, BPJS, FRISTA, sensor, kamera, printer dan produksi. Tidak ada data pasien asli, pendaftaran baru atau skenario rujukan khusus.

## Catatan persetujuan

| Keputusan | Versi / bukti | Pemberi persetujuan dan tanggal | Status |
|---|---|---|---|
| UI/UX | DESIGN.md v0.1 dan DESIGN_HANDOFF.md v0.2 dengan bukti T03 | Pemilik proyek, 21 Desember 2026 | Baseline demo disetujui |
| Implementasi frontend | Mulai setup T07 | Pemilik proyek, 21 Desember 2026 | Disetujui |
| Penerimaan demo | Bukti AC-01–08 | Belum dicatat | Belum diuji |
