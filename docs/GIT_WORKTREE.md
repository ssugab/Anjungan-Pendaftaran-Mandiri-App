# Git APM untuk Fairuz

Pemilik dan Codex menggunakan `feature/apm-qa` di port 5174. Fairuz menggunakan `feature/apm-fairuz` di port 5176. Branch ini berawal dari frontend 6ab99bd beserta dokumentasi B02. Pilih salah satu cara kerja berikut. Gunakan akun GitHub sendiri dengan akses repo.

## 1. Laptop sendiri

```powershell
git clone --branch feature/apm-fairuz https://github.com/ssugab/Anjungan-Pendaftaran-Mandiri-App.git APM-Fairuz
Set-Location APM-Fairuz
```

## 2. Worktree APM-Fairuz yang sudah ada

Dari folder APM-Fairuz periksa branch dan perubahan lokal. Jika branch berbeda atau ada perubahan lokal, simpan pekerjaan dan koordinasikan dulu. Jika bersih di feature/apm-fairuz, ambil versi GitHub.

```powershell
git status -sb
git fetch origin
git branch --set-upstream-to=origin/feature/apm-fairuz
git pull --ff-only
```

Jika riwayat bercabang, hentikan dan tinjau bersama. Jangan memaksa push atau menghapus perubahan.

## 3. Coba dan tinjau frontend

Baca [progres](../PROJECT_STATUS.md), [kebutuhan](B02.md) dan [bukti terbaru](T15/README.md). Dari root jalankan perintah berikut pada instalasi awal. Ulangi npm ci bila lockfile berubah.

```powershell
npm.cmd --prefix frontend ci
npm.cmd --prefix frontend run dev -- --host 127.0.0.1 --port 5176 --strictPort
```

Buka http://127.0.0.1:5176/ dan gunakan DEMO-VALID-01. Hanya simulasi lokal. Tekan Ctrl+C untuk berhenti.

## 4. Kirim revisi UI setelah disepakati

Contoh untuk perubahan Welcome. Sesuaikan path dengan file yang benar-benar diedit. Periksa branch sebelum staging, tinjau diff dan lanjut hanya jika tes lulus.

```powershell
git status -sb
git diff
npm.cmd --prefix frontend run lint
npm.cmd --prefix frontend test
npm.cmd --prefix frontend run build
git add -p -- frontend/src/screens/Welcome.jsx
git diff --cached
git commit -m "Perbarui tampilan Welcome"
git push origin feature/apm-fairuz
```

Push hanya mengirim commit. Folder worktree, node_modules dan perubahan yang belum di-commit tidak ikut terkirim. Update dari apm-qa setelah pemisahan branch perlu dikoordinasikan. Jangan mengirim perubahan ke apm-qa atau main. Review dan penggabungan dilakukan terpisah bersama pemilik.
