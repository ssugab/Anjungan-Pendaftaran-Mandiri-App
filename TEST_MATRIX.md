# Matriks uji prototipe APM

**28 Desember 2026** · [Revisi mentor dan alur demo terbaru](docs/REVISI_MENTOR.md) menggantikan bagian lama tentang Welcome, NIK, tanggal, rujukan dan tombol konfirmasi. Bagian lain tetap menjadi rujukan.

**Draf 0.1 · 21 Desember 2026 · 36 kasus frontend belum dijalankan. Audit visual Stitch dicatat terpisah.**

[PRD §4–10](PRD.md) · [Keputusan](DECISIONS.md) · [Desain](DESIGN.md) · [Handoff](DESIGN_HANDOFF.md) · [Tugas](TASKS.md)

Tujuan pengujian adalah membuktikan pasien dengan booking dapat menyelesaikan check-in atau mendapat arahan aman. Audit struktur Stitch belum membuktikan perilaku frontend. Catat hasil per varian, per ukuran layar dan per versi yang diuji.

## Persiapan

1. Gunakan data sintetis di lingkungan lokal. Jangan hubungkan layanan atau perangkat asli. Pilih skenario deterministik melalui panel khusus pengembangan di luar layar pasien.
2. Mulai dari store mock bersih untuk tiap kasus independen. Untuk uji lintas sesi, pertahankan store dalam runtime yang sama dan reset hanya sesi kiosk. Gunakan kondisi awal setara saat membandingkan kedua jalur identifikasi.
3. Gunakan jam simulasi untuk batas waktu. Bedakan waktu diam, umur hasil sidik jari, durasi layanan dan hitung mundur selesai. D-18 belum dipilih. Picu hasil tidak pasti dari fixture tanpa menetapkan batas waktu layanan resmi.
4. Amati layar, urutan kejadian dan penghitung panggilan mock. Bedakan jumlah permintaan, catatan kedatangan, penerbitan dan upaya cetak. Simpan bukti sintetis tanpa menaruh detail sesi di URL, log atau penyimpanan browser.

| Singkatan | Fixture PRD §9 | Varian yang perlu disiapkan |
|---|---|---|
| VALID | DEMO-VALID-01 | Scan dan kode ekuivalen, hasil berhasil |
| LATE | DEMO-LATE-02 | Status tidak layak dari mock, tanpa perhitungan jam lokal |
| DONE | DEMO-DONE-03 | Sudah ada satu kedatangan |
| FP | DEMO-FP-04 | Tidak cocok lalu berhasil, tiga kegagalan, perangkat tidak siap |
| FACE | DEMO-FACE-05 | Ulang wajah, tiga kegagalan, sidik jari kedaluwarsa |
| PRINT | DEMO-PRINT-06 | Cetak ulang berhasil dan gagal, hasil belum pasti |
| TIMEOUT | DEMO-TIMEOUT-07 | Respons hilang setelah tercatat, ditolak, belum pasti dan terlambat |

Kasus kode asing, booking batal, layanan terputus, perubahan kelayakan dan gagal terbit menggunakan variasi sintetis tambahan. Tidak ada fixture rujukan RS lain sesuai D-14.

## Pemetaan penerimaan

| Kriteria | Kebutuhan | Layar | Kasus utama |
|---|---|---|---|
| AC-01 | BR-01–02, FR-01–05, E01 | APM-01–04 | TC-01–04, TC-08 |
| AC-02 | BR-01–03, FR-03–05, E02–04 | APM-03–04, 10 | TC-05–08 |
| AC-03 | BR-04, FR-06–08, E05–06 | APM-05–07, 10 | TC-09–14 |
| AC-04 | BR-05, FR-08, E07–08 | APM-07 | TC-15–19, TC-26 |
| AC-05 | BR-05–06, FR-09–10, E09 | APM-08–10 | TC-20–22, TC-27 |
| AC-06 | BR-06, FR-10–11, E10–11 | APM-01–10 | TC-23–27 |
| AC-07 | BR-07, NFR-03/07 | Semua | TC-28–29 dan seluruh perjalanan |
| AC-08 | BR-06, FR-11, E12 | Semua | TC-30–33 |
| Mutu lintas fitur | NFR-01–07 | Semua | TC-28–36 |

