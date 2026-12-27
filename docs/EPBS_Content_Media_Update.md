# Pembaruan konten dan media EPBS

## Dasar konten

- Profil perusahaan: `docs/company-profile/PT. EPBS Company Profile Versi IDN.pdf` (51 halaman), terutama halaman 1–3, 36–37, 40, 42, dan 49–51. Identitas sumber: Construction & Developer. Tahun pendirian, basis perusahaan, serta pekerjaan industri dan komersial tetap dipertahankan.
- Proposal: `docs/EPBS_Proposal_UI_UX_Trilingual_v1.docx`, termasuk struktur halaman, lokalisasi, arahan media, larangan mencampur foto proyek, dan batas informasi properti.
- Arahan client terbaru menjadi dasar perluasan pesan property development serta pertanyaan sewa/beli. Tidak ada properti yang dinyatakan tersedia atau ditawarkan.

## Copy dan section yang diperbarui

- Homepage: H-01 hero, H-02 perkenalan, H-04 bidang usaha, dan H-08 Contact. CTA lihat proyek dan hubungi EPBS tetap tersedia.
- H-04 menampilkan konstruksi industri, konstruksi komersial, dan pengembangan properti melalui model layanan yang sudah ada. Halaman `/[lang]/expertise/property-development/` dibuat oleh generator parameter yang sama; tanpa lingkup, spesifikasi, atau proyek development yang belum dikonfirmasi.
- About: pengantar, gambaran perusahaan, dan teks aktivitas lapangan. Riwayat pendirian dan fakta proyek dipertahankan.
- Expertise: judul, pengantar, dan label bidang usaha. Halaman Contact, CTA bersama pada halaman layanan/proyek, footer, identitas bidang perusahaan, serta metadata terkait mencakup pesan yang lebih luas.
- Nama legal, slug proyek, kontak, alamat kantor, dan fakta proyek yang telah ada tidak diubah. Alamat kantor yang telah ada bukan alamat penawaran properti.

### Hero dan Contact dalam tiga bahasa

**id**

Hero: Konstruksi & Pengembangan Properti.

EPBS bergerak di bidang konstruksi dan pengembangan properti, dengan pengalaman pembangunan pabrik, perluasan fasilitas industri, dan rumah toko.

Contact: Bicarakan kebutuhan konstruksi dan properti Anda.

Hubungi EPBS untuk kebutuhan jasa konstruksi, kerja sama pengembangan properti, atau pertanyaan mengenai peluang sewa dan pembelian properti.

Tombol: Jelajahi Proyek / Hubungi EPBS

**en**

Hero: Construction & Property Development.

EPBS works in construction and property development, with experience in factory construction, industrial facility expansion, and commercial shophouses.

Contact: Talk to us about construction and property.

Contact EPBS for construction services, property development partnerships, or enquiries about opportunities to rent or buy property.

Tombol: Explore Projects / Contact EPBS

**zh-cn**

Hero: 建筑工程与房地产开发。

EPBS 从事建筑工程与房地产开发，拥有工厂建设、工业设施扩建及商业店屋建设经验。

Contact: 与我们洽谈建筑及物业需求。

欢迎联系 EPBS，洽谈建筑施工服务、房地产开发合作，或咨询物业租赁与购买机会。

Tombol: 探索项目 / 联系 EPBS

## Pemetaan foto yang digunakan

Semua file asli dipertahankan. Lima foto terbaru dipakai melalui 14 turunan WebP, tanpa EXIF, dengan dimensi, varian responsif, alt tiga bahasa, serta lazy loading di luar hero halaman terkait. Foto terbaru tidak dipasangkan dengan nama/lokasi proyek yang belum dapat dicocokkan.

