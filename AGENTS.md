# APM RSUD Eka Candrarini

Panduan untuk agen yang bekerja di repositori APM. Gunakan bahasa Indonesia. Baca instruksi yang berlaku di direktori tujuan dan periksa perubahan lokal sebelum mengedit. Pertahankan pekerjaan rekan.

## Mulai dari tugas

- Baca [PRD v0.2](PRD.md), [DECISIONS.md](DECISIONS.md), System Design v0.3 dan desain yang disetujui bila tersedia. Panduan SDLC v0.1 hanya mencakup putaran 1–3. Gunakan keputusan terbaru untuk demo.
- PRD memandu perilaku dan kriteria uji. Stitch memandu tampilan. Gunakan revisi eksplisit pengguna untuk demo, terutama tujuh data APM-04. Jika sumber bertentangan, jelaskan dampaknya dan tanyakan hanya keputusan yang diperlukan. Kerjakan bagian independen.
- Untuk permintaan review atau perencanaan, jangan mengubah kode. Mulai implementasi frontend setelah persetujuan UI/UX dari pemilik proyek. Jangan menganggap pembuatan panduan ini sebagai persetujuan desain. Minta izin sebelum membuat atau mengedit file. D-38 dan D-39 menetapkan rencana, bukan izin implementasi.
- Prototipe hanya memakai data sintetis dan simulasi lokal. Jangan mengakses SIMRS, BPJS, FRISTA, kamera, sensor, printer, kredensial atau data pasien sebenarnya. Jangan menambah backend, migrasi atau layanan produksi dalam tugas frontend demo.

## Bekerja bersama developer pemula

1. Sebutkan tujuan, input, output, syarat masuk, kondisi gagal dan cara menguji. Gunakan satu contoh konkret.
2. Dalam mode latihan, ajukan satu atau dua pertanyaan. Beri petunjuk bertahap, lalu tinjau pseudocode dan kode pengguna. Bahas kompleksitas jika ada pilihan algoritma. Saat diminta mengimplementasikan, kerjakan lingkup yang diminta dan jelaskan perubahan.
3. Saat debugging, reproduksi dengan data sintetis, bandingkan hasil harapan dan aktual, telusuri event dan state pertama yang salah. Perbaiki penyebab dan tambahkan uji regresi.
4. Pisahkan perubahan per fitur. Akhiri dengan file yang berubah, hasil uji yang benar-benar dijalankan, hal yang belum diuji dan satu latihan lanjutan bila relevan.

## Arsitektur

- Gunakan React JSX, Vite, Tailwind CSS dan komponen shadcn/ui seperlunya. Laravel dan PostgreSQL adalah rencana lanjutan. Hindari duplikasi data SIMRS.
- Ikuti struktur proyek yang ada. Bila masih kosong, usulkan frontend/src dengan screens, components, domain, services, mocks dan config. Pisahkan komponen tampilan, aturan murni, dan operasi async.
- Gunakan state lokal untuk input. Untuk alur lintas layar, gunakan reducer murni dengan event eksplisit. Jalankan timer dan operasi layanan di luar reducer. Pisahkan status sesi, kedatangan dan dokumen.
- Pilih fixture deterministik di panel terpisah khusus mode pengembangan. Jangan sediakan tombol pemaksa sukses atau bypass bagi pasien. Pastikan navigasi kembali tidak membuka sesi lama.

## Aturan demo dan layar

- Ikuti D-21–37 dan PRD §7 untuk tampilan. Tinjau APM-01–10 pada 1920×1080 dan 1366×768. Gunakan bahasa Indonesia sederhana, Inter lokal, target sentuh minimal 56 px dan label Mode simulasi.
- Tampilkan empat tahap kecuali di Welcome. Izinkan kembali sebelum biometrik, konfirmasi pembatalan selama biometrik dan kunci navigasi saat finalisasi. Pertahankan jalur pemulihan dan bantuan langsung.

