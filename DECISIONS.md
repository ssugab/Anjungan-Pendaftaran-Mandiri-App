# Keputusan APM RSUD Eka Candrarini

**28 Desember 2026** · [Revisi mentor dan alur demo terbaru](docs/REVISI_MENTOR.md) menggantikan bagian lama tentang Welcome, NIK, tanggal, rujukan dan tombol konfirmasi. Bagian lain tetap menjadi rujukan.

21 Desember 2026 · 14 putaran Grill-me · [PRD v0.2](PRD.md) · [Panduan agen](AGENTS.md)

Keputusan berlaku untuk prototipe lokal dengan data sintetis. Pada 21 Desember 2026 pemilik menyetujui T04 dengan baseline T03 dan mengizinkan setup T07. Sisa review tercatat di [TASKS.md](TASKS.md). SOP, perangkat dan integrasi nyata memerlukan validasi tersendiri.

## Riwayat pilihan

| Putaran | Pilihan | Keputusan dan acuan uji |
|---|---|---|
| 1 | 1A, 2A | D-06 direvisi menjadi tujuh data. D-08 dikukuhkan sebagai Jalur A. AC-01, 02, 07 |
| 2 | 3A, 4A | D-04, satu lembar dan satu cetak ulang. AC-05 |
| 3 | 5A, 6A | D-03, D-15–17, batas verifikasi dan sesi. AC-03, 06 |
| 4 | 7D, 8A | D-14, D-20, rujukan ditunda dan duplikasi dicegah. AC-02, 04 |
| 5 | 9A, 10A | D-21–22, ukuran dan acuan visual. NFR-01–02 |
| 6 | 11A, 12A | D-23–24, progres dan navigasi. AC-03, 04, 06 |
| 7 | 13A, 14A | D-25–26, identifikasi. AC-01, 02 |
| 8 | 15A, 16B | D-27, D-19, durasi simulasi dan reset. AC-06, 07 |
| 9 | 17A, 18A | D-28–29, kontrol pengembang. AC-07 |
| 10 | 19A, 20A | D-30–31, bahasa dan aksesibilitas. AC-08 |
| 11 | 21A, 22A | D-32–33, palet dan font. NFR-02 |
| 12 | 23A, 24A | D-34–35, transisi dan respons sentuh. AC-04 |
| 13 | 25A, 26A | D-36–37, susunan layar dan bantuan. AC-08 |
| 14 | 27A, 28A | D-38–39, review desain dan dokumentasi sebelum implementasi |

## Aturan demo dan batas proyek

| ID | Keputusan |
|---|---|
| D-01 | Hanya rawat jalan dengan booking. Ikuti kelayakan mock saat pencarian dan finalisasi. Jangan menghitung rentang jam sendiri. |
| D-02 | FRISTA BPJS menjadi target integrasi mendatang. Simulasikan sidik jari lalu wajah untuk sesi dan booking yang sama. Keduanya wajib valid. |
| D-03 | Tiga percobaan total per tahap, termasuk percobaan pertama. Gangguan perangkat atau layanan tidak dihitung sebagai ketidakcocokan. Bila batas tercapai, arahkan ke petugas. Ulangi wajah saja selama sidik jari valid. |
| D-04 | Satu lembar simulasi memuat bukti check-in dan nomor antrean. Sesudah gagal cetak terkonfirmasi, izinkan satu cetak ulang dokumen yang sama dalam sesi aktif. Jika gagal lagi, arahkan ke petugas. Jangan mengulang kedatangan. |
| D-05 | Pasien tanpa booking, non-BPJS dan verifikasi perwakilan di luar demo awal. Pengecualian memerlukan SOP. |
| D-06 | Revisi pemilik T09. Informasi Kunjungan Pasien menampilkan nama lengkap sintetis, kode booking tersamar, tanggal, poli, dokter, jam layanan dan nomor antrean setelah lookup layak. Tanpa NIK. Panduan FRISTA terbuka sekali setelah 15 detik di APM-04 atau lebih awal lewat Lanjut Verifikasi FRISTA. Data Tidak Sesuai membatalkan timer. Verifikasi sidik jari lalu wajah menunggu tindakan pasien. Data dan SOP produksi tetap terbuka. |
| D-07 | Perangkat fisik dan mekanisme FRISTA masih terbuka. Semua interaksi perangkat disimulasikan. |
| D-08 | Jalur A memakai React JSX, Vite, Tailwind CSS dan shadcn/ui seperlunya. Laravel dan PostgreSQL untuk fase mendatang. Next.js tidak dipilih. |
| D-09 | Integrasi ditunda sampai tersedia otorisasi, kontrak resmi, ketentuan retensi, peninjauan keamanan dan staging. |
| D-10 | Arahkan pasien ke petugas di sebelah anjungan. |
| D-11 | Tanpa tombol panggilan elektronik atau pesan bahwa petugas sudah dipanggil. |
| D-12 | Pendampingan sepanjang SDLC mencakup fundamental, DSA, state, debugging dan uji per fitur. |
| D-13 | Sebelum fingerprint, ingatkan pasien agar tangan bersih dan kering. Tinjau redaksi antiseptik dan fasilitas dengan petugas. |
| D-14 | 7D menunda seluruh skenario rujukan RS lain sampai mentor mengonfirmasi. Jangan menampilkan larangan atau menambahkan fixture khusus. |
| D-15 | Reset sesi pada 90 detik tanpa aktivitas. Pertahankan status operasi yang belum pasti secara terpisah. |
| D-16 | Tampilkan peringatan pada detik ke-75 dengan pilihan lanjut atau akhiri sesi. |
| D-17 | Sidik jari berlaku 120 detik sejak berhasil. Melanjutkan sesi tidak memperpanjangnya. Saat kedaluwarsa, tahan finalisasi dan minta verifikasi ulang atau bantuan. |
| D-18 | Terbuka. Batas waktu operasi belum dipilih. Periksa status transaksi yang tidak pasti sebelum mencoba lagi. |
| D-19 | APM-09 menampilkan hitung mundur 15 detik dan tombol Selesai untuk reset lebih awal. |
| D-20 | 8A memberi tahu pasien bahwa kedatangan sudah tercatat dan mengarahkan ke petugas. Tanpa biometrik, commit atau cetak ulang pada sesi baru. |