## Identifikasi dan konfirmasi

| ID | Kondisi awal dan tindakan | Hasil yang harus terlihat atau terukur |
|---|---|---|
| TC-01 | VALID, mulai dari Welcome, pilih Pindai Barcode dan ikuti seluruh alur sukses. | Scan otomatis 2 detik, lookup 1 detik, konfirmasi, sidik jari, wajah, satu kedatangan, satu lembar berisi antrean, selesai lalu beranda bersih. |
| TC-02 | VALID dengan store baru, ketik kode ekuivalen lewat keyboard dan selesaikan alur. | Lookup yang sama dengan TC-01, tujuh data sama, urutan sama dan satu kedatangan. Tidak ada NIK atau pencarian nama. |
| TC-03 | Simulasikan barcode gagal. Coba pindai lagi, kemudian gunakan jalur manual. Picu pembacaan berulang saat lookup. | Tidak ada lookup kosong. Jalur manual tetap tersedia. Hanya satu lookup aktif untuk pengiriman yang sama. |
| TC-04 | Ketik huruf kecil, angka dan tanda hubung. Hapus satu, bersihkan semua, lalu masukkan kode valid. | Kapital otomatis, urutan karakter benar, hapus sesuai aksi, Cari Kunjungan nonaktif saat kosong. |
| TC-05 | Coba kosong, format di luar fixture, lalu kode berformat sah yang tidak ditemukan. | Dua input pertama ditolak lokal. Kode asing mendapat pesan generik. Tidak ada rincian pasien atau verifikasi. |
| TC-06 | Jalankan varian batal, LATE dan kelayakan tidak pasti melalui kedua jalur. | Hentikan alur sebelum rincian atau biometrik. Beri arahan petugas. Nol commit. |
| TC-07 | Gunakan DONE atau ulangi booking non-VALID yang sudah tercatat dalam runtime yang sama. | Beri tahu sudah tercatat dan arahkan ke petugas. Tetap satu kedatangan. Tanpa verifikasi baru, detail pasien atau cetak ulang. |
| TC-07a | Selesaikan DEMO-VALID-01 manual lalu pindai lagi tanpa memuat ulang. | Dua booking sintetis berbeda. Wajah cocok langsung memulai finalisasi di tahap Verifikasi tanpa tombol tambahan. |
| TC-08 | VALID, periksa APM-04 pada detik 14 dan 15. Tutup panduan dan tunggu 15 detik lagi. Pada sesi terpisah tekan Lanjut Verifikasi FRISTA atau Data Tidak Sesuai sebelum detik 15. Uji lanjut dan akhiri sesi. | Tampil tujuh data D-06 tanpa NIK. Panduan terbuka otomatis sekali pada detik 15 tanpa memulai biometrik. Tombol tetap tersedia. Kedua tombol membatalkan timer. Pembatalan membersihkan sesi tanpa membatalkan jadwal. |

## Biometrik dan pengamanan transisi

