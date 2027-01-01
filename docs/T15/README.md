# T15 · Regresi dan bahan review mentor

22 Desember 2026 · APM-Codex · feature/apm-qa · Chrome 159 headless · Vite lokal 5174 · data sintetis

## T15.1–T15.3 · APM-01 dan APM-03

[Kegagalan awal TC-32](../T14/README.md#fokus-apm-03) dapat diulang sebelum perbaikan. Setelah mengetik DEMO, diam 75 detik dan menekan Enter, posisi seleksi terbaca 4–4 tetapi input tidak aktif. Ketikan berikutnya hilang.

Dialog mengganti layar. Nilai kode tetap di state React, sedangkan fokus melekat pada elemen DOM lama. App menyimpan awal, akhir dan arah seleksi lewat ref hanya jika kolom aktif saat peringatan. Setelah layar kembali, useLayoutEffect memulihkan fokus dan seleksi sebelum tampilan digambar. Saat reset, seleksi dibersihkan. Aturan biometrik dan transaksi tetap sama.

| Uji | Hasil pada 1366×768 dan 1920×1080 |
|---|---|
| TC-32, keyboard | Lulus. Posisi 4–4, 2–2 dan 1–3 pulih. Akhiran yang diketik masuk di posisi yang benar. |
| TC-32, batas kolom | Lulus target internal 3:1. Dari 2,51:1 menjadi 4,55:1 terhadap latar luar. |
| TC-32, petunjuk kolom | Lulus target internal 4,5:1. Dari 3,41:1 menjadi 7,58:1 terhadap putih. Warna CSS terhitung dikonversi ke sRGB melalui canvas dan dibandingkan memakai luminans relatif. |
| TC-31, Welcome dan manual | Teks tambahan beserta ikon dihapus dari Welcome sesuai revisi pemilik. Kedua layar muat tanpa gulir. |

| Layar | 1366×768 | 1920×1080 |
|---|---|---|
| Welcome | [Gambar](01-1366x768.png) | [Gambar](01-1920x1080.png) |
| Manual | [Gambar](03-1366x768.png) | [Gambar](03-1920x1080.png) |

## T15.4 · Hasil regresi

Lint, Vitest 64/64 dan build npm lulus. [Tes browser terpisah](../../frontend/tests/idle.cjs) memakai Chrome dan Playwright 1.66.1 yang sudah tersedia di cache lokal. Playwright belum menjadi dependensi aplikasi. Dari root, bila Playwright dapat ditemukan Node dan server aktif, jalankan `node frontend/tests/idle.cjs`. Jam simulasi diselaraskan dengan interval satu detik setelah percobaan awal meleset 50 ms pada siklus kedua.

Enam jalur per resolusi, masing-masing pada konteks baru dengan jam simulasi. Semua 12 mencapai hasil yang diharapkan. Pengamatan Map.set menghitung penulisan COMMITTED dengan ID operasi, bukan jumlah permintaan layanan.

| AC | Skenario | Hasil aktual per resolusi |
|---|---|---|
| 01, 03 | Pindai VALID dan ketik DEMO-VALID-01 | Keduanya melalui sidik jari dan wajah hingga sukses, satu penulisan per jalur. |
| 02 | DEMO-DONE-03 | Kedatangan sudah tercatat, nol penulisan baru. |
| 04 | DEMO-PENDING-22 | Status kedatangan belum pasti, nol penulisan sukses. |
| 05 | DEMO-PRINT-06 dan DEMO-PRINT-17 | Satu cetak ulang per jalur. Pertama pulih, kedua menuju bantuan. Masing-masing satu penulisan. |
| 06 | Regresi idle terpisah | Detik 74 tanpa dialog, 75 muncul, 90 kembali ke Welcome tanpa respons. Kolom sesi berikutnya kosong. |
| 07 | Privasi menyeluruh | Belum diaudit ulang pada T15. Lihat [bukti T14](../T14/README.md). |
| 08 | Fokus, kontras dan ukuran | Sampel di atas lulus. Sentuh fisik, pembaca layar dan walkthrough pengguna masih terbuka. |

## T15.5 · Review mentor

Demonstrasikan input terputus, VALID, PENDING-22 dan dua hasil cetak ulang mengikuti [panduan](../../TEST_MATRIX.md#t15--review-mentor). Bahas dampak pada pengguna lansia dan cara membedakan kedatangan tercatat dari keberhasilan cetak. TC-36 belum diulang pada versi ini.

| Tanggal review | Peninjau | Keputusan dan alasan | Tindak lanjut / PIC |
|---|---|---|---|
| — | — | Menunggu review | — |
