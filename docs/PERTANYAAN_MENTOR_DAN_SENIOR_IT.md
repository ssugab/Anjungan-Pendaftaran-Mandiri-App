# Diskusi APM RSUD Eka Candrarini

21 Desember 2026 · [PRD v0.2](../PRD.md) · [Keputusan demo](../DECISIONS.md) · [Panduan SDLC v0.1](Panduan_APM_dan_SDLC_v0.1.docx)

## Ringkasan untuk membuka diskusi

**Keputusan pemilik proyek (nomor 4)** — APM hanya untuk check-in kunjungan yang sudah dipesan. Tidak ada menu pendaftaran baru. Pasien yang pertama kali berkunjung tetapi sudah memiliki booking tetap perlu dikonfirmasi kelayakannya.

**Pertanyaan utama** — Setelah pasien check-in melalui APM, apakah status kehadiran harus terlihat di website SIMRS HINTS? Di halaman mana petugas mengeceknya, kapan berubah dan apa bukti bahwa proses selesai?

Minta demonstrasi satu alur normal dan satu kegagalan dengan contoh sintetis. Catat nama status dan pihak yang bertanggung jawab tanpa menyalin data pasien, isi barcode asli atau kredensial.

## A. Mentor dan petugas pendaftaran

Utamakan M01–M05, M09, M12–M15 jika waktu terbatas. Nomor Q merujuk daftar audit awal.

| ID | Pertanyaan | Dampak / acuan |
|---|---|---|
| M01 | Apa masalah utama yang ingin diselesaikan dan bagian mana yang paling sering membuat pasien menunggu? | Tujuan produk, PRD §1 |
| M02 | Bisa tunjukkan alur sejak pasien datang hingga ke poli, termasuk kapan petugas membuka HINTS dan mencatat kedatangan? | Alur saat ini, Q02 dan Q34–35 |
| M03 | Langkah mana yang dialihkan ke APM dan mana yang tetap wajib dilakukan petugas? | Batas layanan, BR-01, BR-06 |
| M04 | Apakah hanya booking Mobile JKN yang diterima? Bagaimana pasien umum, non-BPJS, asuransi lain, kunjungan pertama dengan booking dan kontrol lanjutan? | D-05, Q04–07 |
| M05 | Apakah rujukan dari RS lain dapat memakai APM? Apa bedanya dengan rujukan FKTP dan kontrol lanjutan? | D-14, skenario ditunda tanpa larangan |
| M06 | Apa ukuran keberhasilan utama, waktu pelayanan, panjang antrean, persentase selesai mandiri atau kebutuhan bantuan? Berapa kondisi awal dan targetnya? | Q08, PRD §9 |
| M07 | Apakah barcode Mobile JKN dan bukti cetak sama-sama diterima? Apakah keduanya barcode 1D atau ada QR? | Q09–10, APM-02 |
| M08 | Apa isi hasil pemindaian? Apakah sama dengan kode manual? Minta contoh rekaan, format, panjang, karakter, tanda hubung dan aturan kapitalisasi. | Q11–13, APM-02–03 |
| M09 | Sebelum biometrik, bolehkah nama pasien disamarkan sebagian dan nama poli ditampilkan lengkap? Apakah ada poli yang harus disamarkan? Apa aturan untuk kode booking dan tanggal? | Q18–20, D-06 |
| M10 | Jika data tidak sesuai, cukup akhiri sesi atau perlu petugas? Apa batas peran pendamping? | Q21–22, FR-05 |
| M11 | Bila ada dua poli pada hari yang sama, apakah tiap jadwal memiliki kode, kehadiran dan nomor antrean tersendiri? | Q16, R-06 |
| M12 | Apakah ada batas waktu sebelum atau sesudah jadwal? Siapa yang memutuskan kelayakan jika status HINTS dan BPJS berbeda? | Q14–15, D-01 |
| M13 | Apa tindakan untuk booking batal, jadwal berubah atau dokter tidak hadir, termasuk bila perubahan terjadi saat verifikasi? | Q17, E03 |
| M14 | Kapan pasien resmi dianggap hadir? Apakah setelah biometrik atau ada konfirmasi lain? Bagaimana jika status belum muncul di HINTS atau pasien memindai ulang? | Q34–36, Q43, AC-04 |
| M15 | Setelah berhasil, apakah pasien langsung ke poli atau masih ke loket? Bukti apa yang harus dibawa? | Q44, APM-09 |
| M16 | Kapan nomor antrean tersedia? Apa saja dokumen wajib, apakah terkait SEP, dan apakah satu lembar cukup? | Q37–40, D-04 |
| M17 | Jika kehadiran sudah tercatat tetapi cetak gagal, siapa yang boleh mencetak ulang dan ke mana pasien diarahkan? | Q41–42, AC-05 |
| M18 | Apakah petugas selalu tersedia di sebelah kiosk? Berapa jam operasional dan perkiraan beban harian? | Q52–53, AC-08 |
| M19 | Untuk pasien umum yang sudah punya booking, apakah bisa menyelesaikan check-in di APM? Untuk yang belum punya booking, apakah boleh mendaftar di APM atau harus ke loket? Kapan identitas dan pembayaran diperiksa? | Alur Pasien Umum |
| M20 | Apakah pasien boleh memilih atau mengganti dokter di APM-04 pada poli, tanggal dan jam booking yang sama? Apakah jam layanan adalah slot pasti atau rentang perkiraan? Siapa yang mengonfirmasi ketersediaan dan kuota, serta apa yang terjadi pada booking, antrean dan barcode jika dokter diganti atau tidak tersedia? | Dropdown dokter dan perubahan booking |

