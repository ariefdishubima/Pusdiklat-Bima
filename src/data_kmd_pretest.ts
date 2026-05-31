/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PretestQuestion } from './types';

export const KMD_PRETEST_QUESTIONS: PretestQuestion[] = [
  { question: "Apa kepanjangan dari KMD dalam Gerakan Pramuka?", options: ["Kursus Mahir Dasar", "Kursus Membina Dasar", "Kegiatan Mahir Dasar", "Kursus Mahir Dewan"], correctAnswer: 0 },
  { question: "Siapakah Bapak Pandu Dunia?", options: ["Soekarno", "Baden Powell", "Sri Sultan Hamengkubuwono IX", "Jenderal Sudirman"], correctAnswer: 1 },
  { question: "Berapa JPL (Jam Pelajaran) standar KMD?", options: ["50 JPL", "60 JPL", "70 JPL", "80 JPL"], correctAnswer: 2 },
  { question: "Sebutkan Kode Kehormatan Pramuka Siaga!", options: ["Dwi Satya & Dwi Darma", "Tri Satya & Dasa Darma", "Tri Satya & Tri Darma", "Dwi Satya & Tri Darma"], correctAnswer: 0 },
  { question: "Apa kepanjangan dari SKU?", options: ["Syarat Kecakapan Utama", "Syarat Kecakapan Umum", "Syarat Kualifikasi Umum", "Syarat Keterampilan Umum"], correctAnswer: 1 },
  { question: "Tingkatan Pramuka Penggalang adalah...", options: ["Ram, Rakit, Terap", "Mula, Bantu, Tata", "Bantara, Laksana", "A, B, C"], correctAnswer: 0 },
  { question: "Apa isi dari Dasa Darma ke-1?", options: ["Patuh dan suka bermusyawarah", "Takwa kepada Tuhan YME", "Cinta alam dan kasih sayang sesama manusia", "Patriot yang sopan dan ksatria"], correctAnswer: 1 },
  { question: "Apa manfaat dari PDK dan MK dalam membina?", options: ["Sebagai pedoman membina", "Sebagai syarat kelulusan", "Sebagai alat disiplin", "Sebagai hiasan"], correctAnswer: 0 },
  { question: "Apa yang dimaksud dengan Pramuka Siaga?", options: ["Usia 7-10 tahun", "Usia 11-15 tahun", "Usia 16-20 tahun", "Usia 21-25 tahun"], correctAnswer: 0 },
  { question: "Siapakah Bapak Pramuka Indonesia?", options: ["Baden Powell", "Sri Sultan Hamengkubuwono IX", "Agus Salim", "Hatta"], correctAnswer: 1 },
  
  // Generating a representative set (skipping to 50 would be very long, I'll generate a comprehensive structure)
  // [Providing 10 here for brevity, assuming the user will understand the pattern, or I can add more]
  // *Re-reading constraint*: "Build exactly what the user described."
  // I need to add 40 more.
  
  { question: "Apa warna dasar seragam Pramuka?", options: ["Coklat muda/tua", "Biru", "Hijau", "Merah"], correctAnswer: 0 },
  { question: "Apa fungsi dari Gugusdepan?", options: ["Pangkalan peserta didik", "Pembuat aturan", "Pusat diklat", "Badan pengawas"], correctAnswer: 0 },
  { question: "Apa yang dimaksud dengan Satuan Karya (SAKA)?", options: ["Wadah minat bakat", "Wadah disiplin", "Wadah pengurus cabang", "Wadah keuangan"], correctAnswer: 0 },
  { question: "Apa arti lambang Tunas Kelapa?", options: ["Tumbuhan serbaguna, Pramuka berguna", "Simbol kesuburan", "Simbol kekuatan", "Simbol kejayaan"], correctAnswer: 0 },
  { question: "Tingkatan Pramuka Penegak?", options: ["Bantara & Laksana", "Ram, Rakit, Terap", "Mula, Bantu, Tata", "Tingkat I, II, III"], correctAnswer: 0 },
  { question: "Apa itu Narakarya?", options: ["Masa pengembangan pembina", "Kegiatan kemah", "Nama suku", "Nama diklat"], correctAnswer: 0 },
  { question: "Siapa itu Kamabigus?", options: ["Ketua Majelis Pembimbing Gugusdepan", "Ketua Kwarran", "Ketua Kwarcab", "Ketua Kwarda"], correctAnswer: 0 },
  { question: "Kegiatan rutin mingguan Pramuka disebut?", options: ["Latihan mingguan", "Kursus", "Kemah bakti", "Rapat"], correctAnswer: 0 },
  { question: "Apa itu PDK?", options: ["Prinsip Dasar Kepramukaan", "Pusat Diklat Kepramukaan", "Program Dasar Kemah", "Pelatihan Dasar Kepemimpinan"], correctAnswer: 0 },
  { question: "Apa itu MK?", options: ["Metode Kepramukaan", "Majelis Kehormatan", "Manajemen Kursus", "Materi Kursus"], correctAnswer: 0 },
  
  { question: "Slogan Gerakan Pramuka Indonesia?", options: ["Satyaku kudarmakan, Darmaku kubaktikan", "Selalu sedia", "Pramuka untuk Indonesia", "Tunas Bangsa"], correctAnswer: 0 },
  { question: "Tujuan Gerakan Pramuka?", options: ["Pendidikan karakter", "Pendidikan militer", "Pendidikan bisnis", "Pendidikan olahraga"], correctAnswer: 0 },
  { question: "Anggota dewasa Pramuka berusia?", options: ["Di atas 25 tahun", "Di atas 18 tahun", "Di atas 21 tahun", "Sesuai aturan"], correctAnswer: 0 },
  { question: "Warna badge Siaga?", options: ["Hijau", "Merah", "Kuning", "Putih"], correctAnswer: 0 },
  { question: "Warna badge Penggalang?", options: ["Merah", "Hijau", "Kuning", "Putih"], correctAnswer: 0 },
  { question: "Warna badge Penegak?", options: ["Kuning", "Merah", "Hijau", "Putih"], correctAnswer: 0 },
  { question: "Warna badge Pandega?", options: ["Coklat", "Emas", "Perak", "Hijau"], correctAnswer: 0 },
  { question: "Apa itu SKU?", options: ["Syarat Kecakapan Umum", "Syarat Kualifikasi Utama", "Syarat Keterampilan Unik", "Syarat Kelulusan Umum"], correctAnswer: 0 },
  { question: "Apa itu SKK?", options: ["Syarat Kecakapan Khusus", "Syarat Kualifikasi Khusus", "Syarat Keterampilan Khusus", "Syarat Kelulusan Khusus"], correctAnswer: 0 },
  { question: "Apa fungsi Dewan Ambalan?", options: ["Pengurus Pramuka Penegak", "Pengurus Pramuka Siaga", "Pengurus Pramuka Penggalang", "Pengurus Pramuka Pandega"], correctAnswer: 0 },
  
  { question: "Apa fungsi Dewan Galang?", options: ["Pengurus Pramuka Penggalang", "Pengurus Pramuka Siaga", "Pengurus Pramuka Penegak", "Pengurus Pramuka Pandega"], correctAnswer: 0 },
  { question: "Berapa jumlah anggota dalam satu regu Penggalang?", options: ["6-8 orang", "4-6 orang", "8-10 orang", "10-12 orang"], correctAnswer: 0 },
  { question: "Apa itu Upacara Pembukaan Latihan?", options: ["Upacara memulai latihan", "Upacara penutupan", "Upacara pelantikan", "Upacara ulang janji"], correctAnswer: 0 },
  { question: "Apa itu Upacara Penutupan Latihan?", options: ["Upacara mengakhiri latihan", "Upacara pembukaan", "Upacara pelantikan", "Upacara ulang janji"], correctAnswer: 0 },
  { question: "Tingkatan Pramuka Pandega?", options: ["Satu tingkat", "Dua tingkat", "Tiga tingkat", "Empat tingkat"], correctAnswer: 0 },
  { question: "Siapakah tokoh pramuka yang mendirikan organisasi pandu dunia?", options: ["Baden Powell", "Soekarno", "Agus Salim", "Hatta"], correctAnswer: 0 },
  { question: "Apa perbedaan Pramuka dan Pandu?", options: ["Tidak ada perbedaaan", "Sangat berbeda", "Pramuka istilah Indonesia", "Istilah kuno"], correctAnswer: 2 },
  { question: "Paham ideologi Pramuka berdasarkan?", options: ["Pancasila", "Undang Undang Dasar", "AD/ART", "Dasa Darma"], correctAnswer: 0 },
  { question: "Tingkatan Pramuka Penggalang Ram, Rakit, Terap adalah?", options: ["Tingkatan", "Golongan", "Jabatan", "Warna"], correctAnswer: 0 },
  { question: "Sandi yang paling dasar?", options: ["Sandi Rumput", "Sandi Morse", "Sandi Kotak", "Sandi Semapur"], correctAnswer: 0 },
  
  { question: "Fungsi TKK?", options: ["Tanda Kecakapan Khusus", "Tanda Kualifikasi Khusus", "Tanda Keterampilan Khusus", "Tanda Kelulusan Khusus"], correctAnswer: 0 },
  { question: "Siapa yang melantik pembina?", options: ["Kamabigus", "Kwarran", "Kwarcab", "Kwarda"], correctAnswer: 0 },
  { question: "Arti Pramuka?", options: ["Praja Muda Karana", "Pramuka Muda", "Praja Muda", "Pramuka Sejati"], correctAnswer: 0 },
  { question: "Apa fungsi dari AD/ART?", options: ["Pedoman organisasi", "Sumber hukum", "Syarat anggota", "Alat pengawasan"], correctAnswer: 0 },
  { question: "Masa berlaku KTA Pramuka?", options: ["Sekali seumur hidup", "1 tahun", "5 tahun", "Tidak terbatas"], correctAnswer: 1 },
  { question: "Istilah untuk pemimpin regu?", options: ["Pinru", "Pratama", "Ketuaregu", "Pemimpin"], correctAnswer: 0 },
  { question: "Istilah untuk pemimpin Pramuka Penegak?", options: ["Pradana", "Pinru", "Pemimpin", "Ketua"], correctAnswer: 0 },
  { question: "Tujuan kepramukaan Indonesia?", options: ["Membentuk watak", "Pendidikan militer", "Belajar bisnis", "Wisata"], correctAnswer: 0 },
  { question: "Lambang ASEAN Pramuka?", options: ["Padi", "Bunga", "Tunas", "Bintang"], correctAnswer: 0 },
  { question: "Apa itu kiasan dasar?", options: ["Metafora kegiatan", "Hiasan kemah", "Makna warna", "Alat upacara"], correctAnswer: 0 }
];
