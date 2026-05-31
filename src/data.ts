/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  StrukturOrganisasi,
  ProgramDiklat,
  KalenderKegiatan,
  BeritaKegiatan,
  MateriAjar,
  AlumniLulusan,
  DownloadFile
} from './types';

// 1. Profil Pusdiklatcab Info
export const PROFIL_INFO = {
  sejarah: `Pusat Pendidikan dan Pelatihan Cabang (Pusdiklatcab) Bima Paramantiri merupakan unit pelaksana pendidikan dan pelatihan kepramukaan tingkat cabang di bawah naungan Kwartir Cabang Bima. 

Organisasi ini didirikan sejalan dengan kebutuhan peningkatan kuantitas dan kualitas Pembina Pramuka di wilayah Bima yang terus berkembang. Pusdiklatcab berfungsi mengelola pelaksanaan diklat serta meningkatkan mutu kualifikasi Pembina Mahir, Pelatih Pembina, dan Pamong SAKA. Dengan gedung sekretariat yang berpusat di wilayah Kwartir Cabang Bima, Pusdiklatcab Bima Paramantiri telah melahirkan pembina Pramuka yang berdedikasi tinggi, kreatif, inovatif, dan berkarakter mulia sesuai nilai-nilai Satya dan Darma Pramuka.`,
  
  visi: "Terwujudnya Pusdiklatcab Bima Paramantiri Kwartir Cabang Bima sebagai Pusat Pendidikan dan Pelatihan yang Unggul, Berkarakter, dan Berkualitas guna Menciptakan Pembina/Pelatih yang Andal, Responsif, dan Profesional pada tahun 2029.",
  
  misi: [
    "Menyelenggarakan kursus kepramukaan secara terencana, berkesinambungan, dan berkualitas sesuai standardisasi kurikulum Kwarnas.",
    "Meningkatkan kualitas keilmuan, keterampilan kepanduan, serta kemahiran metodis para Pelatih Pembina Pramuka secara berkala.",
    "Modernisasi sarana, prasarana, sistem informasi manajemen, serta media pembelajaran berbasis teknologi digital.",
    "Memperkuat koordinasi lintas sektor, kerja sama antar-kwarcab, serta penguatan pengabdian masyarakat guna mengaplikasikan ilmu kepramukaan.",
    "Mengembangkan modul diklat yang interaktif, menantang, edukatif, dan sesuai tuntutan perkembangan zaman (Gen-Z)."
  ],
  
  dasarHukum: [
    "Undang-Undang RI Nomor 12 Tahun 2010 tentang Gerakan Pramuka.",
    "Anggaran Dasar (AD) dan Anggaran Rumah Tangga (ART) Gerakan Pramuka hasil Musyawarah Nasional.",
    "Keputusan Kwartir Nasional Gerakan Pramuka Nomor 179 Tahun 2008 tentang Petunjuk Penyelenggaraan Pusat Pendidikan dan Pelatihan Gerakan Pramuka.",
    "Keputusan Kwartir Nasional Gerakan Pramuka Nomor 047 Tahun 2018 tentang Pedoman Anggota Dewasa Gerakan Pramuka.",
    "Keputusan Kwartir Cabang Bima tentang Penetapan Pengurus Pusdiklatcab Bima Paramantiri Kwarcab Bima Masa Bakti 2024 - 2029."
  ]
};