## Desain dan perangkat kerja

| ID | Keputusan |
|---|---|
| D-21 | Landscape 1920×1080, adaptif hingga 1366×768. Ukuran perangkat aktual menunggu tim IT. |
| D-22 | Pertahankan tampilan Stitch dan selaraskan komponen dengan shadcn/ui. Jangan menyalin kode hasil generasi secara otomatis. |
| D-23 | Stepper horizontal Identifikasi → Verifikasi → Dokumen. Revisi T14 menjalankan check-in otomatis dalam Verifikasi segera setelah wajah cocok. Sembunyikan di Welcome. Biometrik memakai sublangkah 1/2 dan 2/2. |
| D-24 | Kembali sebelum biometrik, konfirmasi pembatalan selama biometrik, kunci navigasi saat finalisasi tanpa menghilangkan panduan bantuan dan pemulihan. |
| D-25 | Keyboard virtual QWERTY dengan kapital otomatis, angka, tanda hubung, Backspace dan Bersihkan Semua. T10 membatasi input manual demo hingga 20 karakter termasuk tanda hubung, juga untuk keyboard fisik dan tempel. Format mengikuti fixture. |
| D-26 | Scan otomatis setelah 2 detik sesuai skenario. Kedua jalur identifikasi memakai lookup yang sama. |
| D-27 | Durasi mock dalam detik untuk lookup 1, fingerprint 3, wajah 3, finalisasi 2 dan cetak 3. Pisahkan dari D-18. |
| D-28 | Panel skenario terpisah hanya dalam mode pengembangan. Tanpa kontrol bypass pada layar pasien. |
| D-29 | Hasil deterministik berdasarkan fixture agar kegagalan dapat direproduksi. |
| D-30 | Bahasa Indonesia sederhana tanpa istilah teknis pada layar pasien. |
| D-31 | Desain universal ramah lansia, teks besar, kontras tinggi, fokus terlihat, ikon dan teks, target sentuh minimal 56 px. |
| D-32 | Tema Stitch teal #0F766E, putih dan abu terang. Logo resmi menunggu aset yang disetujui. |
| D-33 | Font utama Inter lokal agar tidak bergantung pada jaringan luar. |
| D-34 | Fade CSS 150–200 ms, hormati preferensi pengurangan gerakan. |
| D-35 | Perubahan warna, efek tekan ringan, indikator proses dan pencegahan klik ganda. |
| D-36 | Header, stepper, konten terpusat dan footer konsisten. |
| D-37 | Header memuat logo yang disetujui, nama RSUD, tanggal dan jam sistem. Footer memuat bantuan langsung. Jam sistem terpisah dari detail kunjungan D-06. |
| D-38 | Revisi Stitch Canvas APM-01–10 telah ditinjau pada dua ukuran. Baseline T03 disetujui untuk demo. Dialog, kondisi gagal dan aksesibilitas tetap perlu diuji. |
| D-39 | Rencana dokumentasi mencakup AGENTS.md, PRD.md, DECISIONS.md, DESIGN.md, DESIGN_HANDOFF.md, TASKS.md, TEST_MATRIX.md, LEARNING.md dan enam skill proyek. |
| D-40 | Pencarian dengan NIK diizinkan sebagai jalur cadangan untuk pasien yang tidak ingat kode booking atau tiketnya hilang (disetujui pemilik; izin mentor menurut pemilik, konfirmasi tertulis dan pengamanan 2D masih terbuka). Di demo hanya NIK sintetis 16 angka nol. Tidak ada input nama. |
| D-41 | Jalur NIK: satu kunjungan hari ini langsung ke konfirmasi; lebih dari satu, pasien memilih salah satu. Sebelum verifikasi hanya tanggal dan status yang tampil. Nomor antrean, dokter, poli dan jam setelah verifikasi. Pilihan tanpa poli atau jam belum dapat dibedakan pasien; perlu dikonfirmasi mentor. |

Enam skill yang direncanakan adalah apm-requirements, apm-kiosk-ux, apm-frontend, apm-qa, apm-privacy dan apm-mentor. D-39 menetapkan cakupan rencana. Pembuatan artefak lanjutan menunggu izin.

## Tindak lanjut

- **Senior IT dan petugas** memvalidasi rujukan, pasien umum, pendamping, eligibility, format barcode, tujuh data sebelum biometrik, SOP FRISTA, pengecualian, kebersihan tangan, jenis dokumen, cetak ulang dan arahan poli.
- **Tim IT** mengonfirmasi OS, perangkat, jaringan, sumber status kedatangan, D-18, prosedur integrasi dan pemeliharaan.
- **Tim desain** memeriksa kontras, ukuran fisik, lokasi bantuan, logo dan keterbacaan. Judul 32–40 px dan instruksi 20–24 px masih usulan.
- **Tim proyek** perlu menyelaraskan panduan SDLC v0.1 pada revisi berikutnya. Panduan berhenti di putaran 3. Gunakan D-14 dan D-20 untuk keputusan putaran 4. Catat perubahan berikutnya beserta alasan, layar, AC dan persetujuannya.
