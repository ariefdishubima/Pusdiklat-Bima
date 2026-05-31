/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MATERI_AJAR } from '../data';
import { 
  Search, 
  Download, 
  BookCheck, 
  BookOpen, 
  X, 
  Clock, 
  Compass, 
  Layers, 
  FileText, 
  ChevronRight, 
  HelpCircle,
  Award,
  BookOpenCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { MateriAjar } from '../types';
import { KMD_DETAILED_MODULES, KmdModule } from '../data_kmd_modules';
import PretestView from './PretestView';

export default function MateriView() {
  const [materiList, setMateriList] = useState<MateriAjar[]>(MATERI_AJAR);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeKategori, setActiveKategori] = useState<string>('Semua');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  // KMD Interactive Modul states
  const [openedKmdModal, setOpenedKmdModal] = useState<boolean>(false);
  const [openedPretestModal, setOpenedPretestModal] = useState<boolean>(false);
  const [openedPretestCodeModal, setOpenedPretestCodeModal] = useState<boolean>(false);
  const [accessCode, setAccessCode] = useState<string>('');
  const [selectedModule, setSelectedModule] = useState<KmdModule>(KMD_DETAILED_MODULES[0]);
  const [modalSearchTerm, setModalSearchTerm] = useState<string>('');

  const kategoris = ['Semua', 'KMD', 'KML', 'SKU/SKK', 'Jukran', 'Buku Saku', 'Presentasi'];

  const handleDownloadSimulation = (itemId: string, itemTitle: string) => {
    setDownloadingId(itemId);
    
    // Simulate a brief downloading delay for premium micro-experience
    setTimeout(() => {
      setMateriList(prev => prev.map(m => {
        if (m.id === itemId) {
          return { ...m, unduhCount: m.unduhCount + 1 };
        }
        return m;
      }));
      setDownloadingId(null);
      
      // Open a simulated soft toast
      setShowToast(`Unduh berhasil: "${itemTitle}" telah disimpan.`);
      setTimeout(() => setShowToast(null), 3000);
    }, 1200);
  };

  const filteredMateri = materiList.filter(item => {
    const matchesSearch = item.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.deskripsi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = activeKategori === 'Semua' || item.kategori === activeKategori;
    return matchesSearch && matchesCat;
  });

  // Filter subchapters within modules based on search in KMD popup
  const isQueryMatchingSubchapter = (sub: any, query: string) => {
    return sub.judul.toLowerCase().includes(query) || 
           sub.kode.includes(query) || 
           sub.deskripsi.toLowerCase().includes(query) ||
           sub.isiRingkas.some((line: string) => line.toLowerCase().includes(query));
  };

  const filteredKmdModules = KMD_DETAILED_MODULES.filter(mod => {
    if (!modalSearchTerm) return true;
    const query = modalSearchTerm.toLowerCase();
    const matchModHeader = mod.judul.toLowerCase().includes(query) || mod.deskripsi.toLowerCase().includes(query);
    const matchSub = mod.subChapters.some(sub => isQueryMatchingSubchapter(sub, query));
    return matchModHeader || matchSub;
  });

  return (
    <div className="space-y-6">
      {/* Soft overlay Toast Notification for download */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-density-brown text-[#FDFCF8] border border-density-brown-dark px-4 py-2.5 rounded shadow-lg text-xs font-semibold flex items-center gap-2 max-w-sm animate-bounce">
          <BookCheck size={14} className="text-density-tan shrink-0 animate-pulse" />
          <span>{showToast}</span>
        </div>
      )}

      {/* Header Info */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-density-border pb-4">
        <div>
          <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
            Materi Pembelajaran & Kurikulum
          </h2>
          <p className="text-xs text-gray-550 mt-1">
            Unduh silabus modul KMD/KML, petunjuk penyelenggaraan (Jukran) kwarnas, dan buku saku pelatih pramuka.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-1">
          {kategoris.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveKategori(cat)}
              className={`rounded px-2.5 py-1 text-[10px] font-bold transition-all ${
                activeKategori === cat
                  ? 'bg-density-brown text-white shadow-3xs'
                  : 'bg-density-bg text-density-text border border-density-border hover:bg-[#E5E1D8]/45'
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() => setOpenedPretestCodeModal(true)}
            className="rounded px-2.5 py-1 text-[10px] font-bold bg-amber-600 text-white hover:bg-amber-700 transition-all shadow-3xs"
          >
            Pretest KMD
          </button>
        </div>
      </div>

      {/* Filter and stats row */}
      <div className="grid gap-3 md:grid-cols-12 items-center">
        <div className="md:col-span-8 flex items-center gap-2 bg-white rounded border border-density-border px-3 py-1.5 focus-within:border-density-tan focus-within:ring-1 focus-within:ring-density-tan/15 transition-all">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Cari modul ajar, materi KMD, SKU pramuka, dll..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent border-none text-xs text-density-text placeholder-gray-400 outline-none py-1 font-sans"
          />
        </div>
        <div className="md:col-span-4 flex justify-end text-[10px] text-gray-550 font-mono gap-3">
          <span>Katalog: <strong className="text-density-text font-extrabold">{materiList.length}</strong></span>
          <span>Hasil: <strong className="text-density-brown font-extrabold">{filteredMateri.length}</strong></span>
        </div>
      </div>

      {/* Library Material Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {filteredMateri.map((item) => {
          const isDownloading = downloadingId === item.id;
          
          return (
            <div
              key={item.id}
              className="bg-white rounded border border-density-border p-4.5 shadow-3xs hover:border-density-tan/50 transition-all duration-150 flex flex-col justify-between space-y-3"
            >
              {/* Type and Format Block */}
              <div className="flex items-center justify-between">
                <span className="rounded bg-density-brown/10 text-density-brown px-1.5 py-0.5 text-[9px] font-bold">
                  {item.kategori}
                </span>

                <span className={`rounded font-mono text-[9px] px-1.5 py-0.5 font-bold ${
                  item.fileType === 'PDF' 
                    ? 'bg-red-50 text-red-800 border border-red-200/40' 
                    : item.fileType === 'PPTX' 
                      ? 'bg-orange-50 text-orange-850 border border-orange-200/40' 
                      : 'bg-blue-50 text-blue-800 border border-blue-200/40'
                }`}>
                  {item.fileType} • {item.fileSize}
                </span>
              </div>

              {/* Title descriptions */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-density-text leading-snug line-clamp-2 h-9 hover:text-density-brown transition-colors">
                  {item.judul}
                </h4>
                <p className="text-[11px] text-gray-550 line-clamp-3 leading-relaxed">
                  {item.deskripsi}
                </p>
              </div>

              {/* Downloads action row & KMD Portal launcher */}
              <div className="border-t border-density-border/55 pt-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] text-gray-455 font-mono">
                  <span>Unduh: <strong className="text-density-text">{item.unduhCount.toLocaleString()}x</strong></span>
                  {item.kategori === 'KMD' && (
                    <span className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded font-bold text-[9px] border border-emerald-100">
                      Modul Interaktif Aktif
                    </span>
                  )}
                </div>

                <div className="flex gap-2 w-full pt-1">
                  {item.kategori === 'KMD' && (
                    <button
                      onClick={() => setOpenedKmdModal(true)}
                      className="flex-1 flex items-center justify-center gap-1 text-[10px] px-2 py-1.5 rounded font-bold border border-density-brown text-density-brown bg-amber-50/20 hover:bg-amber-50/60 shadow-3xs transition-all"
                    >
                      <BookOpen size={11} />
                      Baca Interaktif
                    </button>
                  )}

                  <button
                    onClick={() => handleDownloadSimulation(item.id, item.judul)}
                    disabled={!!downloadingId}
                    className={`flex-1 flex items-center justify-center gap-1.5 text-[10px] px-2 py-1.5 rounded font-bold transition-all ${
                      isDownloading
                        ? 'bg-[#D2B48C]/20 text-density-brown border border-density-border/60 cursor-wait'
                        : 'bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] shadow-3xs'
                    }`}
                  >
                    {isDownloading ? (
                      <>
                        <div className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-density-brown border-t-transparent" />
                        Proses...
                      </>
                    ) : (
                      <>
                        <Download size={11} />
                        Unduh PDF
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredMateri.length === 0 && (
          <div className="col-span-3 text-center py-12 bg-density-bg rounded border border-dashed border-density-border text-gray-550 shadow-3xs">
            <p className="text-xs font-bold text-density-text">Materi yang Anda cari tidak dapat ditemukan.</p>
            <p className="text-[11px] mt-1 text-gray-400">Coba masukkan kata kunci yang berbeda atau ganti filter kategori.</p>
          </div>
        )}
      </div>

      {/* Jukran Highlights */}
      <div className="bg-[#F9F7F2] rounded border border-density-border p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-3xs">
        <div className="space-y-1 max-w-2xl">
          <h4 className="text-xs font-extrabold text-[#3D2B1F] flex items-center gap-1.5 uppercase font-sans tracking-wide">
            <BookCheck size={14} className="text-density-tan-dark" />
            Ingin Mengajukan Sertifikasi Penilaian Mandiri?
          </h4>
          <p className="text-[11px] text-gray-600 leading-relaxed">
            Pusdiklatcab Bima Paramantiri berkomitmen mematuhi Jukran Kwarnas Nomor 179 Tahun 2008. Seluruh berkas panduan narakarya wajib dikoordinasikan lengkap kepada koordinator tim pelatnas untuk validasi kelulusan.
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <span className="text-[10px] text-gray-500 font-mono">AD/ART Pramuka Jukran 179</span>
        </div>
      </div>

      {/* Majestic Interactive KMD Book Reader Modal */}
      {openedKmdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs transition-opacity duration-150">
          <div className="relative w-full max-w-5xl h-[88vh] bg-[#FDFCF8] rounded-md border border-[#3D2B1F]/30 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-4 bg-density-brown text-[#FDFCF8] border-b border-[#3D2B1F] flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-[#FDFCF8]/10 rounded">
                  <Compass className="text-density-tan shrink-0 animate-spin-slow" size={18} />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider font-sans">
                    Panduan Kursus Pembina Pramuka Mahir Tingkat Dasar (KMD)
                  </h3>
                  <p className="text-[10px] text-density-tan/85 mt-0.5 font-mono">
                    Keputusan Kwartir Nasional Gerakan Pramuka Nomor 200 Tahun 2011 • Kurikulum Resmi 70 JPL
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setOpenedKmdModal(false)}
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white"
                title="Tutup Modul"
              >
                <X size={16} />
              </button>
            </div>

            {/* Inner Content Section: Split Screen layout */}
            <div className="flex-1 flex overflow-hidden">
              
              {/* Left Column: Chapters / Modular Navigation Panel */}
              <div className="w-1/3 sm:w-80 border-r border-density-border bg-[#F9F7F2] flex flex-col justify-between overflow-y-auto">
                <div className="p-3.5 space-y-4">
                  {/* Search in Modules */}
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider font-bold text-gray-450 font-sans">Pencarian Cepat Modul</label>
                    <div className="flex items-center gap-1.5 bg-white border border-density-border rounded px-2 py-1 focus-within:border-density-tan">
                      <Search size={11} className="text-gray-400 shrink-0" />
                      <input 
                        type="text"
                        placeholder="Cari kurikulum, materi, simpul..."
                        value={modalSearchTerm}
                        onChange={(e) => {
                          setModalSearchTerm(e.target.value);
                          // select first item of filtered list on change
                          const matched = KMD_DETAILED_MODULES.filter(mod => {
                            const q = e.target.value.toLowerCase();
                            return mod.judul.toLowerCase().includes(q) || 
                                   mod.deskripsi.toLowerCase().includes(q) ||
                                   mod.subChapters.some(sub => isQueryMatchingSubchapter(sub, q));
                          });
                          if (matched.length > 0 && !matched.includes(selectedModule)) {
                            setSelectedModule(matched[0]);
                          }
                        }}
                        className="w-full bg-transparent text-[11px] text-density-text outline-none font-sans"
                      />
                    </div>
                  </div>

                  {/* Syllabus lists grouped by Babak */}
                  <div className="space-y-3">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-gray-450 block">Daftar Isi Kurikulum KMD</span>
                    
                    <div className="space-y-1.5">
                      {filteredKmdModules.map((mod) => {
                        const isSelected = selectedModule.id === mod.id;
                        
                        return (
                          <button
                            key={mod.id}
                            onClick={() => setSelectedModule(mod)}
                            className={`w-full text-left p-2 rounded transition-all text-xs flex flex-col space-y-1 border ${
                              isSelected
                                ? 'bg-white border-density-tan shadow-3xs'
                                : 'border-transparent hover:bg-stone-200/30'
                            }`}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className={`text-[8px] font-sans font-extrabold uppercase px-1 rounded ${
                                mod.babak.includes('Pengantar') 
                                  ? 'bg-amber-100 text-amber-900' 
                                  : mod.babak.includes('Inti') 
                                    ? 'bg-emerald-100 text-emerald-950' 
                                    : mod.babak.includes('Pelengkap') 
                                      ? 'bg-blue-100 text-blue-900' 
                                      : 'bg-[#D2B48C]/40 text-[#4E3629]'
                              }`}>
                                {mod.babak.replace('Babak ', '')}
                              </span>
                              <span className="text-[8px] font-mono text-gray-500 font-semibold">{mod.totalDurasi.split(' ')[0]} JPL</span>
                            </div>

                            <div className="font-bold text-density-text leading-snug text-[11px] line-clamp-1">
                              {mod.judul.replace('Modul ' + mod.id.slice(-1) + ': ', '')}
                            </div>
                          </button>
                        );
                      })}

                      {filteredKmdModules.length === 0 && (
                        <div className="text-center py-6 text-stone-500 text-[10px] font-mono italic">
                          Tidak ada modul yang cocok.
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer and Certificate Validation Link */}
                <div className="p-3 bg-stone-100 border-t border-density-border text-[9px] text-[#4E3629] font-mono space-y-1 flex items-center gap-2">
                  <Award size={14} className="text-density-tan shrink-0 animate-pulse" />
                  <span>Materi andragogi ini wajib diujikan pada Narakarya I.</span>
                </div>
              </div>

              {/* Right Column: Reading Detail Panel */}
              <div className="flex-1 bg-white p-5 overflow-y-auto flex flex-col justify-between">
                <div className="space-y-5">
                  
                  {/* Module header information card */}
                  <div className="bg-[#F9F7F2] rounded border border-density-border p-4 shadow-3xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider font-sans bg-density-brown text-white px-2 py-0.5 rounded shadow-3xs">
                        {selectedModule.babak}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] text-density-brown font-mono font-bold">
                        <Clock size={12} />
                        {selectedModule.totalDurasi}
                      </div>
                    </div>

                    <h4 className="text-xs sm:text-sm font-extrabold text-density-text font-sans">
                      {selectedModule.judul}
                    </h4>
                    <p className="text-[11px] text-gray-650 leading-relaxed font-sans">
                      {selectedModule.deskripsi}
                    </p>
                  </div>

                  {/* Subchapters details mapping */}
                  <div className="space-y-4">
                    <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-gray-500 border-b border-density-border pb-1 font-sans">
                      Sub-Materi & Pokok Bahasan Kursus :
                    </h5>

                    <div className="space-y-3.5">
                      {selectedModule.subChapters.map((sub) => {
                        const isQueryMatch = modalSearchTerm && isQueryMatchingSubchapter(sub, modalSearchTerm.toLowerCase());
                        
                        return (
                          <div 
                            key={sub.kode} 
                            className={`p-3.5 rounded border transition-colors ${
                              isQueryMatch 
                                ? 'bg-[#FCF9ED] border-amber-300 shadow-3xs ring-1 ring-amber-300/20' 
                                : 'bg-white border-density-border/70 hover:border-density-border shadow-3xs'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-0.5">
                                <h6 className="text-[11px] font-extrabold text-[#3D2B1F] font-sans flex items-center gap-1.5">
                                  <span className="inline-flex items-center justify-center bg-density-brown text-white w-4 h-4 rounded text-[9px] font-mono shadow-3xs">
                                    {sub.kode}
                                  </span>
                                  {sub.judul}
                                </h6>
                                <p className="text-[10px] text-gray-550 leading-normal font-sans italic mt-1 pl-5">
                                  {sub.deskripsi}
                                </p>
                              </div>

                              <span className="shrink-0 bg-density-bg border border-density-border rounded text-[9px] font-mono px-1.5 py-0.5 text-gray-500 font-bold">
                                {sub.durasi}
                              </span>
                            </div>

                            {/* Deep summaries parsed bullet lists */}
                            <div className="mt-3 pl-5 space-y-2 border-l border-density-border/80 outline-none">
                              {sub.isiRingkas.map((paragraph, pIdx) => (
                                <p key={pIdx} className="text-[11px] text-gray-700 leading-relaxed font-sans flex items-start gap-1.5">
                                  <ChevronRight size={10} className="text-density-brown shrink-0 mt-1" />
                                  <span>{paragraph}</span>
                                </p>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Reader actions buttons */}
                <div className="border-t border-density-border pt-4 mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-sans">
                  <div className="text-[10px] text-gray-500 flex items-center gap-1 tooltip">
                    <HelpCircle size={12} className="text-[#8B5A2B]" />
                    <span>Lulus KMD mewajibkan pencapaian masa Narakarya I dalam kurun waktu 1 tahun.</span>
                  </div>

                  <button
                    onClick={() => {
                      setOpenedKmdModal(false);
                      handleDownloadSimulation("MAT-001", "Buku Saku Panduan Resmi Kursus Mahir Dasar (KMD) Edisi Terbaru");
                    }}
                    className="self-end bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] text-[10px] px-3.5 py-1.5 rounded font-bold shadow-3xs transition-all flex items-center gap-1.5"
                  >
                    <Download size={11} />
                    Unduh Dokumen Asli PDF KMD
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* Pretest Access Code Modal */}
      {openedPretestCodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
          <div className="bg-white p-6 rounded-md shadow-2xl space-y-4 w-full max-w-sm border border-density-border">
            <h3 className="font-bold text-sm text-density-text">Masukkan Kode Akses Pretest</h3>
            <input 
               type="password" 
               value={accessCode} 
               onChange={(e) => setAccessCode(e.target.value)} 
               className="w-full border border-density-border rounded p-2 text-sm text-density-text"
               placeholder="Kode Akses..."
            />
            <div className="flex gap-2">
               <button onClick={() => setOpenedPretestCodeModal(false)} className="px-4 py-2 bg-gray-100 rounded text-xs font-bold text-gray-700">Batal</button>
               <button onClick={() => {
                 if(accessCode === 'KMD2026') {
                   setOpenedPretestModal(true);
                   setOpenedPretestCodeModal(false);
                   setAccessCode('');
                 } else {
                   setShowToast('Kode salah!');
                 }
               }} className="px-4 py-2 bg-density-brown text-white rounded text-xs font-bold">Buka Pretest</button>
            </div>
          </div>
        </div>
      )}

      {/* Pretest Modal */}
      {openedPretestModal && (
        <PretestView onClose={() => setOpenedPretestModal(false)} />
      )}
    </div>
  );
}