// 2. Data Pengurus
export const DATA_PENGURUS: StrukturOrganisasi[] = [
  {
    jabatan: "Koordinator Tim Pelatih Siaga",
    nama: "",
    npa: "13.15.0003.0011",
    pangkat: "Pelatih Pembina Pramuka Lanjutan (KPL)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Koordinator Tim Pelatih Penggalang",
    nama: "",
    npa: "13.15.0003.0012",
    pangkat: "Pelatih Pembina Pramuka Lanjutan (KPL)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Koordinator Tim Pelatih Penegak/Pandega",
    nama: "",
    npa: "13.15.0003.0013",
    pangkat: "Pelatih Pembina Pramuka Lanjutan (KPL)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Andalan Diklat Kesakaan (SAKA)",
    nama: "",
    npa: "13.15.0003.0014",
    pangkat: "Pelatih Pembina Pramuka Dasar (KPD)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Pelatih Fungsional Pasukan Malam Bima",
    nama: "",
    npa: "13.15.0003.0015",
    pangkat: "Pelatih Pembina Pramuka Dasar (KPD)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Pelatih KPL",
    nama: "Arief Rachman",
    npa: "23.06.00.210574.0001",
    pangkat: "Pelatih Pembina Pramuka Lanjutan (KPL)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Pelatih KPL",
    nama: "Abdullah Zain, SE",
    npa: "23.06.00.120162.0001",
    pangkat: "Pelatih Pembina Pramuka Lanjutan (KPL)",
    subBidang: "Tim Pelatih"
  },
  {
    jabatan: "Pelatih KPL",
    nama: "Ady Pradana",
    npa: "23.06.00.200587.0001",
    pangkat: "Pelatih Pembina Pramuka Lanjutan (KPL)",
    subBidang: "Tim Pelatih"
  }
];

