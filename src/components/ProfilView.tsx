/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PROFIL_INFO, DATA_PENGURUS } from '../data';
import { History, Target, Shield, Users, Award, BookOpen, Clock, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProfilView() {
  const [activeSection, setActiveSection] = useState<'sejarah' | 'visi-misi' | 'dasar-hukum' | 'pengurus'>('sejarah');

  const [pengurus, setPengurus] = useState(() => {
    const saved = localStorage.getItem('pusdiklat_pengurus_data');
    return saved ? JSON.parse(saved) : DATA_PENGURUS;
  });

  const handleDelete = (index: number) => {
    const updated = pengurus.filter((_: any, i: number) => i !== index);
    setPengurus(updated);
    localStorage.setItem('pusdiklat_pengurus_data', JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      {/* Hero Section of Profil */}
      <div className="relative overflow-hidden rounded bg-density-brown p-8 text-white shadow-sm border border-density-brown-dark">
        <div className="relative z-10 max-w-3xl">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded bg-density-tan px-2.5 py-1 text-[10px] font-bold text-density-brown uppercase tracking-wider">
            Kwarcab Bima
          </span>
          <h1 className="font-sans text-2xl font-extrabold tracking-tight md:text-3xl text-white">
            Pusat Pendidikan dan Pelatihan Cabang
          </h1>
          <p className="mt-3 font-sans text-xs text-[#FDFCF8]/85 leading-relaxed">
            Menempa kader Pembina dan Pelatih Pramuka yang terampil, berkarakter mulia, serta siap berbakti untuk kemajuan bangsa di wilayah Kabupaten Bima.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-12 translate-y-12 select-none pointer-events-none">
          <Award size={240} />
        </div>
      </div>

      {/* Navigation Sub-Menu */}
      <div className="flex flex-wrap gap-1.5 border-b border-density-border pb-1.5">
        {[
          { id: 'sejarah', label: 'Sejarah Berdirinya', icon: History },
          { id: 'visi-misi', label: 'Visi & Misi', icon: Target },
          { id: 'dasar-hukum', label: 'Landasan & Dasar Hukum', icon: Shield },
          { id: 'pengurus', label: 'Struktur Organisasi', icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as any)}
              className={`flex items-center gap-2 rounded px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-density-brown text-[#FDFCF8] shadow-3xs'
                  : 'text-density-text/80 hover:bg-[#E5E1D8]/45 hover:text-density-text'
              }`}
            >
              <Icon size={14} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Active Sub-section Content */}
      <div className="bg-white rounded border border-density-border p-6 shadow-3xs min-h-[350px]">
        {activeSection === 'sejarah' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 border-b border-density-border pb-3">
              <div className="rounded bg-density-bg p-2 text-density-brown border border-density-border">
                <History size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-density-text font-sans">Sejarah Pusdiklatcab Bima Paramantiri</h2>
                <p className="text-[10px] text-density-tan-dark">Rekam Jejak Pusat Pendidikan & Pelatihan</p>
              </div>
            </div>
            
            <div className="prose max-w-none text-density-text/90 leading-relaxed space-y-3">
              {PROFIL_INFO.sejarah.split('\n\n').map((para, idx) => (
                <p key={idx} className="text-xs">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-6 rounded bg-density-bg border border-density-border p-3.5 flex items-start gap-3">
              <Award size={18} className="text-density-tan-dark mt-0.5 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-density-brown">Komitmen Pusdiklatcab</h4>
                <p className="text-[10px] text-gray-600 mt-1 leading-relaxed">
                  Sejak berdiri hingga sekarang, Pusdiklatcab Bima Paramantiri terus memutakhirkan modul kepelatihan guna mencetak pembina pramuka yang arif, tangguh, serta adaptif terhadap perkembangan teknologi digital dan era globalisasi.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'visi-misi' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 border-b border-density-border pb-3">
              <div className="rounded bg-density-bg p-2 text-density-brown border border-density-border">
                <Target size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-density-text font-sans">Visi & Misi</h2>
                <p className="text-[10px] text-density-tan-dark">Arah Perjuangan Pendidikan Kwarcab</p>
              </div>
            </div>

            {/* Visi */}
            <div className="bg-density-bg rounded p-4 border border-density-border">
              <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wider">VISI</span>
              <p className="mt-1 text-sm font-bold text-density-brown font-sans leading-relaxed">
                "{PROFIL_INFO.visi}"
              </p>
            </div>

            {/* Misi */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wider block">MISI UTAMA</span>
              <div className="grid gap-2.5">
                {PROFIL_INFO.misi.map((m, idx) => (
                  <div key={idx} className="flex gap-3 items-start bg-white rounded p-3 border border-density-border hover:border-density-tan/55 transition-all">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-density-brown text-[#FDFCF8] text-[10px] font-bold mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-density-text/90 leading-relaxed">
                      {m}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'dasar-hukum' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 border-b border-density-border pb-3">
              <div className="rounded bg-density-bg p-2 text-density-brown border border-density-border">
                <Shield size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-density-text font-sans">Landasan Hukum & Organisasi</h2>
                <p className="text-[10px] text-density-tan-dark">Dasar Operasional Pendidikan dan Pelatihan</p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              Pusdiklatcab Bima Paramantiri beroperasi sesuai dengan hierarki hukum nasional serta petunjuk penyelenggaraan kedewasaan yang diterbitkan oleh Kwartir Nasional Gerakan Pramuka:
            </p>

            <div className="grid gap-2.5">
              {PROFIL_INFO.dasarHukum.map((dh, idx) => (
                <div key={idx} className="flex gap-2.5 items-start bg-white rounded p-3 border-l-4 border-density-tan border-y border-r border-density-border shadow-3xs">
                  <BookOpen size={14} className="text-density-tan-dark shrink-0 mt-0.5" />
                  <p className="text-xs text-density-text font-medium leading-relaxed">
                    {dh}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeSection === 'pengurus' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex flex-col gap-3 border-b border-density-border pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded bg-density-bg p-2 text-density-brown border border-density-border">
                  <Users size={18} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-density-text font-sans">Struktur Pengurus & Tim Pelatih</h2>
                  <p className="text-[10px] text-density-tan-dark">Masa Bakti Kerja Periode 2024 - 2029</p>
                </div>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded bg-density-brown/10 text-density-brown px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider font-sans border border-density-brown/20 shadow-3xs">
                  Tim Pelatih
                </span>
              </div>
            </div>

            {/* Grid display for Pengurus Card */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pengurus.map((p, idx) => {
                const accentClass = 'border-t-density-brown';

                return (
                  <div
                    key={idx}
                    className={`relative overflow-hidden rounded bg-white p-4 shadow-3xs border border-density-border border-t-4 ${accentClass} hover:border-density-tan/50 transition-all duration-200 flex flex-col justify-between`}
                  >
                    <div className="absolute top-2 right-2">
                       <button
                         onClick={() => handleDelete(idx)}
                         className="text-red-400 hover:text-red-700 p-1 rounded-full hover:bg-red-50"
                         title="Hapus data"
                       >
                         <X size={14} />
                       </button>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-start">
                        <span className="inline-block rounded px-2 py-0.5 text-[9px] font-bold bg-density-brown/10 text-density-brown">
                          {p.subBidang}
                        </span>
                        {p.pangkat && (
                          <div className="flex items-center gap-1 text-[9px] text-gray-550 font-mono">
                            <Clock size={9} />
                            {p.pangkat.includes('Lanjutan') ? 'KPL' : 'KPD'}
                          </div>
                        )}
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-density-text leading-snug min-h-[16px]">
                          {p.nama || '........................................'}
                        </h4>
                        <p className="text-[10px] font-semibold text-density-tan-dark mt-0.5">{p.jabatan}</p>
                      </div>
                    </div>

                    <div className="mt-3.5 pt-2 border-t border-density-border flex items-center justify-between text-[9px] text-gray-500 font-mono">
                      <span>NPA. {p.npa || '13.15.-'}</span>
                      {p.pangkat && <span className="font-semibold text-gray-600">{p.pangkat}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
