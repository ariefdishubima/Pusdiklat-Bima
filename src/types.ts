/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TabId =
  | 'profil'
  | 'pengurus'
  | 'program'
  | 'kalender'
  | 'berita'
  | 'materi'
  | 'pendaftaran'
  | 'alumni'
  | 'downloads'
  | 'kontak'
  | 'admin';

export interface TabItem {
  id: TabId;
  label: string;
  icon: string; // Lucide icon name
  category: 'about' | 'activity' | 'resources' | 'services';
}

export interface StrukturOrganisasi {
  jabatan: string;
  nama: string;
  foto?: string;
  npa?: string;
  pangkat?: string;
  subBidang?: string;
}

export interface ProgramDiklat {
  id: string;
  kode: string;
  nama: string;
  deskripsi: string;
  syarat: string[];
  durasi: string;
  materiPokok: string[];
  fasilitas: string[];
}

export interface KalenderKegiatan {
  id: string;
  judul: string;
  kategori: 'Kursus' | 'Rapat' | 'Kemah' | 'Workshop' | 'Peningkatan Kompetensi';
  tanggalMulai: string;
  tanggalSelesai: string;
  tempat: string;
  kuota: number;
  terdaftar: number;
  status: 'Akan Datang' | 'Berjalan' | 'Selesai';
  pendaftaranId?: string; // Links to ProgramDiklat code
}

export interface BeritaKegiatan {
  id: string;
  judul: string;
  ringkasan: string;
  konten: string;
  tanggal: string;
  kategori: 'Diklat' | 'Prestasi' | 'Dokumentasi' | 'Umum';
  gambar: string;
  penulis: string;
}

export interface MateriAjar {
  id: string;
  judul: string;
  kategori: 'KMD' | 'KML' | 'SKU/SKK' | 'Jukran' | 'Buku Saku' | 'Presentasi';
  deskripsi: string;
  fileSize: string;
  fileType: 'PDF' | 'PPTX' | 'DOCX';
  unduhCount: number;
}

export interface PretestQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface PendaftaranPeserta {
  id: string; // Unique Gen ID e.g., REG-2026-XXXX
  kegiatanId: string; // KalenderKegiatan id
  kegiatanNama: string;
  namaLengkap: string;
  nik: string;
  npaPramuka: string;
  gudep: string;
  kwarran: string; // e.g. Bima, Waru, Tanggulangin, etc.
  noHp: string;
  email: string;
  berkasUrl: string; // Mock path
  berkasName: string;
  statusVerifikasi: 'Pending' | 'Terverifikasi' | 'Ditolak';
  alasanDitolak?: string;
  tanggalDaftar: string;
  kartuCetakUrl?: string;
  nomorSertifikat?: string; // Generated on verification success complete
}

export interface AlumniLulusan {
  id: string;
  nama: string;
  tahunLulus: number;
  kategoriKursus: 'KMD' | 'KML' | 'KPD' | 'KPL';
  nomorSertifikat: string;
  kwarran: string;
  gudep: string;
  predikat: 'Sangat Baik' | 'Baik' | 'Cukup';
  riwayatPelatihan: string[];
}

export interface DownloadFile {
  id: string;
  nama: string;
  deskripsi: string;
  kategori: 'SK Panitia' | 'Surat Undangan' | 'Format Laporan' | 'Template Administrasi';
  fileSize: string;
  fileType: 'PDF' | 'DOCX' | 'ZIP';
  unduhCount: number;
}

export interface KonsultasiPengaduan {
  id: string;
  nama: string;
  email: string;
  noHp: string;
  perihal: 'Pengaduan' | 'Konsultasi' | 'Saran' | 'Pertanyaan';
  pesan: string;
  tanggal: string;
  status: 'Pending' | 'Diproses' | 'Selesai';
  jawabanAdmin?: string;
}