| ID | Kondisi awal dan tindakan | Hasil yang harus terlihat atau terukur |
|---|---|---|
| TC-09 | Coba buka wajah tanpa hasil sidik jari, lalu gunakan hasil dari sesi atau booking berbeda. | Semua transisi ditolak. Tidak ada permintaan finalisasi. |
| TC-10 | FP, periksa pengingat kebersihan. Coba gagal lalu berhasil dan jalankan varian tiga kali tidak cocok. | Tahap 1/2, percobaan pertama dihitung. Sukses membuka wajah. Ketidakcocokan ketiga langsung mengarah ke petugas tanpa percobaan keempat. |
| TC-11 | FACE, gagal sekali lalu berhasil saat sidik jari masih berlaku. Ulangi dengan tiga kegagalan. | Tahap 2/2. Hanya wajah diulang. Gagal ketiga menutup retry termasuk dari APM-10. |
| TC-12 | Simulasikan sensor tidak siap dan layanan verifikasi terputus pada kedua tahap. | Gangguan tidak mengurangi jatah ketidakcocokan, tidak memicu sukses, tersedia bantuan atau pemulihan aman. |
| TC-13 | Tetapkan t=0 saat sidik jari berhasil. Tunda membuka wajah. Jaga sesi aktif dan periksa kelayakan pada detik 119 dan 120 dalam dua percobaan terpisah. | Pada 119 hasil sidik jari masih valid. Pada 120 wajib ulang sidik jari atau bantuan. Membuka layar dan melanjutkan sesi tidak menggeser batas. |
| TC-14 | Mulai wajah pada detik 119, hasil tiba detik 122. Uji juga wajah sudah sukses tetapi finalisasi baru diminta pada detik 120. | Kedua skenario memblokir commit. Hasil wajah tidak memperpanjang masa berlaku sidik jari. |

## Kedatangan dan dokumen

| ID | Kondisi awal dan tindakan | Hasil yang harus terlihat atau terukur |
|---|---|---|
| TC-15 | Ubah kelayakan menjadi ditolak atau tidak pasti setelah konfirmasi dan sebelum finalisasi. | Periksa ulang status. Jangan mencatat kedatangan atau menerbitkan dokumen. |
| TC-16 | VALID, ketuk mulai verifikasi wajah berulang dan coba navigasi kembali saat diproses. | Satu pengiriman, satu catatan. Navigasi dan pembatalan terkunci. Bantuan langsung tetap terlihat. |
| TC-17 | TIMEOUT, catatan berhasil dibuat tetapi respons hilang. Kembalikan hasil tercatat saat pemeriksaan status. | Tampilkan pemeriksaan status. Gunakan referensi operasi yang sama, lanjutkan dokumen satu kali tanpa commit kedua. |
| TC-18 | TIMEOUT, pemeriksaan tetap tidak pasti atau layanan offline. Uji juga hasil ditolak secara eksplisit. | Tidak ada sukses palsu, cetak atau kirim ulang otomatis. Bedakan hasil belum pasti dari penolakan. Arahkan ke petugas jika tidak dapat dipulihkan. |
| TC-19 | Coba membuka layar dokumen atau selesai sebelum commit melalui navigasi langsung dan riwayat. | Halaman tujuan atau parameter URL tidak dapat menghasilkan kedatangan, antrean atau status tercetak. |
| TC-20 | PRINT, gagal cetak terkonfirmasi lalu cetak ulang berhasil. Ketuk tombol ulang dua kali. | Satu penerbitan, dua upaya cetak total, satu kedatangan. Instruksi ambil dokumen muncul hanya setelah sukses. |
| TC-21 | PRINT, gagalkan cetak pertama dan cetak ulang. Akhiri sesi lalu pindai kembali. | Tampilkan bantuan tanpa instruksi ambil dokumen. Tidak ada cetak ketiga, commit tambahan atau cetak ulang dari sesi baru. |
| TC-22 | Gagalkan penerbitan sebelum cetak. Secara terpisah buat hasil cetak tidak pasti. | Gagal terbit mengarah ke petugas tanpa mencetak. Hasil cetak tidak pasti diperiksa sebelum menawarkan retry. Kedatangan tetap tercatat. |

## Isolasi sesi dan simulasi

