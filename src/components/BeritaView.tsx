/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowLeft, Image as ImageIcon, Video, FolderGit, FileText, Newspaper } from 'lucide-react';
import { motion } from 'motion/react';
import { BeritaKegiatan } from '../types';

export default function BeritaView() {
  const [selectedArticle, setSelectedArticle] = useState<BeritaKegiatan | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('Semua');
  const [newsList, setNewsList] = useState<BeritaKegiatan[]>([]);

  // Load news from localStorage on mount. Default to empty array per user request.
  useEffect(() => {
    const cached = localStorage.getItem('pusdiklat_berita_data');
    if (cached) {
      try {
        setNewsList(JSON.parse(cached));
      } catch (e) {
        console.error(e);
      }
    } else {
      // User requested to delete all existing news to replace them later.
      setNewsList([]);
      localStorage.setItem('pusdiklat_berita_data', JSON.stringify([]));
    }
  }, []);

  const categories = ['Semua', 'Diklat', 'Prestasi', 'Dokumentasi', 'Umum'];

  const filteredNews = filterCategory === 'Semua'
    ? newsList
    : newsList.filter(item => item.kategori === filterCategory);

  // Galleri Dokumentasi Data
  const galeriDokumentasi = [
    {
      url: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=600',
      caption: 'Upacara Pembukaan KMD Penggalang Ke-61 Bima Paramantiri',
      type: 'foto'
    },
    {
      url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600',
      caption: 'Pelatihan Manajemen Kelas Andragogi Pembina Pramuka',
      type: 'foto'
    },
    {
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
      caption: 'Praktik Pertolongan Kedaruratan bersama SAKA Bakti Husada',
      type: 'foto'
    },
    {
      url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600',
      caption: 'Penjelajahan Malam Pramuka Penegak Bima Paramantiri di Buper Suko',
      type: 'foto'
    },
    {
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600',
      caption: 'Kemah Evaluasi Lulusan Pelatih Pembina Pramuka Dasar',
      type: 'foto'
    },
    {
      url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=600',
      caption: 'Workshop Digitalisasi Gugusdepan dan Pengisian SKU Baru',
      type: 'foto'
    }
  ];

  const [activeMedia, setActiveMedia] = useState<typeof galeriDokumentasi[0] | null>(null);

  return (
    <div className="space-y-6">
      {/* Article Detail View */}
      {selectedArticle ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 bg-white rounded border border-density-border p-5 shadow-3xs"
        >
          <button
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-2 text-[11px] font-bold text-density-brown hover:text-density-brown-dark transition-colors mb-2 bg-density-bg hover:bg-[#E5E1D8]/45 px-3 py-1.5 rounded"
          >
            <ArrowLeft size={12} />
            Kembali ke Daftar Berita & Laporan
          </button>

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-[10px] text-gray-500 font-medium font-mono">
              <span className="rounded bg-density-brown/10 text-density-brown px-1.5 py-0.5 font-bold uppercase tracking-wide">
                {selectedArticle.kategori}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {selectedArticle.tanggal}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <User size={11} />
                {selectedArticle.penulis}
              </span>
            </div>

            <h1 className="text-base md:text-xl font-extrabold text-[#3D2B1F] font-sans tracking-tight leading-snug">
              {selectedArticle.judul}
            </h1>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded bg-density-bg border border-density-border shadow-inner">
            <img
              src={selectedArticle.gambar}
              alt={selectedArticle.judul}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="prose max-w-none text-density-text/95 leading-relaxed space-y-3">
            {selectedArticle.konten.split('\n\n').map((para, idx) => (
              <p key={idx} className="text-xs leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <div className="border-t border-density-border pt-4 mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between text-[10px] text-gray-500 font-medium">
            <span>Bima, Indonesia</span>
            <span>Undang-Undang RI Nomor 12 Tahun 2010</span>
          </div>
        </motion.div>
      ) : (
        /* News List + Media Gallery Grid */
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-density-border pb-4">
            <div>
              <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
                Berita dan Dokumentasi Cabang
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Ikuti perkembangan diklat kepramukaan Bima Paramantiri, prestasi pembina, dokumentasi foto, dan laporan pelaksanaan kursus.
              </p>
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`rounded px-2 py-1 text-[10px] font-bold transition-all ${
                    filterCategory === cat
                      ? 'bg-density-brown text-white shadow-3xs'
                      : 'bg-density-bg text-density-text border border-density-border hover:bg-[#E5E1D8]/45'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured News Block */}
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* News Stream Columns */}
            <div className="lg:col-span-8 space-y-3.5">
              <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block">
                Kegiatan & Laporan Terkini
              </span>

              <div className="space-y-3">
                {filteredNews.map((news) => (
                  <div
                    key={news.id}
                    className="group bg-white rounded border border-density-border overflow-hidden shadow-3xs hover:border-density-tan/50 transition-all duration-150 grid gap-3 sm:grid-cols-12"
                  >
                    {/* news thumbnail image */}
                    <div className="relative aspect-video sm:aspect-auto sm:h-full sm:col-span-4 overflow-hidden bg-density-bg shrink-0">
                      <img
                        src={news.gambar}
                        alt={news.judul}
                        className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* text contents */}
                    <div className="p-4 sm:col-span-8 flex flex-col justify-between space-y-2">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-[9px] text-gray-500 font-mono">
                          <span className="rounded bg-density-brown/10 text-density-brown px-1.5 py-0.5 font-bold uppercase">
                            {news.kategori}
                          </span>
                          <span>•</span>
                          <span>{news.tanggal}</span>
                        </div>
                        <h4 className="text-xs font-bold text-[#3D2B1F] group-hover:text-density-brown transition-colors line-clamp-2 leading-snug">
                          {news.judul}
                        </h4>
                        <p className="text-[11px] text-gray-550 line-clamp-2 leading-relaxed">
                          {news.ringkasan}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1.5 border-t border-density-border/50">
                        <span className="text-gray-400 font-mono text-[9px]">Oleh: {news.penulis}</span>
                        <button
                          onClick={() => setSelectedArticle(news)}
                          className="font-bold text-density-brown hover:text-density-brown-dark hover:underline transition-all flex items-center gap-1 text-[10px]"
                        >
                          Baca Selengkapnya →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredNews.length === 0 && (
                  <div className="text-center py-10 bg-density-bg border border-dashed border-density-border rounded text-gray-550 text-xs p-6 space-y-2">
                    <Newspaper size={28} className="mx-auto text-density-tan-dark opacity-60" />
                    <p className="font-bold text-density-brown leading-tight">Belum Ada Berita Kepramukaan Resmi</p>
                    <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
                      Semua berita kepramukaan telah diclear oleh administrator. Bagi Pemilik/Admin (Kak Arief), gunakan menu <strong>Workspace Administrasi</strong> untuk mulai menulis dan menerbitkan rilis berita yang sebenarnya.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar Media Gallery Columns */}
            <div className="lg:col-span-4 space-y-3.5">
              <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block">
                Galeri Dokumentasi Foto
              </span>

              <div className="bg-white rounded border border-density-border p-4 shadow-3xs space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {galeriDokumentasi.map((media, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveMedia(media)}
                      className="group relative aspect-square w-full rounded overflow-hidden bg-density-bg border border-density-border shadow-3xs block focus:outline-none"
                    >
                      <img
                        src={media.url}
                        alt={media.caption}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center pointer-events-none">
                        <ImageIcon size={18} className="text-white" />
                      </div>
                    </button>
                  ))}
                </div>

                <div className="bg-[#F9F7F2] border border-density-border p-3 rounded space-y-1">
                  <h5 className="text-[11px] font-bold text-density-brown flex items-center gap-1">
                    <FileText size={12} className="text-density-tan-dark" />
                    Laporan Pelaksanaan Diklat
                  </h5>
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    Setiap diklat dilaporkan secara tertulis dan dikirim ke Kwartir Daerah Provinsi Jawa Timur serta dinas pembina Bima.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Photo Lightbox Popup Modal */}
      {activeMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="relative max-w-lg w-full bg-white rounded border border-density-border overflow-hidden shadow-2xl p-4 space-y-3">
            <button
              onClick={() => setActiveMedia(null)}
              className="absolute right-4 top-4 font-bold text-density-brown hover:text-black text-[10px] uppercase cursor-pointer tracking-wider"
            >
              Tutup [✕]
            </button>
            <div className="aspect-video w-full rounded overflow-hidden border border-density-border bg-[#F9F7F2]">
              <img
                src={activeMedia.url}
                alt={activeMedia.caption}
                className="h-full w-full object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs font-bold text-density-text text-center font-sans leading-relaxed">
              {activeMedia.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
