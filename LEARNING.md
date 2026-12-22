# Belajar pengembangan software melalui proyek APM

**Draf 0.1 · 21 Desember 2026 · RSUD Eka Candrarini**

Target belajar sesuai D-12 adalah mampu menjelaskan satu perjalanan pasien, merancang aturan tiap langkah, memprediksi hasil saat terjadi gangguan, lalu membuktikannya lewat pengujian. Gunakan [TASKS.md](TASKS.md) untuk urutan kerja dan [TEST_MATRIX.md](TEST_MATRIX.md) untuk bukti. Kemajuan belajar dan kelulusan fitur dicatat terpisah.

**Mulai sekarang dengan latihan 1 tanpa kode.** T01–T06 mencakup discovery, desain dan persiapan. Implementasi T07–T15 menunggu persetujuan UI/UX dan izin pemilik pada T04. Semua contoh memakai data sintetis. Jangan mengakses data pasien, biometrik, perangkat atau sistem rumah sakit.

## 1. Latihan pertama — temukan keputusan yang menghentikan alur

Gunakan [PRD §4–6](PRD.md), [D-01, D-06 dan D-20](DECISIONS.md) dan [alur per layar](DESIGN_HANDOFF.md). Luangkan satu sesi untuk menggambar perjalanan dari APM-01 sampai keputusan pertama setelah pencarian booking.

1. Siapkan tiga kartu kertas bertuliskan DEMO-VALID-01, DEMO-LATE-02 dan DEMO-DONE-03. Anggap setiap kartu mewakili satu hasil pencarian sintetis.
2. Pilih satu kartu. Telusuri dua cara masuk, yaitu pindai barcode dan ketik kode. Tandai titik ketika kedua jalur mulai memakai aturan yang sama.
3. Untuk setiap kartu, tulis kondisi awal, input, hasil pencarian, layar berikutnya, data yang boleh terlihat dan tindakan yang dilarang. Tambahkan satu contoh kode kosong.
4. Tukar hasil dengan rekan. Minta rekan mencoba menemukan jalur yang menampilkan rincian sebelum status layak diketahui.

**Dua pertanyaan latihan**

- Mengapa barcode terbaca belum cukup untuk membuka konfirmasi kunjungan?
- Jika kedatangan sudah tercatat tetapi pasien belum memperoleh kertas, apa yang boleh dilakukan kiosk pada sesi baru?

### Cek mandiri setelah mencoba

| Masukan | Hasil yang diharapkan | Bukti pemahaman |
|---|---|---|
| Kode kosong | Tetap di APM-03 tanpa pencarian | Jelaskan perbedaan validasi format dan pencarian. |
| DEMO-VALID-01 | Kedua jalur membuka APM-04 setelah kelayakan dikonfirmasi | Sebutkan tepat tujuh data yang boleh tampil. |
| DEMO-LATE-02 | Arahkan ke bantuan tanpa membuka biometrik | Jelaskan mengapa kiosk mengikuti status mock tanpa menghitung jam sendiri. |
| DEMO-DONE-03 | Beri tahu sudah hadir dan arahkan ke petugas | Bedakan satu cetak ulang di sesi aktif dari permintaan baru setelah reset. |

Contoh penelusuran lengkap untuk kartu terakhir adalah APM-01 → APM-02 → pencarian → status sudah hadir → APM-10 → beranda bersih. Catatan kedatangan tetap satu. Tidak ada verifikasi baru, cetak ulang atau rincian pasien. Cocokkan dengan TC-07. Ini prediksi di atas kertas, belum hasil eksekusi.

## 2. Cara memecah masalah per fitur

Gunakan enam langkah ini sebelum memilih komponen, struktur data atau library.

| Langkah | Contoh pada kegagalan cetak |
|---|---|
| Tujuan | Pasien memperoleh bukti atau tahu harus menemui siapa. |
| Syarat masuk | Kedatangan sudah tercatat dan dokumen tersedia. |
| Input | Status cetak, identitas operasi, sesi aktif dan jumlah cetak ulang. |
| Hasil | Berhasil, gagal terkonfirmasi atau belum diketahui. |
| Pemulihan | Periksa hasil yang belum jelas. Setelah gagal pasti, izinkan satu cetak ulang dokumen yang sama. Gagal lagi mengarah ke petugas. |
| Pembuktian | TC-20–22. Hitung penerbitan, upaya cetak dan kedatangan secara terpisah. |