**Catatan awal pengguna.** Kedua sumber barcode diperkirakan didukung. Barcode biasanya satu dimensi. Nama di TV antrean biasanya disensor sebagian. Ketiganya perlu dikonfirmasi untuk kiosk. Demo APM-04 mengikuti tujuh data sintetis D-06 sejak T08 setelah lookup layak.

## B. Senior IT — HINTS, data dan finalisasi

Visibilitas kehadiran di HINTS tidak menentukan topologi database. Konfirmasikan pemilik data dan mekanisme resmi sebelum memilih penyimpanan. Demo tetap lokal tanpa koneksi nyata.

| ID | Pertanyaan teknis | Keputusan yang dibutuhkan |
|---|---|---|
| S01 | Apakah APM nantinya terhubung ke SIMRS HINTS? Apakah memakai layanan integrasi, database lokal bersama atau mekanisme lain yang disetujui? Siapa yang berhak membaca dan mencatat kehadiran? | Arsitektur, kepemilikan data dan kebutuhan PostgreSQL |
| S02 | Sistem mana yang memiliki booking, kelayakan, kedatangan, antrean dan dokumen? Apa pengenal unik untuk satu kunjungan di semua sistem? | Hindari duplikasi dan salah kunjungan |
| S03 | Bagaimana hasil scan dipetakan ke kode manual? Bisakah data tampilan diterima sudah tersamar? Apa saja status penolakan yang boleh dilihat pasien? | Kontrak minimum Q09–20 |
| S04 | Apakah hasil FRISTA otomatis mengubah kehadiran HINTS? Jika perlu operasi tambahan, sistem mana yang memberi konfirmasi akhir? | Q34–36, APM-07 |
| S05 | Jika respons hilang, bagaimana petugas memeriksa hasil sebelumnya? Bagaimana mencegah pencatatan ganda antar-kiosk dan loket? Kapan harus eskalasi? | Q50–51, D-18 masih terbuka |
| S06 | Siapa yang menerbitkan nomor antrean, bukti atau SEP? Apakah status terbit dan cetak tersedia terpisah? Bagaimana menangani hasil cetak tidak pasti dan cetak ulang lintas sesi? | Q37–44, APM-08–10 |

### Data minimum untuk dikonfirmasi

| Tahap | Informasi yang perlu dipetakan | Batas penggunaan |
|---|---|---|
| Identifikasi | Referensi hasil scan, kode manual, ID kunjungan dan fasilitas | Gunakan contoh sintetis |
| Kelayakan | Status booking, layak atau tidak, sudah hadir, alasan yang aman ditampilkan | Jangan menetapkan rentang jam sendiri |
| Konfirmasi | Tujuh data sintetis D-06 | Validasi nama lengkap, dokter, jam layanan, poli dan ketersediaan antrean sebelum biometrik dengan mentor. |
| Verifikasi | Referensi sesi dan kunjungan, hasil tiap tahap, waktu berlaku, kategori gagal | Tanpa foto atau template biometrik |
| Kehadiran | Referensi operasi, status dan waktu konfirmasi, sumber status HINTS | Periksa hasil sebelum mengulang |
| Dokumen | Antrean, status terbit, status cetak, kesempatan cetak ulang, tujuan berikutnya | Gagal cetak tidak mengulang check-in |

## C. Khusus Senior IT — FRISTA (kelompok D pada audit awal)

Simpan untuk sesi teknis terpisah dari wawancara mentor.

- **Q23–25.** Bagaimana alur FRISTA sekarang? Apakah sidik jari lalu wajah wajib bagi semua pasien? Apa pengecualiannya?
- **Q26–27.** Referensi apa yang dibutuhkan untuk memulai verifikasi dan bagaimana hasilnya dikaitkan dengan satu sesi dan kunjungan?
- **Q28–29.** Bila wajah gagal, kapan sidik jari harus diulang? Berapa batas percobaan dan masa berlaku resmi? Bagaimana membedakan ketidakcocokan dan gangguan alat?
- **Q30.** Apa prosedur untuk anak, lansia, pasien disabilitas atau sidik jari sulit terbaca? Siapa yang menangani pengecualian?
- **Q31–32.** Apakah FRISTA berjalan terpisah? Mekanisme integrasi, dokumentasi resmi, lingkungan uji dan persetujuan apa yang tersedia?
- **Q33.** Siapa yang memvalidasi SOP kebersihan, fasilitas antiseptik dan instruksi pemakaian sensor?

## D. Senior IT — lingkungan dan operasional

- **Q45–49.** Apa OS, RAM, CPU, ukuran dan resolusi kiosk, model scanner, sensor, kamera dan printer? Browser kiosk atau aplikasi desktop? Bagaimana jaringan internal serta standar stack tim IT?
- **Q54–55.** Siapa pemelihara setelah magang? Bagaimana aturan hak akses, pencatatan, retensi dan penghapusan data?

## Cara mencatat hasil

| ID | Jawaban dan sumber | Tanggal      | Status | Dampak layar / AC | Tindak lanjut dan PIC |
|---|---|------------ |---|---|---|
| S01 | Menunggu Senior IT | — 21-12-2026 | Terbuka | APM-07, AC-04 | Konfirmasi alur HINTS |
| M01 |                    |              |         |                   |                       |
| M02 |                    |              |         |                   |                       |
|     |                    |              |         |                   |                       |
|     |                    |              |         |                   |                       |

Panduan SDLC §1–2 dan §5 berhenti di putaran 3. Untuk demo gunakan 7D dan 8A dari DECISIONS.md. Diskusikan jawaban yang berbeda sebelum mengubah PRD atau SOP simulasi.
