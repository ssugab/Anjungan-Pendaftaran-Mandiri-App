---
name: apm-qa
description: Susun, jalankan atau tinjau pengujian APM, reproduksi bug, cek regresi, batas waktu, isolasi sesi dan bukti AC-01 hingga AC-08.
---

# Pengujian APM

Ikuti [AGENTS.md](../../../AGENTS.md) di root proyek. Gunakan bahasa Indonesia dan simulasi lokal sintetis. Periksa perubahan lokal dan izin sebelum mengedit file.

Mulai dari [matriks uji](../../../TEST_MATRIX.md), [PRD](../../../PRD.md), [handoff](../../../DESIGN_HANDOFF.md) dan [tugas](../../../TASKS.md). Pilih kasus berdasarkan risiko serta fitur yang berubah. Untuk evaluasi demo lengkap cakup TC-01–36. Jika hanya diminta rencana atau aplikasi belum tersedia, laporkan belum diuji.

- Uji kedua jalur dari store setara. Untuk uji lintas sesi, reset sesi tanpa menghapus store. Catat versi, varian fixture sintetis, ukuran layar dan prasyarat.
- Gunakan jam simulasi. Periksa detik 74, 75 dan 90 tanpa interaksi serta 119 dan 120 sejak sidik jari berhasil dengan sesi aktif. Uji juga wajah dimulai pada 119 dan selesai pada 122. Melanjutkan sesi tidak memperpanjang hasil sidik jari.
- Bedakan tiga ketidakcocokan dari gangguan perangkat. Uji perubahan kelayakan, tap ganda, timeout, hasil sesi lama dan dua sesi berurutan. Hitung permintaan dan catatan kedatangan secara terpisah.
- Untuk PRINT, uji cetak ulang sukses dan gagal. Harapkan satu kedatangan, satu penerbitan dan maksimal dua upaya cetak. Periksa bahwa gagal kedua mengarah ke petugas. Uji kebocoran timer dan listener sesuai TC-36 bila relevan.

Laporkan ID, kondisi awal, langkah, harapan, aktual, status, bukti dan tindak lanjut. Gunakan Belum diuji, Terhambat, Lulus atau Gagal. Untuk kegagalan, cari transisi pertama yang menyimpang dan pertahankan hasil awal saat uji ulang. Jangan menganggap simulasi sebagai bukti kesiapan produksi.
