# Audit pemetaan foto EPBS

Dokumen ini mencatat pemetaan foto terkini setelah pembaruan konten sebelumnya. Berlaku sama untuk `id`, `en`, dan `zh-cn`; yang dilokalkan adalah alt text, bukan identitas foto atau proyek. Semua path sumber pada tabel relatif terhadap `public/images/projects/`, kecuali aset brand.

## Hasil audit dan perbaikan

- Seluruh `public/images` ditinjau: enam foto arsip proyek beserta varian responsifnya, 27 aset terbaru dalam `epbs_photos`, turunan WebP sebelumnya, serta logo, favicon, dan social preview.
- Enam foto client tambahan digunakan sesuai subjek; sumber client yang dipakai meningkat dari 5 menjadi 11 dari 27 aset terbaru. Total sumber foto proyek yang tampil pada halaman produksi meningkat dari 11 menjadi 17.
- Pengulangan foto pada HTML per halaman turun dari 12 menjadi 8 pemakaian tambahan per locale. Angka ini juga menghitung markup desktop/mobile pada satu showcase; angka tersebut bukan delapan foto ganda yang semuanya terlihat bersamaan.
- About kini tidak mengulang foto di antara hero, profil, detail, aktivitas lapangan, dan penutup. Pengantar homepage memakai foto teras, sehingga berbeda dari foto layanan properti.
- Foto fallback pada dua tonggak pendirian dihapus. Tanggal, tahun, judul, dan narasi riwayat tetap utuh; foto baru tidak diasumsikan sebagai dokumentasi peristiwa 2018. Foto riwayat hanya dirender jika tersedia pada entry yang bersangkutan.
- Galeri layanan industri menampilkan interior; fasad yang sudah menjadi hero tidak diulang lagi sebagai thumbnail galeri.
- Foto pada data proyek terverifikasi dan hasil render halaman detail proyek tetap sama. Tidak ada foto baru yang dipindahkan ke case study lain.
- Copy, fakta, CTA, dan terjemahan yang telah disetujui tidak diubah. Tidak membuat Git commit.

## Foto yang dipakai dan penempatannya

| File sumber | Subjek visual | Section / halaman | Turunan web |
| --- | --- | --- | --- |
| `epbs_photos/FTP00183.jpg` | Fasad pabrik dan halaman berpaving | Homepage H-04 industri; About hero; Expertise katalog industri; detail layanan industri hero | `client-factory-*` |
| `epbs_photos/IMG_0664.heic` | Kolom baja dan rangka atap saat konstruksi | Homepage H-06 pendekatan kerja | `client-construction-frame-*` |
| `epbs_photos/IMG_1322.HEIC` | Eksterior hunian dua lantai dengan balkon | Homepage H-04 properti; Expertise katalog properti; detail pengembangan properti hero | `client-residence-*` |
| `epbs_photos/IMG_1324.HEIC` | Teras beratap, meja kayu, dan taman | Homepage H-02 perkenalan; menggantikan pengulangan foto eksterior hunian | `client-residence-terrace-*` |
| `epbs_photos/IMG_1607.heic` | Halaman di antara bangunan industri | About penutup / tautan layanan | `client-factory-side-courtyard-*` |
| `epbs_photos/IMG_2376.heic` | Interior industri dengan lantai terbuka dan rangka atap | Galeri detail layanan konstruksi industri | `client-factory-interior-*` |
| `epbs_photos/IMG_2388.heic` | Detail struktur atap baja dan panel cahaya alami | Expertise hero; menggantikan foto interior yang sudah dipakai proyek Klaten | `client-roof-structure-*` |
| `epbs_photos/IMG_2420.heic` | Bangunan satu lantai, pohon, dan halaman berpaving | Contact C-01 hero; tidak dilabeli sebagai kantor EPBS atau properti yang ditawarkan | `client-building-courtyard-*` |
| `epbs_photos/IMG_2476.heic` | Detail fasad dan jendela bangunan industri dari samping | About profil perusahaan, gambar utama | `client-factory-facade-detail-*` |
| `epbs_photos/IMG_2481.HEIC` | Kanopi kaca dan rangka penyangga di pintu masuk | About profil perusahaan, gambar detail | `client-factory-canopy-*` |
| `epbs_photos/IMG_3935.jpg` | Petugas berhelm dan rompi keselamatan di lapangan | About aktivitas lapangan | `client-site-activity-*` |
| `industrial-aerial.jpg` | Aerial fasilitas industri dari profil | Homepage H-01 hero | `industrial-aerial-*` |
| `industrial-campus-aerial.jpg` | Aerial kawasan pabrik dari profil | Projects hero; juga preview UI dan referensi draft khusus development | `industrial-campus-aerial-*` |
| `factory-exterior.jpg` | Eksterior proyek pabrik Klaten yang sudah terverifikasi | Homepage H-05 Klaten; kartu Projects Klaten; detail Klaten hero dan galeri; navigasi proyek berikutnya menuju Klaten | `factory-exterior-*` |
| `factory-interior.jpg` | Interior proyek pabrik Klaten yang sudah terverifikasi | Galeri detail proyek Klaten; preview media khusus development tetap terpisah | `factory-interior-*` |
| `factory-entrance.jpg` | Dokumentasi proyek perluasan Jepara yang sudah terverifikasi | Homepage H-05 perluasan; kartu Projects perluasan; detail perluasan hero dan galeri; navigasi proyek berikutnya menuju perluasan | `factory-entrance-*` |
| `mayong-commercial.jpg` | Dokumentasi ruko Mayong yang sudah terverifikasi | Homepage H-04 komersial dan H-05 proyek komersial; Expertise komersial; detail layanan komersial hero dan galeri; kartu dan detail proyek komersial; navigasi menuju proyek komersial | `mayong-commercial-*` |

