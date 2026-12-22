---
name: apm-frontend
description: Rencanakan atau implementasikan fitur frontend demo APM berbasis React JSX, Vite, Tailwind dan shadcn/ui setelah izin yang sesuai.
---

# Frontend simulasi

Ikuti [AGENTS.md](../../../AGENTS.md) di root proyek. Gunakan bahasa Indonesia dan simulasi lokal sintetis. Periksa perubahan lokal dan izin sebelum mengedit file.

Periksa [tugas](../../../TASKS.md), [handoff](../../../DESIGN_HANDOFF.md), [desain](../../../DESIGN.md), [keputusan](../../../DECISIONS.md) dan [PRD](../../../PRD.md). Jika T04 belum terpenuhi, batasi hasil pada rencana, aliran data, file terdampak dan kasus uji. Persiapan dokumentasi tidak memberi izin coding.

1. Setelah persetujuan UI/UX dan izin implementasi, periksa struktur, dependensi, pemanggil dan tes. Kerjakan satu fitur sesuai urutan T07–T15. Gunakan komponen yang ada. Jangan menyalin HTML Stitch sebagai implementasi.
2. Gunakan state lokal untuk input dan reducer murni untuk transisi lintas layar. Pisahkan timer, layanan async, fixture dan konfigurasi. Panel skenario deterministik hanya untuk pengembangan. Jangan menambah backend atau perangkat asli.
3. Satukan lookup scan dan manual. Ikat hasil sidik jari lalu wajah pada sesi dan booking yang sama. Periksa kelayakan dan masa berlaku kembali sebelum commit. Kunci pengiriman ganda dan periksa operasi lama saat hasil belum pasti.
4. Pisahkan sesi, kedatangan dan dokumen. Reset membersihkan input, timer dan listener serta menolak respons usang. Pertahankan catatan kedatangan mock selama runtime. Jangan jadikan URL penentu sukses atau ulangi commit karena printer gagal.

Pilih uji dari [matriks](../../../TEST_MATRIX.md). Jalankan pemeriksaan yang tersedia sesuai lockfile. Jelaskan perubahan, hasil aktual, risiko, dan satu contoh transisi untuk rekan junior.
