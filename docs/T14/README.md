# T14 · Hasil QA demo APM · 22 Desember 2026

Hasil awal dipertahankan untuk pembanding. Lihat [regresi T15](../T15/README.md) untuk perbaikan fokus, kontras dan gambar terbaru APM-01 serta APM-03.

APM-Codex, feature/apm-qa, basis c9192ed dengan perubahan lokal. Chrome headless 159, Vite 7.3.8, Vitest 4.1.12. Profil sementara terpisah, data sintetis, port 5174. Jalur normal memakai jam nyata dan store baru per ukuran. Uji batas, kegagalan dan pengulangan memakai jam simulasi. Tidak ada perangkat atau koneksi rumah sakit.

**Lint, 64 tes, build dan git diff --check lulus.** Prosedur dan harapan lengkap di [matriks](../../TEST_MATRIX.md). Bukti unit di [tes reducer](../../frontend/src/domain/kioskReducer.test.js), [layanan](../../frontend/src/services/mockBookingService.test.js) dan [render](../../frontend/src/App.test.jsx). Jalankan npm run lint, npm test dan npm run build dari frontend.

## Hasil

| Kasus | Langkah dan hasil yang diamati | Status |
|---|---|---|
| TC-01–02 · AC-01 | VALID dari pindai dan manual. Tujuh bidang, sidik jari, wajah, loading Verifikasi, cetak lalu Selesai. Tanpa konfirmasi tambahan. | Lulus |
| TC-03 · AC-01 | Panel barcode gagal, coba lagi dan input manual. Pemicu lookup ganda diabaikan reducer. | Lulus |
| TC-04–05 · AC-01/02 | Tombol kosong nonaktif. Hapus, bersihkan, kode kecil, format salah dan DEMO-NONE-99 menghasilkan koreksi tanpa rincian pasien. | Lulus |
| TC-06–07a · AC-02 | CANCEL, LATE, UNKNOWN dan DONE berhenti di bantuan melalui pindai dan manual. VALID dapat dipakai berulang dengan booking baru. | Lulus |
| TC-08 · AC-01/02 | Panduan belum muncul detik 14, muncul detik 15, tidak berulang setelah ditutup. Uji tombol, periksa kembali dan akhiri. | Lulus |
| TC-09–12 · AC-03 | Tes operasi, sesi dan booking asing, retry FP/FACE, tiga kegagalan dan gangguan perangkat. FACE-12 dan FP-13 menuju bantuan di Chrome. | Lulus |
| TC-13–14 · AC-03 | Sidik jari berlaku detik 119, kedaluwarsa detik 120 termasuk sesudah Lanjutkan. Hasil wajah terlambat dan finalisasi kedaluwarsa ditolak. | Lulus |
| TC-15–16 · AC-04 | CHANGED dan UNCERTAIN ditahan. Dua klik wajah dan event ganda hanya menjalankan satu alur. APM-07 tanpa kontrol navigasi. | Lulus |
| TC-17–19 · AC-04 | TIMEOUT diperiksa dengan ID sama. PENDING dan REJECT ke bantuan. Parameter tujuan DOCUMENT dan SUCCESS tetap membuka Welcome. | Lulus |
| TC-20–22 · AC-05 | PRINT-06 pulih, 17 gagal dua kali, ISSUE-18 gagal sebelum cetak. 19–21 memeriksa UNKNOWN sebelum bantuan, retry atau sukses. Respons lama tidak mengubah cetak ulang. | Lulus |
| TC-23 · AC-06 | Kembali sebelum verifikasi. Konfirmasi lanjut atau batalkan saat sidik jari dan wajah. Reset membuka Welcome. | Lulus |
| TC-24–25 · AC-06 | Detik 74 tanpa dialog, 75 sisa 15, 90 reset. Lanjutkan dan Akhiri diuji terpisah. | Lulus |
| TC-26 · AC-04/06 | Respons lookup, verifikasi dan finalisasi lama tidak mengubah sesi B. Status kedatangan A tetap dapat diperiksa. | Lulus |
| TC-27 · AC-05/06 | Sisa satu detik pada detik 14. Reset pada 15. Selesai lalu Back tidak menampilkan pasien sebelumnya. | Lulus |
| TC-28–29 · AC-07 | Setelah aset termuat, jalur cetak ulang selesai saat jaringan diputus. Resource eksternal 0, penyimpanan lokal dan sesi kosong, URL tanpa data pasien. Panel #dev terpisah dan label panel tidak ada di bundle produksi. | Lulus untuk simulasi lokal |
| TC-30 · AC-08 | [Panduan observasi](../../TEST_MATRIX.md#panduan-t14) siap. Belum ada peserta. | Belum diuji |
| TC-31 · AC-08 | 20 layar dasar + 10 variasi. Nama poli panjang membuat tinggi halaman 825 px pada 1366×768. Setelah jarak dan teks disesuaikan, kedua ukuran pas tanpa gulir. | Lulus setelah perbaikan |
| TC-32 · AC-08 | Sampel kontrol ≥56 px, outline 4 px, Escape memulihkan fokus pada dialog data. Batas kolom di bawah target. [Fokus hilang setelah peringatan waktu](#fokus-apm-03). | Gagal |
| TC-33 · AC-08 | Inter lokal. Fade normal 180 ms dan 0 ms dengan pengurangan gerak. Klik ganda ditahan. | Lulus di Chrome |
| TC-34 | Reducer deterministik, timer dan layanan terpisah. | Lulus |
| TC-35 | Durasi dan hasil sesi di bawah. | Lulus untuk baseline demo |
| TC-36 | 100 sesi campuran dan 50 kontrol awal. [200 sesi tambahan](#profil-tc-36) mengukur heap, waktu CPU, listener dan timer. Uji 8 jam belum dilakukan. | Belum diuji lengkap |

## Pengukuran

Waktu nyata dalam ms dari Chrome, termasuk overhead pengamatan. Dua perjalanan mandiri diukur hingga kedatangan tercatat dengan sengaja membuka dialog data dan meninjau kembali. Waktu total termasuk interaksi dan pengambilan tangkapan layar. Tidak ada SLA produksi.

| Jalur | Pindai | Lookup | Sidik jari | Wajah | Finalisasi | Cetak | Total hingga tercatat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Konfigurasi | 2000 | 1000 | 3000 | 3000 | 2000 | 3000 | — |
| Pindai | 2022 | 1015 | 3025 | 3042 | 2003 | 3038 | 18865 |
| Manual | — | 1139 | 3055 | 3008 | 2039 | 3030 | 17023 |

Selisih tahap 3–139 ms, termasuk waktu input manual. Seri kegagalan terpisah memakai lima fixture PRINT. Dua pulih lewat retry, satu lewat pemeriksaan sukses, dua ke bantuan. Tidak ada petugas sungguhan.

Uji 100 sesi pada 1366×768 mencakup 50 pembatalan manual, 40 kembali dari pindai dan 10 sukses sampai Selesai. Sampel setelah pengumpulan sampah Chrome. Jumlah listener dan timer mencakup runtime halaman.

| Sesi | Heap JS byte | Listener | Timer simulasi | Node DOM |
|---:|---:|---:|---:|---:|
| 25 | 9517956 | 336 | 2 | 312 |
| 50 | 9742200 | 336 | 2 | 312 |
| 75 | 9889440 | 336 | 2 | 312 |
| 100 | 10018600 | 336 | 2 | 312 |

Heap naik 500644 byte dari sesi 25 ke 100. Store memang menyimpan transaksi selama runtime. Penyebab kenaikan belum diisolasi. Bandingkan profil heap dengan dan tanpa transaksi pada uji ketahanan lanjutan.


## Pengujian tambahan sebelum pindah sesi

- APM-09 menampilkan nomor antrean, poli, tanggal dan jam layanan setelah cetak pertama atau cetak ulang. Gambar 09 diperbarui di kedua ukuran.
- TC-32. Chrome headless 159, 1366×768, emulasi sentuh. Pindai, beralih ke manual, kembali, pindai lagi, buka panduan, sidik jari, wajah, check-in otomatis, dokumen dan Selesai berhasil. Sampel teks aktif di APM-01–10 serta dialog FRISTA dihitung dari warna CSS dalam sRGB dengan luminans relatif. Minimum 5,47:1, melewati target internal 4,5:1 untuk teks normal. Belum mencakup semua state, placeholder, batas tombol, kontras fokus, atau perangkat sentuh fisik.
- TC-36. Kontrol 50 sesi manual → Kembali, tanpa transaksi, profil terpisah dan jam simulasi. Pada sesi 25 dan 50, heap JS setelah GC 8.656.320 dan 8.693.636 byte (+37.316). Kedua sampel memiliki 150 listener, 119 node, 2 timer dan localStorage kosong. TaskDuration Chrome kumulatif 0,742 dan 1,406 detik, bukan persentase CPU. Seri ini tidak sebanding langsung dengan 100 sesi campuran karena jalur dan jumlah sesi berbeda.

## TC-32 · Audit lanjutan 22 Desember 2026

Chrome headless 159, 1366×768, port 5174, profil baru, jam simulasi dan kode DEMO-VALID-01. Audit saja, tanpa perubahan UI.

- **Lulus pada jalur manual.** Gunakan Tab dua kali dari Welcome, Enter, masukkan kode lewat input teks Chrome dan tekan Enter. Buka Data Tidak Sesuai, Escape memulihkan fokus ke pemicu. Lanjut dengan Tab dan Enter sampai panduan, sidik jari, wajah, check-in otomatis, cetak dan Selesai kembali ke Welcome. Percobaan pertama mengirim Enter tanpa karakter carriage return sehingga tetap di Welcome. Uji ulang memakai event Enter lengkap lulus. Input teks disuntikkan sebagai satu string.
- **Fokus lulus pada sampel.** Kartu Welcome, kolom kode, dan Data Tidak Sesuai memiliki outline 4 px, kontras 5,23:1 dengan latar luar. Ukuran tombol terkecil yang disampel 56 px. Kolom kode 569×64 px.
- **Perlu perbaikan.** Batas kolom kode 2,51:1 dengan latar luar, isi putih 1,05:1. Sulit menentukan area input saat kosong. Target internal 3:1 untuk batas. Teks petunjuk 24 px di dalam kolom 3,41:1 dengan putih, cukup untuk teks besar tetapi di bawah target konservatif 4,5:1. Prioritaskan uji border-slate-500 dan placeholder:text-slate-600.
- Batas tombol huruf 1,49:1, Backspace 2,13:1, Bersihkan Semua 2,89:1, kartu Welcome 1,18:1. Audit ulang terhadap pengguna. Batas dekoratif yang tidak diperlukan untuk mengenali komponen tidak otomatis melanggar WCAG. Batalkan 6,47:1 terhadap putih.
- Metode pengukuran menggunakan warna CSS terhitung, komposisi sRGB pada putih untuk placeholder, luminans relatif dan rasio terhadap latar. Acuan [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) dan [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Belum diuji di perangkat sentuh fisik, pembaca layar dan seluruh kombinasi status. TC-32 tetap terbuka.

## Fokus APM-03

**TC-32 · AC-08 · Gagal pada 1366×768 dan 1920×1080.** Chrome headless 159.0.8154.112, jam simulasi. Dari Welcome tekan Tab dua kali, Enter, lalu Tab ke kolom. Ketik `DEMO`, tunggu 75 detik dan tekan Enter pada **Lanjutkan Sesi**. Harapannya pengguna dapat langsung mengetik `-VALID-01` hingga terbentuk `DEMO-VALID-01`.

| Percobaan | Fokus setelah dialog ditutup | Hasil setelah mengetik akhiran |
|---|---|---|
| Langsung mengetik setelah 50 ms | BODY | Tetap `DEMO` |
| Tunggu 1 detik lalu tekan Tab | BODY lalu INPUT | Hanya `-VALID-01` |

Penyimpangan pertama terjadi saat dialog ditutup. [App](../../frontend/src/App.jsx) mengganti layar saat peringatan aktif. [KioskDialog](../../frontend/src/components/kiosk/KioskDialog.jsx) mencegah pemulihan fokus bawaan dan dialog ini tidak menerima target fokus. Nilai di state dapat bertahan meski elemen input dilepas. Rentang seleksi belum diukur. Pengguna berisiko kehilangan sebagian kode. Perbaikan dan uji ulang masih menunggu T15.

## Profil TC-36

Chrome yang sama, 1366×768, jam simulasi, empat konteks baru. Setiap sesi memindai VALID, membuka panduan dan menyelesaikan sidik jari. Seri transaksi meneruskan wajah sampai Selesai. Kontrol mengonfirmasi pembatalan sebelum wajah. Percobaan awal berhenti saat skrip menunggu Selesai selama 2,5 detik. Empat seri lengkap berikut memakai pemeriksaan tombol sambil memajukan jam.

| Urutan seri | Heap setelah GC sesi 25 → 50 (byte) | Selisih (byte) | Waktu CPU thread sesi 1–25 / 26–50 (detik) | Penulisan COMMITTED baru |
|---|---:|---:|---:|---:|
| Transaksi A | 12.127.744 → 12.349.008 | +221.264 | 3,84 / 3,32 | 50 |
| Kontrol A | 11.774.336 → 11.979.936 | +205.600 | 3,57 / 3,49 | 0 |
| Kontrol B | 11.775.820 → 11.979.112 | +203.292 | 3,13 / 2,91 | 0 |
| Transaksi B | 12.124.608 → 12.313.260 | +188.652 | 4,57 / 3,76 | 50 |

Pada delapan sampel setelah reset, Chrome melaporkan 322 listener, 237 node DOM dan localStorage kosong. Satu timer aktif terpantau dari timer yang dibuat setelah instrumentasi dipasang. Cakupan berbeda dari seri awal. Jumlah penulisan dihitung lewat Map.set untuk booking VALID dengan ID operasi. Jumlah permintaan dan keunikan ID belum diukur terpisah dalam seri ini.

Waktu CPU memakai selisih ThreadTime Chrome termasuk overhead otomasi. Heap naik pada kedua jalur dengan rentang yang tumpang tindih. Belum cukup bukti untuk menentukan penyebab atau menyimpulkan ada atau tidaknya kebocoran. Profil objek yang bertahan, respons berkala dan uji 8 jam masih terbuka.

Pemeriksaan ulang pada putaran ini lulus untuk lint, 64 tes Vitest, build Vite di memori tanpa menulis dist dan git diff --check. Bukti tambahan berupa pengamatan dan angka di atas. Jumlah PNG tetap 30.

## Bukti layar

| APM | 1366×768 | 1920×1080 |
|---|---|---|
| 01 | [Buka](01-1366x768.png) | [Buka](01-1920x1080.png) |
| 02 | [Buka](02-1366x768.png) | [Buka](02-1920x1080.png) |
| 03 | [Buka](03-1366x768.png) | [Buka](03-1920x1080.png) |
| 03-cancel | [Buka](03-cancel-1366x768.png) | [Buka](03-cancel-1920x1080.png) |
| 04 | [Buka](04-1366x768.png) | [Buka](04-1920x1080.png) |
| 04-long | [Buka](04-long-1366x768.png) | [Buka](04-long-1920x1080.png) |
| 04-mismatch | [Buka](04-mismatch-1366x768.png) | [Buka](04-mismatch-1920x1080.png) |
| 04-guide | [Buka](04-guide-1366x768.png) | [Buka](04-guide-1920x1080.png) |
| 05 | [Buka](05-1366x768.png) | [Buka](05-1920x1080.png) |
| 06 | [Buka](06-1366x768.png) | [Buka](06-1920x1080.png) |
| 07 | [Buka](07-1366x768.png) | [Buka](07-1920x1080.png) |
| 08 | [Buka](08-1366x768.png) | [Buka](08-1920x1080.png) |
| 08-retry | [Buka](08-retry-1366x768.png) | [Buka](08-retry-1920x1080.png) |
| 09 | [Buka](09-1366x768.png) | [Buka](09-1920x1080.png) |
| 10 | [Buka](10-1366x768.png) | [Buka](10-1920x1080.png) |