// 3. Program Pendidikan & Pelatihan (Kursus-kursus)
export const PROGRAM_DIKLAT: ProgramDiklat[] = [
  {
    id: "KMD",
    kode: "KMD",
    nama: "Kursus Mahir Dasar (KMD)",
    deskripsi: "Kursus dasar wajib bagi anggota dewasa yang ingin mengabdikan diri menjadi Pembina Pramuka di Gugusdepan. Kursus ini memberikan bekal pengetahuan fundamental kepramukaan, metode interaksi ramah anak, pola kepemimpinan regu, serta penyusunan Rencana Membina (RM).",
    syarat: [
      "Anggota dewasa minimal berusia 21 tahun atau sudah menikah.",
      "Minimal berpendidikan lulusan SMA/Sederajat.",
      "Mendapat surat mandat/rekomendasi tertulis dari Ketua Mabigus atau Kwarran.",
      "Mengumpulkan fotokopi SKU/KTA Pramuka (jika ada).",
      "Sanggup mengikuti seluruh sesi tatap muka dan perkemahan mandiri (Narakarya I)."
    ],
    durasi: "70 Jam Pelajaran (JPL) - setara 6 hari penuh (Pola Segmen / Menetap)",
    materiPokok: [
      "Sejarah Gerakan Pramuka Dunia & Indonesia",
      "Undang-Undang Gerakan Pramuka Nomor 12 Tahun 2010",
      "Prinsip Dasar Kepramukaan (PDK) & Metode Kepramukaan (MK)",
      "Kiasan Dasar, Lambang, Pancasila, dan Kode Kehormatan Pramuka",
      "Postur Pembina Pramuka yang Ideal",
      "Praktik Menyusun Program Latihan & Rencana Membina (RM)",
      "Metode Membina Satuan Siaga, Penggalang, Penegak, dan Pandega",
      "Penyelenggaraan Perkemahan (Campcraft), Api Unggun, dan Penjelajahan"
    ],
    fasilitas: [
      "Tanda Lulus Kursus (Ijazah KMD Resmi Kwarcab/Kwarda)",
      "Syal / scarf khusus diklat",
      "Modul cetak Panduan KMD",
      "Konsumsi penuh selama kursus (makan & snack)",
      "Gelar Narakarya I pendampingan pasca-kursus"
    ]
  },
  {
    id: "KML",
    kode: "KML",
    nama: "Kursus Mahir Lanjutan (KML)",
    deskripsi: "Tahap lanjutan bagi Pembina Pramuka yang telah menyelesaikan masa Narakarya I setelah lulus KMD. KML bertujuan memantapkan pembina yang terspesialisasi dalam salah satu golongan satuan (Siaga, Penggalang, Penegak, atau Pandega) untuk mengelola Gugusdepan secara kredibel dan variatif.",
    syarat: [
      "Telah memiliki Ijazah KMD dengan masa jeda minimal 6 bulan.",
      "Telah menyelesaikan masa pengembangan Narakarya I dibuktikan dengan Surat Keterangan dari Kwarran.",
      "Aktif membina satuan Pramuka di Gugusdepan asal secara kontinu.",
      "Mendapatkan Surat Rekomendasi Mandat dari Kwartir Ranting resmi.",
      "Melampirkan rencana tindak lanjut pengembangan diri pasca-KML."
    ],
    durasi: "90 Jam Pelajaran (JPL) - 6 hari intensif (Praktik Lapangan Khusus)",
    materiPokok: [
      "Studi Karakteristik Anggota Muda sesuai Golongan (S, G, T, D)",
      "Penerapan Ragam Keterampilan Kepramukaan (Scouting Skills) Tingkat Mahir",
      "Dinamika Kelompok, Hubungan Masyarakat (Humas) & Tata Administrasi Gudep",
      "Teknik Konseling dan Upacara Terbuka/Tertutup Satuan",
      "Praktik Nyata membina satuan adik didik (Micro-teaching khusus)",
      "Manajemen Forum Pengurus, Survival, Navigasi Darat, & Pemetaan Menengah",
      "Pendalaman Kode Etik Orang Dewasa (Pita Pelatih / Pembina Mahir)"
    ],
    fasilitas: [
      "Ijazah KML Spesifikasi Golongan (Siaga/Penggalang/Penegak/Pandega)",
      "Konsumsi premium dan akomodasi tenda diklat",
      "Buku Saku Pembina Mahir & ATK lengkap",
      "Peluang mendapatkan Selendang Mahir (Pins) dari Kwartir Cabang",
      "Skema Narakarya II pendampingan Gelar Mahir"
    ]
  },
  {
    id: "KPD",
    kode: "KPD",
    nama: "Kursus Pelatih Pembina Pramuka Dasar (KPD)",
    deskripsi: "Kursus bergengsi tingkat daerah untuk mencetak asisten Pelatih Pembina Pramuka. Fokus utama KPD adalah membekali pembina mahir dengan keterampilan andalan di bidang andragogi (pendidikan orang dewasa), penulisan modul ajar, teknik presentasi visual inovatif, serta manajemen kursus kepramukaan.",
    syarat: [
      "Telah dikukuhkan sebagai Pembina Mahir Lanjutan (KML) dengan dibuktikan Pita Mahir/Selendang Mahir.",
      "Telah menyelesaikan masa pengembangan Narakarya Lanjutan II (Sertifikat Narakarya II).",
      "Mendapat rekomendasi khusus dari Ketua Kwartir Cabang Bima.",
      "Menyusun karya tulis ilmiah / makalah Kepramukaan orisinal bertema pembinaan orang dewasa.",
      "Sehat jasmani rohani serta berusia minimal 25 tahun."
    ],
    durasi: "80 Jam Pelajaran (JPL) - Perkemahan Diklat Tingkat Kwarda Jawa Timur",
    materiPokok: [
      "Filsafat Pendidikan Kepramukaan & Andragogi Lanjutan",
      "Metodologi Pelatihan, Siklus Pelatihan (Training Cycle), Analisis Kebutuhan",
      "Keterampilan Komunikasi Efektif, Public Speaking, dan Moderasi KMD/KML",
      "Perpaduan Teknologi Digital dalam Pengajaran Scout-craft",
      "Evaluasi & Pengukuran Hasil Pelatihan Pembina",
      "Penyusunan Rencana Mengajar (RP) & Lembar Evaluasi Praktik"
    ],
    fasilitas: [
      "Ijazah KPD Kwarda Jawa Timur & Brevet Pelatih Dasar (Pita Biru)",
      "Atribut pelatih dasar dan badge eksklusif",
      "Buku Modul dan Kurikulum Diklat Pembina Indonesia",
      "Hak Istimewa menjadi Staf Pelatih atau asisten pelatih pendamping di KMD Kwarcab"
    ]
  },
  {
    id: "KPL",
    kode: "KPL",
    nama: "Kursus Pelatih Pembina Pramuka Lanjutan (KPL)",
    deskripsi: "Merupakan jenjang pendidikan kedewasaan kepramukaan kasta tertinggi yang diselenggarakan oleh Kwartir Nasional / Daerah. KPL mencetak ahli andragogi handal yang mampu bertindak sebagai Direktur Kursus (Leader of Training), penentu kurikulum cabang, serta evaluator strategis kebijakan pendidikan nasional.",
    syarat: [
      "Memiliki Ijazah KPD resmi.",
      "Telah menyelesaikan masa pengembangan Naratama Dasar (Pita Biru Naratama) minimal 12 bulan.",
      "Direkomendasikan secara kolektif oleh Kwartir Cabang dan Kwartir Daerah.",
      "Menikahi keilmuan pelatih dasar dengan produktivitas membimbing minimal 3 kali sebagai asisten pelatih KMD/KML.",
      "Menyusun esai rancangan reformasi sistem kurikulum diklat Pramuka kontemporer."
    ],
    durasi: "90 Jam Pelajaran (JPL) - Intensif Tingkat Nasional",
    materiPokok: [
      "Kebijakan Pengembangan Anggota Dewasa Global (World Adult Resources Policy)",
      "Desain Pembelajaran Komparatif & Perancangan Kurikulum Kursus Baru",
      "Kepemimpinan Strategis (Strategic Scouting Leadership) & Manajemen Kelompok Tingkat Tinggi",
      "Teknik Mediasi, Audit Kebijakan Diklat, serta Standarisasi Pusdiklat",
      "Praktik Mandiri memimpin simulasi Sidang Pleno / Pengadilan Kode Kehormatan"
    ],
    fasilitas: [
      "Ijazah KPL Nasional, Pita Kuning Pelatih Lanjutan, dan Selendang Pelatih Nasional",
      "Buku babon Kurikulum Pelatih Kepramukaan Internasional",
      "Undangan resmi seminar / rapat kerja pelatih nasional",
      "Pendampingan Naratama Lanjutan"
    ]
  },
  {
    id: "ORIENTASI",
    kode: "ORIENTASI",
    nama: "Orientasi Pembina Pramuka",
    deskripsi: "Program pemaparan singkat berdurasi 1-2 hari bagi kepala sekolah (Majelis Pembimbing Gugusdepan / Kamabigus), pamong praja, instansi mitra, maupun bapak/ibu guru umum untuk menyelaraskan persepsi dinamika kepanduan modern agar mampu memfasilitasi kegiatan gudep dengan optimal.",
    syarat: [
      "Merupakan Kamabigus baru, pengurus Kwarran, atau guru/tenaga pendidik umum di Bima.",
      "Mendapat undangan resmi dari Kwartir Cabang Bima / Dinas Pendidikan.",
      "Sanggup mengikuti kegiatan dari pembukaan hingga penutupan."
    ],
    durasi: "16-24 Jam Pelajaran (1-2 hari pertemuan)",
    materiPokok: [
      "Kedudukan Kamabigus & Sinergi Administrasi Gugusdepan",
      "Orientasi Struktur Gerakan Pramuka tingkat Ranting hingga Nasional",
      "Alokasi Dana BOS / Bantuan Operasional Sekolah untuk Kepramukaan",
      "Garis besar kurikulum SKU dan SKK Pramuka terbaru"
    ],
    fasilitas: [
      "Sertifikat Orientasi Pembina Pramuka Kwarcab Bima",
      "Buku panduan saku bagi Kamabigus",
      "Konsumsi dan kit ATK"
    ]
  },
  {
    id: "SAKA",
    kode: "SAKA",
    nama: "Diklat SAKA (Satuan Karya Pramuka)",
    deskripsi: "Kursus dan pembekalan khusus untuk Pramuka Penegak/Pandega serta para pamong di bidang kesakaan. Meliputi 11 SAKA utama seperti Saka Bahari, Saka Bakti Husada, Saka Bhayangkara, Saka Dirgantara, Saka Kencana, Saka Tarunabumi, Saka Wanabakti, Saka Wira Kartika, Saka Kalpataru, Saka Widya Bakti Badra, dan Saka Pariwisata.",
    syarat: [
      "Pramuka Penegak Bantara/Laksana atau Pramuka Pandega.",
      "Tergabung sebagai anggota aktif pangkalan SAKA di wilayah Kwarcab Bima.",
      "Mendapatkan Surat Izin Orang Tua dan Surat Rekomendasi Pamong SAKA."
    ],
    durasi: "Setara 32 Jam Pelajaran (biasanya akhir pekan / Perkemahan Sabtu-Minggu)",
    materiPokok: [
      "Pengenalan Krida-krida SAKA spesifik (e.g. Krida Lalulintas, Krida Bina Gizi, dsb)",
      "Koordinasi bersama Instansi Pendukung (Polri, TNI, Dinkes, Dishub, Perhutani)",
      "Penerapan Syarat Kecakapan Khusus (SKK) Kejuruan SAKA",
      "Praktik Navigasi, Pertolongan Pertama Gawat Darurat (PPGD), atau SAR Air"
    ],
    fasilitas: [
      "Tanda Kecakap-Sertifikat dan Lencana SAKA",
      "Pengesahan Buku Syarat Kecakapan Khusus SAKA Bima",
      "Akses materi dan keahlian spesialisasi teknis lapangan"
    ]
  }
];