| ID | Kondisi awal dan tindakan | Hasil yang harus terlihat atau terukur |
|---|---|---|
| TC-23 | Gunakan Kembali sebelum biometrik. Pada 05 dan 06 coba batalkan, pilih lanjut, lalu konfirmasi batal. | Kembali tersedia sebelum biometrik. Selama biometrik perlu konfirmasi. Batal membersihkan sesi tanpa mengubah jadwal. |
| TC-24 | Tanpa interaksi, amati detik 74, 75 dan 90. | Detik 74 belum ada dialog. Detik 75 tampil hitung mundur 15 detik. Detik 90 kembali ke beranda bersih. |
| TC-25 | Pada dialog pilih Lanjutkan Sesi dan uji Akhiri Sesi secara terpisah. | Lanjut mereset waktu diam saja. Akhiri langsung membersihkan sesi. Timer lama tidak menutup sesi baru. |
| TC-26 | Reset sesi A saat lookup, biometrik atau commit tertunda. Mulai sesi B lalu kirim hasil A yang terlambat. | UI B tidak berubah. Hasil A yang usang diabaikan di UI. Status transaksi A tetap dapat diperiksa tanpa duplikasi. |
| TC-27 | APM-09, amati detik 14 dan 15. Ulangi dengan tombol Selesai lebih awal lalu tekan Back. | Detik 14 belum reset, detik 15 kembali ke awal. Tombol segera mengakhiri sesi. Riwayat tidak memulihkan data lama. |
| TC-28 | Jalankan seluruh demo tanpa jaringan luar. Tinjau permintaan, izin perangkat, URL, log, riwayat dan penyimpanan browser selama dan setelah sesi. | Tidak ada layanan eksternal, kredensial, data nyata, akses sensor atau printer. Detail sesi tidak tersimpan di URL, log atau localStorage. |
| TC-29 | Pilih fixture yang sama dua kali dari kondisi awal setara. Bandingkan tampilan pengembang dan pasien. | Hasil deterministik. Panel hanya di mode pengembangan. Tidak ada tombol bypass atau pemaksa sukses pada layar pasien. |

## Review visual, aksesibilitas dan ketahanan

| ID | Pemeriksaan | Hasil dan bukti |
|---|---|---|
| TC-30 | Walkthrough dengan petugas dan perwakilan pengguna termasuk lansia. Cari bantuan sejak Welcome, saat gagal dan setelah retry habis. | Instruksi sederhana, petugas di sebelah anjungan mudah ditemukan, tanpa klaim panggilan elektronik atau kewajiban SOP yang belum disetujui. Catat titik kebingungan. |
| TC-31 | Tinjau tiap layar APM-01–10 di 1920×1080 dan 1366×768. Sertakan keyboard, nama poli panjang, gagal cetak dan kedua dialog. | Lampirkan 20 tampilan dasar serta variasi terkait. Teks, footer dan aksi terbaca tanpa tumpang tindih. Periksa tiga tahap kecuali Welcome, tahap bantuan kontekstual dan label simulasi. |
| TC-32 | Ukur kontrol, navigasikan dengan sentuh dan keyboard, buka dan tutup dialog. Ukur kontras teks, kontrol dan fokus. | Bidang sentuh minimal 56 × 56 px, fokus terlihat dan kembali ke pemicu bila sesuai, tanpa hover wajib. Status memakai teks dan ikon. Catat rasio aktual dan acuan penilaian sebelum menyatakan lulus. |
| TC-33 | Periksa font dan aset tanpa jaringan, tekanan tombol, loading, transisi normal dan preferensi pengurangan gerak. | Inter lokal, umpan balik segera, fade 150–200 ms saat normal, gerak dikurangi saat diminta. Tidak ada input ganda. |
| TC-34 | Tinjau pemisahan UI, reducer, fixture dan adapter. Jalankan transisi yang sama dua kali dengan input identik. | Hasil transisi identik. Timer dan operasi async di luar reducer. Catat hasil lint, tes dan build yang tersedia secara terpisah. |
| TC-35 | Ukur durasi simulasi dan waktu dari mulai hingga kedatangan tercatat. Catat jumlah sesi dimulai, mandiri, dibantu, gagal cetak dan pulih. | Konfigurasi dalam detik sesuai D-26–27 untuk scan 2, lookup 1, sidik jari 3, wajah 3, finalisasi 2 dan cetak 3. Laporkan selisih aktual dan baseline. Belum ada SLA produksi. |
| TC-36 | Usulan panduan SDLC, ulangi 100 sesi campuran dan lakukan uji ketahanan 8 jam. Bandingkan memori, CPU, listener, timer dan respons setelah reset berkala. | Tidak ada data lintas sesi, duplikasi atau timer dan listener sesi lama yang tertinggal. Lampirkan tren dan selidiki kenaikan berkelanjutan. Durasi ini masih usulan. |

