# Product Requirements Document — APM RSUD Eka Candrarini

**28 Desember 2026** · [Revisi mentor dan alur demo terbaru](docs/REVISI_MENTOR.md) menggantikan bagian lama tentang Welcome, NIK, tanggal, rujukan dan tombol konfirmasi. Bagian lain tetap menjadi rujukan.

**Versi:** 0.2 — 21 Desember 2026  
**Status:** Baseline UI/UX T03 disetujui untuk demo dan setup frontend T07 pada 21 Desember 2026.
**Penyusun:** Bagus Satrio Wicaksono, peserta magang IT.  
**Acuan:** [System Design v0.3](APM_System_Design.docx) dan [keputusan Grill-me](DECISIONS.md).  
**Target:** Prototipe frontend kiosk interaktif dengan data sintetis, tanpa API atau perangkat asli.

## 1. Ringkasan produk

Anjungan Pendaftaran Mandiri (APM) dirancang untuk membantu pasien rawat jalan yang telah memiliki booking kunjungan melakukan konfirmasi kedatangan secara mandiri di area pendaftaran RSUD Eka Candrarini. Pasien mengidentifikasi booking, mengikuti verifikasi biometrik berurutan, kemudian menerima dokumen kunjungan simulasi dan arahan berikutnya.

**Problem statement.** Proyek ini menguji apakah konfirmasi kedatangan rutin dapat dilakukan mandiri tanpa membuat pasien kesulitan atau menambah beban petugas akibat kegagalan sistem. Belum ada baseline waktu antrean, tingkat eskalasi, atau volume pelayanan yang tervalidasi.

**Tujuan MVP.** Mendemonstrasikan perjalanan check-in end-to-end yang aman secara logika, mudah dipahami, menangani kegagalan, dan dapat ditinjau sebelum integrasi. Tahap UI/UX harus disetujui sebelum pekerjaan frontend dimulai.

**Bukan tujuan MVP.** Menggantikan SIMRS, mengembangkan algoritma biometrik, membuktikan penghematan waktu produksi, atau menerbitkan dokumen resmi.

## 2. Pengguna dan pemangku kepentingan

| Pengguna / pihak | Kebutuhan dan peran |
|---|---|
| Pasien dengan booking | Mengonfirmasi kedatangan tanpa mengisi ulang data identitas yang tidak diperlukan. |
| Pasien lansia / berkebutuhan aksesibilitas | Instruksi sederhana, tombol besar, bantuan manusia yang mudah ditemukan. |
| Pendamping pasien | Membantu interaksi; kewenangan perwakilan/biometrik belum ditetapkan. |
| Petugas pendaftaran | Menangani kasus yang tidak dapat diselesaikan kiosk; memvalidasi pesan dan SOP. |
| Mentor IT / pengelola SIMRS | Menyetujui scope, data, perangkat, integrasi, pengujian dan keputusan operasional. |
| Tim pengembang (dua peserta magang) | Mendesain, mengimplementasikan dan menguji prototipe; melaporkan asumsi serta hasil. |

## 3. Scope dan prioritas

Prioritas: Must = wajib untuk demo MVP; Should = disarankan, dapat ditunda dengan persetujuan; Won't = tidak dikerjakan pada fase ini. Status D = keputusan proyek; U = usulan; T = terbuka/menunggu konfirmasi. Status D tidak sama dengan persetujuan SOP resmi.

| ID | Kebutuhan produk | Prioritas / status |
|---|---|---|
| BR-01 | Check-in untuk pasien yang sudah memiliki booking kunjungan. | Must / D |
| BR-02 | Scan barcode sebagai jalur utama; input kode booking sebagai fallback. | Must / D |
| BR-03 | Tanpa pencarian nama. Pencarian dengan NIK hanya jalur cadangan (pasien tidak ingat kode atau tiket hilang); di demo NIK sintetis saja (D-40). | Must / D |
| BR-04 | Fingerprint kemudian verifikasi wajah, keduanya sukses sebelum finalisasi, untuk simulasi. | Must / D; SOP T |
| BR-05 | Satu kedatangan per booking dan satu lembar simulasi berisi bukti check-in serta nomor antrean. | Must / D untuk demo |
| BR-06 | Pembatalan aman, timeout, bantuan petugas dan pemulihan kegagalan. | Must / D |
| BR-07 | Seluruh journey berjalan dengan mock data dan mock service. | Must / D |

