# Handoff desain APM RSUD Eka Candrarini

**28 Desember 2026** · [Revisi mentor dan alur demo terbaru](docs/REVISI_MENTOR.md) menggantikan bagian lama tentang Welcome, NIK, tanggal, rujukan dan tombol konfirmasi. Bagian lain tetap menjadi rujukan.

**Versi 0.2 · 21 Desember 2026 · Baseline T03 disetujui untuk demo dengan tindak lanjut review**

[Stitch setelah final polish](https://stitch.google.com/projects/2207828674042396479) · [DESIGN.md](DESIGN.md) · [PRD v0.2](PRD.md) · [DECISIONS.md](DECISIONS.md) · [Agenda mentor dan Senior IT](docs/PERTANYAAN_MENTOR_DAN_SENIOR_IT.md)

## Ruang lingkup dan sumber

Tujuan demo adalah menyelesaikan check-in rawat jalan untuk satu booking secara mandiri atau mengarahkan pasien ke petugas bila proses terhambat. Gunakan data sintetis dan simulasi lokal. Tanpa pendaftaran baru, input NIK, pencarian nama, data biometrik, akses perangkat, HINTS, BPJS atau FRISTA. Skenario rujukan RS lain ditunda sesuai 7D.

Stitch memandu tampilan. PRD dan keputusan terbaru memandu perilaku. Audit mencakup HTML dan tampilan awal sepuluh layar. Interaksi langsung belum diuji. D-38 mencatat hambatan akses pada saat keputusan dibuat. Pemilik kemudian menjalankan final polish. Koreksi lanjutan APM-10 melalui konektor belum tersimpan.

## Alur dan keadaan per layar

Nama keadaan dan kejadian di bawah adalah kosakata rancangan untuk tim. Satu layar dapat mewakili beberapa keadaan. Setiap perpindahan harus memenuhi syarat yang tercantum.

| Layar dan keadaan | Syarat masuk dan informasi | Aksi dan hasil | Kegagalan atau pemulihan |
|---|---|---|---|
| APM-01 · IDLE | Sesi sebelumnya bersih. Tampilkan dua jalur tanpa indikator tahap. | Pindai Barcode → 02. Masukkan Kode Booking → 03. Mulai sesi baru. | Tampilkan lokasi petugas bagi pasien tanpa booking atau yang memerlukan bantuan. |
| APM-02 · IDENTIFY | Jalur pindai dipilih. Ilustrasi dan status menunggu. | Scan simulasi 2 detik. Hasil terbaca memulai pencarian bersama 04. | Jika tidak terbaca, tawarkan Coba Pindai Lagi, input manual atau Kembali. Abaikan scan tambahan saat sibuk. |
| APM-03 · IDENTIFY | Jalur manual aktif. Keyboard dan bidang kode kosong atau sedang diisi. | Cari Kunjungan hanya jika format fixture valid. Gunakan pencarian yang sama dengan 02. | Kosong atau format keliru tetap di sini. Izinkan koreksi, pindai atau kembali. Jangan menetapkan panjang resmi dari contoh Stitch. |
| APM-04 · LOOKUP_PENDING → CONFIRM | Pencarian 1 detik. Jika layak dan belum hadir, Informasi Kunjungan Pasien menampilkan nama lengkap sintetis, kode booking tersamar, tanggal, poli, dokter, jam layanan dan nomor antrean. | Tombol besar Lanjut Verifikasi FRISTA membuka popup simulasi 05 lalu 06. Data Tidak Sesuai meminta konfirmasi akhir sesi. | Kode asing → koreksi. Batal, tidak layak, belum pasti atau sudah hadir → 10 tanpa detail. |
| APM-05 · FP_PENDING | Kunjungan dikonfirmasi. Tampilkan 1 dari 2, percobaan dan “Pastikan tangan bersih dan kering sebelum menyentuh pemindai.” | Simulasi 3 detik. Saat berhasil catat waktu, sesi dan booking yang sama lalu lanjut ke 06. | Ketidakcocokan → coba lagi hingga tiga percobaan total. Gagal ketiga → 10. Gangguan alat tidak mengurangi jatah. |
| APM-06 · FACE_PENDING → READY_TO_COMMIT | Sidik jari berhasil dan masih berlaku. Tampilkan 2 dari 2, ilustrasi statis dan percobaan. | Simulasi 3 detik. Periksa validitas saat hasil tiba dan sebelum melanjutkan ke 07. | Wajah gagal → ulangi wajah saja selama sidik jari valid. Gagal ketiga → 10. Sidik jari kedaluwarsa → ulangi 05 atau minta bantuan. |
| APM-07 · COMMIT_PENDING → CHECKED_IN | Periksa ulang kelayakan, urutan dan keterikatan dua hasil valid pada sesi dan kunjungan. Kunci navigasi. | Jalankan satu finalisasi simulasi 2 detik. Hanya hasil tercatat membuka 08. | Ditolak → 10. Hasil tidak pasti → RECONCILE, periksa operasi yang sama. Jangan nyatakan gagal atau kirim transaksi baru. |
| APM-08 · DOC_PENDING → DOC_RECOVERY | Kedatangan terkonfirmasi. Terbitkan satu lembar simulasi berisi bukti check-in dan nomor antrean. | Cetak 3 detik. Berhasil → 09. Setelah gagal pasti, izinkan satu Cetak Ulang dokumen yang sama dalam sesi aktif. | Jika status cetak belum jelas, periksa dahulu. Gagal terbit atau cetak ulang gagal → 10. Pertahankan kedatangan. |
| APM-09 · COMPLETED | Tampilkan hasil sesuai status dokumen. Hanya setelah cetak berhasil minta pasien mengambil lembar bukti. | Selesai atau hitung mundur 15 detik → RESET → 01. | Jika dokumen belum tercetak, arahkan ke petugas tanpa instruksi mengambil cetakan. Jangan mengasumsikan lokasi poli. |
| APM-10 · ASSIST | Gunakan alasan yang sesuai dengan tahap asal. Jangan tampilkan pemilih skenario pada pasien. | Berikan langkah konkret dan jalan keluar ke beranda setelah sesi dibersihkan. | Saat sudah hadir atau batas biometrik tercapai, jangan tawarkan percobaan baru. Jangan membuka cetak ulang dari sesi baru. |

### Pesan untuk kondisi kritis

| Kondisi | Redaksi usulan | Aksi yang tersedia |
|---|---|---|
| Sudah hadir | Kedatangan Anda sudah tercatat. Anda tidak perlu mengulang check-in. | Minta bantuan petugas, kembali ke beranda |
| Percobaan habis | Verifikasi belum berhasil. Silakan minta bantuan petugas di sebelah anjungan. | Akhiri Sesi |
| Finalisasi belum pasti | Kami sedang memeriksa status kedatangan Anda. Mohon jangan mengulang check-in. | Tunggu pemeriksaan atau minta bantuan langsung |
| Gagal cetak pertama | Kedatangan Anda sudah tercatat. Dokumen belum tercetak. Anda dapat mencoba satu kali lagi. | Cetak Ulang atau akhiri sesi |
| Cetak ulang gagal | Kedatangan Anda sudah tercatat. Dokumen belum tercetak. Silakan minta bantuan petugas di sebelah anjungan. | Akhiri Sesi |
| Layanan tidak tersedia | Anjungan belum dapat memproses kunjungan Anda. Silakan minta bantuan petugas. | Ulangi hanya operasi yang aman atau akhiri sesi |

## Navigasi, waktu dan pemisahan data

- **Kembali dan batal.** Sebelum biometrik, izinkan kembali. Selama biometrik gunakan dialog “Akhiri sesi ini?” dengan Lanjutkan dan Akhiri Sesi. Jelaskan bahwa jadwal tetap ada. Selama finalisasi jangan tampilkan tombol Kembali, Batalkan atau kirim ulang.
- **Sesi.** Setelah 75 detik tanpa interaksi, tampilkan “Apakah Anda masih di sini?” dengan hitung mundur 15 detik, Lanjutkan Sesi dan Akhiri Sesi. Pada detik ke-90 reset tampilan. Jika status operasi belum pasti, pertahankan referensi pemeriksaan di penyimpanan mock terpisah.
- **Sidik jari.** Berlaku hingga sebelum detik ke-120 sejak hasil berhasil. Lanjutkan Sesi dan berpindah layar tidak memperpanjangnya. Contoh dengan sesi aktif, bila wajah mulai diproses pada detik 119 dan hasil tiba pada detik 122, tahan finalisasi dan arahkan ke verifikasi ulang atau bantuan.
- **Transaksi.** D-18 masih terbuka. Durasi simulasi D-27 tidak menentukan batas waktu operasi. Maksimal satu catatan kedatangan per booking selama aplikasi berjalan. Pertahankan hasil transaksi saat reset. Tidak ada jaminan lintas restart atau perangkat.
- **Reset.** Hapus input, ringkasan, hasil biometrik, penghitung sesi, timer dan listener. Tolak respons usang berdasarkan sesi dan operasi. Riwayat navigasi tidak boleh membuka sesi lama. Hindari detail sesi dalam URL, log atau penyimpanan lokal browser.

## Pembagian tanggung jawab frontend setelah persetujuan

| Bagian konseptual | Tanggung jawab |
|---|---|
| Layar dan komponen | React JSX, Vite, Tailwind dan shadcn/ui seperlunya. Input lokal, tombol, dialog, indikator tahap, panduan verifikasi dan status. |
| Aturan alur | Reducer murni menerima kejadian eksplisit seperti kode dikirim, booking ditemukan, sidik jari berhasil, wajah gagal, kedatangan belum pasti dan cetak gagal. Pisahkan status sesi, kedatangan dan dokumen. |
| Layanan simulasi | Jalankan lookup, verifikasi, pencatatan, pemeriksaan status, penerbitan dan cetak di luar reducer. Pisahkan hasil gagal, belum pasti dan gangguan perangkat. |
| Konfigurasi dan data uji | Durasi dan batas percobaan terpusat. Fixture deterministik dipilih melalui panel khusus pengembangan. Tidak ada kontrol pemaksa sukses pada layar pasien. |

## Selisih audit yang perlu ditutup

| Temuan | Acuan yang harus diikuti | Verifikasi |
|---|---|---|
| F-30–31 · Inter eksternal dan dukungan pengurangan gerak belum terbukti | Inter lokal dan fade yang mengikuti preferensi pengguna | Uji tanpa jaringan eksternal dan dengan pengurangan gerak |
| F-36 · APM-10 kehilangan konteks tahap | Pertahankan tahap asal jika diketahui | Tinjau bantuan dari identifikasi, biometrik dan dokumen |
| F-38 · Timer dimulai saat masuk 06 dan dihentikan setelah wajah sukses | D-17 dihitung sejak sukses di 05 hingga pemeriksaan terakhir di 07 | Uji jeda sebelum masuk 06 dan sebelum finalisasi |
| F-39 · Kode tidak kosong dapat langsung membuka konfirmasi | Validasi fixture dan lookup bersama. Scan dan sidik jari di Stitch juga cenderung selalu berhasil (F-26). | Uji kode asing, scan gagal dan tiga ketidakcocokan |
| F-40 · Cetak ulang selalu berhasil di Stitch | Sediakan hasil ulang sukses dan gagal secara terpisah | Pastikan tidak ada cetak ketiga atau commit kedua |
| F-41 · Instruksi APM-10 mengasumsikan SOP | Gunakan pesan generik sampai petugas mengonfirmasi dokumen identitas, pengambilan bukti dan tujuan berikutnya | Review bersama petugas |
| F-37 dan F-42 · Hasil bergantung pada URL atau halaman tujuan | Gunakan hasil mock yang terkait dengan operasi aktif | Navigasi langsung tidak dapat menghasilkan status hadir atau tercetak |

## Pemetaan penerimaan

Semua pemeriksaan di bawah berstatus **belum diuji pada frontend**. Catat hasil aktual, bukti, penanggung jawab dan uji ulang per kasus.

| AC | BR dan FR | Layar | Skenario dan hasil wajib |
|---|---|---|---|
| AC-01 | BR-01–02, FR-01–05 | APM-01–04 | E01, DEMO-VALID-01. Scan dan input manual dari kondisi awal setara menghasilkan tujuh data yang sama. |
| AC-02 | BR-01–03, FR-03–05 | APM-03–04, 10 | E02–04. Kosong, asing, batal, DEMO-LATE-02 dan DEMO-DONE-03 tidak membuka biometrik atau rincian kunjungan. |
| AC-03 | BR-04, FR-06–08 | APM-05–07, 10 | E05–06. DEMO-FP-04 dan DEMO-FACE-05. Uji batas tiga, gangguan alat, sesi berbeda serta detik 119 dan 120. |
| AC-04 | BR-05, FR-08 | APM-07 | E07–08. Uji perubahan kelayakan, tap ganda dan DEMO-TIMEOUT-07. Periksa status sebelum mengulang, maksimal satu kedatangan. |
| AC-05 | BR-05–06, FR-09–10 | APM-08–10 | E09. DEMO-PRINT-06 dengan dua varian hasil cetak ulang. Jangan meminta pasien mengambil dokumen yang belum tercetak. |
| AC-06 | BR-06, FR-10–11 | APM-01–10 | E10–11. Uji dua sesi, batal, respons lama, detik 74/75/90 dan reset sukses 15 detik. |
| AC-07 | BR-07, NFR-03/07 | Semua | Semua skenario berjalan lokal tanpa perangkat nyata, data pasien, kredensial atau layanan eksternal. |
| AC-08 | BR-06, FR-11 | Semua | E12. Petunjuk bantuan dapat ditemukan tanpa panggilan elektronik atau retry tanpa batas. |

## Audit visual T02 dan tindak lanjut T03

**21 Desember 2026 · Stitch setelah final polish · Belum disetujui.** Bukti berupa render Chrome dari HTML ekspor, pada posisi awal tanpa menggulir. Setiap tautan membuka PNG asli. “Utuh” hanya berarti konten utama terlihat pada keadaan yang ditangkap. Prioritas tinggi menandai aksi terpotong. Prioritas sedang menandai instruksi, navigasi atau keterbacaan yang terganggu.

| Layar | 1920×1080 | 1366×768 | Usulan perbaikan dan sasaran uji ulang |
|---|---|---|---|
| APM-01 | [Utuh](docs/T02/APM01Welcome-1920x1080.png) | [Tinggi · Kedua tombol pilihan terpotong.](docs/T02/APM01Welcome-1366x768.png) | Ringkas pengantar dan kurangi tinggi ikon serta jarak di kartu. Pertahankan dua pilihan terlihat. |
| APM-02 | [Utuh](docs/T02/APM02BarcodeScan-1920x1080.png) | [Tinggi · Tombol kode manual terpotong.](docs/T02/APM02BarcodeScan-1366x768.png) | Perkecil ilustrasi dan padatkan tips. Tempatkan jalur manual dekat status pindai. |
| APM-03 | [Utuh](docs/T02/APM03ManualCode-1920x1080.png) | [Sedang · Keyboard terlihat, navigasi bawah hilang.](docs/T02/APM03ManualCode-1366x768.png) | Rapatkan judul dan bidang input. Sisakan ruang untuk Kembali, Pindai Barcode dan bantuan. Uji juga pesan invalid. |
| APM-04 | [Utuh](docs/T02/APM04VisitConfirmation-1920x1080.png) | [Tinggi · Data Tidak Sesuai dan Lanjut Verifikasi terpotong.](docs/T02/APM04VisitConfirmation-1366x768.png) | Pertahankan empat data dalam dua kolom, kurangi bantalan kartu dan sisakan satu baris aksi penuh. |
| APM-05 | [Utuh](docs/T02/APM05Fingerprint-1920x1080.png) | [Sedang · Pengingat kebersihan terpotong.](docs/T02/APM05Fingerprint-1366x768.png) | Letakkan pengingat sebelum ilustrasi. Kecilkan ilustrasi agar percobaan dan tombol tetap terlihat. |
| APM-06 | [Utuh](docs/T02/APM06FaceRecognition-1920x1080.png) | [Sedang · Petunjuk dan keterangan simulasi bawah terpotong.](docs/T02/APM06FaceRecognition-1366x768.png) | Kurangi tinggi bingkai wajah, pertahankan status sidik jari, penghitung dan bantuan. |
| APM-07 | [Utuh](docs/T02/APM07Processing-1920x1080.png) | [Sedang · Status finalisasi bagian bawah terpotong.](docs/T02/APM07Processing-1366x768.png) | Prioritaskan proses saat ini, ringkas tahap yang sudah selesai dan kecilkan indikator putar. Jangan membuka navigasi saat commit. |
| APM-08 | [Nomor terbelah](docs/T02/APM08DocumentIssuance-1920x1080.png) | [Sedang · Nomor A-042 pecah menjadi dua baris.](docs/T02/APM08DocumentIssuance-1366x768.png) | Lebarkan area nomor dan pertahankan satu baris tanpa memotong karakter. Sisakan ruang untuk arahan ketika cetak gagal. |
| APM-09 | [Utuh](docs/T02/APM09Success-1920x1080.png) | [Tinggi · Selesai dan hitung mundur tidak terlihat.](docs/T02/APM09Success-1366x768.png) | Kurangi ikon sukses dan ruang atas. Pertahankan nomor, status cetak, hitung mundur dan tombol dalam area layar. |
| APM-10 | [Utuh](docs/T02/APM10ErrorStates-1920x1080.png) | [Tinggi · Aksi pemulihan terpotong.](docs/T02/APM10ErrorStates-1366x768.png) | Ringkas kartu dan ilustrasi. Pertahankan bantuan dan satu jalan keluar yang jelas. Tampilkan retry hanya bila diizinkan. |

**Riwayat T02.** Pada 1366×768 footer bantuan berada di luar tampilan awal dan lima layar memotong aksi penting. Nomor APM-08 terbelah pada kedua ukuran. Tabel di atas menyimpan bukti sebelum revisi.

## Hasil revisi T03

**21 Desember 2026 · Stitch Canvas · Chrome.** Setelah penyesuaian [tata letak responsif](DESIGN.md#responsivitas-kiosk), 20 dari 20 tampilan awal memperlihatkan aksi yang tersedia dan footer bantuan tanpa menggulir. Tautan di bawah membuka render revisi. Tidak ada regresi pemotongan yang terlihat pada ukuran besar.

| Layar | Lebar 1920 | Lebar 1366 | Hasil pemeriksaan awal |
|---|---|---|---|
| APM-01 | [1920×1080](docs/T03/APM01-1920x1080.png) | [1366×768](docs/T03/APM01-1366x768.png) | Dua tombol terlihat. Label menyebut pasien dengan jadwal tanpa batasan pasien lama. |
| APM-02 | [1920×1080](docs/T03/APM02-1920x1080.png) | [1366×768](docs/T03/APM02-1366x768.png) | Status pindai, alternatif kode manual dan Kembali terlihat. |
| APM-03 | [1920×1080](docs/T03/APM03-1920x1080.png) | [1366×768](docs/T03/APM03-1366x768.png) | Keyboard lengkap dan navigasi bawah terlihat. |
| APM-04 | [1920×1080](docs/T03/APM04-1920x1080.png) | [1366×768](docs/T03/APM04-1366x768.png) | Empat data dan kedua tombol konfirmasi terlihat. |
| APM-05 | [1920×1080](docs/T03/APM05-1920x1080.png) | [1366×768](docs/T03/APM05-1366x768.png) | Pengingat kebersihan di atas ilustrasi, penghitung dan tombol terlihat. |
| APM-06 | [1920×1080](docs/T03/APM06-1920x1080.png) | [1366×768](docs/T03/APM06-1366x768.png) | Panduan wajah, status dan keterangan simulasi terlihat. |
| APM-07 | [1920×1080](docs/T03/APM07-1920x1080.png) | [1366×768](docs/T03/APM07-1366x768.png) | Ringkasan proses dan status pengiriman terlihat. |
| APM-08 | [1920×1080](docs/T03/APM08-1920x1080.png) | [1366×768](docs/T03/APM08-1366x768.png) | A-042 tampil utuh dalam satu baris pada kedua ukuran. |
| APM-09 | [1920×1080](docs/T03/APM09-1920x1080.png) | [1366×768](docs/T03/APM09-1366x768.png) | Status, hitung mundur dan Selesai terlihat. |
| APM-10 | [1920×1080](docs/T03/APM10-1920x1080.png) | [1366×768](docs/T03/APM10-1366x768.png) | Kondisi layanan tidak tersedia menampilkan bantuan dan dua aksi utuh. |

Temuan tata letak awal sudah ditangani. Belum ada bukti untuk variasi gagal, dialog, nama poli panjang, fokus, ukuran kontrol, kontras terukur atau pengurangan gerak. Pertahankan selisih perilaku F-26 dan F-36–42 sebagai bahan review terpisah.

**Redaksi untuk dibahas sebelum T04**

- APM-01 kini menyebut “Untuk pasien yang sudah memiliki jadwal kunjungan”. Konfirmasi M04–05 sebelum menetapkan kategori pasien atau rujukan.
- APM-02 masih menyebut arah barcode ke bawah. APM-05 menyebut jari telunjuk dan APM-08–09 mengasumsikan posisi printer. Gunakan petunjuk netral sampai perangkat dan SOP dikonfirmasi.
- Revisi T08 menggantikan empat data pada bukti historis T03. Verifikasi kelayakan menampilkan tujuh data sebelum biometrik dan ketersediaan nomor antrean bersama mentor.

Catat keputusan pemilik, versi revisi dan bukti setelah perbaikan. Temuan perilaku F-26, F-30–31 dan F-36–42 di atas tetap menjadi pekerjaan terpisah. Tangkapan layar tidak membuktikan kelulusan aturan transaksi.

## Review sebelum implementasi

- [x] Periksa 20 tampilan awal APM-01–10 pada kedua ukuran, termasuk keyboard APM-03. Selisih tercatat di audit T02.
- [x] Bandingkan 20 PNG T03 dengan T02. Aksi, footer dan nomor antrean terlihat utuh pada keadaan awal.
- [ ] Tinjau variasi gagal, dialog dan keyboard dengan pesan kesalahan.
- [ ] Tinjau target sentuh minimal 56 px, fokus keyboard, urutan fokus, keterbacaan, kontras, pengurangan gerak dan teks terpotong.
- [ ] Lakukan walkthrough scan sukses, kode salah, pembatalan, biometrik habis, hasil tidak pasti, cetak gagal dan sudah hadir.
- [ ] Konfirmasikan redaksi bantuan, privasi tujuh data, logo dan alur setelah check-in. Catat asumsi yang tetap berlaku khusus demo.
- [x] Pemilik proyek menyetujui baseline T03 dan mengizinkan setup T07 pada 21 Desember 2026. Item terbuka tetap ditindaklanjuti.

**Terbuka untuk Senior IT.** Hubungan status hadir dengan SIMRS HINTS, mekanisme FRISTA, rujukan, batas waktu operasi, dokumen resmi serta perangkat belum dipastikan. Tidak ada asumsi database bersama atau izin integrasi.
