# Review mentor · 28 Desember 2026

Adendum [PRD v0.2](../PRD.md) dan [B02](B02.md). Presentasi mentor sudah berlangsung. Uji bersama pasien dan persetujuan SOP masih terbuka. Hasil T14 dan T15 merekam versi lama.

## Latar belakang

Menurut arahan mentor, RS perlu menyediakan APM untuk mendukung layanan peserta JKN dan memenuhi ketentuan kerja sama dengan BPJS Kesehatan. Minta nomor surat atau klausul PKS dan cakupannya sebelum menyatakan kewajiban nasional di proposal.

## Keputusan dan status implementasi

| Acuan lama | Revisi demo | Batas |
|---|---|---|
| D-05, FR-01 | APM-01 memilih Pasien Umum atau Pasien BPJS. APM-01B memilih barcode, kode booking atau NIK. Badge kuning header dilepas sesuai revisi atas 1A. | 1C dicatat sebagai arah untuk pasien umum. Saat ini booking lama bisa dicari dan diarahkan ke petugas. Pendaftaran baru belum disetujui. |
| BR-03, FR-03, NFR-03 | NIK saja, numpad, tampilan tersamar dan pencocokan terbatas pada fixture. Tidak ada input nama. | 2D masih terbuka. Jangan masukkan NIK asli. NIK tidak membuktikan kepemilikan. Jalur ini hanya menampilkan tanggal dan status identitas sebelum verifikasi. Untuk penggunaan nyata tinjau risiko pengungkapan keberadaan jadwal, tanggal dan status rujukan sebelum verifikasi. |
| D-01, R-02 | Hanya tanggal layanan hari ini WIB. Tanggal sintetis sudah ada saat pencarian dan diperiksa lagi sebelum mencatat kehadiran. Popup menyebut tanggal yang dijadwalkan. | Waktu demo memakai jam lokal dengan zona Asia/Jakarta. Konfirmasi sumber tanggal booking Mobile JKN dan waktu tepercaya dari RS. Belum ada aturan rentang jam tambahan. |
| D-06, FR-05 | Hapus Data Tidak Sesuai. Bila salah, Batalkan mengakhiri sesi tanpa mengubah jadwal. Pertahankan tujuh nilai sintetis pada jalur kode dan pindai. | Klasifikasi data tidak lengkap 3C masih usulan. Nama lengkap sintetis mengikuti 4D. |
| APM-04 BPJS | Setelah informasi kunjungan, Cek Rujukan membuka dialog opsional. Fixture tidak aktif menghentikan alur. | Terpisah dari verifikasi identitas. Belum dipastikan bagaimana surat kontrol, rujukan dan pengecualian diperiksa. D-14 tetap terbuka. |
| D-02, D-03, D-07 | FRISTA mempunyai aplikasi sendiri menurut mentor. Demo mempertahankan simulasi internal sidik jari lalu wajah, tiga upaya total per tahap. | Konfirmasi urutan, perpindahan aplikasi, identitas operasi, hasil tepercaya dan pencatatan HINTS. Jangan simpulkan hasil dari aplikasi yang ditutup atau verifikasi wajah saja. |

## Draf alur Pasien Umum dan pilihan dokter

| Situasi | Alur usulan |
|---|---|
| Sudah punya booking | Cari booking, cek Hari-H, lalu tampilkan poli, tanggal dan jam layanan yang tercatat di APM-04. Jika pemilihan dokter diizinkan, filter dokter menggunakan poli, tanggal dan slot jam tersebut. Setelah konfirmasi, ikuti SOP Pasien Umum. Demo saat ini mengarahkan ke petugas. |
| Belum punya booking | Alur menunggu mentor. Jika pendaftaran di APM diizinkan, pasien perlu mendapat jadwal dahulu sebelum aturan pemilihan dokter di APM-04 dapat dipakai. |

**Usulan pengguna** · Gunakan jam yang sudah ada di Informasi Kunjungan Pasien. Dropdown cukup menampilkan nama dokter yang praktik pada poli dan slot tersebut. Contoh, booking Poli Mata pukul 10.00–11.00 WIB hanya menampilkan dokter yang dapat melayani slot itu. Dokter yang baru mulai pukul 13.00 WIB tidak muncul. Cocokkan slot dan ketersediaan dengan jadwal resmi RS. Jika daftar kosong atau slot sudah penuh saat konfirmasi, usulkan arahan ke petugas tanpa mengubah booking.

**Usulan tampilan** · Jika booking sudah mencatat dokter, tampilkan nama tersebut. Buka pilihan lain hanya jika mentor mengizinkan pergantian dokter pada booking aktif. Jika hanya satu dokter memenuhi syarat, cukup tampilkan namanya. Pendaftaran baru, perubahan dokter, kuota dan dampaknya pada antrean serta barcode masih menunggu konfirmasi.

## Pertanyaan yang ditampung

