/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { KALENDER_KEGIATAN, LIST_KWARRAN_BIMA, PROGRAM_DIKLAT } from '../data';
import { PendaftaranPeserta } from '../types';
import { 
  FileUp, Calendar, User, 
  MapPin, CheckCircle2, QrCode, Printer, AlertTriangle, 
  Clock, Download, RefreshCw, Layers, BookCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface PendaftaranViewProps {
  preselectedCourseId?: string;
  preselectedEventId?: string;
}

export default function PendaftaranView({ preselectedCourseId, preselectedEventId }: PendaftaranViewProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [registrations, setRegistrations] = useState<PendaftaranPeserta[]>([]);
  
  // Alert message ribbons states
  const [uiError, setUiError] = useState<string | null>(null);
  const [uiSuccess, setUiSuccess] = useState<string | null>(null);

  // Form input states
  const [selectedEventId, setSelectedEventId] = useState(preselectedEventId || '');
  const [nama, setNama] = useState('');
  const [nik, setNik] = useState('');
  const [npa, setNpa] = useState('');
  const [gudep, setGudep] = useState('');
  const [kwarran, setKwarran] = useState('Bima');
  const [noHp, setNoHp] = useState('');
  const [email, setEmail] = useState('');
  
  // File upload state simulating drag & drop
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{name: string, size: string} | null>(null);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Active lookup state for checking past submissions
  const [checkingId, setCheckingId] = useState('');
  const [searchedReg, setSearchedReg] = useState<PendaftaranPeserta | null>(null);
  const [searchError, setSearchError] = useState('');

  // Pre-load from localStorage
  useEffect(() => {
    const historical = localStorage.getItem('pusdiklat_registrations');
    if (historical) {
      setRegistrations(JSON.parse(historical));
    } else {
      // Mock one pre-existing registration for instant preview demo
      const mockReg: PendaftaranPeserta = {
        id: "REG-2026-0819",
        kegiatanId: "EVT-001",
        kegiatanNama: "Kursus Mahir Dasar (KMD) Mandiri Golongan Penggalang 2026",
        namaLengkap: "Mohammad Irhas, S.E.",
        nik: "3515012409890002",
        npaPramuka: "13.15.01.045",
        gudep: "GP-12.089",
        kwarran: "Buduran",
        noHp: "081234567890",
        email: "irhas.pramuka@gmail.com",
        berkasUrl: "#",
        berkasName: "berkas_pendaftaran_irhas.pdf",
        statusVerifikasi: "Terverifikasi",
        tanggalDaftar: "2026-05-28",
        nomorSertifikat: "1315-KMD-2026-0004"
      };
      setRegistrations([mockReg]);
      localStorage.setItem('pusdiklat_registrations', JSON.stringify([mockReg]));
    }
  }, []);

  // Update selected course if preselected values changes
  useEffect(() => {
    if (preselectedEventId) {
      setSelectedEventId(preselectedEventId);
    }
  }, [preselectedEventId]);

  const triggerToastError = (msg: string) => {
    setUiError(msg);
    setTimeout(() => setUiError(null), 4000);
  };

  const triggerToastSuccess = (msg: string) => {
    setUiSuccess(msg);
    setTimeout(() => setUiSuccess(null), 4000);
  };

  // Handle Drag & Drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0].name, "2.4 MB");
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0].name, "1.8 MB");
    }
  };

  const handleFileSelected = (fileName: string, fileSize: string) => {
    setIsUploading(true);
    setUploadPercent(0);
    // Simulate real upload ticking
    const interval = setInterval(() => {
      setUploadPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadedFile({ name: fileName, size: fileSize });
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  // Submit registration form handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId || !nama || !nik || !noHp || !email) {
      triggerToastError("Mohon lengkapi semua data diri utama pada formulir!");
      return;
    }
    setStep(2); // Proceed to file upload step
  };

  const handleCompleteRegistration = () => {
    if (!uploadedFile) {
      triggerToastError("Mohon unggah berkas persyaratan berupa PDF terlebih dahulu!");
      return;
    }

    const linkedEvent = KALENDER_KEGIATAN.find(e => e.id === selectedEventId);
    const eventName = linkedEvent ? linkedEvent.judul : "Kursus Pusdiklatcab";

    // Generate unique Registration code
    const regNum = Math.floor(1000 + Math.random() * 9000);
    const newRegId = `REG-2026-${regNum}`;

    const newObj: PendaftaranPeserta = {
      id: newRegId,
      kegiatanId: selectedEventId,
      kegiatanNama: eventName,
      namaLengkap: nama,
      nik: nik,
      npaPramuka: npa || "Belum ada NPA",
      gudep: gudep || "Gudep Persiapan",
      kwarran: kwarran,
      noHp: noHp,
      email: email,
      berkasUrl: "#",
      berkasName: uploadedFile.name,
      statusVerifikasi: "Pending", // Starts as pending coordination
      tanggalDaftar: new Date().toISOString().split('T')[0]
    };

    const updated = [newObj, ...registrations];
    setRegistrations(updated);
    localStorage.setItem('pusdiklat_registrations', JSON.stringify(updated));

    // Show result step
    setSearchedReg(newObj);
    setStep(3);
    triggerToastSuccess("Registrasi Mandiri Anda berhasil terekam!");
  };

  // Check Registration Status lookup
  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setSearchedReg(null);

    const hit = registrations.find(r => r.id.toLowerCase() === checkingId.trim().toLowerCase() || r.nik === checkingId.trim());
    if (hit) {
      setSearchedReg(hit);
    } else {
      setSearchError('Hasil pencarian nihil. ID atau NIK tersebut belum tercatat.');
    }
  };

  // Simulate verification actions for showcase
  const handleSimulateStatus = (status: 'Pending' | 'Terverifikasi' | 'Ditolak') => {
    if (!searchedReg) return;
    const updatedObj: PendaftaranPeserta = {
      ...searchedReg,
      statusVerifikasi: status,
      nomorSertifikat: status === 'Terverifikasi' ? `1315-KMD-2026-${Math.floor(100 + Math.random() * 899)}` : undefined,
      alasanDitolak: status === 'Ditolak' ? 'Berkas KTA / Pasfoto formal tidak memenuhi standar Jukran Kwarnas.' : undefined
    };

    const nextList = registrations.map(r => r.id === searchedReg.id ? updatedObj : r);
    setRegistrations(nextList);
    localStorage.setItem('pusdiklat_registrations', JSON.stringify(nextList));
    setSearchedReg(updatedObj);
    triggerToastSuccess(`Simulasi status berkas berhasil diubah: ${status}`);
  };

  const handleResetForm = () => {
    setSelectedEventId('');
    setNama('');
    setNik('');
    setNpa('');
    setGudep('');
    setNoHp('');
    setEmail('');
    setUploadedFile(null);
    setStep(1);
    setSearchedReg(null);
  };

  return (
    <div className="space-y-6">
      {/* Alert toast banners overlay */}
      {uiError && (
        <div className="fixed top-4 right-4 z-50 bg-[#8B0000] text-white border border-[#5A0000] px-4 py-2 text-xs font-semibold rounded shadow-md animate-bounce flex items-center gap-1.5 font-sans">
          <AlertTriangle size={13} />
          <span>{uiError}</span>
        </div>
      )}

      {uiSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-density-brown text-[#FDFCF8] border border-density-brown-dark px-4 py-2 text-xs font-semibold rounded shadow-md animate-bounce flex items-center gap-1.5 font-sans">
          <BookCheck size={13} className="text-density-tan" />
          <span>{uiSuccess}</span>
        </div>
      )}

      {/* Visual Tab Header */}
      <div className="border-b border-density-border pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
            Pendaftaran & Verifikasi Online
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Daftarkan diri Anda dalam kursus Pusdiklatcab, unggah berkas rujukan, pantau verifikasi, dan cetak kartu kepesertaan.
          </p>
        </div>

        {/* Option to look up past registration */}
        <form onSubmit={handleLookup} className="flex gap-1.5 shrink-0">
          <input
            type="text"
            placeholder="Ketik ID REG (e.g. REG-2026-0819)"
            value={checkingId}
            onChange={(e) => setCheckingId(e.target.value)}
            className="rounded border border-density-border px-2.5 py-1 text-xs focus:ring-1 focus:ring-density-tan outline-none font-mono bg-white text-density-text"
          />
          <button
            type="submit"
            className="rounded bg-density-brown text-white font-bold px-3 py-1 text-xs hover:bg-density-brown-dark transition-all cursor-pointer font-sans"
          >
            Cek Status
          </button>
        </form>
      </div>

      {searchError && (
        <div className="rounded bg-red-50 border border-red-200/50 p-3 text-xs text-red-800 font-semibold font-mono">
          [!] {searchError}
        </div>
      )}

      {/* Main Grid: wizard OR status checker result */}
      {searchedReg ? (
        /* Render Submission Result, Badge Printing & Digital Certificate */
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Status Panel left column */}
            <div className="lg:col-span-5 bg-white rounded p-5 border border-density-border shadow-3xs space-y-4">
              <div className="border-b border-density-border pb-3">
                <span className="text-[9px] text-gray-400 font-mono block">ID REGISTRASI</span>
                <span className="text-sm font-mono font-bold text-density-brown-dark">{searchedReg.id}</span>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest">Detail Kepesertaan</h4>
                
                <div className="grid grid-cols-2 gap-3 text-[11px] leading-relaxed">
                  <div>
                    <span className="text-gray-400 block font-mono text-[9px]">Nama Lengkap</span>
                    <span className="font-bold text-density-text">{searchedReg.namaLengkap}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-mono text-[9px]">NIK</span>
                    <span className="font-bold text-density-text">{searchedReg.nik}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-mono text-[9px]">Kwartir Ranting</span>
                    <span className="font-bold text-density-text">{searchedReg.kwarran}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-mono text-[9px]">Gugusdepan</span>
                    <span className="font-bold text-density-text block truncate">{searchedReg.gudep}</span>
                  </div>
                  <div className="col-span-2 border-t border-density-border/50 pt-2">
                    <span className="text-gray-400 block font-mono text-[9px]">Nama Kegiatan</span>
                    <span className="font-bold text-density-text leading-tight">{searchedReg.kegiatanNama}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-density-border/50 pt-4 space-y-3">
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Status Verifikasi</span>
                  <div className="flex items-center gap-2">
                    {searchedReg.statusVerifikasi === 'Pending' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] bg-amber-50 text-amber-800 border border-amber-205/60 font-bold">
                        <Clock size={11} /> Menunggu Verifikasi Administrasi
                      </span>
                    )}
                    {searchedReg.statusVerifikasi === 'Terverifikasi' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] bg-green-50 text-green-800 border border-green-205/60 font-bold">
                        <CheckCircle2 size={11} /> Berkas Terbit & Terdaftar Resmi
                      </span>
                    )}
                    {searchedReg.statusVerifikasi === 'Ditolak' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] bg-red-50 text-red-800 border border-red-205/60 font-bold">
                        <AlertTriangle size={11} /> Berkas Pendaftaran Ditolak
                      </span>
                    )}
                  </div>
                </div>

                {searchedReg.alasanDitolak && (
                  <div className="rounded bg-red-50 p-2.5 border border-red-100 text-[11px] text-red-850">
                    <strong>Alasan penolakan:</strong> {searchedReg.alasanDitolak}
                  </div>
                )}

                {searchedReg.statusVerifikasi === 'Terverifikasi' && (
                  <div className="rounded bg-green-50 p-2.5 border border-green-105 text-[11px] text-green-850">
                    <strong>Selamat!</strong> Berkas pendaftaran Anda telah lengkap & diterima. ID Registrasi Tanda Peserta: <code className="font-bold font-mono text-xs text-green-900 bg-green-100 px-1 py-0.5 rounded">{searchedReg.id}</code>.
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={handleResetForm}
                  className="w-full rounded bg-density-brown text-white font-bold py-2 text-xs hover:bg-density-brown-dark transition-all cursor-pointer text-center"
                >
                  Daftarkan Peserta Lain
                </button>
              </div>
            </div>

            {/* Right column: Printed Card & Certificate preview depending on status */}
            <div className="lg:col-span-7 space-y-6">
              {/* Card Badge Player */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wide block">
                  Kartu Tanda Peserta (Mendaftar)
                </span>

                <div 
                  id="participant-card-element"
                  className="relative overflow-hidden rounded bg-slate-950 text-slate-100 border border-slate-800 shadow-md p-5 max-w-sm w-full font-sans"
                >
                  {/* Decorative Scout background circle */}
                  <div className="absolute top-0 right-0 h-32 w-32 bg-density-brown opacity-20 filter blur-2xl rounded-full transform translate-x-10 -translate-y-10" />
                  
                  {/* Badge Header branding */}
                  <div className="flex items-center justify-between border-b border-slate-850 pb-2 relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded bg-density-brown flex items-center justify-center p-0.5 text-[8px] font-extrabold text-white border border-density-tan">
                        BIM
                      </div>
                      <div>
                        <h5 className="text-[10px] font-bold tracking-tight text-white font-sans">KWARCAB BIMA</h5>
                        <p className="text-[7.5px] text-slate-400 tracking-wider font-mono">PUSDIKLATCAB PORTAL</p>
                      </div>
                    </div>
                    <span className="font-mono text-[8px] font-bold text-density-tan bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      PESERTA
                    </span>
                  </div>

                  {/* Badge main content structure */}
                  <div className="grid grid-cols-12 gap-3 mt-4 relative z-10">
                    {/* Avatar mock */}
                    <div className="col-span-4 flex flex-col items-center gap-1.5">
                      <div className="h-20 w-16 bg-slate-900 border border-slate-800 rounded flex flex-col items-center justify-center p-1 relative">
                        <User size={24} className="text-slate-600" />
                        <span className="text-[7px] font-mono text-slate-500 text-center uppercase tracking-tighter absolute bottom-1">
                          Pasfoto
                        </span>
                      </div>
                      <span className="text-[7.5px] text-slate-500 font-mono">PANITIA</span>
                    </div>

                    {/* Participant Specs */}
                    <div className="col-span-8 flex flex-col justify-between text-[11px] space-y-1">
                      <div className="space-y-0.5">
                        <span className="text-[7.5px] text-slate-500 uppercase block">Nama Lengkap</span>
                        <span className="text-xs font-bold block truncate text-[#E5E1D8]">{searchedReg.namaLengkap}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 text-[9px] text-[#C5C1B8]">
                        <div>
                          <span className="text-[7px] text-slate-500 uppercase block">NIK</span>
                          <span className="font-semibold">{searchedReg.nik.substring(0, 8)}...</span>
                        </div>
                        <div>
                          <span className="text-[7px] text-slate-500 uppercase block">Gudep</span>
                          <span className="font-semibold block truncate leading-tight">{searchedReg.gudep}</span>
                        </div>
                        <div>
                          <span className="text-[7px] text-slate-500 uppercase block">Kwarran</span>
                          <span className="font-semibold">{searchedReg.kwarran}</span>
                        </div>
                        <div>
                          <span className="text-[7px] text-slate-500 uppercase block">Golongan</span>
                          <span className="font-semibold">{searchedReg.kegiatanNama.includes('KML') ? 'KML' : 'KMD'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Badge Footer */}
                  <div className="mt-4 pt-2 border-t border-slate-900 flex items-center justify-between text-[7px] text-slate-400 relative z-10 font-mono">
                    <div className="flex items-center gap-1">
                      <QrCode size={11} className="text-slate-500" />
                      <span>{searchedReg.id}</span>
                    </div>
                    <span>Bima, {searchedReg.tanggalDaftar}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      triggerToastSuccess("Instruksi cetak dikirim ke printer sistem.");
                      window.print();
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-density-border bg-white hover:bg-stone-50 text-[11px] font-bold text-density-brown shadow-3xs cursor-pointer font-sans"
                  >
                    <Printer size={12} /> Cetak Kartu Peserta
                  </button>
                </div>
              </div>

              {/* Certificate preview if Approved/Verified */}
              {searchedReg.statusVerifikasi === 'Terverifikasi' && (
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wide block">
                    Tanda Bukti Penerimaan (Diterima)
                  </span>

                  <div className="relative border-4 border-double border-[#8B7355] bg-[#FDFCF7] p-5 rounded shadow-lg font-sans text-center text-stone-900 text-[11px] max-w-sm">
                    <div className="space-y-3.5">
                      {/* Logo and header */}
                      <div className="space-y-0.5">
                        <h4 className="text-[9px] font-bold tracking-widest text-density-brown uppercase">GERAKAN PRAMUKA</h4>
                        <h5 className="text-[9px] font-sans font-semibold tracking-wider text-stone-800">KWARTIR CABANG BIMA</h5>
                        <p className="text-[7.5px] font-mono text-gray-500">Pusdiklatcab Bima Paramantiri</p>
                      </div>

                      {/* Main Title Certificate */}
                      <div className="space-y-0.5">
                        <div className="h-[1.5px] bg-[#8B7355] w-24 mx-auto my-1" />
                        <h3 className="text-sm font-extrabold font-serif italic tracking-wide text-density-brown pb-0.5 max-w-xs mx-auto">
                          SURAT KETERANGAN TERDAFTAR
                        </h3>
                        <p className="text-[8px] font-mono text-gray-500">ID Registrasi: {searchedReg.id}</p>
                      </div>

                      {/* Body Certificate */}
                      <div className="space-y-2 px-1">
                        <p className="text-[9.5px] text-gray-600 font-medium leading-normal">
                          Diterbitkan sebagai bukti registrasi bagi pembina pendaftar:
                        </p>
                        <h2 className="text-xs font-bold tracking-tight text-density-brown underline uppercase">
                          {searchedReg.namaLengkap}
                        </h2>
                        <p className="text-[9px] leading-relaxed text-gray-500">
                          yang bersangkutan telah melengkapi berkas administrasi mandat fisik/digital secara benar dan dinyatakan <strong>Lolos Seleksi Berkas / Diterima</strong> sebagai peserta resmi pada:
                        </p>
                        <p className="text-[9px] font-bold text-[#3D2B1F] bg-density-bg py-0.5 rounded inline-block px-3 border border-density-border">
                          {searchedReg.kegiatanNama}
                        </p>
                      </div>

                      {/* Signatures */}
                      <div className="grid grid-cols-2 gap-2 pt-3 text-[8.5px] text-stone-700 leading-snug">
                        <div>
                          <p className="italic text-gray-400">Kepala Pusdiklatcab,</p>
                           <p className="mt-6 font-bold">Dr. H. Mustain Baladan, M.Pd.</p>
                          <p className="text-[7px] text-gray-400 font-mono">Pangkat: KPL</p>
                        </div>
                        <div>
                          <p className="italic text-gray-400 font-sans">Panitia Pelaksana,</p>
                          <p className="mt-6 font-bold">Pusdiklatcab Bima</p>
                          <p className="text-[7px] text-gray-400 font-mono">Status: Terverifikasi</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => triggerToastSuccess("Tanda bukti pendaftaran PDF mulai diunduh...")}
                      className="inline-flex items-center gap-1.5 rounded bg-[#8B7355] hover:bg-[#725E45] text-white px-3 py-1.5 text-xs font-bold shadow-xs cursor-pointer"
                    >
                      <Download size={12} /> Unduh Bukti Pendaftaran (PDF)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      ) : (
        /* Multi-step pendaftaran wizard */
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Progress bar left column */}
          <div className="lg:col-span-4 bg-stone-50 rounded border border-density-border p-4 shadow-3xs space-y-4">
            <h4 className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block font-mono">Alur Pendaftaran</h4>

            <div className="relative pl-5 space-y-5">
              {/* Vertical line connector */}
              <div className="absolute left-2 top-2 bottom-2 w-[1.5px] bg-[#E5E1D8]" />

              {/* Step 1 indicator */}
              <div className="relative flex items-start gap-3">
                <span className={`absolute -left-[19px] flex h-[15px] w-[15px] items-center justify-center rounded-full text-[9px] font-bold ${
                  step === 1 ? 'bg-density-brown text-white' : 'bg-green-100 text-green-700 border border-green-200'
                }`}>
                  1
                </span>
                <div>
                  <h5 className="text-xs font-bold text-[#3D2B1F]">Isi Formulir</h5>
                  <p className="text-[10px] text-gray-500 mt-0.5">Biodata diri & rincian pangkalan Gugusdepan.</p>
                </div>
              </div>

              {/* Step 2 indicator */}
              <div className="relative flex items-start gap-3">
                <span className={`absolute -left-[19px] flex h-[15px] w-[15px] items-center justify-center rounded-full text-[9px] font-bold ${
                  step === 2 ? 'bg-density-brown text-white' : 'bg-stone-200 text-gray-400'
                }`}>
                  2
                </span>
                <div>
                  <h5 className="text-xs font-bold text-[#3D2B1F]">Unggah Berkas PDF</h5>
                  <p className="text-[10px] text-gray-400 mt-0.5">Surat tugas Kwarran, KTA, dan rekomendasi.</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-density-border text-[9.5px] text-gray-500 leading-relaxed font-mono">
              *Setelah berkas diunggah, panitia akan melakukan validasi. ID Registrasi akan diterbitkan instan untuk pelacakan kartu/sertifikat.
            </div>

            {/* Bank Transfer Info Box */}
            <div className="pt-4 border-t border-[#E5E1D8] space-y-2.5">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest block font-mono">Informasi Pembayaran</span>
              
              <div className="bg-[#FFFDF3] border border-amber-200/80 rounded p-3 space-y-2 font-sans shadow-3xs">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500">Biaya Registrasi:</span>
                  <span className="font-black text-[#5D4037] text-[11px] font-mono select-all bg-amber-100/50 px-1.5 py-0.5 rounded">Rp. 700.000,-</span>
                </div>
                
                <div className="border-t border-amber-100 my-1.5" />
                
                <div className="space-y-1.5 text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Bank Pengirim:</span>
                    <span className="font-extrabold text-stone-800">Bank NTB</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">No. Rekening:</span>
                    <span className="font-mono font-black text-[#E65100] select-all bg-amber-100/80 px-1 py-0.2 rounded font-sans tracking-wide">
                      005.22.29593.207
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Atas Nama (A/N):</span>
                    <span className="font-bold text-stone-850">ST. Syarah</span>
                  </div>
                </div>
                
                <div className="text-[8px] text-amber-850 bg-amber-50 rounded-xs border border-amber-100 p-1.5 leading-snug mt-1 font-sans">
                  *Silakan transfer sebelum menyelesaikan pendaftaran, lalu simpan bukti bayar Anda sebagai lampiran berkas jika diperlukan.
                </div>
              </div>
            </div>
          </div>

          {/* Form Wizard actual inputs in right column */}
          <div className="lg:col-span-8 bg-white rounded border border-density-border p-5 shadow-3xs">
            {step === 1 ? (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="flex items-center gap-2 border-b border-density-border pb-2">
                  <User size={14} className="text-density-brown shrink-0" />
                  <h3 className="text-xs font-extrabold text-density-text uppercase tracking-tight font-sans">Formulir Pendaftaran Peserta</h3>
                </div>

                {/* Important Bank NTB & Fee Notice Banner */}
                <div className="bg-[#FFFDF3] border-l-4 border-amber-500 rounded-r p-3 text-[11.5px] text-amber-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-3xs font-sans">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-block w-2-h-2 rounded-full bg-amber-500 shrink-0" />
                      <span className="font-black text-[#5D4037] uppercase text-[10px] tracking-wide font-mono">Sistem Pembayaran Diklat</span>
                    </div>
                    <p className="leading-relaxed text-gray-700 text-xs">
                      Biaya Kepesertaan Kursus sebesar <strong className="text-stone-900 font-extrabold">Rp. 700.000</strong> dapat disalurkan melalui transfer ke rekening berikut:
                    </p>
                    <p className="text-xs font-mono text-[#E65100] mt-1 bg-amber-50 px-1.5 py-0.5 rounded inline-block">
                      <strong className="font-sans text-stone-800 font-bold text-[11px]">Bank NTB: </strong>
                      <span className="font-black tracking-wide select-all">005.22.29593.207</span> 
                      <span className="font-sans text-stone-600 font-medium"> a/n </span>
                      <strong className="font-sans text-stone-900 font-extrabold">ST. Syarah</strong>
                    </p>
                  </div>
                  <span className="rounded bg-amber-500 text-[#FAFAFA] font-black px-2.5 py-1 text-[8.5px] uppercase tracking-wider shrink-0 select-none shadow-3xs animate-pulse">
                    Transfer Bank NTB
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {/* Select Course */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Pilih Agenda Kegiatan Kursus</label>
                    <select
                      value={selectedEventId}
                      onChange={(e) => setSelectedEventId(e.target.value)}
                      required
                      className="w-full rounded border border-density-border bg-[#FBF9F5] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none"
                    >
                      <option value="">-- Silakan pilih kursus pusdiklatcab --</option>
                      {KALENDER_KEGIATAN.filter(k => k.kategori === 'Kursus' && k.status === 'Akan Datang').map((evt) => (
                        <option key={evt.id} value={evt.id}>
                          {evt.judul} ({evt.tanggalMulai})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Nama Lengkap */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Nama Lengkap & Gelar</label>
                    <input
                      type="text"
                      placeholder="e.g. Kak Ahmad Rosyid, S.Pd."
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      required
                      className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none focus:ring-1 focus:ring-density-tan/15"
                    />
                  </div>

                  {/* NIK */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Nomor Induk Kependudukan (NIK)</label>
                    <input
                      type="text"
                      placeholder="Ketik 16 digit nomor NIK"
                      value={nik}
                      onChange={(e) => setNik(e.target.value)}
                      required
                      className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none focus:ring-1 focus:ring-density-tan/15"
                    />
                  </div>

                  {/* NPA Pramuka */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">NPA Pramuka / KTA (Opsional)</label>
                    <input
                      type="text"
                      placeholder="Contoh: 13.15.01.2001"
                      value={npa}
                      onChange={(e) => setNpa(e.target.value)}
                      className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none focus:ring-1 focus:ring-density-tan/15"
                    />
                  </div>

                  {/* Gugusdepan Pangkalan */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Gugusdepan (Pangkalan Sekolah)</label>
                    <input
                      type="text"
                      placeholder="Contoh: SDN Suko 1 (GP.01-045)"
                      value={gudep}
                      onChange={(e) => setGudep(e.target.value)}
                      className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none focus:ring-1 focus:ring-density-tan/15"
                    />
                  </div>

                  {/* Kwarran Bima */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Kepengurusan Kwartir Ranting</label>
                    <select
                      value={kwarran}
                      onChange={(e) => setKwarran(e.target.value)}
                      className="w-full rounded border border-density-border bg-white px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none"
                    >
                      {LIST_KWARRAN_BIMA.map(k => (
                        <option key={k} value={k}>Kwarran {k}</option>
                      ))}
                    </select>
                  </div>

                  {/* WhatsApp */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">WhatsApp Aktif</label>
                    <input
                      type="tel"
                      placeholder="e.g. 08123xxxx"
                      value={noHp}
                      onChange={(e) => setNoHp(e.target.value)}
                      required
                      className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-gray-600 block uppercase">Alamat Email Resmi</label>
                    <input
                      type="email"
                      placeholder="Contoh: pembina.hebat@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text focus:border-density-tan focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 text-right">
                  <button
                    type="submit"
                    className="rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-4 py-2 text-xs transition-all cursor-pointer font-sans"
                  >
                    Lanjutkan ke Unggah Berkas Persyaratan →
                  </button>
                </div>
              </form>
            ) : (
              /* Step 2 File upload block with simulated drag drop */
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-density-border pb-2">
                  <FileUp size={14} className="text-density-brown shrink-0" />
                  <h3 className="text-xs font-extrabold text-density-text uppercase tracking-tight font-sans">Unggah Berkas PDF Rujukan</h3>
                </div>

                <p className="text-xs text-gray-550 leading-relaxed font-mono">
                  Gabungkan berkas persyaratan (Surat Mandat Mabigus dan Bukti Transfer dengan ukuran maksimal 5 MB sebelum mengunggah)
                </p>

                {/* Upload zone drop panel */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded p-6 text-center flex flex-col items-center justify-center gap-3 transition-all ${
                    dragActive 
                      ? 'border-density-tan bg-[#F3EFE6]' 
                      : uploadedFile 
                        ? 'border-green-400 bg-green-50/20' 
                        : 'border-density-border hover:border-density-tan bg-[#FBF9F5]'
                  }`}
                >
                  {isUploading ? (
                    <div className="space-y-2 py-2 w-full max-w-xs mx-auto">
                      <div className="flex items-center justify-between text-[11px] font-mono text-gray-500">
                        <span>Mengirim berkas ke portal...</span>
                        <span>{uploadPercent}%</span>
                      </div>
                      <div className="w-full bg-[#E5E1D8] h-1.5 rounded overflow-hidden">
                        <div className="bg-density-brown h-full transition-all duration-100" style={{ width: `${uploadPercent}%` }} />
                      </div>
                    </div>
                  ) : uploadedFile ? (
                    <div className="space-y-2 font-mono">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-700 mx-auto">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-800">{uploadedFile.name}</h4>
                        <p className="text-[9px] text-gray-400 mt-0.5">Ukuran: {uploadedFile.size} • Siap dikirimkan</p>
                      </div>
                      <button
                        onClick={() => setUploadedFile(null)}
                        className="text-[9px] font-bold text-red-500 hover:underline cursor-pointer"
                      >
                        Hapus & Ganti Berkas
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="h-10 w-10 rounded bg-[#F1ECE3] text-density-brown flex items-center justify-center">
                        <FileUp size={18} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-750">Tarik dan jatuhkan berkas PDF Anda di sini</p>
                        <p className="text-[10px] text-gray-400">Atau cari dari komputer Anda</p>
                      </div>
                      
                      <label className="rounded bg-[#FDFCF8] border border-density-border hover:bg-[#F3EFE6] text-density-brown font-bold px-3 py-1.5 text-xs transition-style cursor-pointer inline-block font-sans">
                        Pilih Berkas PDF
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleFileInput}
                          className="hidden"
                        />
                      </label>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-density-border">
                  <button
                    onClick={() => setStep(1)}
                    className="rounded border border-density-border bg-white hover:bg-stone-50 text-gray-700 font-bold px-3 py-1.5 text-xs transition-all cursor-pointer font-sans"
                  >
                    Kembali Ke Biodata
                  </button>

                  <button
                    onClick={handleCompleteRegistration}
                    disabled={!uploadedFile || isUploading}
                    className={`rounded font-bold px-4 py-2 text-xs transition-all font-sans ${
                      uploadedFile && !isUploading
                        ? 'bg-density-brown hover:bg-density-brown-dark text-white cursor-pointer shadow-3xs'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Kirim Form Pendaftaran & Terbitkan ID
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
