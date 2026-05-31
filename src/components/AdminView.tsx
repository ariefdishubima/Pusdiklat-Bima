/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PendaftaranPeserta, KonsultasiPengaduan, AlumniLulusan, TabId, BeritaKegiatan, StrukturOrganisasi } from '../types';
import { 
  ShieldCheck, AlertTriangle, CheckCircle2, Clock, 
  Mail, MessageSquare, Clipboard, UserCheck, RefreshCw, 
  Send, Plus, Trash2, Search, BookCheck, ShieldAlert, Award, Newspaper
} from 'lucide-react';
import { motion } from 'motion/react';
import { DATA_ALUMNI } from '../data';

interface AdminViewProps {
  onBackToApp: (tabId: TabId) => void;
}

export default function AdminView({ onBackToApp }: AdminViewProps) {
  const [registrations, setRegistrations] = useState<PendaftaranPeserta[]>([]);
  const [consultations, setConsultations] = useState<KonsultasiPengaduan[]>([]);
  const [alumni, setAlumni] = useState<AlumniLulusan[]>([]);
  const [news, setNews] = useState<BeritaKegiatan[]>([]);
  
  const [pengurus, setPengurus] = useState<StrukturOrganisasi[]>([]);
  
  // Tab within admin panel
  const [adminTab, setAdminTab] = useState<'pendaftaran' | 'konsultasi' | 'berita' | 'alumni' | 'pengurus'>('pendaftaran');
  const [selectedReg, setSelectedReg] = useState<PendaftaranPeserta | null>(null);
  const [selectedCon, setSelectedCon] = useState<KonsultasiPengaduan | null>(null);
  const [replyText, setReplyText] = useState('');
  
  // Custom new alumnus form
  const [newAlumni, setNewAlumni] = useState({
    nama: '',
    tahunLulus: 2026,
    kategoriKursus: 'KMD' as any,
    nomorSertifikat: '',
    kwarran: 'Bima',
    gudep: 'GP-',
    predikat: 'Sangat Baik' as any,
    riwayat: ''
  });

  // Custom new news form
  const [newNews, setNewNews] = useState({
    judul: '',
    ringkasan: '',
    konten: '',
    kategori: 'Umum' as 'Diklat' | 'Prestasi' | 'Dokumentasi' | 'Umum',
    gambar: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    penulis: 'Kak Arief'
  });

  // Custom new trainer form
  const [newTrainer, setNewTrainer] = useState<StrukturOrganisasi>({
    nama: '',
    jabatan: '',
    subBidang: 'Tim Pelatih',
    pangkat: 'Pelatih Pembina Pramuka Dasar (KPD)',
    npa: ''
  });

  const handleCreateTrainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrainer.nama || !newTrainer.jabatan) {
      showToast('Nama dan Jabatan wajib diisi!', 'warn');
      return;
    }

    const brandNew: StrukturOrganisasi = {
      ...newTrainer,
    };

    const nextPengurus = [...pengurus, brandNew];
    setPengurus(nextPengurus);
    localStorage.setItem('pusdiklat_pengurus_data', JSON.stringify(nextPengurus));
    
    // Reset form
    setNewTrainer({ nama: '', jabatan: '', subBidang: 'Tim Pelatih', pangkat: 'Pelatih Pembina Pramuka Dasar (KPD)', npa: '' });
    showToast(`Pelatih ${brandNew.nama} berhasil ditambahkan.`);
  };

  const handleDeleteTrainer = (index: number) => {
    if (window.confirm("Hapus pelatih ini?")) {
      const nextPengurus = pengurus.filter((_, i) => i !== index);
      setPengurus(nextPengurus);
      localStorage.setItem('pusdiklat_pengurus_data', JSON.stringify(nextPengurus));
      showToast('Pelatih berhasil dihapus.');
    }
  };

  const [uiMessage, setUiMessage] = useState({ text: '', type: 'success' as 'success' | 'warn' });

  // Load datasets on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    // 1. Pendaftaran
    const regRaw = localStorage.getItem('pusdiklat_registrations');
    if (regRaw) {
      try {
        setRegistrations(JSON.parse(regRaw));
      } catch (err) {
        console.error(err);
      }
    }

    // 2. Consultations
    const conRaw = localStorage.getItem('pusdiklat_consultations');
    if (conRaw) {
      try {
        setConsultations(JSON.parse(conRaw));
      } catch (err) {
        console.error(err);
      }
    }

    // 3. Alumni
    const localAlumni = localStorage.getItem('pusdiklat_alumni_data');
    if (localAlumni) {
      try {
        setAlumni(JSON.parse(localAlumni));
      } catch (e) {
        console.error(e);
      }
    } else {
      setAlumni(DATA_ALUMNI);
      localStorage.setItem('pusdiklat_alumni_data', JSON.stringify(DATA_ALUMNI));
    }

    // 4. Berita / News
    const newsRaw = localStorage.getItem('pusdiklat_berita_data');
    if (newsRaw) {
      try {
        setNews(JSON.parse(newsRaw));
      } catch (e) {
        console.error(e);
      }
    } else {
      setNews([]);
      localStorage.setItem('pusdiklat_berita_data', JSON.stringify([]));
    }

    // 5. Pengurus / Trainers
    const pengurusRaw = localStorage.getItem('pusdiklat_pengurus_data');
    if (pengurusRaw) {
      try {
        setPengurus(JSON.parse(pengurusRaw));
      } catch (e) {
        console.error(e);
      }
    } else {
      setPengurus(DATA_PENGURUS);
      localStorage.setItem('pusdiklat_pengurus_data', JSON.stringify(DATA_PENGURUS));
    }
  };

  const showToast = (text: string, type: 'success' | 'warn' = 'success') => {
    setUiMessage({ text, type });
    setTimeout(() => setUiMessage({ text: '', type: 'success' }), 4000);
  };

  // Helper code generators
  const generateCertificateNumber = (cat: string) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const dateYear = new Date().getFullYear();
    return `1315-${cat}-${dateYear}-${randomNum}`;
  };

  // Update registration state
  const handleUpdateRegStatus = (regId: string, status: 'Pending' | 'Terverifikasi' | 'Ditolak', reason?: string) => {
    const nextList = registrations.map(r => {
      if (r.id === regId) {
        const cert = status === 'Terverifikasi' ? generateCertificateNumber(r.id.includes('KMD') ? 'KMD' : 'KML') : undefined;
        return {
          ...r,
          statusVerifikasi: status,
          nomorSertifikat: cert,
          alasanDitolak: reason || undefined
        };
      }
      return r;
    });

    setRegistrations(nextList);
    localStorage.setItem('pusdiklat_registrations', JSON.stringify(nextList));
    
    // Auto sync state for focus viewer
    const updatedViewer = nextList.find(r => r.id === regId);
    if (updatedViewer) {
      setSelectedReg(updatedViewer);
    }

    // If verified, automatically append to alumni graduates for consistent ecosystem!
    if (status === 'Terverifikasi' && updatedViewer) {
      const isExistAlumni = alumni.some(a => a.nama.toLowerCase() === updatedViewer.namaLengkap.toLowerCase());
      if (!isExistAlumni) {
        const newGrad: AlumniLulusan = {
          id: `ALM-${Math.floor(10000 + Math.random() * 90000)}`,
          nama: updatedViewer.namaLengkap,
          tahunLulus: new Date().getFullYear(),
          kategoriKursus: updatedViewer.kegiatanNama.includes('KMD') ? 'KMD' : 'KML',
          nomorSertifikat: updatedViewer.nomorSertifikat || generateCertificateNumber('KMD'),
          kwarran: updatedViewer.kwarran,
          gudep: updatedViewer.gudep,
          predikat: 'Sangat Baik',
          riwayatPelatihan: [updatedViewer.kegiatanNama, 'Narakarya I Proses Magang']
        };
        const nextAlumni = [newGrad, ...alumni];
        setAlumni(nextAlumni);
        localStorage.setItem('pusdiklat_alumni_data', JSON.stringify(nextAlumni));
      }
    }

    showToast(`Pendaftaran ${regId} berhasil di-update ke status: ${status}`);
  };

  // Handle support ticket responses
  const handleUpdateConTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCon) return;

    const nextList = consultations.map(c => {
      if (c.id === selectedCon.id) {
        return {
          ...c,
          status: 'Selesai' as const,
          jawabanAdmin: replyText || c.jawabanAdmin
        };
      }
      return c;
    });

    setConsultations(nextList);
    localStorage.setItem('pusdiklat_consultations', JSON.stringify(nextList));
    setSelectedCon(null);
    setReplyText('');
    showToast(`Jawaban berhasil dikirim, status permohonan diselesaikan.`);
  };

  // Create customized Alumnus
  const handleCreateAlumni = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlumni.nama || !newAlumni.nomorSertifikat) {
      showToast('Mohon lengkapi nama alumnus dan nomor sertifikat!', 'warn');
      return;
    }

    const brandNew: AlumniLulusan = {
      id: `ALM-${Math.floor(10000 + Math.random() * 90000)}`,
      nama: newAlumni.nama,
      tahunLulus: Number(newAlumni.tahunLulus),
      kategoriKursus: newAlumni.kategoriKursus,
      nomorSertifikat: newAlumni.nomorSertifikat,
      kwarran: newAlumni.kwarran,
      gudep: newAlumni.gudep,
      predikat: newAlumni.predikat,
      riwayatPelatihan: newAlumni.riwayat ? newAlumni.riwayat.split(',').map(s => s.trim()) : [`Kursus ${newAlumni.kategoriKursus} Bima`]
    };

    const nextAlumni = [brandNew, ...alumni];
    setAlumni(nextAlumni);
    localStorage.setItem('pusdiklat_alumni_data', JSON.stringify(nextAlumni));
    
    // reset form
    setNewAlumni({
      nama: '',
      tahunLulus: 2026,
      kategoriKursus: 'KMD',
      nomorSertifikat: '',
      kwarran: 'Bima',
      gudep: 'GP-',
      predikat: 'Sangat Baik',
      riwayat: ''
    });

    showToast(`Alumnus ${brandNew.nama} berhasil direkam ke database nasional.`);
  };

  const handleDeleteAlumni = (id: string, name: string) => {
    if (window.confirm(`Hapus data alumnus ${name} dari database?`)) {
      const nextList = alumni.filter(a => a.id !== id);
      setAlumni(nextList);
      localStorage.setItem('pusdiklat_alumni_data', JSON.stringify(nextList));
      showToast(`Alumnus ${name} dihapus.`);
    }
  };

  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.judul || !newNews.konten) {
      showToast('Mohon lengkapi judul dan konten berita!', 'warn');
      return;
    }

    const brandNew: BeritaKegiatan = {
      id: `NEWS-${Math.floor(100 + Math.random() * 899)}`,
      judul: newNews.judul,
      ringkasan: newNews.ringkasan || (newNews.konten.substring(0, 110) + '...'),
      konten: newNews.konten,
      tanggal: new Date().toISOString().split('T')[0],
      kategori: newNews.kategori,
      gambar: newNews.gambar || 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
      penulis: newNews.penulis || 'Kak Arief'
    };

    const nextNews = [brandNew, ...news];
    setNews(nextNews);
    localStorage.setItem('pusdiklat_berita_data', JSON.stringify(nextNews));

    // Reset news form
    setNewNews({
      judul: '',
      ringkasan: '',
      konten: '',
      kategori: 'Umum',
      gambar: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
      penulis: 'Kak Arief'
    });

    showToast(`Berita "${brandNew.judul}" berhasil dipublikasikan!`);
  };

  const handleDeleteNews = (id: string, judul: string) => {
    if (window.confirm(`Hapus berita: "${judul}"?`)) {
      const nextNews = news.filter(n => n.id !== id);
      setNews(nextNews);
      localStorage.setItem('pusdiklat_berita_data', JSON.stringify(nextNews));
      showToast(`Berita berhasil dihapus.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin dashboard header banner with Gold details and metadata info */}
      <div className="bg-gradient-to-br from-[#2D1B18] via-[#3E2723] to-[#4E342E] rounded-lg border border-[#3E2723] p-5.5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-y-6 translate-x-4 opacity-10 font-mono text-7xl select-none">
          ⚜
        </div>
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <span className="bg-pramuka-gold text-density-brown text-[9px] font-bold font-mono tracking-wider px-2 py-0.5 rounded shadow-3xs">
              PEMILIK & ADMIN UTAMA
            </span>
            <span className="text-stone-300 text-[11px] font-mono">ID: arief_humaspro</span>
          </div>
          <h2 className="text-base font-extrabold text-white tracking-tight flex items-center gap-1.5">
            <ShieldAlert size={18} className="text-pramuka-gold" />
            Workspace Administrasi Kak Arief
          </h2>
          <p className="text-[11px] text-stone-300 leading-snug">
            Selamat datang, <strong>Kak Arief (arief.humaspro@gmail.com)</strong>. Portal kendali terpadu untuk menyetujui kualifikasi, meninjau konsultasi, dan menerima pendaftaran pembina tingkat Cabang.
          </p>
        </div>
        <div className="shrink-0 flex gap-2 relative z-10">
          <button
            onClick={() => {
              loadData();
              showToast('Seluruh pangkalan data disinkronkan!');
            }}
            className="rounded border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-bold p-2 transition-all cursor-pointer flex items-center justify-center"
            title="Refresh Data"
          >
            <RefreshCw size={14} />
          </button>
          <button
            onClick={() => onBackToApp('profil')}
            className="rounded bg-pramuka-gold hover:bg-yellow-500 text-density-brown font-extrabold px-3 py-1.5 text-xs transition-all shadow-3xs cursor-pointer"
          >
            Kembali ke Portal Umum &rarr;
          </button>
        </div>
      </div>

      {/* Admin Tab buttons navigation */}
      <div className="flex border-b border-density-border gap-1 overflow-x-auto pb-px">
        {[
          { id: 'pendaftaran', label: 'Verifikasi Berkas Pendaftaran', badge: registrations.filter(r => r.statusVerifikasi === 'Pending').length, icon: Clipboard },
          { id: 'konsultasi', label: 'Kotak Masuk Konsultasi', badge: consultations.filter(c => c.status === 'Diproses').length, icon: Mail },
          { id: 'berita', label: 'Kelola Berita & Publikasi', badge: news.length, icon: Newspaper },
          { id: 'alumni', label: 'Inventaris & Database Alumni', badge: alumni.length, icon: UserCheck },
          { id: 'pengurus', label: 'Kelola Tim Pelatih', badge: pengurus.length, icon: Users }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setAdminTab(tab.id as any);
              setSelectedReg(null);
              setSelectedCon(null);
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold transition-all relative border-b-2 whitespace-nowrap cursor-pointer ${
              adminTab === tab.id
                ? 'border-density-brown text-density-brown bg-white'
                : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-stone-50'
            }`}
          >
            <tab.icon size={13.5} />
            <span>{tab.label}</span>
            {tab.badge > 0 && (
              <span className={`text-[9px] font-extrabold px-1.5 rounded-full ${
                tab.id === 'alumni' ? 'bg-stone-100 text-stone-750' : 'bg-red-500 text-white animate-pulse'
              }`}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Alert Ribbon */}
      {uiMessage.text && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3 rounded text-xs leading-relaxed font-semibold ${
            uiMessage.type === 'success' 
              ? 'bg-green-50 border border-green-200/50 text-green-800'
              : 'bg-amber-50 border border-amber-200/50 text-amber-800'
          }`}
        >
          {uiMessage.type === 'success' ? '✓ ' : '⚠️ '} {uiMessage.text}
        </motion.div>
      )}

      {/* RENDER ACTIVE TAB */}

      {/* TAB 1: VERIFIKASI PENDAFTARAN */}
      {adminTab === 'pendaftaran' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Main List Column */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="bg-white rounded border border-density-border p-3.5 shadow-3xs">
              <span className="text-[10px] font-mono font-bold text-density-tan-dark block uppercase py-0.5">Daftar Pendaftar Online</span>
              <p className="text-[11px] text-gray-500 mt-1">Verifikasi pendaftaran peserta diklat narakarya/KMD yang mengunggah kelengkapan berkas.</p>
            </div>

            {registrations.length === 0 ? (
              <div className="bg-stone-50 rounded border border-density-border p-8 text-center text-xs text-stone-500 font-mono">
                [!] Belum ada riwayat pendaftaran online yang masuk di portal ini.
              </div>
            ) : (
              <div className="grid gap-2.5">
                {registrations.map((reg) => {
                  const isPr = reg.id.toLowerCase().includes('kmd') || reg.kegiatanNama.includes('KMD');
                  return (
                    <div 
                      key={reg.id}
                      onClick={() => setSelectedReg(reg)}
                      className={`bg-white rounded border p-3 cursor-pointer hover:border-density-tan transition-all text-left flex justify-between items-center gap-4 ${
                        selectedReg?.id === reg.id ? 'border-density-brown ring-1 ring-density-brown shadow-3xs' : 'border-density-border shadow-4xs'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-mono font-bold text-density-brown-dark">{reg.id}</span>
                          <span className="text-[9px] font-semibold text-gray-400 font-mono">({reg.tanggalDaftar})</span>
                          <span className={`text-[8.5px] font-bold px-1.5 py-0.2 rounded font-mono ${
                            reg.statusVerifikasi === 'Terverifikasi' ? 'bg-green-100 text-green-800' :
                            reg.statusVerifikasi === 'Ditolak' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {reg.statusVerifikasi}
                          </span>
                        </div>
                        <h4 className="text-xs font-extrabold text-[#3D2B1F] leading-tight mt-1">{reg.namaLengkap}</h4>
                        <p className="text-[10px] text-gray-500 truncate w-64 sm:w-80">{reg.kegiatanNama}</p>
                      </div>
                      <div className="text-right whitespace-nowrap shrink-0">
                        <span className="text-[9px] bg-stone-100 text-stone-700 font-bold px-2 py-0.5 rounded font-mono">
                          {reg.kwarran}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Verification Editor Right Column */}
          <div className="lg:col-span-5">
            {selectedReg ? (
              <div className="bg-white rounded border border-density-border p-4.5 shadow-3xs space-y-4">
                <div className="border-b border-density-border pb-3 flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[9px] text-gray-400 font-mono uppercase block">Verifikasi Panel</span>
                    <h3 className="text-xs font-extrabold text-[#3D2B1F] truncate w-48">{selectedReg.namaLengkap}</h3>
                  </div>
                  <button 
                    onClick={() => setSelectedReg(null)}
                    className="text-[10px] font-bold text-gray-400 hover:text-gray-600 bg-stone-50 px-1.5 py-0.5 rounded"
                  >
                    Tutup
                  </button>
                </div>

                <div className="text-[11px] space-y-2 leading-relaxed">
                  <div className="grid grid-cols-2 gap-2 pb-2.5 border-b border-light border-dashed">
                    <div>
                      <span className="text-gray-400 block font-mono text-[8px]">NIK</span>
                      <span className="font-bold text-density-text">{selectedReg.nik}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block font-mono text-[8px]">NPA PRAMUKA</span>
                      <span className="font-bold text-density-text font-mono">{selectedReg.npaPramuka || '-'}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block font-mono text-[8px]">GUGUSDEPAN</span>
                      <span className="font-bold text-density-text">{selectedReg.gudep}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block font-mono text-[8px]">KORWIL/KWARRAN</span>
                      <span className="font-bold text-density-text">{selectedReg.kwarran}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block font-mono text-[8px]">NOMOR HONGKONG</span>
                      <span className="font-bold text-density-text break-words">{selectedReg.noHp}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block font-mono text-[8px]">STATUS SEKARANG</span>
                      <span className="font-extrabold text-density-brown block">{selectedReg.statusVerifikasi}</span>
                    </div>
                  </div>

                  <div className="pt-1.5 space-y-1">
                    <span className="text-gray-400 block font-mono text-[8.5px]">LAMPIRAN BERKAS MANDAT</span>
                    <div className="rounded border border-dashed border-stone-200 p-2 bg-stone-50 flex items-center justify-between gap-2.5">
                      <span className="text-[10.5px] font-mono text-gray-700 font-semibold truncate block max-w-[200px]">
                        📁 {selectedReg.berkasName || 'berkas_unduhan.pdf'}
                      </span>
                      <a 
                        href="#download"
                        onClick={(e) => { e.preventDefault(); alert("Simulasi: File lampiran pendaftaran diunduh oleh admin."); }}
                        className="text-[9.5px] font-bold text-density-brown hover:text-density-brown-dark whitespace-nowrap"
                      >
                        Lihat Berkas
                      </a>
                    </div>
                  </div>

                  {selectedReg.statusVerifikasi === 'Terverifikasi' && (
                    <div className="rounded bg-green-50 border border-green-200/40 p-3 mt-4 text-green-800 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 size={13} className="text-green-700" />
                        <span className="text-[10px] font-bold uppercase font-mono text-green-800">PENDAFTARAN DITERIMA</span>
                      </div>
                      <p className="text-[10px] leading-relaxed text-gray-650">
                        Berkas persyaratan telah diperiksa secara resmi dan pendaftaran calon peserta diklat dinyatakan <strong>Diterima</strong>. ID Registrasi Tanda Peserta:
                      </p>
                      <p className="text-xs font-mono font-bold bg-[#E8F5E9] p-1 rounded text-center border border-green-200/80 tracking-wide select-all mt-1.5 text-green-900">
                        {selectedReg.id}
                      </p>
                    </div>
                  )}

                  {selectedReg.statusVerifikasi === 'Ditolak' && (
                    <div className="rounded bg-red-50 border border-red-200/40 p-3 mt-4 text-red-800 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle size={13} />
                        <span className="text-[10px] font-bold uppercase font-mono">BERKAS AJUAN DITOLAK</span>
                      </div>
                      <p className="text-[10px] leading-relaxed text-gray-650">
                        <strong>Alasan Penolakan:</strong> {selectedReg.alasanDitolak || 'Kelengkapan berkas administrasi mandat kurang legas.'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Verification Control buttons */}
                <div className="pt-2 flex flex-col gap-1.5">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleUpdateRegStatus(selectedReg.id, 'Terverifikasi')}
                      className="rounded bg-green-700 hover:bg-green-805 text-white font-bold py-1.5 text-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
                    >
                      ✓ Terima Pendaftaran
                    </button>
                    <button
                      onClick={() => {
                        const reason = window.prompt("Berikan alasan singkat penolakan berkas:", "Berkas KTA / SK Mandat tidak jelas atau terpotong.") || '';
                        if (reason) {
                          handleUpdateRegStatus(selectedReg.id, 'Ditolak', reason);
                        }
                      }}
                      className="rounded bg-red-700 hover:bg-red-805 text-white font-bold py-1.5 text-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
                    >
                      ✕ Tolak Kelengkapan
                    </button>
                  </div>
                  <button
                    onClick={() => handleUpdateRegStatus(selectedReg.id, 'Pending')}
                    className="rounded border border-density-border hover:bg-stone-50 text-gray-600 font-semibold py-1.5 text-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Clock size={11} /> Reset ke Pending
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded border border-dashed border-density-border p-10 bg-[#FCFBF7] text-center text-xs text-gray-400 font-mono">
                [!] Klik salah satu usulan pendaftaran di sebelah kiri untuk memproses status berkas secara langsung.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: KOTAK MASUK KONSULTASI */}
      {adminTab === 'konsultasi' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Main List Column */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="bg-white rounded border border-density-border p-3.5 shadow-3xs">
              <span className="text-[10px] font-mono font-bold text-density-tan-dark block uppercase py-0.5">Layanan Keluhan & Konsultasi Online</span>
              <p className="text-[11px] text-gray-550 mt-1">Balas surat/pesan, tetapkan konfirmasi, dan berikan panduan pada andalan atau gugusdepan.</p>
            </div>

            <div className="grid gap-2.5">
              {consultations.length === 0 ? (
                <div className="bg-stone-50 rounded border border-density-border p-8 text-center text-xs text-stone-500 font-mono">
                  [!] Belum ada pesan atau pertanyaan yang masuk ke kotak pengaduan.
                </div>
              ) : (
                consultations.map((con) => (
                  <div 
                    key={con.id}
                    onClick={() => {
                      setSelectedCon(con);
                      setReplyText(con.jawabanAdmin || '');
                    }}
                    className={`bg-white rounded border p-3 cursor-pointer hover:border-density-tan transition-all text-left flex justify-between items-start gap-4 ${
                      selectedCon?.id === con.id ? 'border-density-brown ring-1 ring-density-brown shadow-3xs' : 'border-density-border shadow-4xs'
                    }`}
                  >
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-density-brown">{con.id}</span>
                        <span className={`text-[8px] font-extrabold px-1.5 rounded uppercase font-mono ${
                          con.status === 'Selesai' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {con.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-[#3D2B1F] truncate">{con.nama}</h4>
                      <p className="text-[10px] text-gray-500 truncate">{con.pesan}</p>
                    </div>
                    <div className="text-right whitespace-nowrap shrink-0">
                      <span className="text-[9px] bg-stone-100 text-[#4D3A2F] font-bold px-2 py-0.5 rounded font-mono">
                        {con.perihal}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Consultation Editor Right Column */}
          <div className="lg:col-span-6">
            {selectedCon ? (
              <form onSubmit={handleUpdateConTicket} className="bg-white rounded border border-density-border p-4.5 shadow-3xs space-y-4">
                <div className="border-b border-density-border pb-2.5 flex justify-between items-center gap-2">
                  <div>
                    <span className="text-[8.5px] text-gray-400 font-mono block">Layanan Konsultasi & Pengaduan</span>
                    <h3 className="text-xs font-extrabold text-[#3D2B1F]">{selectedCon.nama} ({selectedCon.noHp})</h3>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setSelectedCon(null)}
                    className="text-[10px] font-bold text-gray-400 hover:text-gray-600 bg-stone-50 px-1.5 py-0.5 rounded"
                  >
                    Tutup
                  </button>
                </div>

                <div className="bg-stone-50 border border-density-border/50 rounded p-3 text-xs leading-relaxed space-y-1.5">
                  <span className="text-[8px] font-bold font-mono text-density-tan-dark block">KRONOLOGI PERTANYAAN:</span>
                  <p className="text-density-text font-serif italic text-[11px] leading-relaxed">
                    "{selectedCon.pesan}"
                  </p>
                  <div className="pt-2 text-[9px] text-gray-500 font-mono">
                    Dikirim tanggal {selectedCon.tanggal} | Positif Email: <span className="underline select-all">{selectedCon.email}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-650 uppercase font-mono block">Tulis Balasan Instansi / Solusi Birokrasi</label>
                  <textarea
                    rows={4}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    required
                    placeholder="Tulis draf koordinasi balasan resmi yang dikirimkan ke email/WA bersangkutan..."
                    className="w-full rounded border border-[#DCD7CD] p-2 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  />
                  <p className="text-[9.5px] text-gray-400 font-mono">
                    *Menekan tombol di bawah otomatis merubah status tiket pengaduan menjadi <strong>Selesai</strong> dan mendistribusikan notifikasi formal.
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full rounded bg-density-brown hover:bg-density-brown-dark text-white font-bold py-2 text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-3xs"
                  >
                    <Send size={12} /> Kirim Balasan & Selesaikan Tiket
                  </button>
                </div>
              </form>
            ) : (
              <div className="rounded border border-dashed border-density-border p-10 bg-[#FCFBF7] text-center text-xs text-gray-400 font-mono">
                [!] Pilih salah satu tiket konsultasi di sebelah kiri untuk memproses serta mendistribusikan naskah balasan administrasi.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: KELOLA BERITA & PUBLIKASI */}
      {adminTab === 'berita' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Add News Article (Left Side) */}
          <div className="lg:col-span-5 bg-white rounded border border-density-border p-4 shadow-3xs space-y-4">
            <div className="border-b border-light pb-2">
              <span className="text-[9px] text-gray-400 block font-mono">PUBLIKASI BARU</span>
              <h3 className="text-xs font-extrabold text-[#3D2B1F] uppercase tracking-tight">Terbitkan Berita & Rilis Acara</h3>
            </div>

            <form onSubmit={handleCreateNews} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-650 block uppercase">Judul Berita</label>
                <input
                  type="text"
                  placeholder="Contoh: Sanggar Bakti Pusdiklatcab Bima Melaksanakan Kursus..."
                  value={newNews.judul}
                  onChange={(e) => setNewNews({ ...newNews, judul: e.target.value })}
                  className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text font-serif"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-655 block uppercase">Kategori Berita</label>
                  <select
                    value={newNews.kategori}
                    onChange={(e) => setNewNews({ ...newNews, kategori: e.target.value as any })}
                    className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text"
                  >
                    <option value="Umum">Umum</option>
                    <option value="Diklat">Diklat</option>
                    <option value="Prestasi">Prestasi</option>
                    <option value="Dokumentasi">Dokumentasi</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-655 block uppercase">Penulis / Redaksi</label>
                  <input
                    type="text"
                    value={newNews.penulis}
                    onChange={(e) => setNewNews({ ...newNews, penulis: e.target.value })}
                    className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-655 block uppercase">Tautan Gambar Sampul (Opsional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={newNews.gambar}
                  onChange={(e) => setNewNews({ ...newNews, gambar: e.target.value })}
                  className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-655 block uppercase">Ringkasan Singkat (Satu Kalimat)</label>
                <input
                  type="text"
                  placeholder="Ringkasan pendek yang tampil di daftar berita luar"
                  value={newNews.ringkasan}
                  onChange={(e) => setNewNews({ ...newNews, ringkasan: e.target.value })}
                  className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-655 block uppercase">Konten Lengkap Berita</label>
                <textarea
                  rows={6}
                  placeholder="Ketik rincian naskah rilis pers di sini. Gunakan spasi enter dua kali untuk memisahkan paragraf."
                  value={newNews.konten}
                  onChange={(e) => setNewNews({ ...newNews, konten: e.target.value })}
                  className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text leading-relaxed"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold py-2 text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus size={14} /> Terbitkan Rilis Berita Utama
              </button>
            </form>
          </div>

          {/* Published News List (Right Side) */}
          <div className="lg:col-span-7 bg-white rounded border border-density-border p-4 shadow-3xs space-y-4">
            <div className="flex items-center justify-between border-b border-light pb-2">
              <div>
                <span className="text-[9px] text-gray-400 block font-mono">MONITOR ALIRAN</span>
                <h3 className="text-xs font-extrabold text-[#3D2B1F] uppercase tracking-tight">Daftar Berita Aktif Sekarang ({news.length})</h3>
              </div>
              {news.length > 0 && (
                <button
                  onClick={() => {
                    if (window.confirm("Hapus seluruh berita yang ada sekarang secara sekaligus?")) {
                      setNews([]);
                      localStorage.setItem('pusdiklat_berita_data', JSON.stringify([]));
                      showToast("Seluruh berita telah berhasil diclear.");
                    }
                  }}
                  className="text-[10px] font-extrabold text-red-500 hover:bg-red-50 px-2 py-1 rounded border border-red-200 cursor-pointer"
                >
                  Hapus Semua Berita
                </button>
              )}
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1 font-sans">
              {news.map((item) => (
                <div key={item.id} className="flex gap-3 bg-stone-50 p-2.5 rounded border border-density-border items-start">
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    className="w-16 h-12 object-cover rounded border border-stone-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[8px] font-extrabold bg-[#FFF8E1] text-amber-800 border border-amber-200 px-1 py-0.2 rounded font-mono uppercase">
                        {item.kategori}
                      </span>
                      <span className="text-[9px] text-gray-400 font-mono">{item.tanggal}</span>
                      <span className="text-[9px] text-gray-400 font-mono">• {item.penulis}</span>
                    </div>
                    <h4 className="text-[11.5px] font-extrabold text-[#3D2B1F] leading-tight truncate font-sans">
                      {item.judul}
                    </h4>
                    <p className="text-[10px] text-gray-500 line-clamp-1 leading-normal font-sans font-normal">
                      {item.ringkasan}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteNews(item.id, item.judul)}
                    className="bg-red-500 hover:bg-red-600 text-white rounded p-1.5 transition-colors cursor-pointer shrink-0"
                    title="Hapus Berita"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}

              {news.length === 0 && (
                <div className="text-center py-12 rounded border border-dashed border-stone-300 p-6 space-y-1.5">
                  <Newspaper size={24} className="mx-auto text-gray-400" />
                  <p className="text-xs font-bold text-gray-550 leading-none">Database Berita Kosong</p>
                  <p className="text-[10.5px] text-gray-400 max-w-xs mx-auto">
                    Seluruh berita telah dibersihkan atau belum ada rilis berita yang dibuat. Ketik publikasi baru di sebelah kiri untuk menampilkan rilis sebenarnya.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INVENTARIS & DATABASE ALUMNI */}
      {adminTab === 'alumni' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Add Alumnus Left Column */}
          <div className="lg:col-span-5 bg-white rounded border border-density-border p-4 shadow-3xs space-y-4">
            <div className="border-b border-light pb-2">
              <span className="text-[9px] text-gray-400 block font-mono">INPUT MANUAL</span>
              <h3 className="text-xs font-extrabold text-[#3D2B1F] uppercase tracking-tight">Keluarkan Nomor Kelulusan Pengurus</h3>
            </div>

            <form onSubmit={handleCreateAlumni} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-600 block uppercase">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kak Sugianto, S.Pd., M.A."
                  value={newAlumni.nama}
                  onChange={(e) => setNewAlumni({...newAlumni, nama: e.target.value})}
                  className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase">Pendidikan</label>
                  <select
                    value={newAlumni.kategoriKursus}
                    onChange={(e) => {
                      const cat = e.target.value;
                      setNewAlumni({
                        ...newAlumni, 
                        kategoriKursus: cat as any,
                        nomorSertifikat: generateCertificateNumber(cat)
                      });
                    }}
                    className="w-full rounded border border-[#DCD7CD] px-2 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  >
                    <option value="KMD">KMD</option>
                    <option value="KML">KML</option>
                    <option value="KPD">KPD</option>
                    <option value="KPL">KPL</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase">Tahun Lulus</label>
                  <input
                    type="number"
                    required
                    min={1990}
                    max={2030}
                    value={newAlumni.tahunLulus}
                    onChange={(e) => setNewAlumni({...newAlumni, tahunLulus: Number(e.target.value)})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-gray-600 uppercase">Nomor Sertifikat Kelulusan</label>
                  <button
                    type="button"
                    onClick={() => setNewAlumni({...newAlumni, nomorSertifikat: generateCertificateNumber(newAlumni.kategoriKursus)})}
                    className="text-[9px] font-bold text-density-brown underline"
                  >
                    Acak Kode
                  </button>
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. 1315-KMD-2026-0928"
                  value={newAlumni.nomorSertifikat}
                  onChange={(e) => setNewAlumni({...newAlumni, nomorSertifikat: e.target.value})}
                  className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-605 block uppercase">Kwartir Ranting</label>
                  <input
                    type="text"
                    required
                    placeholder="Waru, Bima, Tanggulangin..."
                    value={newAlumni.kwarran}
                    onChange={(e) => setNewAlumni({...newAlumni, kwarran: e.target.value})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-605 block uppercase">No Gugusdepan</label>
                  <input
                    type="text"
                    required
                    placeholder="GP-05.019"
                    value={newAlumni.gudep}
                    onChange={(e) => setNewAlumni({...newAlumni, gudep: e.target.value})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-600 block uppercase">Predikat Evaluasi Akhir</label>
                <select
                  value={newAlumni.predikat}
                  onChange={(e) => setNewAlumni({...newAlumni, predikat: e.target.value as any})}
                  className="w-full rounded border border-[#DCD7CD] px-2 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                >
                  <option value="Sangat Baik">Sangat Baik</option>
                  <option value="Baik">Baik</option>
                  <option value="Cukup">Cukup</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-600 block uppercase">Pelatihan Tambahan (Pisahkan Koma)</label>
                <input
                  type="text"
                  placeholder="KMD Penggalang 2024, Karang Pamitran 2025..."
                  value={newAlumni.riwayat}
                  onChange={(e) => setNewAlumni({...newAlumni, riwayat: e.target.value})}
                  className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold py-2 text-xs transition-transform flex items-center justify-center gap-1.5 cursor-pointer shadow-3xs"
                >
                  <Plus size={14} /> Daftarkan Alumnus Baru
                </button>
              </div>
            </form>
          </div>

          {/* Database View List Right Column */}
          <div className="lg:col-span-7 bg-white rounded border border-density-border p-4.5 shadow-3xs space-y-3.5">
            <div className="border-b border-light pb-2 flex justify-between items-center gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold text-density-tan-dark block uppercase py-0.5">Database Pencarian & Inventaris</span>
                <p className="text-[11px] text-gray-550 leading-none">Database komersial lulusan di Kwartir Cabang Bima.</p>
              </div>
              <span className="text-[10px] font-bold bg-[#E5E1D8] text-density-brown px-2 py-0.5 rounded font-mono">
                {alumni.length} Jiwa Tercatat
              </span>
            </div>

            <div className="max-h-[500px] overflow-y-auto space-y-2 pr-1.5">
              {alumni.map((al) => (
                <div 
                  key={al.id}
                  className="flex items-center justify-between border-b border-[#F5F2EB]/80 pb-2.5 gap-3 hover:bg-stone-50 p-1.5 rounded"
                >
                  <div className="space-y-0.5 max-w-[80%]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[9.5px] font-bold px-1.5 bg-[#4D3A2F]/10 text-density-brown font-mono rounded">
                        {al.kategoriKursus}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 select-all font-bold">{al.nomorSertifikat}</span>
                    </div>
                    <h5 className="text-[11.5px] font-extrabold text-[#3D2B1F] leading-snug">{al.nama}</h5>
                    <p className="text-[10.5px] text-gray-550">
                      Gudep: {al.gudep} | Ranting: {al.kwarran} ({al.tahunLulus})
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteAlumni(al.id, al.nama)}
                    className="h-7 w-7 rounded bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold transition-all flex items-center justify-center cursor-pointer shrink-0"
                    title="Hapus Data Alumnus"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* TAB 4: KELOLA TIM PELATIH */}
      {adminTab === 'pengurus' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-12 bg-white rounded border border-density-border p-4 shadow-3xs space-y-4">
            <div className="border-b border-light pb-2">
              <span className="text-[9px] text-gray-400 block font-mono">KELOLA TIM</span>
              <h3 className="text-xs font-extrabold text-[#3D2B1F] uppercase tracking-tight">Manajemen Anggota Tim Pelatih Pusdiklatcab</h3>
            </div>
            
            <form onSubmit={handleCreateTrainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-650 block uppercase">Nama Pelatih</label>
                <input type="text" placeholder="Nama..." value={newTrainer.nama} onChange={(e) => setNewTrainer({...newTrainer, nama: e.target.value})} className="w-full rounded border border-density-border px-2 py-1.5 text-xs" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-650 block uppercase">Jabatan</label>
                <input type="text" placeholder="Jabatan..." value={newTrainer.jabatan} onChange={(e) => setNewTrainer({...newTrainer, jabatan: e.target.value})} className="w-full rounded border border-density-border px-2 py-1.5 text-xs" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-650 block uppercase">NPA</label>
                <input type="text" placeholder="NPA..." value={newTrainer.npa} onChange={(e) => setNewTrainer({...newTrainer, npa: e.target.value})} className="w-full rounded border border-density-border px-2 py-1.5 text-xs" />
              </div>
              <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-650 block uppercase">Pangkat</label>
                  <select value={newTrainer.pangkat} onChange={(e) => setNewTrainer({...newTrainer, pangkat: e.target.value})} className="w-full rounded border border-density-border px-2 py-1.5 text-xs">
                    <option value="Pelatih Pembina Pramuka Dasar (KPD)">KPD</option>
                    <option value="Pelatih Pembina Pramuka Lanjutan (KPL)">KPL</option>
                  </select>
              </div>
              <button type="submit" className="rounded bg-density-brown text-white font-bold py-2 text-xs flex items-center justify-center gap-1.5">
                <Plus size={14} /> Tambah Pelatih
              </button>
            </form>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {pengurus.map((p, idx) => (
                <div key={idx} className="border border-density-border p-3 rounded flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold">{p.nama || 'Belum diisi'}</h4>
                    <p className="text-[10px]">{p.jabatan}</p>
                  </div>
                  <button onClick={() => handleDeleteTrainer(idx)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
