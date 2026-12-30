# APM RSUD Eka Candrarini · Handoff 22 Desember 2026

**28 Desember 2026** · [Revisi mentor dan alur demo terbaru](REVISI_MENTOR.md) menggantikan bagian lama tentang Welcome, NIK, tanggal, rujukan dan tombol konfirmasi. Bagian lain tetap menjadi rujukan.

## Mulai di worktree yang benar

- [Progres dan perintah PowerShell](../PROJECT_STATUS.md) · [Panduan Git](GIT_WORKTREE.md). APM-Fairuz lokal memakai feature/apm-fairuz dari c9192ed.

- Pemilik dan Codex memakai **APM-Codex** di `feature/apm-qa`. Fairuz memakai `feature/apm-fairuz`. Periksa git status -sb, git diff dan git worktree list sebelum bekerja. Baca [progres B02](../PROJECT_STATUS.md).
- Folder Anjungan PM untuk pemilik, APM-Antigravity untuk UI. Jangan mencampur staging atau mengubah worktree lain. Jangan commit, push atau membuat PR tanpa izin.
- Baca [AGENTS.md](../AGENTS.md), [tugas](../TASKS.md), [keputusan](../DECISIONS.md), [PRD](../PRD.md), [desain](../DESIGN.md), [handoff desain](../DESIGN_HANDOFF.md), [matriks](../TEST_MATRIX.md) dan [laporan QA](T14/README.md). Revisi eksplisit pemilik untuk demo mengungguli referensi lama, termasuk empat tahap di AGENTS.md.
- Di frontend, gunakan npm dan package-lock.json. Periksa http://127.0.0.1:5174/ sebelum menjalankan `npm run dev -- --host 127.0.0.1 --port 5174 --strictPort`. Panel pengembang tersedia di /#dev saat halaman dimuat. Uji dengan npm run lint, npm test, npm run build dan git diff --check.

## Cara mendampingi pemilik

Pemilik developer pemula, bekerja bersama teman IT, Codex dan Antigravity. Gunakan bahasa Indonesia dan TL;DR. Ikuti [LEARNING.md](../LEARNING.md). Ia memahami dasar guard, isolasi sesi, async/await, batas waktu dan duplikasi. Kaitkan konsep dengan satu contoh pasien sintetis, alasan bisnis, dampak, kondisi gagal, cara menguji dan satu pertanyaan prediksi. Bedakan hasil pengujian dari prediksi. Gunakan skill apm-frontend, apm-mentor dan apm-qa sesuai lingkup.

## Kondisi aplikasi

- T04 disetujui untuk demo. T07–T13 frontend React JSX, Vite, Tailwind, shadcn/ui, Lucide, Inter lokal, Vitest dan Oxlint. App.jsx mengatur efek, domain/kioskReducer.js mengatur transisi murni, services/mockBookingService.js menyimpan transaksi selama runtime, mocks/bookings.js menentukan skenario. Input manual ada di config/booking.js, durasi di config/timings.js.
- APM-01 tanpa indikator. Layar berikutnya memakai **Identifikasi → Verifikasi → Dokumen** sesuai D-23 terbaru. Scan otomatis 2 detik, manual QWERTY kapital maksimal 20 karakter dengan Backspace dan Bersihkan Semua, lookup bersama 1 detik. DEMO-VALID-01 dapat dipakai ulang sebagai booking sintetis baru. DEMO-DONE-03 menguji duplikat. Footer Batalkan merah di layar sesi yang boleh dibatalkan.
- APM-04 menampilkan nama lengkap sintetis, kode tersamar, tanggal, poli, dokter, jam layanan dan antrean tanpa NIK. Data Tidak Sesuai menawarkan input ulang di sesi baru, periksa lagi atau akhiri sesi. Panduan FRISTA terbuka lewat tombol atau sekali setelah 15 detik. Mulai simulasi tetap manual.
- APM-05–06 masing-masing 3 detik, sidik jari lalu wajah. Tiga percobaan per tahap, gangguan alat terpisah. Ulang wajah saja selama sidik jari valid kurang dari 120 detik. Peringatan diam 75 detik, reset 90 detik. Tolak respons usang via sessionId dan operationId.
- APM-07 otomatis setelah wajah cocok. Tidak ada jeda 5 detik, tombol konfirmasi atau tab Check-in terpisah. Loading 2 detik di Verifikasi, navigasi terkunci, cek ulang kelayakan dan biometrik. Jika hasil tidak pasti, periksa operasi yang sama selama 1 detik. D-18 terbuka. TIMEOUT-07 pulih, PENDING-22 belum pasti, REJECT-23 jadwal dibatalkan dalam simulasi.
- APM-08–09 cetak simulasi 3 detik setelah COMMITTED. Satu lembar memuat antrean, poli, tanggal dan jam layanan. Satu cetak ulang setelah gagal pasti dalam sesi aktif. PRINT-06 pulih, PRINT-17 gagal dua kali, ISSUE-18 gagal terbit, PRINT-19–21 menguji hasil tidak pasti. Selesai atau reset 15 detik. APM-10 mengarahkan ke petugas di sebelah kiosk.
- Hanya simulasi lokal dan data sintetis. Tidak ada integrasi nyata dengan SIMRS, BPJS, FRISTA, kamera, printer atau sensor. Persetujuan privasi, SOP dan perangkat tetap perlu dibahas dengan tim RS.

## Pekerjaan selanjutnya

Lihat [hasil awal T14](T14/README.md) dan [regresi T15](T15/README.md). T15.1–T15.4 sudah dijalankan pada simulasi. Welcome tanpa label tambahan. APM-03 memulihkan fokus dan seleksi setelah idle. Batas input 4,55:1 dan placeholder 7,58:1.

1. TC-32. Uji sentuh fisik, pembaca layar dan kontrol lain yang belum diukur.
2. TC-36. Empat seri pembanding selesai di T14. Selidiki objek yang bertahan setelah GC. Uji 8 jam masih usulan.
3. TC-30. Jalankan panduan bersama petugas dan pengguna termasuk lansia. Catat observasi anonim.
4. T15.5. Catat hasil review mentor dan risiko terbuka. Jangan commit, push, merge atau membuat PR tanpa izin pemilik.