| Section | File sumber | Isi visual / penempatan |
| --- | --- | --- |
| Homepage H-01; About hero | `industrial-aerial.jpg` | Aerial fasilitas industri dari profil; dipertahankan. |
| Homepage H-02 dan H-04 pengembangan properti; Expertise dan detail pengembangan properti | `epbs_photos/IMG_1322.HEIC` | Foto eksterior hunian dua lantai dengan balkon; turunan `client-residence-*`. Tidak diberi nama proyek atau status penawaran. |
| Homepage H-04 industri; Expertise dan galeri layanan industri; About profil dan penutup | `epbs_photos/FTP00183.jpg` | Fasad pabrik dan halaman berpaving; turunan `client-factory-*`. |
| Galeri layanan konstruksi industri | `epbs_photos/IMG_2376.heic` | Interior industri, rangka atap, dan lantai terbuka; turunan `client-factory-interior-*`. Galeri kemampuan umum, bukan satu case study bernama. |
| Homepage H-04 komersial; Expertise komersial; Contact hero; detail komersial; detail pendukung About | `mayong-commercial.jpg` | Foto ruko Mayong dari profil halaman 42; dipertahankan agar hubungan dengan proyek tetap akurat. |
| Homepage H-06 pendekatan kerja | `epbs_photos/IMG_0664.heic` | Kolom baja dan rangka atap pada tahap konstruksi; turunan `client-construction-frame-*`. |
| About aktivitas lapangan | `epbs_photos/IMG_3935.jpg` | Petugas berhelm dan rompi keselamatan; turunan `client-site-activity-*`. |
| Homepage H-05 dan halaman proyek pabrik Klaten | `factory-exterior.jpg`, `factory-interior.jpg` | Dokumentasi proyek yang sudah digunakan; dipertahankan. |
| Homepage H-05 dan halaman proyek perluasan Jepara | `factory-entrance.jpg` | Dokumentasi proyek yang sudah digunakan; dipertahankan. |
| Homepage H-05 dan halaman proyek komersial | `mayong-commercial.jpg` | Dokumentasi proyek yang sudah digunakan; dipertahankan. |
| Hero daftar proyek | `industrial-campus-aerial.jpg` | Aerial dari profil; dipertahankan. |
| Hero Expertise; gambar pendukung riwayat About | `factory-interior.jpg`, `mayong-commercial.jpg` | Dokumentasi profil yang sudah digunakan; dipertahankan. |

### Inventaris 27 aset terbaru yang ditinjau

| File | Hasil tinjauan visual |
| --- | --- |
| `design_1.JPG`, `design_2.jpg`, `IMG_1365.jpg` | Visual desain hunian/bangunan; tidak dipakai sebagai bukti hasil terbangun. |
| `design_3.jpg` | Tampak bangunan industri; tidak dipilih, karena foto sumber pabrik tersedia. |
| `design_tanpa_judul.PNG`, `FTP00183.jpg` | Komposisi fasad pabrik yang serupa; dipilih `FTP00183.jpg`, tanpa menimpa sumber lain. |
| `IMG_0112.heic`, `IMG_9987.jpg` | Pekerjaan hunian/bangunan pada tahap konstruksi. Disimpan, tidak dipublikasikan pada case study tertentu. |
| `IMG_0664.heic` | Struktur baja pada tahap konstruksi; digunakan pada pendekatan kerja. |
| `IMG_1322.HEIC`, `IMG_1324.HEIC` | Eksterior hunian dan teras; dipilih eksterior `IMG_1322.HEIC`. |
| `IMG_1606.heic`, `IMG_1607.heic`, `IMG_1614.heic`, `IMG_1880.heic`, `IMG_1881.heic`, `IMG_1888.heic`, `IMG_2420.heic`, `IMG_2476.heic`, `IMG_2477.HEIC`, `IMG_2481.HEIC`, `IMG_2484.heic` | Fasad, halaman, kanopi, dan detail bangunan industri; disimpan sebagai alternatif, belum diberi identitas proyek. |
| `IMG_1885.heic`, `IMG_2373.jpg`, `IMG_2376.heic`, `IMG_2388.heic` | Interior dan struktur atap industri; dipilih `IMG_2376.heic`. |
| `IMG_3935.jpg` | Aktivitas petugas di lapangan; digunakan pada About. |

## Informasi properti yang masih perlu dikonfirmasi client

- Identitas dan hubungan tiap foto hunian/bangunan dengan proyek development EPBS, termasuk peran EPBS dan penamaan yang boleh dipublikasikan.
- Proyek development dan jenis kerja sama yang aktif, lingkup layanan, serta PIC yang menangani pertanyaan.
- Apakah ada properti untuk disewa atau dibeli; unit yang dimaksud dan status ketersediaannya. Website saat ini hanya mengundang pertanyaan umum.
- Harga, lokasi/alamat detail, luas, spesifikasi, legalitas, syarat transaksi/sewa, dan informasi penawaran lain sebelum ada publikasi spesifik.

## Validasi

- `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, dan `pnpm build`: lulus.
- Build awal terhambat konfigurasi font Google yang sudah ada. Konfigurasi disesuaikan dengan aturan proyek: stack Latin sistem terpusat, font Mandarin lokal tetap tanpa preload global, tanpa ketergantungan layanan font saat build. Tidak ada dependency baru.
- Ekspor `out/` pada Python HTTP static host: 34 halaman, 96 resource terkait, delapan kasus 404 lulus; mencakup seluruh locale/halaman/proyek/layanan, pergantian bahasa pada halaman yang sama, alt dan dimensi foto, lazy loading, preload yang cocok, serta pembatasan draft dan preview development.
- Pemeriksaan browser mobile/desktop terhambat sandbox Windows: Chrome/Edge mengalami penolakan proses IPC (Access is denied) dan koneksi DevTools terputus; hasil browser tidak diklaim lulus.
- Tidak membuat Git commit.
