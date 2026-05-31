/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface KmdSubChapter {
  kode: string;
  judul: string;
  durasi: string;
  deskripsi: string;
  isiRingkas: string[];
}

export interface KmdModule {
  id: string;
  judul: string;
  babak: 'Babak Pengantar' | 'Babak Inti' | 'Babak Pelengkap' | 'Babak Penutup';
  totalDurasi: string;
  deskripsi: string;
  subChapters: KmdSubChapter[];
}

export const KMD_DETAILED_MODULES: KmdModule[] = [
  {
    id: "MODUL-1",
    judul: "Modul 1: Babak Pengantar & Orientasi",
    babak: "Babak Pengantar",
    totalDurasi: "5 Jampel (Jam Pelajaran)",
    deskripsi: "Tahap awal pemadatan ego, penyamaan persepsi, perkenalan, dinamika kelompok, serta penentuan sasaran belajar mandiri (andragogi) bagi peserta Kursus Mahir Pembina Tingkat Dasar.",
    subChapters: [
      {
        kode: "1.1",
        judul: "Upacara Pembukaan Kursus",
        durasi: "1 Jampel",
        deskripsi: "Orientasi awal kedisiplinan dan penghayatan nilai patriotisme pembina.",
        isiRingkas: [
          "Dasar Pemikiran: Menanamkan cinta tanah air, jiwa persatuan dan kesatuan berbangsa, kedisiplinan, serta kepedulian sosial melalui upacara terstandar.",
          "Susunan Acara: Menyanyikan Lagu Indonesia Raya, Mengheningkan Cipta, Pembacaan Surat Keputusan Penyelenggaraan Kursus, Laporan Kepala Pusdiklat/Lembaga, Amanat Pembina Upacara (Pernyataan Pembukaan Kursus), Penyerahan Tunggul Latihan, Penyematan Tanda Peserta Kursus, menyanyikan Hymne Satya Darma Pramuka, dan Doa bersama."
        ]
      },
      {
        kode: "1.2",
        judul: "Orientasi Kursus",
        durasi: "1 Jampel",
        deskripsi: "Pemahaman sistem diklat orang dewasa (Andragogi) dan hakikat pencapaian pembina.",
        isiRingkas: [
          "Dasar Pemikiran: Pembelajaran orang dewasa didasari kemauan sendiri, rasa diuntungkan, kegunaan praktis, dan ketertarikan emosional terhadap materi.",
          "Alur Sistem Kursus & Kurikulum KMD:",
          " - INPUT: Pembina Gugusdepan, Calon Pembina, atau anggota Majelis Pembimbing yang termotivasi.",
          " - PROSES: Pelatihan 4 babak terpadu (Pengantar, Inti, Pelengkap, Penutup) dengan metode interaktif (Do-Look-Learn).",
          " - OUTPUT: Lulusan yang memahami AD/ART, Struktur Organisasi, PDK/MK, Prodik, Administrasi Satuan, Gugusdepan, dan Program Latihan 1 tahun.",
          " - OUTCOME: Masa pengembangan terukur (Narakarya 1) sebagai Pembina Siaga (membentuk Siaga Mula/Bantu/Tata) atau Pembina Penggalang (membentuk Penggalang Ramu/Rakit/Terap).",
          " - IMPACT: Perubahan perilaku positif peserta didik hasil dari pembinaan yang berkualitas."
        ]
      },
      {
        kode: "1.3",
        judul: "Tes Awal (Pre-Test)",
        durasi: "1 Jampel",
        deskripsi: "Evaluasi kognitif awal tentang ke-pramuka-an sebelum masuk materi inti.",
        isiRingkas: [
          "Tujuan: Mengukur peta kompetensi teoritis awal peserta KMD secara kuantitatif.",
          "Cakupan Soal: Sejarah kepanduan, AD/ART Gerakan Pramuka, kiasan dasar, kode kehormatan, lambang-lambang negara, tanda kecakapan, serta andragogi pengajaran."
        ]
      },
      {
        kode: "1.4",
        judul: "Dinamika Kelompok & Pengembangan Sasaran",
        durasi: "2 Jampel",
        deskripsi: "Team building, pencairan kebekuan pribadi, dan perumusan target kelompok.",
        isiRingkas: [
          "Dasar Pemikiran: Peserta KMD membawa konsep diri unik dan sering menutup diri. Dinamika kelompok bertujuan melebur kebekuan, membangun kolaborasi kompak, dan tim kerja yang kompak (forming-storming-norming-performing).",
          "Mekanisme: Permainan pemecah kebekuan (ice breaking), pembagian kelompok secara acak, pembuatan yel-yel kelompok, pengenalan kekuatan-kelemahan individu, serta sinkronisasi target kursus dari penyelenggara dengan harapan pribadi peserta."
        ]
      }
    ]
  },
  {
    id: "MODUL-2",
    judul: "Modul 2: Kepramukaan, Anggaran Dasar, & Anggaran Rumah Tangga",
    babak: "Babak Inti",
    totalDurasi: "7 Jampel",
    deskripsi: "Dasar konstitusi Gerakan Pramuka, sejarah perkembangan kepanduan domestik maupun internasional, landasan moral, serta kiasan pembimbing pramuka.",
    subChapters: [
      {
        kode: "2.1",
        judul: "Undang-Undang RI Nomor 12 Tahun 2010 & AD/ART Gerakan Pramuka",
        durasi: "2 Jampel",
        deskripsi: "Aspek legalitas kedudukan kepramukaan dalam sistem pendidikan nasional.",
        isiRingkas: [
          "Fungsi AD/ART: Sebagai landasan hukum utama pengambilan kebijakan taktis dan strategis serta pedoman operasional seluruh jenjang Gerakan Pramuka.",
          "Asas Hukum: Sifat keanggotaan sukarela, non-politik, toleran atas adat budaya, serta menjamin kemerdekaan beribadah bagi tiap-tiap anggota sesuai agamanya.",
          "Tujuan Gerakan Pramuka: Membentuk watak kepribadian luhur, berakhlak mulia, cinta tanah air, mandiri secara finansial/kreatif (kewirausahaan), serta bela negara."
        ]
      },
      {
        kode: "2.2",
        judul: "Kepramukaan, Sejarah, dan Pendidikan Kepramukaan",
        durasi: "2 Jampel",
        deskripsi: "Rentetan sejarah kepanduan dari Robert Baden Powell hingga dinamika terkini.",
        isiRingkas: [
          "Masa Hindia Belanda: Masuknya kepanduan dengan pembentukan NIPV (Hindia Belanda) dan kesadaran tokoh nasional melahirkan JPO, JJP, HW, SIAP untuk pencerdas pemuda bangsa menuju Sumpah Pemuda 1928.",
          "Masa Pendudukan Jepang & Kemerdekaan: Pelarangan kepanduan oleh Jepang, pemicu lahirnya Pandu Rakyat Indonesia (PARI) tahun 1945.",
          "Kelahiran Gerakan Pramuka (1961): Keppres No. 238 Tahun 1961 melebur lebih dari 100 federasi kepanduan putra/putri menjadi satu wadah tunggal 'Gerakan Praja Muda Karana' berasas Pancasila.",
          "Masa Reformasi (1999-sekarang): Revitalisasi Gerakan Pramuka dicanangkan 2006, dikukuhkan dengan terbitnya Cetak Biru UU RI No. 12 Tahun 2010."
        ]
      },
      {
        kode: "2.3",
        judul: "Prinsip Dasar Kepramukaan (PDK) & Metode Kepramukaan (MK) Sebagai Sistem",
        durasi: "2 Jampel",
        deskripsi: "Pondasi filosofis dan metodologis pembelajaran pramuka yang khas.",
        isiRingkas: [
          "4 Pilar PDK: (1) Iman dan takwa kepada Tuhan YME; (2) Peduli terhadap bangsa, negara, sesama manusia, dan alam seisinya; (3) Peduli terhadap diri pribadi; (4) Taat kepada Kode Kehormatan Pramuka.",
          "Metode Kepramukaan (MK): Belajar interaktif progresif melalui (a) Pengamalan Kode Kehormatan, (b) Belajar sambil melakukan, (c) Sistem berkelompok/beregu, (d) Kegiatan menarik, menantang di alam terbuka, (e) Kemitraan dengan dewasa, (f) Sistem tanda kecakapan, (g) Satuan terpisah putra/putri, (h) Kiasan dasar."
        ]
      },
      {
        kode: "2.4",
        judul: "Kode Kehormatan, Kiasan Dasar, dan Moto Gerakan Pramuka",
        durasi: "1 Jampel",
        deskripsi: "Pemahaman emosional terhadap janji, moralitas pembina, dan kiasan pembimbing pramuka.",
        isiRingkas: [
          "Janji & Ketentuan Moral: Satya (janji komitmen sukarela) dan Darma (ketentuan perilaku berkehidupan sosial sehari-hari).",
          "Kiasan Dasar (Symbolic Frame): Merupakan gambaran historis perjuangan bangsa untuk memperkuat imajinasi perkembangan anak sesuai golongannya.",
          " - SIAGA: Kiasan 'Mensiagakan' rakyat (Budi Utomo - 1908), 'Barung' berarti rumah jaga.",
          " - PENGGALANG: Kiasan 'Menggalang' persatuan (Sumpah Pemuda - 1928), 'Regu' gardu meronda.",
          " - PENEGAK: Kiasan 'Menegakkan' kemerdekaan (17 Agustus 1945), 'Sangga' penopang gubug.",
          " - PANDEGA: Kiasan 'Memandegai' (melopori) pembangunan, 'Racana' alas tiang ompak atap.",
          "Moto Resmi: 'Satyaku Kudarmakan, Darmaku Kubaktikan' (Semboyan spiritual pembangkit semangat juang)."
        ]
      }
    ]
  },
  {
    id: "MODUL-3",
    judul: "Modul 3: Program Kegiatan Peserta Didik (PRODIK / Youth Programme)",
    babak: "Babak Inti",
    totalDurasi: "7 Jampel",
    deskripsi: "Penyusunan kurikulum aktivitas peserta didik (Prodik) yang adaptif, berekreasi mendidik, serta tata cara membina golongan Siaga, Penggalang, Penegak, dan Pandega.",
    subChapters: [
      {
        kode: "3.1",
        judul: "Program Kegiatan Peserta Didik (Prodik) Secara Umum",
        durasi: "1 Jampel",
        deskripsi: "Konsep dasar menyusun kurikulum aktivitas yang dinamis.",
        isiRingkas: [
          "Definisi Prodik: Keseluruhan totalitas yang dilakukan peserta didik dalam pendidikan kepramukaan, metode pelaksanaan, serta alasan tujuan pencapaian moral.",
          "Peran Pembina: Menghimpun keinginan peserta didik, menyusun jadwal latihan bulanan secara demokratis, meramu materi sesuai sasaran strategi Gerakan Pramuka (Moral Pancasila, Manajerial, Survival, Teknologi, Pengabdian)."
        ]
      },
      {
        kode: "3.2",
        judul: "Prodik Pramuka Siaga (Kiasan Keluarga Bahagia)",
        durasi: "1 Jampel",
        deskripsi: "Karakteristik metode pembinaan anak usia 7-10 tahun secara menyenangkan.",
        isiRingkas: [
          "Karakter Siaga: Polos, aktif, suka meniru, manja, senang dipuji, haus akan dongeng cerita kepahlawanan.",
          "Kiasan Keluarga Bahagia: Satuan disebut 'Perindukan Siaga' (menginduk kepada Ayahda/Bunda dan Pakcik/Bucik). Terdiri dari 18-24 Siaga, dibagi menjadi 3-4 'Barung' (beranggotakan 6 anak dengan nama warna). Dipimpin oleh Sulung (Pemimpin Barung Utama).",
          "Tingkatan SKU: Siaga Mula, Siaga Bantu, Siaga Tata."
        ]
      },
      {
        kode: "3.3",
        judul: "Prodik Pramuka Penggalang (Kiasan Pasukan Perjuangan)",
        durasi: "1 Jampel",
        deskripsi: "Karakteristik pembinaan golongan remaja awal usia 11-15 tahun.",
        isiRingkas: [
          "Karakter Penggalang: Suka berkelompok, setia kawan tinggi, gemar petualangan, rasa ingin tahu memuncak, emosi masih labil.",
          "Formasi Upacara: Angkare (bentuk huruf U), menandakan keterbukaan melihat dunia luar namun masih didampingi pembina.",
          "Struktur Satuan: 'Pasukan Penggalang' idealnya dibagi 3-4 'Regu' (beranggotakan 6-8 anak. Regu Putra bermotif nama Hewan, Regu Putri bermotif nama Bunga). Dipimpin oleh Pratama (Pemimpin Regu Utama).",
          "Tingkatan SKU: Penggalang Ramu, Penggalang Rakit, Penggalang Terap."
        ]
      },
      {
        kode: "3.4",
        judul: "Prodik Pramuka Penegak & Pandega",
        durasi: "1 Jampel",
        deskripsi: "Tata cara mengawal kemandirian, kepemimpinan, dan kecakapan hidup kader muda.",
        isiRingkas: [
          "Pramuka Penegak (16-20 tahun): Masa pencarian jati diri, emosi berkobar, logis-rasional. Berhimpun dalam 'Ambalan Penegak', dipimpin oleh Pradana. Kelompok kecil disebut 'Sangga'. Tingkat SKU: Penegak Bantara, Penegak Laksana.",
          "Pramuka Pandega (21-25 tahun): Agen perubahan masyarakat (agent of change), mandiri penuh. Berhimpun dalam 'Racana Pandega', dipimpin oleh Ketua Racana. Hubungan dengan pembina adalah mitra kerja.",
          "Satuan Karya (SAKA): Wadah penjurusan minat bakat (Saka Bahari, Bakti Husada, Bhayangkara, Dirgantara, Wana Bakti, Tarunabumi, Kencana, Wira Kartika)."
        ]
      },
      {
        kode: "3.5",
        judul: "Memahami Peserta Didik & Kebutuhannya",
        durasi: "1 Jampel",
        deskripsi: "Analisis komparatif psikologi perkembangan anak dwi-sartika.",
        isiRingkas: [
          "Dimensi Perkembangan: Pembina harus menguasai kebutuhan perkembangan fisik, mental, intelektual, emosi, dan sosial dari Siaga, Penggalang, Penegak, hingga Pandega.",
          "Prinsip Masukan: Pembina wajib mendengar aspirasi kebutuhan latihan nyata (ask the boys) agar diklat dirasakan berguna bagi masa depan pemuda tersebut."
        ]
      },
      {
        kode: "3.6",
        judul: "Menciptakan Kegiatan yang Menarik, Menantang, & Mendidik",
        durasi: "2 Jampel",
        deskripsi: "Metode melahirkan ide kreatif program tanpa mengabaikan faktor keselamatan (Safety).",
        isiRingkas: [
          "Unsur Daya Tarik: Memuat inovasi media (bukan materi monoton di kelas), menguji kreativitas pemecahan masalah, menantang fisik yang bugar, dan bernilai kepatutan moral.",
          "Manajemen Risiko: Pembina wajib memperkirakan potensi kecelakaan kerja (faktor cuaca, peralatan) serta merumuskan standar operasi mitigasi bahaya di lapangan."
        ]
      }
    ]
  },
  {
    id: "MODUL-4",
    judul: "Modul 4: Cara Membina dengan Sistem Among",
    babak: "Babak Inti",
    totalDurasi: "4 Jampel",
    deskripsi: "Internalisasi filosofi pendidikan Ki Hadjar Dewantara, kode etik berkomunikasi dengan peserta didik, serta tata seni mengelola satuan.",
    subChapters: [
      {
        kode: "4.1",
        judul: "Cara Membina Pramuka dengan Sistem Among",
        durasi: "1 Jampel",
        deskripsi: "Penerapan trilogi kepemimpinan Among di seluruh tingkatan kepramukaan.",
        isiRingkas: [
          "Hakekat Sistem Among: Hubungan kemitraan penuh kasih sayang, membina tanpa paksaan, menghargai kreativitas, serta mengayomi kemandirian.",
          "Trilogi Among:",
          " - ING NGARSO SUNG TULODO: Di depan menjadi teladan (Porsi dominan pada pembinaan Siaga).",
          " - ING MADYO MANGUN KORSO: Di tengah merangsang kemauan (Porsi dominan pada Penggalang).",
          " - TUT WURI HANDAYANI: Dari belakang memberi dorongan kearah kemandirian (Porsi dominan pada Penegak/Pandega)."
        ]
      },
      {
        kode: "4.2",
        judul: "Peran, Tugas, & Tanggung Jawab Pembina Pramuka",
        durasi: "1 Jampel",
        deskripsi: "Sifat pengabdian sukarela dan legitimasi pembina pramuka mahir.",
        isiRingkas: [
          "7 Peran Pembina: (1) Orang tua pelindung, (2) Guru keterampilan, (3) Kakak pengarah, (4) Mitra kerja tepercaya, (5) Konsultan pemecah masalah, (6) Motivator andal, (7) Fasilitator sarana prasarana.",
          "Kualifikasi Minimum: Sekurang-kurangnya telah menuntaskan Kursus Mahir dasar (KMD) dan aktif menyelesaikan masa Narakarya I."
        ]
      },
      {
        kode: "4.3",
        judul: "Komunikasi dan Bergaul dengan Peserta Didik",
        durasi: "1 Jampel",
        deskripsi: "Seni berdialog secara santun, sejajar, dan menghilangkan sekat hierarkis kaku.",
        isiRingkas: [
          "Etika Berkomunikasi: Egaliter (setara), sopan santun, menepati janji, tahu berterimakasih, menghargai dinamika waktu, ramah bersahabat, tidak menggurui/merasa paling tahu.",
          "Solusi Hambatan Komunikasi: Pembina menempatkan diri tidak lebih tinggi dari peserta didik, melerai dominasi dominator, tidak memotong pembicaraan, meminimalisir kegaduhan visual."
        ]
      },
      {
        kode: "4.4",
        judul: "Mengelola Satuan Pramuka",
        durasi: "1 Jampel",
        deskripsi: "Seni memimpin barisan, menggerakkan kesukarelaan, dan administrasi kepemimpinan.",
        isiRingkas: [
          "Materi Pokok: Pembina mengarahkan peserta didik mengelola dewan satuan, menyepakati sasaran bersama kelompok, mengawal kepatuhan atas keputusan forum musyawarah, serta mewujudkan rasa saling mencintai."
        ]
      }
    ]
  },
  {
    id: "MODUL-5",
    judul: "Modul 5: Organisasi, SAKA, & Tata Administrasi Gugusdepan",
    babak: "Babak Inti",
    totalDurasi: "4 Jampel",
    deskripsi: "Struktur birokrasi Gerakan Pramuka dari nasional hingga gugusdepan, pemahaman krida kepemimpinan Satuan Karya (Saka), serta pembukuan administrasi gudep.",
    subChapters: [
      {
        kode: "5.1",
        judul: "Struktur Organisasi Gerakan Pramuka & Majelis Pembimbing (MABI)",
        durasi: "1 Jampel",
        deskripsi: "Tata urutan jenjang birokrasi, penanggungjawab, dan pendanaan pramuka.",
        isiRingkas: [
          "Jenjang Kwartir: Gugusdepan (Gudep) -> Kwartir Ranting (Kwarran) -> Kwartir Cabang (Kwarcab) -> Kwartir Daerah (Kwarda) -> Kwartir Nasional (Kwarnas).",
          "Majelis Pembimbing (Mabi): Wadah penyedia bimbingan moral, material, keuangan, dan organisatoris (Mabigus di tingkat Gudep, Mabiran, Mabicab, Mabida, Mabinas dikepalai Presiden RI)."
        ]
      },
      {
        kode: "5.2",
        judul: "Satuan Karya Pramuka (SAKA)",
        durasi: "1 Jampel",
        deskripsi: "Penjurusan kecakapan hidup terapan pada 8 jenis SAKA nasional.",
        isiRingkas: [
          "Fungsi Saka: Menyasar kesiapan karier profesional luar sekolah bagi Penegak dan Pandega.",
          "8 Saka Nasional: (1) SAKA BAHARI (Kelautan), (2) SAKA BAKTI HUSADA (Kesehatan), (3) SAKA BHAYANGKARA (Keamanan/Kepolisian), (4) SAKA DIRGANTARA (Penerbangan), (5) SAKA KENCANA (Kependudukan), (6) SAKA TARUNABUMI (Pertanian), (7) SAKA WANA BAKTI (Kehutanan), (8) SAKA WIRA KARTIKA (Kewiraan/Militer darat)."
        ]
      },
      {
        kode: "5.3",
        judul: "Organisasi & Administrasi Gugusdepan (Gudep)",
        durasi: "1 Jampel",
        deskripsi: "Sistem pelaporan terpadu, pengelolaan gudep putra/putri terpisah secara mandiri.",
        isiRingkas: [
          "Gudep Lengkap: Memiliki 1 Perindukan Siaga, 1 Pasukan Penggalang, 1 Ambalan Penegak, dan 1 Racana Pandega.",
          "9 Buku Buku Administrasi Wajib: (1) Buku Induk Anggota, (2) Buku Keuangan, (3) Buku Acara Kegiatan, (4) Buku Inventaris Barang, (5) Buku Catatan Agenda/Ekspedisi Surat, (6) Buku Harian Latihan, (7) Buku Data Pribadi/KK, (8) Buku Risalah Rapat Terbuka, (9) Buku Tamu."
        ]
      },
      {
        kode: "5.4",
        judul: "Dewan Satuan & Forum S,G,T,D",
        durasi: "1 Jampel",
        deskripsi: "Pelatihan kepemimpinan demokratis melalui dewan musyawarah kehormatan.",
        isiRingkas: [
          "Fungsi Forum: Memfungsikan peserta didik sebagai subjek pendidikan utama (kemampuan membuat keputusan, administrasi mandiri, tenggang rasa, menghormati hak asasi).",
          "Jenis Dewan: Dewan Siaga (Sulung), Dewan Penggalang (Pratama, Pembina penasihat), Dewan Ambalan (Pradana, Pemangku Adat, Kerani, Bendahara)."
        ]
      }
    ]
  },
  {
    id: "MODUL-6",
    judul: "Modul 6: SKU/SKK, Sertifikasi Garuda, & Alat Pendidikan",
    babak: "Babak Inti",
    totalDurasi: "3 Jampel",
    deskripsi: "Sistem kurikulum pengujian Syarat Kecakapan Umum (SKU) dan Syarat Kecakapan Khusus (SKK), verifikasi Pramuka Garuda (SPG), serta teknik permainan edukatif.",
    subChapters: [
      {
        kode: "6.1",
        judul: "SKU/TKU, SKK/TKK, SPG/TPG Sebagai Alat Pendidikan",
        durasi: "1 Jampel",
        deskripsi: "Pembedaan fungsi, visual, dan penempatan tanda kecakapan di seragam.",
        isiRingkas: [
          "Syarat Kecakapan Umum (SKU) & TKU: Wajib ditempuh berjenjang sesuai golongan usia.",
          "Syarat Kecakapan Khusus (SKK) & TKK: Pilihan minat bakat, dikelompokkan 5 bidang (Agama/Watak - Kuning, Patriotisme/Seni - Merah, Keterampilan/Pembangunan - Hijau, Ketangkasan/Kesehatan - Putih, Sosial/Perdamaian - Biru).",
          "Tingkatan TKK: Purwa (Lingkaran), Madya (Bujur Sangkar), Utama (Segi Lima).",
          "Syarat Pramuka Garuda (SPG) & TPG: Penghargaan tertinggi ditekankan pada keteladanan moral."
        ]
      },
      {
        kode: "6.2",
        judul: "Cara Menguji SKU, SKK, dan SPG Secara Pedagogis",
        durasi: "1 Jampel",
        deskripsi: "Prinsip pengujian individual tanpa mematahkan semangat mental anak.",
        isiRingkas: [
          "7 Prinsip Menguji: (1) Ujian bersifat perorangan satu demi satu; (2) Mata ujian ditentukan pilihan peserta didik (tidak harus berurutan); (3) Dilaksanakan via metode praktek nyata; (4) Pengujian harus dirasakan menyenangkan; (5) Memperhatikan batas mental & emosi anak; (6) Menghargai ikhtiar ketekunan; (7) Menandakan bukti lulus dengan paraf langsung pembina."
        ]
      },
      {
        kode: "6.3",
        judul: "Upacara dan Permainan Sebagai Alat Pendidikan",
        durasi: "1 Jampel",
        deskripsi: "Memanfaatkan psikologi gembira (fun) dalam upacara satuan guna transfer moral.",
        isiRingkas: [
          "Pembiasaan Moral: Upacara mengasah khidmat, disiplin, berjiwa korsa, dan rasa syukur kepada Tuhan YME.",
          "Permainan Edukatif: Memiliki aturan (rule of the games), menyehatkan fisik, mengandung pesan tolong menolong, toleransi, wajib diakhiri debriefing/evaluasi nilai."
        ]
      }
    ]
  },
  {
    id: "MODUL-7",
    judul: "Modul 7: Kegiatan Di Alam Terbuka (Outdoor Activities)",
    babak: "Babak Inti",
    totalDurasi: "31 Jampel",
    deskripsi: "Porsi pelatihan terbesar dalam kurikulum KMD. Meliputi pionering, kompas kupas, sandi rahasia, taktik perkemahan, survival camp, bela diri dasar, serta penjelajahan alam.",
    subChapters: [
      {
        kode: "7.1",
        judul: "Keterampilan Kepramukaan (Scouting Skills) Terapan",
        durasi: "3 Jampel",
        deskripsi: "Penerapan ranah perkembangan spiritual, emosi, sosial, intelektual, dan fisik.",
        isiRingkas: [
          "Materi Inti: Pembina dilatih teknik Pertolongan Pertama Pada Kecelakaan (P3K) lapangan, dapur umum darurat, penyelamatan tanggap bencana (SAR), kesehatan lingkungan keluarga/sekolah, serta taktik tali-temali fundamental.",
          "Tali-Temali/Simpul: Simpul Mati (menyambung 2 tali sama besar), Simpul Anyam (menyambung 2 tali beda besar), Simpul Pangkal (awal ikatan), Simpul Tiang (erat leher binatang), Simpul Jangkar (membuat tandu)."
        ]
      },
      {
        kode: "7.2",
        judul: "Keterampilan Kepramukaan Golongan Pramuka Siaga",
        durasi: "7 Jampel",
        deskripsi: "Membina pioneering mini dan pengenalan permainan reaktif.",
        isiRingkas: [
          "Silabus Siaga: Pembuatan peta topografi sederhana sekolah, navigasi 8 penjuru mata angin, pioneering jemuran pakaian/tiang lampu, mendirikan tenda dome dengan bantuan penuh pembina, senam bugar ceria, pesta siaga gembira."
        ]
      },
      {
        kode: "7.3",
        judul: "Keterampilan Kepramukaan Golongan Pramuka Penggalang",
        durasi: "7 Jampel",
        deskripsi: "Penerapan semapure, Morse peluit, navigasi jarum kompas, dan pioneering menara.",
        isiRingkas: [
          "Silabus Penggalang: Morse peluit berantai, sandi rumput/ordinat/AN/Cina, peta pita perjalanan kompas bids, pioneering kaki tiga (menara pandang) & jembatan goyang, taktik taksir tinggi pohon/lebar sungai, baris berbaris (PBB) variasi."
        ]
      },
      {
        kode: "7.4",
        judul: "Keterampilan Kepramukaan Golongan Pramuka Penegak & Pandega",
        durasi: "7 Jampel",
        deskripsi: "Navigasi darat malam hari, konstruksi jembatan tali, bivak rimba, dan teknik kepemimpinan.",
        isiRingkas: [
          "Silabus Penegak/Pandega: Peta buta kompas bidik malam hari, pionering konstruksi rumah bambu, mendirikan bivak (tenda alam darurat), taktik survival camp di hutan rimba mandiri, teknik diskusi/perdebatan logika sehat."
        ]
      },
      {
        kode: "7.5",
        judul: "Simulasi Penjelajahan (Wide Game / Survival Training)",
        durasi: "7 Jampel",
        deskripsi: "Latihan puncak KMD berupa perjalanan pos-ke-pos menerapkan seluruh scouting skills.",
        isiRingkas: [
          "Mekanisme Lapangan: Pembina diuji dalam kekompakan regu memecahkan sandi rahasia di tiap pos, merawat korban luka darurat, menyeberang sungai beraliran deras, melewati rintangan tebing, membuat peta panorama sketsa, serta refleksi kebesaran Tuhan YME."
        ]
      }
    ]
  },
  {
    id: "MODUL-8",
    judul: "Modul 8: Kurikulum Pelengkap (Wira, Seragam, & Isu Global)",
    babak: "Babak Pelengkap",
    totalDurasi: "4 Jampel",
    deskripsi: "Pemahaman aturan pemakaian seragam pramuka resmi Kwarnas, etika perlindungan hak anak, nasionalisme kewiraan, kewirausahaan, serta adaptasi perubahan iklim global.",
    subChapters: [
      {
        kode: "8.1",
        judul: "Lambang Gerakan Pramuka, WOSM, & Aturan Pakaian Seragam Resmi",
        durasi: "1 Jampel",
        deskripsi: "Analisis makna Tunas Kelapa, Kompas WOSM, dan sinkronisasi jukran seragam.",
        isiRingkas: [
          "Arti Tunas Kelapa: (1) Cikal bakal penurun generasi baru; (2) Nyiur ulet bertahan lama dalam berbagai keadaan; (3) Nyiur tumbuh di mana saja (adaptif tinggi); (4) Menjulang tinggi (cita-cita mulia); (5) Akar kuat di tanah (keyakinan moral).",
          "Aturan Seragam (Jukran No. 174 Tahun 2012): Tata letak tanda pengenal, papan nama, ring setangan leher, model jilbab coklat tua tanpa aksesoris untuk pramuka muslimah, serta pakaian harian/upacara."
        ]
      },
      {
        kode: "8.2",
        judul: "Perlindungan Anak (UU RI Nomor 23 Tahun 2002)",
        durasi: "0.5 Jampel",
        deskripsi: "Etika pembinaan pramuka yang menghargai hak asasi anak tanpa kekerasan.",
        isiRingkas: [
          "Definisi Hak Anak: Perlindungan atas hak hidup, tumbuh, berkembang secara optimal, berekspresi, serta terhindar dari perlakuan diskriminasi, eksploitasi, dan kekerasan emosional.",
          "Implementasi Pembina: Pembina dilarang keras menerapkan hukuman fisik (corporal punishment) dalam latihan pramuka. Mengedepankan metode among dialogis dwi-sartika."
        ]
      },
      {
        kode: "8.3",
        judul: "Kewiraan, Wawasan Nusantara, & Kesadaran Bela Negara",
        durasi: "1 Jampel",
        deskripsi: "Perwujudan nasionalisme kebangsaan, ketahanan nasional, dan bela negara.",
        isiRingkas: [
          "Dimensi Wawasan Nusantara: Memandang wilayah kepulauan Indonesia sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan.",
          "Bela Negara Pembina: Perilaku setia pada Pancasila, kerukunan beragama, kepedulian atas musibah bencana alam, serta melahirkan pemuda unggul masa depan."
        ]
      },
      {
        kode: "8.4",
        judul: "Pengembangan Kewirausahaan dalam Gerakan Pramuka",
        durasi: "0.5 Jampel",
        deskripsi: "Menanamkan karakter pembina yang mandiri, kreatif mencari peluang, dan tangguh finansial.",
        isiRingkas: [
          "Asas Kewirausahaan: Kemandirian penuh, kreatif inovatif menangkap peluang usaha, membiasakan hidup hemat tangguh terencana, pengenalan manajemen koperasi pramuka gudep."
        ]
      },
      {
        kode: "8.5 - 8.7",
        judul: "Muatan Lokal, Pemanasan Global, & Jam Pimpinan",
        durasi: "1 Jampel",
        deskripsi: "Regulasi adat sejarah daerah, mitigasi perubahan iklim (global warming), serta takraw Ka Kwarcab.",
        isiRingkas: [
          "Pemanasan Global: Memahami efek rumah kaca, polusi industri, bahaya lubang ozon, serta mengarahkan pramuka aktif menanam pohon, mengurangi sampah plastik, mengelola ekologi.",
          "Jam Pimpinan: Pengarahan strategis pimpinan kwartir mengenai arah kebijakan Pusdiklatcab melahirkan pembina mahir yang tanggap tuntutan masyarakat modern."
        ]
      }
    ]
  },
  {
    id: "MODUL-9",
    judul: "Modul 9: Babak Penutup, Evaluasi, & RTL",
    babak: "Babak Penutup",
    totalDurasi: "7 Jampel",
    deskripsi: "Evaluasi puncak kognitif maupun afektif peserta KMD, perancangan rencana tindak lanjut (RTL) pembinaan 1 tahun, upacara api unggun malam keakraban, serta upacara penutupan.",
    subChapters: [
      {
        kode: "9.1",
        judul: "Upacara Api Unggun & Malam Apresiasi Budaya",
        durasi: "2 Jampel",
        deskripsi: "Alat pendidikan mempererat rasa persaudaraan dan berekspresi seni kreatif.",
        isiRingkas: [
          "Nilai Pendidikan: Api unggun sebagai simbol kehangatan, pemusnah sekat ego faksi, pengasah keberanian pentas seni, kerja sama gotong royong mendirikan unggun pagoda/piramid.",
          "Pengecualian: Pramuka Siaga dilarang keras mengikuti api unggun malam hari demi menjaga stamina ketahanan fisik anak."
        ]
      },
      {
        kode: "9.2 - 9.3",
        judul: "Forum Terbuka & Penyusunan Rencana Tindak Lanjut (RTL)",
        durasi: "3 Jampel",
        deskripsi: "Umpan balik tertulis, refleksi pelatih, serta rancangan pembinaan Gugusdepan.",
        isiRingkas: [
          "Forum Terbuka: Ruang dialog tanya jawab langsung pemecah keraguan materi.",
          "Rencana Tindak Lanjut (RTL): Komitmen tertulis individu menyusun silabus latihan 1 tahun di Gugusdepan asal. Merupakan tiket masuk masa pengembangan Narakarya I secara resmi dibimbing pelatih pendamping."
        ]
      },
      {
        kode: "9.4 - 9.5",
        judul: "Tes Akhir (Post-Test), Evaluasi, & Upacara Penutupan Kursus",
        durasi: "2 Jampel",
        deskripsi: "Ujian kognitif akhir keberhasilan JPL, pelepasan tanda peserta, dan doa kelulusan.",
        isiRingkas: [
          "Uji Post-Test: Mengukur lonjakan pemahaman kognitif diklat KMD berbanding tes awal.",
          "Upacara Penutupan: Laporan kelulusan pimpinan kursus, amanat pembina upacara mengajak berbakti tulus, penyerahan kembali Tunggul Latihan, pelepasan tanda peserta, penyematan ijazah KMD sementara, lagu Bagimu Negeri, dan doa bersama."
        ]
      }
    ]
  }
];
