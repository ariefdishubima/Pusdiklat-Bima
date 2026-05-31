/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { KALENDER_KEGIATAN } from '../data';
import { Calendar, MapPin, Users, Filter, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { KalenderKegiatan } from '../types';

interface KalenderViewProps {
  onRegisterClick: (courseCode: string, searchEventId?: string) => void;
}

export default function KalenderView({ onRegisterClick }: KalenderViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const categories = ['Semua', 'Kursus', 'Rapat', 'Kemah', 'Workshop', 'Peningkatan Kompetensi'];

  const filteredEvents = KALENDER_KEGIATAN.filter(event => {
    const matchesSearch = event.judul.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          event.tempat.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'Semua' || event.kategori === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Akan Datang':
        return 'bg-blue-50/80 text-blue-800 border-blue-250/50';
      case 'Berjalan':
        return 'bg-amber-50/80 text-amber-800 border-amber-250/50';
      case 'Selesai':
        return 'bg-green-50/80 text-green-800 border-green-250/50';
      default:
        return 'bg-stone-50 text-stone-850 border-stone-200';
    }
  };

  const getCategoryIconColor = (cat: string) => {
    switch (cat) {
      case 'Kursus':
        return 'bg-[#D2B48C]/40 text-density-brown border-density-border/50';
      case 'Rapat':
        return 'bg-red-50 text-red-800 border-red-100';
      case 'Kemah':
        return 'bg-emerald-50 text-emerald-800 border-emerald-100';
      case 'Workshop':
        return 'bg-blue-50 text-blue-800 border-blue-100';
      case 'Peningkatan Kompetensi':
        return 'bg-[#3D2B1F]/10 text-density-brown border-density-border/50';
      default:
        return 'bg-stone-50 text-stone-800 border-stone-100';
    }
  };

  // Convert Date String to beautiful Indonesian format
  const formatIndoDate = (dateStartStr: string, dateEndStr: string) => {
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const d1 = new Date(dateStartStr);
    const d2 = new Date(dateEndStr);

    if (isNaN(d1.getTime())) return dateStartStr;

    const day1 = d1.getDate();
    const month1 = months[d1.getMonth()];
    const year1 = d1.getFullYear();

    if (dateStartStr === dateEndStr) {
      return `${day1} ${month1} ${year1}`;
    }

    const day2 = d2.getDate();
    const month2 = months[d2.getMonth()];
    const year2 = d2.getFullYear();

    if (month1 === month2 && year1 === year2) {
      return `${day1} - ${day2} ${month1} ${year1}`;
    }

    return `${day1} ${month1} ${year1} - ${day2} ${month2} ${year2}`;
  };

  return (
    <div className="space-y-6">
      {/* Upper header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-density-border pb-4">
        <div>
          <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
            Kalender Agenda Pusdiklatcab
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Pantau jadwal pelatihan pembina, rakor pelatih, kemah bersama, hingga peningkatan kompetensi guru.
          </p>
        </div>

        {/* Quick filter block */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <Filter size={13} className="text-gray-400" />
          <span className="text-[11px] font-bold text-density-tan-dark">Kategori:</span>
          <div className="flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded px-2.5 py-1 text-[10px] font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-density-brown text-white shadow-3xs'
                    : 'bg-density-bg text-density-text border border-density-border hover:bg-[#E5E1D8]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Input and status indicator */}
      <div className="grid gap-3 md:grid-cols-12 items-center">
        <div className="md:col-span-8">
          <input
            type="text"
            placeholder="Cari agenda kegiatan (contoh: KMD, Suko, Workshop)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white rounded border border-density-border px-3.5 py-2 text-xs text-density-text placeholder-gray-400 shadow-3xs outline-none focus:border-density-tan focus:ring-1 focus:ring-density-tan/15 transition-all font-sans"
          />
        </div>
        <div className="md:col-span-4 flex items-center justify-end text-[10px] text-gray-550 font-mono">
          Ditemukan <span className="text-density-text font-extrabold mx-1">{filteredEvents.length}</span> kegiatan.
        </div>
      </div>

      {/* Events Card Board */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredEvents.map((event) => {
          const isFull = event.terdaftar >= event.kuota;
          const isKursus = event.kategori === 'Kursus';
          const canRegister = isKursus && event.status === 'Akan Datang' && !isFull;

          return (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded border border-density-border p-4.5 shadow-3xs hover:border-density-tan/60 transition-all duration-150 flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                {/* Event Top bar details */}
                <div className="flex items-center justify-between">
                  <span className={`rounded border px-2 py-0.5 text-[9px] font-bold ${getCategoryIconColor(event.kategori)}`}>
                    {event.kategori}
                  </span>
                  <span className={`rounded border px-2 py-0.5 text-[9px] font-bold ${getStatusBadgeStyle(event.status)}`}>
                    {event.status}
                  </span>
                </div>

                {/* Event Heading Title */}
                <div>
                  <h3 className="text-xs font-bold text-density-text leading-snug hover:text-density-brown transition-colors">
                    {event.judul}
                  </h3>
                </div>

                {/* Info particulars */}
                <div className="space-y-1.5 border-t border-density-bg pt-2.5">
                  <div className="flex items-center gap-2 text-[11px] text-gray-600">
                    <Calendar size={12} className="text-gray-400 shrink-0" />
                    <span className="font-semibold text-density-text/90">
                      {formatIndoDate(event.tanggalMulai, event.tanggalSelesai)}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[11px] text-gray-650">
                    <MapPin size={12} className="text-gray-400 shrink-0 mt-0.5" />
                    <span>{event.tempat}</span>
                  </div>
                  {isKursus && (
                    <div className="flex items-center gap-2 text-[11px] text-gray-650">
                      <Users size={12} className="text-gray-400 shrink-0" />
                      <div>
                        Kuota: <span className="font-bold text-density-text">{event.kuota}</span> 
                        <span className="mx-1 font-mono">•</span>
                        Terdaftar: <span className="font-bold text-density-brown">{event.terdaftar}</span> 
                        {isFull && <span className="text-red-500 font-semibold ml-2">(Penuh)</span>}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Card CTA Block */}
              <div className="mt-4 pt-3 border-t border-density-border/60 flex items-center justify-between">
                <span className="text-[9px] text-gray-400 font-mono">ID: {event.id}</span>
                {canRegister ? (
                  <button
                    onClick={() => onRegisterClick(event.pendaftaranId || 'KMD', event.id)}
                    className="flex items-center gap-1 rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-3 py-1.5 text-[10px] transition-all shadow-3xs"
                  >
                    Datar Online
                    <ArrowUpRight size={11} />
                  </button>
                ) : isKursus && event.status === 'Selesai' ? (
                  <span className="flex items-center gap-1 text-[10px] text-green-700 font-bold">
                    <CheckCircle2 size={11} />
                    Sertifikat Digital Terbit
                  </span>
                ) : isKursus && isFull ? (
                  <span className="flex items-center gap-1 text-[10px] text-red-500 font-bold">
                    <AlertCircle size={11} />
                    Pendaftaran Ditutup
                  </span>
                ) : (
                  <span className="text-[10px] text-gray-450 italic">Internal koordinasi</span>
                )}
              </div>
            </motion.div>
          );
        })}

        {filteredEvents.length === 0 && (
          <div className="col-span-2 text-center py-10 bg-density-bg rounded border border-dashed border-density-border">
            <p className="text-xs text-gray-500 font-bold">Tidak ada agenda kegiatan yang cocok dengan kriteria pencarian.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('Semua'); }}
              className="mt-2 text-xs font-bold text-density-brown hover:underline"
            >
              Atur Ulang Pencarian
            </button>
          </div>
        )}
      </div>

      {/* Info Banner */}
      <div className="rounded bg-density-bg border border-density-border p-4 text-xs text-density-text/90 leading-relaxed">
        <strong>PENTING:</strong> Pelaksanaan diklat tingkat cabang diselenggarakan mandiri maupun mandatori daerah. Untuk mendaftar silakan isi berkas-berkas digital (mandat kwarran, rujukan pembina mahir, dsb.) dalam format PDF sebelum mengakses halaman pendaftaran online.
      </div>
    </div>
  );
}