## Panduan T14

Gunakan [hasil aktual T14](docs/T14/README.md) sebagai pembanding. Catatan T02–T03 di bawah adalah riwayat pemeriksaan desain.

### TC-30 · Observasi bersama peserta

Usulan awal enam peserta, masing-masing dua petugas, dua pengguna dewasa dan dua lansia. Jalankan satu per satu dengan persetujuan peserta. Sediakan tempat duduk, waktu istirahat dan petugas di sebelah anjungan. Jelaskan bahwa yang diuji adalah aplikasinya. Peserta boleh berhenti kapan saja. Jangan meminta identitas, kode asli atau biometrik. Gunakan simulasi lokal.

Mulai dari Welcome dengan store baru per skenario. Moderator menyiapkan fixture di panel pengembangan tanpa memperlihatkan panel kepada peserta. Bacakan tugas tanpa menunjukkan tombol. Catat kapan peserta meminta bantuan dan kapan moderator memberi petunjuk.

| Tugas yang dibacakan | Persiapan dan hal yang diamati |
|---|---|
| “Kalau perlu bantuan dari layar ini, apa yang Anda lakukan?” | Welcome. Amati apakah peserta menemukan petugas di samping dan apakah mereka mengira aplikasi memanggil petugas. |
| “Gunakan kode latihan ini dan periksa jadwal Anda.” | Berikan DEMO-VALID-01. Amati keterbacaan kolom, salah sentuh, koreksi dan pemeriksaan jadwal. |
| “Setelah jeda, lanjutkan mengetik kode tadi.” | Dengan persetujuan peserta, jeda setelah DEMO sampai peringatan 75 detik. Catat fokus, perubahan isi dan reset 90 detik bila terjadi. |
| “Selesaikan proses sampai Anda tahu apa yang perlu diambil.” | Pindai VALID. Amati urutan sidik jari, wajah, pemahaman cetak dan tindakan setelah sukses. |
| “Dokumen belum keluar. Apa langkah Anda berikutnya?” | DEMO-PRINT-17. Tanyakan saat gagal pertama dan setelah cetak ulang gagal. Amati apakah peserta mencari petugas tanpa mengulang kedatangan. |

Tanyakan bagian yang membingungkan. Minta petugas menilai kejelasan arahan bantuan dan redaksi kebersihan tangan. Pisahkan masukan dari persetujuan SOP. Akhiri sesi dan pastikan Welcome bersih sebelum berganti peserta.

| ID anonim / kelompok | Tugas / ukuran layar | Durasi | Mandiri / dibantu / berhenti | Salah sentuh / bantuan | Kebingungan dan tindak lanjut |
|---|---|---|---|---|---|
| — | — | — | — | — | — |

### TC-32 · Regresi setelah peringatan waktu