Untuk kebutuhan eksternal seperti FRISTA, mulai dengan menggambar proses petugas. Identifikasi pemilik setiap keputusan dan data minimum yang dibutuhkan untuk melanjutkan. Gunakan [agenda Senior IT](docs/PERTANYAAN_MENTOR_DAN_SENIOR_IT.md) bagian B–D untuk memeriksa mekanisme resmi. Baru setelah itu evaluasi batas layanan. Kebutuhan agar kehadiran terlihat di HINTS belum menentukan apakah aplikasi berbagi database.

## 3. Peta belajar sepanjang SDLC

Urutan mengikuti dependensi T01–T15. T01 dan T02 dapat berjalan bersamaan. T05 dan T06 dapat dipelajari paralel. Kolom bukti menyebut hasil yang perlu mampu dijelaskan oleh masing-masing pengembang.

| Tugas | Kompetensi dan latihan | Bukti belajar dan rujukan |
|---|---|---|
| T01, T06 | Wawancara, pemetaan alur, kepemilikan data. Telusuri pasien normal dan satu kegagalan dari loket hingga poli. | Diagram alur saat ini dan usulan demo. Tandai asumsi, sumber jawaban dan keputusan terbuka. |
| T02–T04 | Review UX dengan [DESIGN.md](DESIGN.md). Periksa ukuran sentuh, fokus, dialog dan keyboard pada kedua resolusi. | Satu temuan yang dipetakan ke keputusan dan perbaikannya. Gunakan TC-30–33. Catat bagian yang belum dapat dirender. |
| T05 | Latihan bersama, pembagian tanggung jawab dan umpan balik. | Satu jurnal belajar per fitur. Pembuatan panduan ini belum menyelesaikan enam skill yang direncanakan. |
| T07 | Git, struktur proyek, modul JavaScript, dependensi, lockfile dan perbedaan lingkungan pengembangan dengan hasil build. | Jelaskan fungsi tiap alat dan cara membaca perubahan satu fitur. Bandingkan hasil lint, tes dan build bila tersedia. |
| T08 | HTML semantik, CSS Flexbox dan Grid, Tailwind, JSX, props, komposisi shadcn/ui dan aksesibilitas. | Jelaskan mengapa tombol utama, dialog dan indikator tahap punya perilaku berbeda. TC-30–33. |
| T09 | Fungsi, scope, objek, immutability, reducer murni, event, efek samping, Promise dan cleanup. | Pisahkan status sesi, kedatangan dan dokumen. Prediksi dua sesi berurutan dengan TC-23–29 dan TC-34. |
| T10 | String, array, validasi, pencarian, state input lokal dan callback. | Kedua jalur identifikasi bertemu pada satu pencarian. Jelaskan TC-01–08 tanpa melihat implementasi. |
| T11 | Logika Boolean, prasyarat transisi, penghitung, waktu kedaluwarsa dan hasil asinkron. | Tabel keputusan untuk sidik jari dan wajah. Uji TC-09–14 serta pembatalan TC-23–25. |
| T12 | Race condition, idempotensi dan pemeriksaan status operasi. | Diagram urutan ketika respons hilang setelah kedatangan tercatat. TC-15–19 dan TC-26. |
| T13 | Pemulihan sebagian, batas pengulangan dan reset. | Jelaskan mengapa printer gagal tidak mengubah status kedatangan. TC-20–22, TC-27 dan TC-30. |
| T14 | Uji unit, integrasi, perjalanan lengkap, profiling dan uji ketahanan. | Jalankan TC-01–36 sesuai kesiapan. Bandingkan waktu respons, memori, timer dan listener setelah reset. |
| T15 | Analisis penyebab, regresi, demonstrasi dan pemeliharaan. | Rekam satu masalah dari reproduksi hingga uji ulang. Tunjukkan bukti AC-01–08 dan apa yang belum teruji kepada mentor. |

## 4. Klinik fundamental

### Struktur data dan algoritma

Bandingkan pencarian kode di daftar berisi n booking dengan indeks berdasarkan kode. Gunakan contoh lima kartu terlebih dahulu. Hitung pemeriksaan ketika kode berada di awal, akhir dan tidak ditemukan.

| Pilihan | Waktu | Memori tambahan | Pertimbangan |
|---|---|---|---|
| Telusuri array | Terburuk O(n) per pencarian | O(1) untuk pemindaian | Mudah ditelusuri pada fixture kecil. |
| Indeks Map | Pembuatan rata-rata O(n), pencarian umumnya rata-rata O(1) pada tabel hash | O(n) | Bermanfaat untuk banyak pencarian pada data yang sama. Periksa duplikasi kunci dan biaya memperbarui indeks. |