**Out of scope:** registrasi pasien baru, pencarian nama, pemilihan dokter atau reschedule, pembayaran, riwayat/diagnosis medis, dashboard admin, data riil, SDK perangkat aktif, integrasi SIMRS/BPJS, replikasi SEP resmi, deployment produksi, dan algoritma face matching sendiri. Dukungan pasien umum/non-BPJS belum diputuskan, tidak termasuk demo awal.

**Batas demo.** Kiosk sentuh memakai React JSX, Vite, Tailwind CSS dan shadcn/ui seperlunya. Laravel dan PostgreSQL direncanakan untuk fase berikutnya. Lokasi fisik, spesifikasi perangkat dan format barcode resmi menunggu tim IT. Skenario rujukan RS lain ditunda (7D). Jangan menetapkan larangan atau membuat fixture khusus.

## 4. User journey dan kebutuhan fungsional

Happy path: Welcome → Scan Barcode / Kode Booking → Validasi → Konfirmasi → Fingerprint → Verifikasi Wajah → Check-in → Dokumen → Selesai → Reset.

| ID / layar Stitch | Requirement fungsional (Must kecuali dinyatakan lain) | Kriteria penerimaan |
|---|---|---|
| FR-01 / APM-01 | Welcome: tampilkan dua jalur identifikasi dan bantuan. | Aksi dapat dipilih; tidak ada login atau input NIK/nama. |
| FR-02 / APM-02 | Simulasikan scan barcode otomatis setelah 2 detik sesuai fixture. | Scan terbaca memulai lookup. Jika gagal, tawarkan pindai ulang atau input manual tanpa kamera maupun scanner nyata. |
| FR-03 / APM-03 | Keyboard virtual QWERTY, kapital otomatis, angka, tanda hubung, hapus satu dan bersihkan semua. | Tolak input kosong atau format di luar fixture. Kedua jalur memakai lookup yang sama. |
| FR-04 / APM-04 (validasi) | Lookup mock: periksa booking, status kelayakan dan status kedatangan. | Booking salah, batal, tidak eligible atau sudah check-in tidak dapat maju. Tidak mengungkap data pasien lain. |
| FR-05 / APM-04 | Setelah booking layak, tampilkan nama lengkap sintetis, kode booking tersamar, tanggal, poli, dokter, jam layanan dan nomor antrean. | Panduan FRISTA terbuka sekali setelah 15 detik atau lebih awal lewat Lanjut Verifikasi FRISTA. Verifikasi menunggu tindakan pasien. Data Tidak Sesuai membatalkan timer dan meminta konfirmasi akhir sesi tanpa membatalkan booking. |
| FR-06 / APM-05 | Simulasi sidik jari 1/2. Ingatkan pasien agar tangan bersih dan kering sebelum memindai. Redaksi antiseptik menunggu petugas. | Wajah hanya dapat dimulai setelah sidik jari berhasil pada sesi dan booking aktif. |
| FR-07 / APM-06 | Verifikasi wajah simulasi dengan ilustrasi/placeholder, status proses, gagal/berhasil, retry/bantuan. | Tidak menggunakan kamera riil; hanya hasil mock sukses yang memenuhi guard tahap ini. |
| FR-08 / APM-07 | Finalisasi check-in simulasi setelah dua verifikasi; cegah submit ganda; rekonsiliasi status bila respons tidak pasti. | Satu kunjungan tercatat tepat sekali dalam mock store. |
| FR-09 / APM-08 | Setelah kedatangan tercatat, terbitkan satu lembar bukti check-in dan nomor antrean simulasi. | Satu cetak ulang hanya setelah kegagalan cetak terkonfirmasi pada sesi yang sama. Jangan mengulang check-in. |
| FR-10 / APM-09 | Tampilkan hasil sesuai status aktual, tombol Selesai dan hitung mundur 15 detik. | Hanya minta pasien mengambil dokumen setelah cetak berhasil. Selesai atau hitung mundur habis mereset sesi. |
| FR-11 / APM-10 | Arahkan ke petugas di sebelah anjungan tanpa tombol atau klaim panggilan elektronik. | Batal dan timeout membersihkan sesi. Respons lama tidak mengubah sesi baru atau membatalkan transaksi. |