// 4. Kalender Kegiatan (Schedules)
export const KALENDER_KEGIATAN: KalenderKegiatan[] = [
  {
    id: "EVT-001",
    judul: "Kursus Mahir Dasar (KMD) Mandiri Golongan Penggalang 2026",
    kategori: "Kursus",
    tanggalMulai: "2026-06-19",
    tanggalSelesai: "2026-06-25",
    tempat: "Aula Kantor Camat Lambu",
    kuota: 40,
    terdaftar: 0,
    status: "Akan Datang",
    pendaftaranId: "KMD"
  }
];

// 5. Berita & Dokumentasi
export const BERITA_KEGIATAN: BeritaKegiatan[] = [
  {
    id: "NEWS-001",
    judul: "Sukses Gelar KMD Angkatan LXI, Pusdiklatcab Bima Paramantiri Lahirkan 45 Pembina Siaga Baru",
    ringkasan: "Kegiatan yang ditutup secara khidmat oleh Kepala Pusdiklatcab Kak Dr. H. Mustain Baladan, M.Pd ini berjalan lancar di Buper Suko selama enam hari penuh.",
    konten: `Bima - Pusat Pendidikan dan Pelatihan Cabang (Pusdiklatcab) Bima Paramantiri Kwartir Cabang Bima sukses melaksanakan Kursus Mahir Dasar (KMD) Angkatan LXI (61) bagi Pembina Pramuka Golongan Siaga. Kegiatan ini berpusat di Bumi Perkemahan Suko, Bima Jawa Timur.

Kursus yang terlaksana dari tanggal 12 hingga 17 Mei 2026 tersebut diikuti oleh 45 peserta utusan Gugusdepan pangkalan SD/MI Se-Kabupaten Bima. Selama enam hari berturut-turut, para calon Pembina digembaleng pengetahuan kepramukaan baik teori, dinamika kelompok, maupun praktik lapangan dalam mendirikan kemah mandiri, api unggun, dan teknik memimpin ragam materi kepramukaan yang inovatif.

Kepala Pusdiklatcab Bima Paramantiri, Kak Mustain Baladan dalam pidato penutupannya menyampaikan rasa bangga yang luar biasa kepada seluruh peserta yang gigih bertahan di medan diklat tanpa mengeluh. "Kalian adalah ujung tombak karakter generasi emas di Bima. Bawa pulang kegembiraan metode kepanduan ini ke adik-adik di pangkalan kalian, sampaikan cinta kasih sejati sesuai Dasa Darma Pramuka," pesan Kak Mustain tegas. Para lulusan ini selanjutnya wajib menempuh program magang Narakarya I di Kwarran masing-masing untuk proses pengukuhan Pita Mahir.`,
    tanggal: "2026-05-18",
    kategori: "Diklat",
    gambar: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    penulis: "Humas Pusdiklatcab Bima"
  },
  {
    id: "NEWS-002",
    judul: "Kerja Sama Kwarcab & Dinkes: Diklat Krida Saka Bakti Husada Cetak Pramuka Peduli Gizi",
    ringkasan: "Sebanyak 70 Pramuka Penegak dibekali keterampilan Krida Bina Gizi dan Krida Penanggulangan Penyakit Menular guna agen perubahan hidup sehat.",
    konten: `Bima - Guna mendukung program penanggulangan Stunting daerah, Pusdiklatcab Bima Paramantiri bekerja sama dengan Dinas Kesehatan (Dinkes) Kabupaten Bima menyelenggarakan Pendidikan dan Pelatihan Khusus Satuan Karya (SAKA) Bakti Husada tingkat Cabang.

Acara yang dipusatkan di Pendopo Dinas Kesehatan Bima ini diisi oleh tim dokter, nutrisionis puskesmas, serta para pelatih fungsional kejuruan SAKA. Peserta diajarkan teknik penyuluhan gizi seimbang piring makan sehat, deteksi dini penyebaran virus demam berdarah di lingkungan sekolah, serta pemetaan kader juru pemantau jentik (Jumantik) mandiri.

Pamong Saka Bakti Husada Bima, Kak Wahyu Triyanto menyebutkan bahwa sinergi ini melahirkan lulusan berstatus Duta Gizi Pramuka Bima. Mereka berkomitmen menyebarkan pamflet edukatif digital dan mendampingi posyandu remaja di berbagai kelurahan Bima. Laporan pelaksanaan diklat ini telah resmi diserahkan ke tingkat pimpinan kwartir cabang.`,
    tanggal: "2026-04-29",
    kategori: "Diklat",
    gambar: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    penulis: "Kak Ahmad Rosyad"
  },
  {
    id: "NEWS-003",
    judul: "Kontingen Pelatih Bima Raih Prestasi Gemilang di Festival Andragogi Kwarda Jatim 2026",

    ringkasan: "Tim Pelatih Pusdiklatcab Bima Paramantiri menyabet predikat Juara 1 Desain Pembelajaran Digital Terkreatif tingkat Kwartir Daerah Jawa Timur.",
    konten: `Surabaya - Kabar gembira kembali menyelimuti jajaran Gerakan Pramuka Kwartir Cabang Bima. Delegasi Pelatih Pusdiklatcab Bima Paramantiri berhasil menyabet Penghargaan Terbaik Pertama pada Festival Andragogi & Gelar Karya Media Pembelajaran Pelatih Se-Jawa Timur tahun 2026 yang dilaksanakan di Kwarda Jawa Timur, Karah Agung, Surabaya.

Tim yang diawaki oleh Kak Dra. Hj. Endang Setyowati dkk membawakan inovasi media pembelajaran bertajuk 'Scouting Virtual Reality Game & Smart Board SKU'. Media interaktif ini dirancang khusus untuk memotong kejenuhan materi sejarah kepramukaan dengan memanfaatkan pemetaan kuis berbasis visual modern dan materi 3D navigasi darat.

"Alhamdulillah, inovasi ini adalah hasil kolaborasi andalan IT dengan ide brilian pelatih fungsional Pusdiklatcab Bima Paramantiri. Kami persembahkan piala emas ini untuk kemajuan kualitas latih para pembina di Bima," ungkap Kak Sugianto yang turut mendampingi tim langsung di lokasi penganugerahan piala.`,
    tanggal: "2026-05-02",
    kategori: "Prestasi",
    gambar: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
    penulis: "Sekretariat Cabang"
  }
];

