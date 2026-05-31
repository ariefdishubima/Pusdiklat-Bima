/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DOWNLOAD_FILES } from '../data';
import { Search, FileSpreadsheet, FileDown, Layers, CheckCircle2, ChevronRight, FileArchive, Download, BookCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { DownloadFile } from '../types';

export default function DownloadCenterView() {
  const [downloadList, setDownloadList] = useState<DownloadFile[]>(DOWNLOAD_FILES);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<string>('Semua');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  const categories = ['Semua', 'SK Panitia', 'Surat Undangan', 'Format Laporan', 'Template Administrasi'];

  const handleDownload = (itemId: string, itemTitle: string) => {
    setDownloadingId(itemId);
    
    setTimeout(() => {
      setDownloadList(prev => prev.map(item => {
        if (item.id === itemId) {
          return { ...item, unduhCount: item.unduhCount + 1 };
        }
        return item;
      }));
      setDownloadingId(null);
      setShowToast(`Unduh berkas "${itemTitle}" berhasil disimpan.`);
      setTimeout(() => setShowToast(null), 3000);
    }, 1000);
  };

  const filteredFiles = downloadList.filter(file => {
    const matchesSearch = file.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          file.deskripsi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = activeTab === 'Semua' || file.kategori === activeTab;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Dynamic toast for file save confirmation */}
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
            Download Center Administrasi
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Unduh format SK Panitia, format surat undangan, templat laporan narakarya, maupun format administrasi buku kas keuangan Gugusdepan.
          </p>
        </div>

        {/* Categories tabs selector */}
        <div className="flex flex-wrap gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`rounded px-2.5 py-1 text-[10px] font-bold transition-all ${
                activeTab === cat
                  ? 'bg-density-brown text-white shadow-3xs'
                  : 'bg-density-bg text-density-text border border-density-border hover:bg-[#E5E1D8]/45'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filter and stats row */}
      <div className="grid gap-3 md:grid-cols-12 items-center">
        <div className="md:col-span-8 flex items-center gap-2 bg-white rounded border border-[#DCD7CD] px-3 py-1.5 focus-within:border-density-tan transition-all shadow-3xs">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Cari surat tugas, format laporan narakarya, template administrasi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent border-none text-xs text-density-text outline-none placeholder-gray-400 font-sans py-0.5"
          />
        </div>
        <div className="md:col-span-4 flex justify-end text-[10px] text-gray-500 font-mono gap-3">
          <span>Total format: <strong className="text-density-text font-bold">{downloadList.length}</strong></span>
          <span>Hasil: <strong className="text-density-brown font-bold">{filteredFiles.length}</strong></span>
        </div>
      </div>

      {/* Files Stream Board */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredFiles.map((file) => {
          const isDownloading = downloadingId === file.id;

          return (
            <div
              key={file.id}
              className="bg-white rounded border border-density-border p-4 shadow-3xs hover:border-density-tan/50 transition-all flex gap-3.5"
            >
              {/* Left icon wrapper */}
              <div className="shrink-0">
                <div className={`h-10 w-10 rounded border border-density-border/40 flex items-center justify-center ${
                  file.fileType === 'ZIP' 
                    ? 'bg-amber-50 text-amber-800' 
                    : file.fileType === 'PDF' 
                      ? 'bg-red-50 text-red-800'
                      : 'bg-blue-50 text-blue-800'
                }`}>
                  {file.fileType === 'ZIP' ? (
                    <FileArchive size={18} />
                  ) : (
                    <FileSpreadsheet size={18} />
                  )}
                </div>
              </div>

              {/* Right text & download block */}
              <div className="flex-1 flex flex-col justify-between space-y-2">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[9px] text-gray-450 font-mono font-bold">
                    <span className="text-density-brown uppercase">{file.kategori}</span>
                    <span>{file.fileType} • {file.fileSize}</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#3D2B1F] leading-snug">{file.nama}</h4>
                  <p className="text-[11px] text-gray-500 leading-normal line-clamp-2">{file.deskripsi}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-density-border/50 text-[10px] font-mono">
                  <span className="text-gray-450">
                    Diunduh: <strong className="text-density-text">{file.unduhCount}x</strong>
                  </span>

                  <button
                    onClick={() => handleDownload(file.id, file.nama)}
                    disabled={!!downloadingId}
                    className={`flex items-center gap-1 font-bold text-[10px] px-2.5 py-1.2 rounded transition-all ${
                      isDownloading
                        ? 'bg-[#D2B48C]/20 text-density-brown border border-density-border/50 cursor-wait'
                        : 'bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] shadow-3xs cursor-pointer'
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
                        Unduh Templat
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredFiles.length === 0 && (
          <div className="col-span-2 text-center py-10 bg-[#FBF9F5] rounded border border-dashed border-density-border text-gray-450 text-xs shadow-3xs">
            Tidak ditemukan berkas template yang sesuai dengan istilah pencarian Anda.
          </div>
        )}
      </div>

      {/* Extra helper tip */}
      <div className="bg-[#F9F7F2] rounded border border-density-border p-4 text-[11px] text-gray-7 bg-[#F9F7F2] flex items-start gap-3 shadow-3xs">
        <CheckCircle2 size={14} className="text-density-tan-dark mt-0.5 shrink-0" />
        <p className="leading-relaxed text-gray-600">
          <strong>Perhatian:</strong> Seluruh format laporan dan berkas keuangan di atas dirancang resmi oleh tim administrasi Pusdiklatcab Bima Paramantiri sesuai AD/ART Gerakan Pramuka terbaru. Untuk pengajuan SK kepanitiaan mandiri tingkat Ranting silakan diskusikan via formulir konsultasi online.
        </p>
      </div>
    </div>
  );
}
