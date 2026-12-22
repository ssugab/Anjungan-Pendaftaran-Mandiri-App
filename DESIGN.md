# Sistem desain APM RSUD Eka Candrarini

**Versi 0.1 · 21 Desember 2026 · Baseline T03 disetujui untuk prototipe lokal**

[Stitch 2207828674042396479](https://stitch.google.com/projects/2207828674042396479) · [Keputusan D-21–37](DECISIONS.md) · [Perilaku per layar](DESIGN_HANDOFF.md) · [PRD §7](PRD.md)

Dokumen ini merangkum definisi visual HTML dari sepuluh layar setelah final polish. Nilai Stitch menjadi acuan untuk review. Belum ada pemeriksaan hasil render di perangkat fisik. Jika tampilan berbeda dari aturan demo, ikuti keputusan terbaru dan catat selisihnya dalam handoff.

## 1. Karakter visual

Pasien yang sudah memiliki booking harus segera mengenali tindakan berikutnya. Gunakan satu judul, satu instruksi pendek dan satu tindakan utama per tahap. Sisakan ruang di sekitar kontrol agar pasien dapat membaca dan menyentuhnya tanpa tergesa-gesa. Pada layar awal, prioritaskan Pindai Barcode dan pertahankan Masukkan Kode Booking sebagai pilihan yang mudah ditemukan.

Pertahankan bahasa Indonesia sederhana dan label **Mode simulasi**. Gunakan ilustrasi untuk menjelaskan posisi tangan atau wajah. Hindari foto pasien, tampilan kamera langsung, klaim koneksi perangkat dan istilah teknis. Jam di header menunjukkan waktu sistem. Jam layanan tampil terpisah dalam ringkasan kunjungan.

## 2. Palet dan fungsi warna

Warna, skala jarak, radius dan keluarga huruf berikut sama dalam konfigurasi sepuluh layar Stitch. D-32 menetapkan tema utama. Pasangan lainnya mengikuti hasil ekstraksi.

| Peran | Latar | Teks atau ikon | Pemakaian |
|---|---|---|---|
| Aksi utama hijau kebiruan | #0F766E | #FFFFFF | Aksi berikutnya dan tahap aktif |
| Aksi ditekan | #115E59 | #FFFFFF | Umpan balik sentuhan |
| Penekanan ringan | #CCFBF1 | #115E59 | Informasi terkait tahap aktif |
| Kanvas abu terang | #F8FAFC | #0F172A | Latar aplikasi dan judul |
| Permukaan putih | #FFFFFF | #0F172A | Kartu, dialog, bidang input |
| Permukaan sekunder | #F1F5F9 atau #E2E8F0 | #475569 | Petunjuk dan area pendukung |
| Berhasil | #DCFCE7 | #14532D | Ikon centang dan hasil terkonfirmasi |
| Perhatian | #FEF3C7 | #78350F | Waktu hampir habis atau status belum pasti |
| Gagal | #FEE2E2 | #7F1D1D | Penyebab singkat dan cara memulihkan |

Aksen solid untuk berhasil, perhatian dan gagal memakai #15803D, #B45309 dan #B91C1C dengan teks putih. Gunakan #CBD5E1 untuk pemisah ringan dan #94A3B8 untuk garis tegas. Jangan mengandalkan garis abu muda sebagai satu-satunya penanda kontrol. Verifikasi kontras pada hasil render, termasuk indikator fokus.

## 3. Tipografi

Gunakan **Inter lokal** dengan cadangan sans-serif. Ekspor Stitch masih memuat Google Fonts. Aset lokal perlu disiapkan saat implementasi. Semua ukuran di bawah dalam piksel, ditulis sebagai ukuran huruf / tinggi baris.

| Peran | Ukuran | Bobot | Contoh |
|---|---|---|---|
| Judul utama | 44 / 52 | 700 | Selamat datang |
| Judul layar | 36 / 44 | 700 | Konfirmasi kunjungan |
| Subjudul | 28 / 36 | 600 | Batas percobaan |
| Instruksi utama | 24 / 34 | 400 | Letakkan jari pada pemindai |
| Isi dan penjelasan | 22 / 32 atau 18 / 26 | 400 | Deskripsi dan bantuan |
| Label aksi | 26 / 32 atau 22 / 28 | 600 | Lanjut Verifikasi |
| Label pendukung | 18 / 24 | 500 | Mode simulasi |

Judul utama memakai jarak huruf −0,5 px dan judul layar −0,25 px. Teks lain memakai jarak normal. Stitch juga menyediakan 32 / 40 dan 28 / 36 untuk judul ringkas. Gunakan setelah uji keterbacaan. Rentang judul 32–40 px dan instruksi 20–24 px di catatan tim masih usulan.

## 4. Komponen dan interaksi

| Komponen | Spesifikasi |
|---|---|
| Tombol | Radius 16 px. Bidang sentuh minimal 56 × 56 px termasuk tombol ikon dan keyboard. Utamakan tombol utama berisi warna solid dan alternatif putih bergaris. Tampilkan kondisi siap, fokus, ditekan, nonaktif dan memproses. |
| Kartu | Putih, radius 20 px dan pemisah halus. Gunakan bayangan ringan bila perlu memisahkan lapisan. Hindari susunan kartu bertingkat. |
| Input booking | Latar putih, label permanen, nilai mudah dibaca, kesalahan dekat input. Pertahankan kode saat memperbaiki kesalahan. |
| Keyboard | QWERTY kapital otomatis, angka, tanda hubung, Hapus dan Bersihkan Semua. Pisahkan dua aksi hapus untuk mencegah salah sentuh. |
| Indikator tahap | Empat tahap horizontal. Bedakan selesai, aktif dan mendatang dengan nomor, ikon, teks serta warna. Tidak dapat dipakai melompati tahap. |
| Status | Tampilkan satu keadaan utama pada satu waktu. Pasangkan indikator aktivitas dengan teks proses. Jangan menampilkan persentase tanpa sumber kemajuan. |
| Dialog | Judul menyebut konsekuensi, fokus awal pada tindakan melanjutkan yang aman. Pertahankan fokus di dialog dan kembalikan ke pemicu jika dialog ditutup tanpa pindah layar. |
| Bantuan | Teks tetap terlihat, tanpa tombol panggilan. “Butuh bantuan? Silakan minta bantuan petugas di sebelah anjungan.” |

Radius tambahan Stitch adalah 8 px untuk elemen kecil, 12 px untuk bentuk standar dan 9999 px untuk lencana berbentuk kapsul. Saat disentuh, respons warna atau tekanan berlangsung sekitar 100 ms. Transisi antarkondisi menggunakan fade 150–200 ms. Hormati preferensi pengurangan gerak. Cegah tap ganda selama proses.

## 5. Tata letak kiosk

1. **Header** memuat nama RSUD Eka Candrarini, label simulasi, tanggal dan jam sistem. Gunakan logo setelah aset disetujui.
2. **Tahap** menampilkan Identifikasi → Verifikasi → Check-in → Dokumen. Sembunyikan di APM-01. Pada APM-05 dan APM-06 tampilkan juga 1 dari 2 dan 2 dari 2. Pada bantuan pertahankan tahap asal bila diketahui.
3. **Konten** berada di tengah. Letakkan instruksi dekat ilustrasi dan aksi di area yang mudah dijangkau. Ringkasan APM-04 hanya berisi tujuh data sesuai D-06.
4. **Footer** memuat bantuan langsung. Jangan menutupi keyboard, pesan kesalahan atau tombol ketika ruang berkurang.

Skala jarak Stitch adalah 4, 8, 16, 24, 32, 48 dan 64 px. Gunakan jarak kecil untuk mengikat label dan nilai, jarak menengah antarkontrol, dan jarak besar antarkelompok.

## Responsivitas kiosk

**Acuan responsif setelah [review T03](DESIGN_HANDOFF.md#hasil-revisi-t03).** Pada 1366×768, tinggi layar membatasi ruang aksi meskipun dua kolom masih muat. Gunakan hasil revisi sebagai pembanding visual dan pertahankan [bukti T02](DESIGN_HANDOFF.md#audit-visual-t02-dan-tindak-lanjut-t03) untuk regresi.

1. Alokasikan ruang untuk header, tahap, aksi dan bantuan sebelum menentukan tinggi ilustrasi. Pertahankan semua aksi yang diperlukan pada keadaan aktif tanpa menggulir. Jangan menutupi konten dengan footer atau menyembunyikan bagian yang meluap.
2. Saat tinggi berkurang, turunkan jarak 48–64 px ke 24–32 px bila perlu, kemudian kurangi bantalan kartu dan tinggi ilustrasi. Ringkas instruksi berulang. Hindari mengecilkan seluruh halaman. Pertahankan bidang sentuh minimal 56 × 56 px dan fokus terlihat.
3. Beri ruang untuk label panjang, keyboard beserta kesalahan input dan tombol dialog. Izinkan nama poli berpindah baris. Pertahankan nomor antrean seperti A-042 dalam satu baris utuh.
4. Bandingkan ulang kedua ukuran di posisi awal. Periksa juga keadaan gagal, retry dan timeout. Catat bukti baru terpisah dari PNG awal agar perubahan bisa dibandingkan.