Turunan responsif adalah ukuran penyajian dari foto yang sama, bukan foto tambahan. Enam foto tambahan mempunyai masing-masing tiga varian WebP baru. Semua metadata dimensi, prioritas, varian, dan alt Indonesia/Inggris/Mandarin tersedia di `src/assets/manifest.ts`. Sumber asli tidak ditimpa, diubah, dipindahkan, atau dihapus.

Aset brand yang tetap digunakan: `public/images/brand/epbs-logo.svg` pada header; `social-preview.jpg` untuk metadata berbagi; favicon untuk identitas browser. Aset ini bukan bukti foto proyek baru.

## Foto yang belum dipakai dan alasannya

Seluruh file berikut tetap disimpan di `public/images/projects/epbs_photos`. Belum digunakan bukan berarti file harus dihapus.

| File | Alasan |
| --- | --- |
| `design_1.JPG` | Visual desain hunian; tidak ditampilkan sebagai bukti bangunan terbangun. Section desain khusus tidak diperlukan. |
| `design_2.jpg` | Visual desain dengan identitas EPBS; tidak dipakai sebagai foto kantor atau bangunan jadi tanpa verifikasi. |
| `design_3.jpg` | Sudut eksterior pabrik serupa dengan foto yang sudah dipilih. Tidak menambah konteks section dan tidak diperlukan untuk mengisi galeri. |
| `design_tanpa_judul.PNG` | Komposisi fasad yang sama dengan FTP00183.jpg. Dipilih satu sumber untuk menghindari duplikasi visual terselubung. |
| `IMG_0112.heic` | Tahap pengerjaan bangunan hunian. Tidak ada section atau riwayat proyek hunian terverifikasi yang memerlukan foto ini; tidak dipaksakan ke timeline 2018. |
| `IMG_1365.jpg` | Visual desain hunian dengan elemen presentasi arsitektur; tidak dipakai sebagai dokumentasi hasil konstruksi. |
| `IMG_1606.heic` | Eksterior pabrik dengan mobil cukup dominan. Sudut fasad dan halaman yang dipilih lebih jelas untuk konteks section. |
| `IMG_1614.heic` | Halaman dan fasad pabrik dengan bayangan kuat di depan; foto IMG_1607 dipilih untuk konteks halaman industri. |
| `IMG_1880.heic` | Sudut eksterior pabrik; sudah diwakili foto fasad dan halaman yang dipilih. Identitas proyek belum ditautkan ke case study tertentu. |
| `IMG_1881.heic` | Sudut samping dan bangunan kecil di area industri; belum ada konteks section yang memerlukan tambahan sudut ini. |
| `IMG_1885.heic` | Interior industri dengan subjek serupa IMG_2376. Dipilih IMG_2376 untuk ruang interior dan IMG_2388 untuk detail struktur atap. |
| `IMG_1888.heic` | Koridor antarfasilitas dengan kendaraan di tepi foto; sudut halaman yang dipilih lebih terbuka dan tidak mengulang subjek. |
| `IMG_2373.jpg` | Interior dengan deretan mobil. Kurang tepat untuk menegaskan konteks ruang produksi dibanding foto interior tanpa kendaraan. |
| `IMG_2477.HEIC` | Sudut fasad dan jendela sangat dekat dengan IMG_2476. Dipilih satu agar tidak mengulang komposisi yang sama. |
| `IMG_2484.heic` | Sudut eksterior industri lain; cakupan eksterior sudah cukup. Tidak dipasang ke proyek tertentu tanpa pencocokan identitas. |
| `IMG_9987.jpg` | Pekerjaan bangunan hunian yang belum selesai. Hubungan dengan proyek dan urutan pembangunan belum terverifikasi; tidak digunakan untuk kronologi atau hasil proyek. |