## 5. Business rules dan perilaku pengecualian

| ID | Aturan untuk prototipe |
|---|---|
| R-01 | Kode booking adalah referensi kunjungan, bukan bukti identitas. Validasi hasil lookup sebelum menampilkan detail. |
| R-02 | Disepakati untuk MVP: APM mengikuti status kelayakan SIMRS/BPJS yang direpresentasikan adapter mock; APM tidak menetapkan sendiri rentang waktu. Jika status ditolak/tidak pasti, arahkan bantuan; jangan finalisasi. |
| R-03 | Hanya tujuh data sintetis FR-05. NIK hanya sintetis di demo (D-40). Tanpa nomor BPJS, diagnosis atau riwayat medis. Validasi privasi untuk penggunaan nyata masih diperlukan. |
| R-04 | Hasil fingerprint dan wajah wajib sukses secara berurutan, masih berlaku, serta terikat pada sesi dan booking yang sama. |
| R-05 | Disepakati untuk MVP: jika wajah gagal, retry wajah saja selama fingerprint masih valid. Jika kedaluwarsa, ulangi fingerprint atau bantuan sesuai kebijakan simulasi; jika percobaan habis, arahkan petugas. |
| R-06 | Commit hanya jika R-02 dan R-04 terpenuhi. Satu booking mempunyai satu catatan check-in; cek status sebelum mengulangi operasi yang tidak pasti. |
| R-07 | Status kedatangan dan status dokumen/cetak dipisahkan. Gagal cetak bukan kegagalan commit; jangan ulangi commit. |
| R-08 | Reset membersihkan input, state verifikasi, timer dan request usang. Catatan commit pada mock store dipertahankan lintas sesi dalam satu runtime. |
| R-09 | Pembatalan hanya mengakhiri sesi kiosk, bukan pembatalan kunjungan. Saat commit belum pasti, arahkan rekonsiliasi/petugas; jangan menyatakan gagal/sukses tanpa bukti. |
| R-10 | Tiga percobaan total per tahap termasuk yang pertama. Gangguan perangkat atau layanan tidak mengurangi jatah ketidakcocokan. Setelah batas tercapai, arahkan ke petugas tanpa bypass. |
| R-11 | Kembali tersedia sebelum biometrik. Selama biometrik, konfirmasikan pembatalan. Kunci navigasi saat finalisasi dan sediakan pemeriksaan status bila respons tidak pasti. |

### Waktu simulasi yang dapat dikonfigurasi

| Acuan | Nilai dan perilaku |
|---|---|
| D-15–16 | Setelah 75 detik tanpa interaksi, tawarkan lanjut atau akhiri sesi. Reset pada 90 detik tanpa aktivitas. Pertahankan catatan operasi untuk rekonsiliasi sesuai R-09. |
| D-17 | Sidik jari kedaluwarsa 120 detik sejak berhasil. Melanjutkan sesi tidak memperpanjang validitasnya. Periksa kembali saat hasil wajah tiba dan sebelum finalisasi. |
| D-18 | Batas waktu operasi masih terbuka. Durasi mock dan batas waktu diam tidak menentukan keberhasilan operasi. |
| D-19 | Reset layar sukses setelah 15 detik atau segera saat Selesai dipilih. |
| D-26–27 | Scan 2 detik, lookup 1 detik, sidik jari 3 detik, wajah 3 detik, finalisasi 2 detik dan cetak 3 detik. |