Ulangi [dua percobaan APM-03](docs/T14/README.md#fokus-apm-03) di kedua resolusi. Catat elemen aktif, fokus terlihat, nilai dan rentang seleksi sebelum jeda serta segera setelah melanjutkan. Pastikan pengguna dapat mengetik langsung dari posisi semula. Ulangi dengan kursor di tengah kode. Periksa juga detik 74, peringatan pada 75 dan reset tanpa respons pada 90 dalam sesi terpisah. Pastikan sesi berikutnya kosong. Catat hasil keyboard, pembaca layar dan sentuh fisik secara terpisah.

### TC-36 · Pengukuran berulang

Ulangi [empat seri pembanding](docs/T14/README.md#profil-tc-36) dengan versi, ukuran, jam dan instrumentasi setara. Pertahankan store selama satu seri. Ambil baseline lalu sampel di Welcome setiap 25 sesi setelah GC. Catat heap, node, listener, timer aktif beserta waktu pemasangan penghitung, waktu respons, selisih ThreadTime, permintaan commit dan jumlah booking unik tercatat. Jika heap terus naik, bandingkan objek yang bertahan setelah GC. Pisahkan uji delapan jam dengan jam nyata dari seri dipercepat.

### T15 · Review mentor

Pertahankan bukti gagal awal dan tambahkan hasil regresi per resolusi. Demonstrasikan VALID dari kedua jalur, DEMO-PENDING-22 tanpa pengiriman ulang saat hasil belum pasti, DEMO-PRINT-06 dan DEMO-PRINT-17 tanpa kedatangan kedua. Tinjau AC-01–08, hasil observasi dan risiko terbuka bersama mentor. Catat keputusan review sebelum mengusulkan PR kepada pemilik.

## Pemeriksaan desain T02–T03

**TC-31 · Tampilan awal Stitch setelah final polish · Chrome · 21 Desember 2026.** [Bukti dan perbaikan per layar](DESIGN_HANDOFF.md#audit-visual-t02-dan-tindak-lanjut-t03). Hasil berikut berlaku untuk ekspor Stitch saja.

| Resolusi | Aktual | Hasil visual | Kriteria uji ulang |
|---|---|---|---|
| 1920×1080 | Sembilan layar terlihat utuh. Nomor antrean APM-08 terbelah. | Perlu perbaikan | Nomor utuh dalam satu baris. Periksa regresi sembilan layar lainnya. |
| 1366×768 | Aksi terpotong pada 01, 02, 04, 09, 10. Navigasi atau informasi terpotong pada 03, 05, 06, 07. Nomor terbelah pada 08. Footer bantuan di luar tampilan awal. | Gagal | Semua aksi yang tersedia, petunjuk penting dan bantuan terlihat tanpa menggulir dan tanpa tumpang tindih. |

Ulangi dengan nama poli panjang, keyboard saat input salah, gagal cetak, dialog pembatalan dan peringatan waktu. Lampirkan versi dan PNG pembanding untuk setiap ukuran. TC-32 dan TC-33 masih memerlukan pengukuran serta interaksi langsung. Screenshot statis tidak membuktikan fokus, kontras terukur, target sentuh atau pengurangan gerak.

### Uji ulang tampilan awal T03

21 Desember 2026 · Chrome · [20 PNG revisi](DESIGN_HANDOFF.md#hasil-revisi-t03). Pertahankan tabel sebelumnya sebagai hasil awal T02.

| Cakupan TC-31 | Hasil ulang | Batas bukti |
|---|---|---|
| 1920×1080 | 10/10 tampilan awal utuh, A-042 satu baris | Hanya keadaan awal |
| 1366×768 | 10/10 tampilan awal utuh, aksi, bantuan dan nomor terlihat tanpa menggulir | Hanya keadaan awal |

TC-31 masih parsial untuk desain. Nama poli panjang, dialog dan kondisi gagal menunggu pemeriksaan. TC-32–33 belum diuji langsung. Seluruh 36 kasus frontend tetap belum dijalankan.

## Rekaman eksekusi

Tambahkan satu baris per kasus dan varian yang dijalankan. Status yang tersedia adalah **Belum diuji**, **Terhambat**, **Lulus** atau **Gagal**. Status awal seluruh kasus berlaku sampai ada bukti. Pertahankan hasil gagal saat menambahkan hasil uji ulang.

| Kasus / varian | Versi, tanggal, penguji | Lingkungan / ukuran | Aktual dibanding harapan | Status | Bukti / isu / PIC | Hasil uji ulang |
|---|---|---|---|---|---|---|
| TC-01 / VALID | — | — | — | Belum diuji | — | — |

Untuk kegagalan, catat urutan reproduksi, kejadian dan keadaan pertama yang menyimpang. Ulangi kasus terkait setelah perbaikan. Bypass biometrik, duplikasi kedatangan, sukses palsu atau data sesi bocor menghalangi penerimaan demo. Lihat [T14 dan T15](TASKS.md) untuk penutupan review.
