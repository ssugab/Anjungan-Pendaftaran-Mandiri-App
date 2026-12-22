---
name: apm-kiosk-ux
description: Review tampilan Stitch, desain touchscreen, aksesibilitas dan handoff layar APM-01 sampai APM-10 untuk kiosk check-in.
---

# Desain kiosk

Ikuti [AGENTS.md](../../../AGENTS.md) di root proyek. Gunakan bahasa Indonesia dan simulasi lokal sintetis. Periksa perubahan lokal dan izin sebelum mengedit file.

Bandingkan [aturan visual](../../../DESIGN.md), [handoff](../../../DESIGN_HANDOFF.md), [PRD](../../../PRD.md) dan [keputusan](../../../DECISIONS.md) dengan [Stitch APM](https://stitch.google.com/projects/2207828674042396479). Pastikan ID proyek benar. Audit hanya membaca. Edit Stitch hanya jika diminta.

- Telusuri tahap masuk, aksi utama, proses, sukses, kegagalan dan jalan keluar. Fokus pada layar yang diminta. Periksa empat tahap kecuali Welcome dan sublangkah biometrik 1/2 serta 2/2.
- APM-04 setelah lookup layak menampilkan nama lengkap sintetis, kode booking tersamar, tanggal, poli, dokter, jam layanan dan nomor antrean. Tanpa NIK. Tombol besar Lanjut Verifikasi FRISTA membuka popup simulasi. Data tidak sesuai meminta konfirmasi akhir sesi.
- Periksa label Mode simulasi, Inter lokal, tombol minimal 56 × 56 px, fokus, kontras, pengurangan gerak dan bantuan langsung. Jangan menjanjikan panggilan petugas atau menentukan SOP perangkat.
- Tinjau 1920×1080 dan 1366×768, terutama keyboard, dialog dan teks panjang. Gunakan TC-30–33 di [matriks](../../../TEST_MATRIX.md). Bedakan bukti markup, screenshot, render aktual dan interaksi yang diuji.

Laporkan per layar kondisi, bukti, keputusan terkait, dampak dan koreksi terkecil. Jika akses terbatas, sebutkan bagian yang belum terlihat. Pisahkan koreksi visual dari aturan yang harus dijaga frontend. Persetujuan akhir milik pemilik proyek.