## 6. Edge cases dan respons pengguna

| ID | Skenario | Perilaku yang diharapkan |
|---|---|---|
| E01 | Barcode tidak terbaca | Ulangi scan atau input manual; tidak ada lookup kosong. |
| E02 | Kode kosong/salah/tidak ada | Validasi lokal atau pesan generik; retry sesuai kebijakan simulasi. |
| E03 | Booking batal/beda hari/tidak eligible | Tolak finalisasi dan arahkan bantuan; jangan memaksa status. |
| E04 | Sudah check-in (8A) | Beri tahu kedatangan sudah tercatat dan arahkan ke petugas. Tanpa detail tambahan, biometrik, commit atau cetak ulang pada sesi baru. |
| E05 | Fingerprint gagal/perangkat tidak siap | Retry atau bantuan; tetap tidak dapat maju. |
| E06 | Wajah gagal/kamera tidak siap/FP kedaluwarsa | Ikuti kebijakan R-05; tanpa dua hasil valid, finalisasi diblokir. |
| E07 | Simulasi layanan offline | Informasi gangguan, retry aman atau bantuan; tidak menampilkan keberhasilan palsu. |
| E08 | Klik ganda/timeout commit | Cegah duplikasi; cek status dengan operasi yang sama; tidak menyatakan selesai sebelum status terkonfirmasi. |
| E09 | Terbit atau cetak gagal | Pertahankan status kedatangan. Jika penerbitan gagal, arahkan ke petugas. Periksa status cetak yang belum pasti. Bila cetak dikonfirmasi gagal, izinkan satu cetak ulang dokumen yang sama. Jika gagal lagi, arahkan ke petugas. |
| E10 | Pasien meninggalkan kiosk/batal | Akhiri sesi dengan aman; kosongkan state dan input. |
| E11 | Respons sesi lama terlambat | Abaikan hasil tersebut; jangan mengubah sesi baru. |
| E12 | Keterbatasan fisik/digital | Bantuan petugas dapat dijangkau; tidak memaksa retry terus-menerus. |

Pesan UI menggunakan Bahasa Indonesia yang sederhana, tidak menyebut API/HTTP atau data pasien lain. Contoh: “Kode booking belum dapat ditemukan. Periksa kode Anda atau hubungi petugas.” Untuk printer: “Kedatangan Anda telah dikonfirmasi, tetapi dokumen belum tercetak.”

## 7. Non-functional requirements dan batasan desain

| ID | Persyaratan / cara verifikasi |
|---|---|
| NFR-01 Usability | Satu aksi utama per layar, instruksi singkat, tombol sentuh besar, alur tidak bergantung hover, bantuan jelas. Lakukan walkthrough dengan petugas dan perwakilan pengguna. |
| NFR-02 Aksesibilitas | Desain universal dengan target sentuh minimal 56 px, fokus terlihat, teks besar, kontras tinggi dan status berupa ikon serta teks. Uji bersama pengguna, termasuk lansia. |
| NFR-03 Privasi | Gunakan fixture sintetis; NIK hanya sintetis (16 angka nol), tanpa gambar wajah, template sidik jari, data pasien riil, atau kredensial. Tidak menyimpan data sesi di localStorage/log; cek reset dan browser history. |
| NFR-04 Resiliensi | Loading mempunyai jalan keluar sesuai state; retry aman, stale response ditolak, commit tidak ganda. Uji skenario E07–E11. |
| NFR-05 Kinerja | UI memberikan feedback segera saat tindakan diproses. Latensi dummy dikonfigurasi dan diukur, bukan SLA SIMRS; target numerik setelah baseline tersedia. |
| NFR-06 Maintainability | Pisahkan UI, state machine, fixture dan adapter mock. Kriteria lulus dapat dites tanpa hardware/internet eksternal. |
| NFR-07 Batas integrasi | Tidak mengakses layanan produksi, FRISTA BPJS, kamera, printer, atau API BPJS/SIMRS. Integrasi kelak memerlukan otorisasi, kontrak dan pengujian staging resmi. |