// 6. Materi Pembelajaran (Syllabus & Modules)
export const MATERI_AJAR: MateriAjar[] = [
  {
    id: "MAT-001",
    judul: "Buku Saku Panduan Resmi Kursus Mahir Dasar (KMD) Edisi Terbaru",
    kategori: "KMD",
    deskripsi: "Buku panduan kurikulum 70 JPL KMD yang memuat dasar hukum, metodologi penyusunan Rencana Membina (RM), PDK/MK, upacara satuan siaga dan penggalang.",
    fileSize: "14.5 MB",
    fileType: "PDF",
    unduhCount: 1424
  },
  {
    id: "MAT-002",
    judul: "Modul Kursus Mahir Lanjutan (KML) - Spesifikasi Penggalang",
    kategori: "KML",
    deskripsi: "Rencana Pembelajaran Terperinci untuk pemantapan pembina penggalang. Berisi silabus teknik pioneering estetik, semapure, sandi berantai, Morse, dan manajemen regu.",
    fileSize: "18.2 MB",
    fileType: "PDF",
    unduhCount: 890
  },
  {
    id: "MAT-003",
    judul: "SKU Siaga, Penggalang, Penegak, dan Pandega Lengkap SK Kwarnas",
    kategori: "SKU/SKK",
    deskripsi: "Kumpulan resmi Syarat Kecakapan Umum (SKU) Pramuka mulai golongan siaga dwi/mula/tata hingga pandega lengkap dengan indikator pencapaian (SK Kwarnas Cetak Ulang).",
    fileSize: "6.7 MB",
    fileType: "PDF",
    unduhCount: 2150
  },
  {
    id: "MAT-004",
    judul: "Petunjuk Penyelenggaraan Pusdiklat Gerakan Pramuka (Jukran No. 179 Tahun 2008)",
    kategori: "Jukran",
    deskripsi: "Regulasi dasar mengenai pembentukan, struktur, tugas pokok, wewenang, sistem diklat, serta kualifikasi pelatih di pusat pendidikan cabang.",
    fileSize: "4.2 MB",
    fileType: "PDF",
    unduhCount: 420
  },
  {
    id: "MAT-005",
    judul: "Buku Saku Saku Boy Scout - Ragam Keterampilan Tali Temali & Sandi",
    kategori: "Buku Saku",
    deskripsi: "Buku saku praktis bergambar warna-warni untuk panduan pionering tiang jemuran, jembatan tali, peta pita, kompas bidik, dan keselamatan darurat.",
    fileSize: "5.1 MB",
    fileType: "PDF",
    unduhCount: 1730
  },
  {
    id: "MAT-006",
    judul: "Slide Bahan Ajar Andragogi & Teknik Public Speaking Pelatih Pramuka",
    kategori: "Presentasi",
    deskripsi: "Presentasi interaktif pelatihan KPD/KPL tentang psikologi mengajar orang dewasa, ice breaking seru di kelas diklat, dan manajemen visual salindia Canva.",
    fileSize: "22.0 MB",
    fileType: "PPTX",
    unduhCount: 650
  }
];