**P3 sementara** · Pengguna menduga dokter dapat dipilih juga pada booking yang sudah ada. Konfirmasi apakah pilihan tersebut mengubah booking atau memilih dari jadwal yang tersedia. Sebelum desain disetujui, tentukan siapa yang memvalidasi poli, dokter, jadwal, kuota, rujukan serta dampak pada antrean dan barcode.

**P4** · Satu barcode merujuk satu jadwal kunjungan. Dua booking pada hari yang sama memakai referensi terpisah. Penanganan beberapa hasil pencarian via NIK tetap perlu dibahas setelah kebijakan verifikasi identitas ditetapkan.

**Identifikasi** · Bila format kode salah, booking tidak ditemukan atau barcode tidak terbaca, tampilkan pesan singkat untuk mengecek Mobile JKN atau tiket booking. Jalur manual kembali ke kolom kode. Jalur pindai menawarkan pindai ulang atau input manual. Pesan jalur NIK tetap generik dan penolakan Hari-H memakai dialog terpisah.

1. Bagaimana pasien umum mendapatkan booking baru, membayar, memverifikasi identitas dan mencetak karcis? Apakah pasien lama dan baru berbeda?
2. Jika pasien punya dua booking Hari-H, kapan aman menampilkan pilihan dan apakah masing-masing punya antrean sendiri? Usulan setelah identitas terbukti, gunakan kartu kunjungan berisi poli, dokter dan jam. Proses satu booking per sesi.
3. Apakah Pasien Umum boleh memilih atau mengganti dokter di APM-04 pada poli, tanggal dan jam booking yang sama? Apakah jam layanan di APM-04 merupakan slot yang pasti atau rentang perkiraan? Siapa yang mengonfirmasi dokter dan kuota serta apa dampaknya pada booking, antrean dan barcode jika dokter berubah atau tidak tersedia? Lihat M19–M20 di [agenda mentor](PERTANYAAN_MENTOR_DAN_SENIOR_IT.md).
4. Siapa mengonfirmasi identitas pasien umum dan BPJS sebelum detail terlihat? Kapan nomor antrean diterbitkan dan bagaimana memeriksa hasil jika FRISTA terputus?

## Tiga anjungan dan kebutuhan infrastruktur

Satu anjungan di masing-masing lantai 1, 2 dan 4. Konfirmasi lokasi petugas, jaringan, printer dan spesifikasi PC sesuai aplikasi FRISTA per lantai. Satu aplikasi dapat disajikan terpusat. Map tiap browser tetap terpisah. Simulasi belum menjamin pencegahan kedatangan ganda antarlantai.

Usulan VM staging untuk tiga kiosk berupa 2 vCPU, RAM 4 GB, SSD 60 GB, Linux LTS dan Nginx. Uji tiga sesi serentak, perebutan booking yang sama, respons hilang dan penggunaan CPU, RAM serta disk sebelum menetapkan kebutuhan produksi. Belum ada benchmark VM. Angka ini tidak mencakup kebutuhan perangkat FRISTA.

React memisahkan layar dan transisi sesi. Vite menghasilkan aset statis. Tailwind serta komponen UI bersama menjaga ukuran sentuh dan tampilan konsisten. Vitest menguji transisi dan kegagalan. Laravel dan PostgreSQL masih kandidat bila integrasi membutuhkan layanan serta penyimpanan transaksi sendiri. Belum ada backend atau koneksi perangkat.

## Cara uji perubahan

| Kasus | Langkah dan harapan |
|---|---|
| TC-01–04 | Pilih penjamin lalu metode. BPJS dan NIK 16 angka nol menampilkan informasi terbatas. Cek Rujukan, lanjut verifikasi dan cetak. Umum dengan pindai menampilkan kunjungan dan arahan petugas. |
| TC-05–06 | NIK sintetis lain yang tidak terdaftar memberi pesan generik. DEMO-YESTERDAY-25 dan DEMO-TOMORROW-24 memunculkan popup tanggal tanpa memulai verifikasi. |
| TC-08 | DEMO-REFERRAL-26 menampilkan rujukan tidak aktif tanpa tombol lanjut. DEMO-VALID-01 dapat melanjutkan tanpa membuka Cek Rujukan. |
| TC-09–15 | NIK 15 nol diikuti 1 mensimulasikan wajah tidak cocok tiga kali. Cek perpindahan tengah malam WIB sebelum finalisasi. Tidak boleh ada kedatangan. |
| TC-23–27 | Uji Batalkan, kembali, idle dan reset pada kedua jenis pasien. Pastikan pilihan dan input tidak terbawa ke sesi berikutnya. |

Pemeriksaan lokal mencakup 69 tes Vitest, lint, build, regresi fokus idle dan sampel Chrome pada 1366×768 serta 1920×1080. Matriks di atas juga memuat target pengujian lanjutan. Uji penerimaan lengkap, tiga perangkat bersamaan dan validasi pengguna belum dilakukan.