### Tampilan dan handoff

- Revisi APM-01–10 di Stitch, tinjau semua kondisi termasuk gagal dan pemulihan, lalu finalisasi handoff sebelum meminta persetujuan pemilik. PRD mengatur perilaku. Catat konflik visual sebelum mengimplementasikan bagian terkait.
- Gunakan landscape 1920×1080 yang adaptif hingga 1366×768. Pertahankan tema Stitch teal #0F766E, putih dan abu terang dengan Inter lokal. Uji kontras, fokus dan teks terpotong pada kedua ukuran.
- Tampilkan label Mode simulasi, header dengan logo setelah aset disetujui, nama RSUD, tanggal dan jam sistem, konten terpusat serta footer bantuan langsung. Gunakan bahasa Indonesia sederhana.
- Sembunyikan stepper di Welcome. Tahapan horizontal berikutnya adalah Identifikasi → Verifikasi → Dokumen. Setelah wajah cocok, jalankan finalisasi otomatis di tahap Verifikasi. Tampilkan sublangkah biometrik 1/2 dan 2/2.
- Gunakan fade CSS 150–200 ms dengan pengurangan gerak sesuai preferensi pengguna. Beri umpan balik warna, efek tekan ringan dan indikator proses. Cegah pengiriman ganda.

## 8. Acceptance criteria dan test matrix

Semua kriteria Must berikut perlu diuji. ID AC-01–AC-07 mempertahankan System Design v0.3; sub-skenario memperjelas cara membuktikan hasil.

| AC | Given / When / Then (ringkas) | Cakupan |
|---|---|---|
| AC-01 | Scan dan kode manual ekuivalen menemukan booking layak yang sama. APM-04 menampilkan tepat tujuh data FR-05. | FR-01–05, E01 |
| AC-02 | Given booking tidak ada, batal, tidak eligible atau sudah check-in; saat lookup; maka tidak dapat memulai biometrik/commit dan tidak ada detail sensitif. | FR-03–05, E02–04 |
| AC-03 | Tolak urutan salah, sesi berbeda dan hasil usang. Uji sidik jari pada detik 119 dan 120 dengan sesi aktif. Ulangi wajah saja jika masih valid. Ketidakcocokan ketiga memicu bantuan, gangguan perangkat tidak mengurangi jatah. | FR-06–08, E05–06 |
| AC-04 | Given booking terverifikasi; saat submit ganda atau respons commit timeout; maka maksimal satu catatan check-in dan status direkonsiliasi sebelum retry. | FR-08, E07–08 |
| AC-05 | Gagal cetak pertama mengizinkan satu cetak ulang dalam sesi aktif. Gagal kedua mengarah ke petugas tanpa instruksi ambil dokumen. Tetap satu kedatangan dan tanpa cetak ulang lintas sesi. | FR-09–10, E04, E09 |
| AC-06 | Uji tanpa aktivitas pada detik 74, 75 dan 90, Selesai serta reset otomatis 15 detik. Setelah batal atau reset, sesi berikutnya tetap bersih meski respons lama tiba. | FR-10–11, E10–11 |
| AC-07 | Given lingkungan tanpa API/hardware asli; jalankan semua skenario; maka hanya fixture/mock yang digunakan dan tidak ada data/kredensial riil. | BR-07, NFR-03/07 |
| AC-08 (baru) | Given pengguna kesulitan; saat memilih bantuan pada tahap yang tersedia; maka instruksi petugas jelas dan alur tidak memaksa verifikasi berulang. | FR-11, E12 |