// 8. Data Alumni Lulusan (Alumni Database)
export const DATA_ALUMNI: AlumniLulusan[] = [
  {
    id: "ALU-001",
    nama: "Fahrur Rozi, S.Pd.",
    tahunLulus: 2024,
    kategoriKursus: "KMD",
    nomorSertifikat: "1315-KMD-2024-0412",
    kwarran: "Woha",
    gudep: "GP-01.045",
    predikat: "Sangat Baik",
    riwayatPelatihan: ["KMD Penggalang 2024", "Narakarya I Pengukuhan 2025"]
  },
  {
    id: "ALU-002",
    nama: "Anisa Fitriani, S.Pd.",
    tahunLulus: 2023,
    kategoriKursus: "KML",
    nomorSertifikat: "1315-KML-2023-0192",
    kwarran: "Sape",
    gudep: "GP-03.112",
    predikat: "Baik",
    riwayatPelatihan: ["KMD Siaga 2021", "Narakarya I 2022", "KML Siaga 2023", "Narakarya Lanjutan II 2024"]
  },
  {
    id: "ALU-003",
    nama: "Bambang Wijaya, M.Pd.",
    tahunLulus: 2022,
    kategoriKursus: "KPD",
    nomorSertifikat: "38-KPD-KWARDA-2022-005",
    kwarran: "Bolo",
    gudep: "GP-18.009",
    predikat: "Sangat Baik",
    riwayatPelatihan: ["KMD Penggalang 2017", "KML Penggalang 2019", "KPD Kwarda Jatim 2022", "Asisten Pelatih KMD Kwarcab Bima"]
  },
  {
    id: "ALU-004",
    nama: "Siti Rahma, S.Pd.I.",
    tahunLulus: 2025,
    kategoriKursus: "KMD",
    nomorSertifikat: "1315-KMD-2025-0811",
    kwarran: "Lambu",
    gudep: "GP-05.041",
    predikat: "Baik",
    riwayatPelatihan: ["KMD Siaga 2025"]
  },
  {
    id: "ALU-005",
    nama: "Kak Wahyu Utomo, S.Kom.",
    tahunLulus: 2025,
    kategoriKursus: "KML",
    nomorSertifikat: "1315-KML-2025-1033",
    kwarran: "Wera",
    gudep: "GP-09.088",
    predikat: "Sangat Baik",
    riwayatPelatihan: ["KMD Penegak 2022", "Narakarya I 2023", "KML Penegak 2025"]
  }
];