- APM-01–03. Pindai barcode simulasi atau masukkan kode booking manual. Kedua jalur memakai pencarian yang sama. Tanpa pencarian nama atau pendaftaran baru. Pencarian dengan NIK hanya jalur cadangan untuk pasien yang tidak ingat kode atau tiketnya hilang; NIK yang dipakai di demo adalah data sintetis (D-40). Format kode mengikuti data uji. Gunakan keyboard virtual QWERTY sesuai D-25. Simulasikan scan otomatis setelah 2 detik.
- APM-04. Setelah lookup layak tampilkan nama lengkap sintetis, kode booking tersamar, tanggal, poli, dokter, jam layanan dan nomor antrean. Pada jalur NIK, sebelum verifikasi hanya tanggal dan status yang tampil; jika ada lebih dari satu kunjungan hari ini, pasien memilih salah satu (D-41). Tombol besar Lanjut Verifikasi FRISTA membuka popup simulasi. Jika tidak sesuai, konfirmasi pengakhiran sesi tanpa membatalkan jadwal.
- Ikuti kelayakan mock tanpa menghitung rentang jam. Jika batal, tidak layak atau tidak pasti, hentikan alur dan arahkan ke petugas. D-14 (7D) menunda skenario rujukan RS lain. D-20 (8A) memberi tahu pasien bahwa kedatangan sudah tercatat dan mengarahkan ke petugas tanpa verifikasi, commit atau cetak ulang lintas sesi.
- APM-05–06. Tampilkan mode simulasi dan pengingat kebersihan tangan sebelum sidik jari. Redaksi antiseptik mengikuti persetujuan petugas. Sidik jari lalu wajah untuk booking dan sesi yang sama. Tiga percobaan total per tahap termasuk yang pertama. Setelah batas gagal, arahkan ke petugas. Ulangi wajah saja jika sidik jari masih valid. Jika kedaluwarsa, tahan finalisasi dan minta verifikasi ulang atau bantuan. Pisahkan gangguan alat dari hasil tidak cocok.
- Atur nilai demo di konfigurasi. Peringatan setelah 75 detik tanpa aktivitas, reset pada 90 detik. Sidik jari berlaku 120 detik sejak berhasil. Melanjutkan sesi tidak memperpanjang validitas itu. Bedakan batas waktu operasi dari waktu diam. Ikuti D-27 untuk durasi proses. Batas waktu operasi D-18 masih terbuka.
- APM-07. Periksa kembali kelayakan dan validitas kedua verifikasi. Cegah pengiriman ganda. Simpan maksimal satu kedatangan per booking dalam penyimpanan simulasi selama aplikasi berjalan. Jika respons tidak pasti, cek status operasi sebelum mencoba lagi. Jangan menyimpulkan hasil dari timeout.
- APM-08–09. Setelah kedatangan tercatat, simulasikan satu lembar bukti dan nomor antrean. Hanya satu cetak ulang dalam sesi yang sama setelah kegagalan cetak terkonfirmasi. Gagal cetak tidak mengulang kedatangan. Minta pasien mengambil dokumen hanya setelah cetak berhasil. Jika gagal lagi, arahkan ke petugas. APM-09 menyediakan tombol Selesai dan reset otomatis dengan hitung mundur 15 detik.
- APM-10. Arahkan pasien kepada petugas di sebelah kiosk. Jangan mengklaim panggilan elektronik. Gunakan tombol besar, fokus terlihat, teks singkat dan status yang tidak bergantung pada warna saja.
- Saat reset, hapus input, hasil biometrik, timer dan listener. Abaikan respons sesi lama di UI dengan memeriksa identitas sesi dan operasi. Pertahankan status transaksi terpisah agar dapat diperiksa. Jangan menaruh detail sesi di URL, log atau localStorage.

## Pemeriksaan sebelum menyerahkan perubahan

- Periksa package.json dan lockfile. Jalankan perintah lint, tes dan build yang tersedia dengan pengelola paket proyek. Laporkan bila skrip belum tersedia. Jangan mengarang hasil.
- Uji alur sukses kedua cara identifikasi, input kosong, kode salah, booking batal, kelayakan berubah, duplikat, tiga kegagalan, kedaluwarsa, gangguan layanan, klik ganda, cetak gagal, bantuan, pembatalan dan respons terlambat.
- Uji batas waktu dengan jam simulasi. Jalankan dua sesi berurutan dan pastikan data pertama hilang dari layar. Tinjau penggunaan memori, timer dan listener selama pengulangan. Periksa detik 74, 75, 90 tanpa aktivitas dan detik 119, 120 sejak sidik jari berhasil dengan sesi tetap aktif.
- Catat perubahan aturan, layar terdampak dan kriteria AC-01 sampai AC-08 yang diuji. Bedakan hasil simulasi dari persetujuan SOP dan kesiapan produksi.