## 9. Data dummy, pengujian dan ukuran keberhasilan

| Fixture sintetik | Hasil simulasi |
|---|---|
| DEMO-VALID-01 | Eligible; verifikasi dua tahap sukses; commit dan dokumen berhasil. |
| DEMO-LATE-02 | Tidak eligible; berhenti saat lookup. |
| DEMO-DONE-03 | Sudah check-in; tidak ada commit ulang. |
| DEMO-FP-04 | Fingerprint gagal, lalu simulasi retry berhasil atau bantuan. |
| DEMO-FACE-05 | Wajah gagal, hasil fingerprint valid/kedaluwarsa diuji terpisah. |
| DEMO-PRINT-06 | Commit berhasil; printer gagal; pemulihan dokumen tanpa commit ulang. |
| DEMO-TIMEOUT-07 | Respons commit tidak pasti; mock status direkonsiliasi. |
| Kode tak dikenal | Pesan generik; data kunjungan tidak ditampilkan. |

Panel pengembang terpisah hanya tersedia dalam mode pengembangan. Hasil deterministik mengikuti fixture sintetis tanpa tombol bypass di layar pasien. Mock store in-memory bertahan lintas sesi dalam satu runtime; reset browser dapat mengembalikan dataset awal. Tidak mengklaim idempotensi lintas perangkat atau restart produksi.

**Test strategy:** unit test fungsi transisi/guard; integration test adapter dan UI; walkthrough end-to-end seluruh jalur; uji boundary input, error, retry, reset, double-click, stale response dan aksesibilitas. Catat expected/actual, pass/fail, bukti dan retest.

| Metrik | Cara ukur / target |
|---|---|
| Keberhasilan fungsi kritis | Target demo: semua AC-01–08 lulus; tidak ada bypass/duplikasi/data sesi bocor. |
| Durasi check-in | Ukur dari start hingga commit sukses; baseline dan target pilot belum ditetapkan. |
| Completion & assistance | Jumlah selesai mandiri dan meminta petugas dibanding seluruh sesi yang dimulai; belum ada target. |
| Kegagalan dokumen | Catat gagal cetak dan recovery terpisah dari check-in; target ditetapkan setelah pilot. |

## 10. Decision log, milestone dan approval gate

[DECISIONS.md](DECISIONS.md) memuat D-01 sampai D-39, riwayat pilihan dan pemilik tindak lanjut. Aturan demo mengikuti keputusan terbaru. Panduan SDLC v0.1 mencakup putaran 1–3. Persetujuan T04 dan sisa review dicatat di [TASKS.md](TASKS.md).

| Fase | Deliverable dan syarat lanjut |
|---|---|
| 0 — Discovery | Observasi proses loket dan konfirmasi keputusan; review scope oleh mentor. |
| 1 — PRD & System Design | Requirement, flow, edge cases, kriteria uji dan decision log disepakati untuk demo. |
| 2 — UI/UX | Review Stitch per layar, termasuk failure state, DESIGN.md dan handoff; setujui sebelum coding. |
| 3 — Frontend dummy | Implementasi bertahap, mock service, test matrix, demo dan perbaikan; tidak ada integrasi riil. |
| 4 — Integrasi (di luar MVP) | Mulai hanya setelah persetujuan, SOP, API/hardware resmi, staging dan review keamanan. |

**Definition of done MVP:** seluruh Must dan AC lulus dengan bukti; desain telah disetujui; masalah kritis ditutup dan diuji ulang; keputusan terbuka terdokumentasi; mentor meninjau demo. Hasil simulasi tidak berarti izin atau kesiapan produksi.

**Pengendalian perubahan:** perubahan scope atau business rule dicatat di decision log, dipetakan ke FR/AC, lalu disetujui sebelum agent mengubah kode. PRD ini tidak menggantikan SOP resmi; konflik dengan System Design atau desain visual harus dicatat dan diselesaikan sebelum implementasi.