// 9. Download Center Items
export const DOWNLOAD_FILES: DownloadFile[] = [
  {
    id: "DL-001",
    nama: "SK Pengurus Pusat Pusdiklatcab Bima Paramantiri 2024-2029",
    deskripsi: "Salinan resmi Surat Keputusan Ketua Kwartir Cabang Bima tentang struktur kepersonaliaan Pelatih & Pengelola Pusdiklatcab.",
    kategori: "SK Panitia",
    fileSize: "1.4 MB",
    fileType: "PDF",
    unduhCount: 312
  },
  {
    id: "DL-002",
    nama: "Surat Undangan Peserta KMD & KML Bima Semester I - 2026",
    deskripsi: "File surat pemberitahuan resmi dan permohonan delegasi kepesertaan bagi sekolah-sekolah di wilayah jajaran Kwarcab Bima.",
    kategori: "Surat Undangan",
    fileSize: "680 KB",
    fileType: "DOCX",
    unduhCount: 840
  },
  {
    id: "DL-003",
    nama: "Format Baku Laporan Akhir Pelaksanaan Narakarya I & II",
    deskripsi: "Template word dokumen laporan mengajar, logbook mingguan, serta lembar bimbingan Pelatih Pendamping bagi calon pembina mahir.",
    kategori: "Format Laporan",
    fileSize: "2.1 MB",
    fileType: "DOCX",
    unduhCount: 1540
  },
  {
    id: "DL-004",
    nama: "Paket Template Administrasi Keuangan Gudep & Kwarran Bima",
    deskripsi: "Berkas excel rekap iuran pramuka, kuitansi kemah bakti, buku kas umum, inventaris barang gudep pramuka.",
    kategori: "Template Administrasi",
    fileSize: "3.5 MB",
    fileType: "ZIP",
    unduhCount: 1220
  }
];

// List of Kwarran (Kwartir Ranting) in Kabupaten Bima for selection (based on actual sub-districts in Kabupaten Bima)
export const LIST_KWARRAN_BIMA = [
  "Woha",
  "Sape",
  "Bolo",
  "Lambu",
  "Wera",
  "Langgudu",
  "Monta",
  "Madapangga",
  "Belo",
  "Donggo",
  "Wawo",
  "Ambalawi",
  "Soromandi",
  "Palibelo",
  "Sanggar",
  "Tambora",
  "Parado",
  "Lambitu"
];
