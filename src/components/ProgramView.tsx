/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PROGRAM_DIKLAT } from '../data';
import { BookOpen, CheckCircle2, Award, Calendar, FolderHeart, ArrowRight, Hourglass } from 'lucide-react';
import { motion } from 'motion/react';
import { ProgramDiklat } from '../types';

interface ProgramViewProps {
  onRegisterClick: (courseCode: string) => void;
}

export default function ProgramView({ onRegisterClick }: ProgramViewProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramDiklat>(PROGRAM_DIKLAT[0]);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="border-b border-density-border pb-4">
        <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
          Layanan Pendidikan & Pelatihan (Diklat)
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Ketahui jenjang pelatihan kepramukaan dewasa, silabus pembelajaran, persyaratan berkas, dan manfaat sertifikasi.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left column: List of Programs */}
        <div className="space-y-3 lg:col-span-5">
          <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block mb-1">
            Daftar Program Tersedia
          </span>
          <div className="grid gap-2">
            {PROGRAM_DIKLAT.map((prog) => {
              const isSelected = selectedProgram.id === prog.id;
              return (
                <button
                  key={prog.id}
                  onClick={() => setSelectedProgram(prog)}
                  className={`w-full text-left rounded p-3.5 transition-all border ${
                    isSelected
                      ? 'bg-density-brown text-white border-density-brown-dark shadow-3xs scale-[1.01]'
                      : 'bg-white text-density-text border-density-border hover:border-density-tan/60 hover:bg-density-bg'
                  }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h4 className="text-xs font-bold tracking-tight">{prog.nama}</h4>
                      <p className={`text-[10.5px] mt-1 line-clamp-1 ${isSelected ? 'text-density-tan' : 'text-gray-550'}`}>
                        {prog.deskripsi}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-mono font-bold ${
                      isSelected ? 'bg-density-tan text-density-brown' : 'bg-density-bg text-density-text border border-density-border'
                    }`}>
                      {prog.kode}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded border border-dashed border-density-border p-4 bg-density-bg text-xs text-gray-500 space-y-2">
            <h5 className="font-bold text-density-brown flex items-center gap-1.5 text-xs">
              <FolderHeart size={14} className="text-density-tan-dark" />
              Sistem Gelar & Pendampingan
            </h5>
            <p className="leading-relaxed text-[10.5px]">
              Setiap kelulusan kursus (KMD/KML/KPD/KPL) wajib ditindaklanjuti dengan program pengembangan diri dibimbing Pelatih Pendamping (Masa Narakarya / Naratama) selama minimal 6 hingga 12 bulan untuk memperoleh hak pemakaian pita mahir/selendang pelatih secara resmi.
            </p>
          </div>
        </div>

        {/* Right column: Program Details */}
        <div className="lg:col-span-7">
          <motion.div
            key={selectedProgram.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded border border-density-border shadow-3xs overflow-hidden flex flex-col h-full"
          >
            {/* Header branding block */}
            <div className="bg-density-bg p-5 border-b border-density-border">
              <div className="flex items-center gap-2">
                <span className="rounded bg-density-brown px-2 py-0.5 text-[10px] font-mono font-bold text-[#FDFCF8]">
                  KODE: {selectedProgram.kode}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-density-tan-dark font-semibold">
                  <Hourglass size={11} />
                  {selectedProgram.durasi}
                </span>
              </div>
              <h3 className="text-sm font-bold text-density-brown mt-2 font-sans uppercase">
                {selectedProgram.nama}
              </h3>
              <p className="text-xs text-gray-600 mt-1 lines leading-relaxed">
                {selectedProgram.deskripsi}
              </p>
            </div>

            <div className="p-5 md:p-6 space-y-5 flex-1">
              {/* Syarat Pendaftaran */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-density-tan" />
                  Persyaratan Calon Peserta
                </h4>
                <ul className="grid gap-1.5">
                  {selectedProgram.syarat.map((s, idx) => (
                    <li key={idx} className="flex gap-2 items-start text-xs text-density-text leading-relaxed bg-density-bg/40 border border-density-border p-2 rounded">
                      <span className="text-xs text-density-tan-dark font-extrabold shrink-0 mt-0.5">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pokok Pokok Materi */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen size={13} className="text-density-tan-dark" />
                  Materi Pokok Pembelajaran
                </h4>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {selectedProgram.materiPokok.map((m, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 bg-white border border-density-border px-2.5 py-1.5 rounded hover:border-density-tan/50 transition-all">
                      <span className="h-1.5 w-1.5 rounded-full bg-density-tan shrink-0"></span>
                      <span className="truncate">{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fasilitas */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wider flex items-center gap-1.5">
                  <Award size={13} className="text-density-tan" />
                  Apresiasi & Fasilitas Peserta
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProgram.fasilitas.map((f, idx) => (
                    <span key={idx} className="inline-block bg-density-bg text-density-brown rounded border border-density-border px-2.5 py-1 text-xs font-medium">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="bg-density-bg/55 p-4 border-t border-density-border flex items-center justify-between">
              <div className="text-[11px] text-gray-500">
                Punya pertanyaan? Kunjungi <span className="font-semibold text-gray-700">Kontak Layanan</span>.
              </div>
              <button
                onClick={() => onRegisterClick(selectedProgram.id)}
                className="flex items-center gap-1.5 rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-4 py-2 text-xs transition-all shadow-3xs"
              >
                Daftar Online Sekarang
                <ArrowRight size={13} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
