# Progres APM RSUD Eka Candrarini

**28 Desember 2026** · [Revisi mentor dan alur demo terbaru](docs/REVISI_MENTOR.md) menggantikan bagian lama tentang Welcome, NIK, tanggal, rujukan dan tombol konfirmasi. Bagian lain tetap menjadi rujukan. Fokus tim berikutnya adalah alur umum, dua booking dan verifikasi identitas. Lint, build dan 69 tes lulus.

28 Desember 2026 - Revisi demo lokal - [Mulai bekerja di branch Fairuz](docs/GIT_WORKTREE.md)

**25 Desember 2026** · [B02.3 verifikasi](docs/B02.md#b023--verifikasi-apm-05-dan-apm-06). B02.1 disepakati 1A dan 2A. B02.2 disepakati 3C dan 4D, klasifikasi per bidang masih usulan. Privasi nama, penerbitan antrean dan pencatatan kehadiran HINTS menunggu mentor. Demo hanya memakai data sintetis. [Panduan kolaborasi Git](docs/GIT_WORKTREE.md).

**Pemeriksaan B02** · Badge kuning Mode simulasi dipulihkan. Lint, Vitest 64/64 dan build lulus. Kedua pilihan pemulihan barcode dan pemeriksaan APM-04 melalui tombol lulus di dua resolusi.

| Tahap | Progres | Bukti |
|---|---|---|
| T07–T13 | Alur Identifikasi → Verifikasi → Dokumen tersedia. Check-in otomatis setelah wajah cocok. | [Keputusan](DECISIONS.md) dan [tugas](TASKS.md) |
| T14 | 30 gambar dan 350 sesi dari beberapa seri berbeda. TC-30 dan TC-36 masih terbuka. | [Laporan awal](docs/T14/README.md) |
| T15.1–T15.4 | Fokus APM-03 pulih, kontras meningkat, label tambahan Welcome dihapus. 64 tes Vitest, regresi fokus dan 12 perjalanan browser lulus. | [Hasil dan empat gambar terbaru](docs/T15/README.md) |
| T15.5 | Materi review siap. Masukan mentor dan observasi pengguna belum tersedia. | [Panduan uji](TEST_MATRIX.md#panduan-t14) |
| B01 | Latihan PHP lokal untuk pencarian booking. Backend aplikasi, skema dan integrasi masih menunggu diskusi. | [Contoh dan cara uji](docs/B01.md) |
| B02 | Draf APM-01–10, dua diagram yang bisa diedit, kamus data, pertanyaan SIMRS dan BPJS serta kriteria uji. | [Peta dan panduan perubahan](docs/B02.md) |

## Koordinasi sambil menunggu mentor

**Titik lanjut tim** · T15.5 dan TC-30 belum dilaksanakan bersama peserta. Hasil otomatis hanya berlaku untuk simulasi. Berikut usulan pembagian kerja.

| Siapa | Langkah berikutnya | Hasil yang dibawa ke review |
|---|---|---|
| Pemilik proyek | Jadwalkan demo VALID, DONE dan PRINT-17. Tanyakan kapan pasien resmi hadir dan siapa yang menangani kegagalan. | [Jawaban mentor, tanggal dan PIC](docs/PERTANYAAN_MENTOR_DAN_SENIOR_IT.md) |
| Antigravity | Bandingkan [APM-01 dan APM-03 terbaru](docs/T15/README.md) dengan desain. Tinjau keterbacaan, fokus setelah idle dan akses bantuan. | Temuan per resolusi dan usulan UI |
| Teman IT | Petakan sumber data booking, status di HINTS, cara komunikasi FRISTA dan printer, serta ketersediaan sandbox. | Daftar pertanyaan teknis dan keputusan yang belum tersedia |
| Codex dan pemilik | Tinjau [peta antarlapisan](docs/B02.md#peta-antarlapisan) dan catat dampak jawaban mentor pada layar. | Daftar perubahan yang disepakati beserta kriteria uji |

Pemilik dan Codex bekerja di `feature/apm-qa`. Fairuz mengembangkan UI di `feature/apm-fairuz`. Koordinasikan perubahan layar sebelum mengedit file yang sama. Integrasi, merge dan PR menunggu persetujuan.

## Menjalankan demo di PowerShell

Dari root APM-Codex, buka [pratinjau](http://127.0.0.1:5174/) jika server sudah aktif. Untuk memulai server baru gunakan

```powershell
npm.cmd --prefix frontend run dev -- --host 127.0.0.1 --port 5174 --strictPort
```

Paket npm berada di frontend. Perintah ini memakai npm.cmd saat PowerShell memblokir npm.ps1. Gunakan DEMO-VALID-01 untuk latihan berulang dan DEMO-DONE-03 untuk duplikat.

## Sebelum penutupan

- Tim QA dan petugas melakukan walkthrough termasuk lansia, uji sentuh fisik dan pembaca layar. Catat kendala tanpa data pribadi.
- Tim teknis meninjau tren heap dan usulan uji delapan jam. Durasi operasi D-18 masih terbuka.
- Mentor meninjau bukti AC-01?08 dan mencatat keputusan.