Untuk q pencarian, bandingkan biaya terburuk pemindaian O(qn) dengan perkiraan rata-rata O(n + q) bila indeks dipakai ulang. Nyatakan asumsi perbandingan. Pastikan kunci mewakili kunjungan yang tepat jika pasien punya dua jadwal. Jangan mengasumsikan nama pasien sebagai kunci.

### State, waktu dan debugging

State menggambarkan kondisi saat ini. Event menyatakan kejadian. Guard menentukan apakah perpindahan diizinkan. Reducer menghitung kondisi berikutnya. Timer dan layanan berjalan di luar reducer. Latih perbedaan ini dengan TC-14.

| Waktu sejak sidik jari sukses | Kejadian | Prediksi |
|---|---|---|
| 0 detik | Sidik jari berhasil | Masa berlaku dimulai untuk sesi dan booking tersebut. |
| 80 detik | Pasien memilih Lanjutkan Sesi setelah peringatan detik 75 | Waktu diam dimulai ulang. Batas sidik jari tetap detik 120. |
| 119 detik | Pasien memulai verifikasi wajah | Hasil sidik jari masih berlaku. |
| 122 detik | Hasil wajah sukses tiba setelah 3 detik | Tahan finalisasi. Minta sidik jari ulang atau bantuan. |

Jika finalisasi tetap terjadi, cari transisi pertama yang keliru. Periksa kapan waktu keberhasilan dicatat, apakah masa berlaku diperpanjang saat layar berganti dan apakah hasil diperiksa kembali saat respons tiba. Uji regresi dengan sesi aktif tepat sebelum batas dan tepat pada batas.

### OOP dan fase lanjutan

Pelajari enkapsulasi melalui aturan perubahan satu sesi dan abstraksi melalui tanggung jawab adapter mock. Bandingkan fungsi murni dengan objek yang menyimpan keadaan. Pilih bentuk paling sederhana yang menjaga aturan. Tidak perlu membuat hierarki class untuk setiap layar.

Setelah fase lanjutan disetujui, pelajari PHP dan Laravel untuk validasi, interface dan dependency injection. Gunakan PostgreSQL untuk mempelajari relasi, constraint dan transaksi jika kepemilikan data sudah jelas. Bahas staging, persetujuan rilis, pemantauan, rollback dan penanggung jawab pemeliharaan dengan tim IT. Semua ini di luar pekerjaan frontend demo.

## 5. Cara belajar berdua dan mengukur kemajuan

Ikuti [panduan kerja agen](AGENTS.md). Satu pengembang menelusuri event, rekannya memprediksi hasil dan mencari kondisi gagal. Tukar peran pada fitur berikutnya. Dalam mode latihan, ajukan maksimal dua pertanyaan per putaran. Mulai dengan petunjuk, lanjutkan ke diagram, lalu tinjau pseudocode buatan peserta sebelum membahas implementasi setelah izin.

Untuk setiap masalah, reproduksi dengan fixture sintetis, bandingkan harapan dan aktual, cari keadaan pertama yang salah, uji satu hipotesis, lalu dokumentasikan perbaikan dan regresinya. Gunakan [rekaman eksekusi](TEST_MATRIX.md#rekaman-eksekusi) untuk hasil tes aktual. Jangan menyalin data pasien atau kredensial ke jurnal.

| Tingkat | Bukti yang dapat diperlihatkan |
|---|---|
| Dengan bantuan | Dapat menelusuri satu contoh setelah diberi petunjuk. |
| Mandiri | Dapat memprediksi hasil normal dan gagal, menjelaskan alasannya dan memilih uji yang relevan. |
| Dapat mengajarkan | Dapat menjelaskan trade-off, menemukan kasus batas baru dan meninjau solusi rekan. |

### Jurnal per fitur

| Tanggal / tugas | Konsep dan prediksi | Bukti atau kendala | Tingkat dan latihan berikutnya |
|---|---|---|---|
| Belum dimulai · T01 | Bedakan booking ditemukan, layak dan sudah hadir | Isi setelah latihan pertama | Belum dinilai. Lanjutkan dengan dua jadwal pada hari yang sama. |

**Bacaan pendamping.** [System Design v0.3](APM_System_Design.docx) bagian 2–4 dan 6 untuk alur, state dan batas layanan. [Panduan APM dan SDLC v0.1](docs/Panduan_APM_dan_SDLC_v0.1.docx) bagian 3–5 untuk latihan, pembagian peran dan evaluasi. Panduan berhenti pada putaran 3. Gunakan D-14 dan D-20 untuk keputusan terbaru tentang rujukan dan kedatangan yang sudah tercatat.