## Foto yang tetap dipakai berulang

| Foto / kelompok | Lokasi pengulangan | Alasan dipertahankan |
| --- | --- | --- |
| `FTP00183.jpg` | Homepage industri, About hero, katalog Expertise, dan detail layanan industri | Identitas visual kemampuan industri tetap konsisten saat menelusuri layanan. Foto landscape ini juga sesuai untuk hero lebar About. Pengulangan di dua section About sudah dihapus. |
| `IMG_1322.HEIC` | Homepage properti, katalog Expertise, detail layanan properti | Cover layanan yang sama tetap mudah dikenali di navigasi antarpages. Pengulangan pada pengantar homepage sudah diganti IMG_1324. |
| `mayong-commercial.jpg` | Layanan komersial, ringkasan proyek, kartu proyek, detail, galeri, dan navigasi ke proyek komersial | Satu-satunya foto ruko Mayong yang sudah terverifikasi. Mengganti dengan fasad pabrik atau hunian lain akan menyesatkan atribusi proyek. Pemakaian di Contact dan riwayat About sudah dihapus. |
| `factory-exterior.jpg`, `factory-entrance.jpg` | Ringkasan homepage, kartu Projects, hero detail, thumbnail galeri, dan tautan proyek berikutnya | Setiap foto tetap menunjuk proyeknya sendiri. Thumbnail galeri memungkinkan pembesaran lewat lightbox, sedangkan cover membantu pengenalan proyek. Bukan foto isi proyek lain. |
| Cover industri, komersial, dan properti pada Expertise | Markup showcase desktop dan daftar mobile dalam section yang sama | Komponen menyediakan dua presentasi responsif dari item yang sama. Tidak mengganti salah satunya dengan proyek lain; perilaku interaksi dan aksesibilitas dipertahankan. |
| Seluruh pemetaan foto pada tiga locale | Halaman setara ID, EN, dan Mandarin | Identitas proyek dan posisi foto konsisten ketika pengunjung berganti bahasa. Alt text mengikuti bahasa halaman. |
| Logo dan social preview | Header seluruh halaman dan metadata berbagi | Identitas merek konsisten; bukan repetisi ilustrasi antarseksi konten. |

Komponen preview desain dan galeri referensi draft tetap hanya untuk development. Pengulangan di preview tidak dihitung sebagai penggunaan publik dan tidak menambah bukti proyek yang terverifikasi.

## Validasi

- `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, dan `pnpm build`: lulus.
- Pemeriksaan hash: seluruh 66 file gambar yang sudah ada sebelum audit identik byte demi byte, termasuk semua 27 file asli terbaru. Enam file sumber konten yang memuat fakta/copy disetujui juga identik: company, home, projects, dan tiga kamus i18n.
- Seluruh 19 entri gambar manifest memiliki alt tiga bahasa. Dimensi sumber dan seluruh varian responsif cocok dengan file aktual.
- Pada plain static HTTP host: 34 halaman produksi, 114 resource terkait, dan delapan kasus 404 lulus. Mencakup setiap locale, halaman, proyek, serta layanan; tautan pergantian bahasa, preload hero yang cocok, dimensi/alt, lazy loading, pembatasan draft, dan tidak adanya preview development pada produksi.
- Pemilihan media pada semua halaman setara di tiga locale identik. Hasil render media pada seluruh detail proyek identik dengan baseline sebelum audit.
- Pemeriksaan visual desktop/mobile dalam browser belum dapat diverifikasi karena pembatasan proses browser pada sandbox Windows. Seleksi subjek dan foto WebP diperiksa secara visual melalui contact sheet dan gambar lokal; hasil browser tidak diklaim lulus.
