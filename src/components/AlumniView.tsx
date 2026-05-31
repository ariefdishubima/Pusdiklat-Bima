/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DATA_ALUMNI } from '../data';
import { Search, ShieldCheck, Award, GraduationCap, CheckCircle2, Bookmark, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { AlumniLulusan } from '../types';

export default function AlumniView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState<string>('Semua');
  const [alumniData, setAlumniData] = useState<AlumniLulusan[]>(DATA_ALUMNI);

  // Certificate Verification Engine
  const [verifyCode, setVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState<AlumniLulusan | null>(null);
  const [verifyRan, setVerifyRan] = useState(false);

  const courses = ['Semua', 'KMD', 'KML', 'KPD', 'KPL'];

  const filteredAlumni = alumniData.filter(al => {
    const matchesSearch = al.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          al.nomorSertifikat.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          al.gudep.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          al.kwarran.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = courseFilter === 'Semua' || al.kategoriKursus === courseFilter;
    return matchesSearch && matchesCourse;
  });

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyRan(true);
    const hit = alumniData.find(al => al.nomorSertifikat.trim().toLowerCase() === verifyCode.trim().toLowerCase());
    setVerifyResult(hit || null);
  };

  return (
    <div className="space-y-6">
      {/* Upper header */}
      <div className="border-b border-density-border pb-4">
        <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
          Pangkalan Data & Verifikasi Alumni
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Lacak database lulusan KMD, KML, KPD, KPL, validasi keaslian nomor sertifikat pelatihan, dan periksa riwayat kualifikasi pembina.
        </p>
      </div>

      {/* Statistics board */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
        {[
          { label: 'Lulusan KMD Bima', count: '3,842', color: 'border-l-amber-600' },
          { label: 'Lulusan KML Bima', count: '1,495', color: 'border-l-red-650' },
          { label: 'Pelatih KPD Bima', count: '184', color: 'border-l-blue-650' },
          { label: 'Pelatih KPL Bima', count: '65', color: 'border-l-density-brown' },
        ].map((stat, idx) => (
          <div key={idx} className={`bg-white rounded p-3 border border-density-border border-l-4 ${stat.color} shadow-3xs`}>
            <span className="text-[9px] text-gray-400 font-bold font-mono uppercase tracking-wider block">{stat.label}</span>
            <p className="text-base font-extrabold text-density-text mt-0.5">{stat.count}</p>
          </div>
        ))}
      </div>

      {/* Grid: Validator panel + Database stream */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Certificate Validator Left side */}
        <div className="lg:col-span-5 bg-white rounded border border-density-border p-4.5 shadow-3xs space-y-4">
          <div className="flex items-center gap-2 border-b border-density-border pb-2.5">
            <ShieldCheck size={16} className="text-density-tan-dark shrink-0" />
            <h3 className="text-xs font-extrabold text-[#3D2B1F] uppercase tracking-tight">Verifikasi Keaslian Sertifikat</h3>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed font-mono">
            Masukkan nomor lengkap sertifikat lulusan KMD/KML Bima Paramantiri (e.g. <code className="font-bold bg-density-bg font-mono text-density-brown px-1.5 py-0.5 rounded">1315-KML-2023-0192</code>) untuk memvalidasi legitimasi tanda kelulusan.
          </p>

          <form onSubmit={handleVerify} className="space-y-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Masukkan Nomor Sertifikat..."
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                required
                className="w-full rounded border border-[#DCD7CD] pl-3.5 pr-20 py-2 text-xs focus:border-density-tan focus:outline-none font-mono text-density-text bg-[#FDFCF8]"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-2.5 py-1 text-[10px] transition-all cursor-pointer font-sans"
              >
                Uji Dokumen
              </button>
            </div>
          </form>

          {/* Verification Outcome display inside box */}
          {verifyRan && (
            <div className="pt-2">
              {verifyResult ? (
                <div className="rounded bg-green-50 border border-green-200/55 p-3.5 space-y-2.5">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">SERTIFIKAT VALID & ASLI</span>
                  </div>
                  
                  <div className="text-[11px] text-gray-650 space-y-1 pt-1.5 border-t border-green-200/40">
                    <p><strong>Nama Pemilik:</strong> {verifyResult.nama}</p>
                    <p><strong>Pelatihan:</strong> {verifyResult.kategoriKursus} (Lulus Tahun {verifyResult.tahunLulus})</p>
                    <p><strong>Kwartir Ranting:</strong> {verifyResult.kwarran} (Gudep: {verifyResult.gudep})</p>
                    <p><strong>Predikat Kelulusan:</strong> <span className="font-bold text-green-700">{verifyResult.predikat}</span></p>
                    <p className="pt-1.5 border-t border-green-200/30 mt-1 font-mono text-[9.5px] leading-relaxed">
                      <strong>Silsilah Riwayat:</strong> {verifyResult.riwayatPelatihan.join(', ')}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded bg-red-50 border border-red-200/55 p-3 space-y-1.5 text-red-800">
                  <div className="flex items-center gap-1.5">
                    <HelpCircle size={14} className="shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">SERTIFIKAT TIDAK DIKENAL</span>
                  </div>
                  <p className="text-[10px] text-gray-600 leading-relaxed">
                    Kode verifikasi kelulusan tersebut tidak tercatat di database Pusdiklatcab Bima Paramantiri. Harap hubungi staf sekretariat untuk penerbitan ulang sertifikat yang hilang.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Database Search list Right side */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block font-mono">
              Alumni Terdaftar Terbaru
            </span>

            {/* Filtering */}
            <div className="flex flex-wrap gap-1">
              {courses.map(crs => (
                <button
                  key={crs}
                  onClick={() => setCourseFilter(crs)}
                  className={`rounded px-2.5 py-1 text-[10px] font-bold transition-all ${
                    courseFilter === crs
                      ? 'bg-density-brown text-white shadow-3xs'
                      : 'bg-density-bg text-density-text border border-density-border hover:bg-[#E5E1D8]/45'
                  }`}
                >
                  {crs}
                </button>
              ))}
            </div>
          </div>

          {/* Search form inside database */}
          <div className="flex items-center gap-2 bg-white rounded border border-[#DCD7CD] px-3 py-1.5 focus-within:border-density-tan hover:border-density-tan/70 transition-all shadow-3xs">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Cari nama alumni, nomor sertifikat, kwarran (contoh: Waru), gudep..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-none py-1 text-xs text-density-text outline-none placeholder-gray-400 font-sans"
            />
          </div>

          {/* List display */}
          <div className="grid gap-3">
            {filteredAlumni.map((alumni) => (
              <div
                key={alumni.id}
                className="bg-white rounded border border-density-border p-3.5 shadow-3xs flex flex-col justify-between hover:border-density-tan/50 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-density-text leading-snug">{alumni.nama}</h4>
                    
                    <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-gray-500 font-mono">
                      <span>Kwarran {alumni.kwarran}</span>
                      <span>•</span>
                      <span>Gudep {alumni.gudep}</span>
                      <span>•</span>
                      <span className="text-density-brown font-bold">Lulus {alumni.tahunLulus}</span>
                    </div>
                  </div>

                  <span className="rounded bg-density-brown/10 text-density-brown font-bold text-[9px] px-1.5 py-0.5 tracking-wide">
                    {alumni.kategoriKursus}
                  </span>
                </div>

                {/* Training trail details */}
                <div className="mt-2.5 pt-2 border-t border-density-border/50 flex flex-wrap items-center justify-between gap-2.5 text-[10px] font-mono">
                  <div className="text-gray-450">
                    Sertifikat: <code className="text-gray-700 font-bold">{alumni.nomorSertifikat}</code>
                  </div>

                  <div className="flex items-center gap-1 text-gray-450">
                    <Bookmark size={10} className="text-density-tan-dark" />
                    <span>Predikat: <strong className="text-[#3D2B1F] font-bold">{alumni.predikat}</strong></span>
                  </div>
                </div>
              </div>
            ))}

            {filteredAlumni.length === 0 && (
              <div className="text-center py-8 bg-density-bg rounded border border-dashed border-density-border text-gray-450 text-xs">
                Tidak ada data lulusan alumni yang sesuai dengan kata kunci pencarian Anda.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
