/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquareCode, CheckCircle, Info, MessagesSquare, AlertCircle, BookCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { KonsultasiPengaduan } from '../types';

export default function KontakView() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    noHp: '',
    perihal: 'Konsultasi' as any,
    pesan: ''
  });

  const [submissions, setSubmissions] = useState<KonsultasiPengaduan[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Load submissions from localStorage
  React.useEffect(() => {
    const cached = localStorage.getItem('pusdiklat_consultations');
    if (cached) {
      try {
        setSubmissions(JSON.parse(cached));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Seed an initial ticket for admin dashboard testing
      const seed: KonsultasiPengaduan = {
        id: "CON-7281",
        nama: "Kak Wahyu Triyanto",
        email: "wahyu_saka@gmail.com",
        noHp: "081223445566",
        perihal: "Konsultasi",
        pesan: "Mohon izin bertanya Kak, bagaimanakah status bimbingan Narakarya II untuk rumpun SAKA Bakti Husada?",
        tanggal: "2026-05-29",
        status: "Diproses",
        jawabanAdmin: "Salam Pramuka Kak Wahyu. Panitia sedang menyusun jadwal bimbingan klinis bersama narasumber Dinkes. Informasi lengkap akan dipublikasikan di menu Pengumuman segera."
      };
      setSubmissions([seed]);
      localStorage.setItem('pusdiklat_consultations', JSON.stringify([seed]));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newQueryId = `CON-${Math.floor(1000 + Math.random() * 9000)}`;
      const newSubmission: KonsultasiPengaduan = {
        id: newQueryId,
        nama: formData.nama,
        email: formData.email,
        noHp: formData.noHp,
        perihal: formData.perihal,
        pesan: formData.pesan,
        tanggal: new Date().toISOString().split('T')[0],
        status: 'Diproses',
        jawabanAdmin: `Salam Pramuka, Kak ${formData.nama}! Terima kasih telah mengirimkan permohonan ${formData.perihal.toLowerCase()}. Pesan Kakak mengenai "${formData.pesan.substring(0, 45)}..." telah diterima oleh Tim Pelatih Pusdiklatcab Bima Paramantiri. Kami akan segera menghubungi nomor WhatsApp Kakak (${formData.noHp}) dalam kurun waktu 1x24 jam untuk koordinasi tindak lanjut resmi.`
      };

      const nextList = [newSubmission, ...submissions];
      setSubmissions(nextList);
      localStorage.setItem('pusdiklat_consultations', JSON.stringify(nextList));
      setIsSubmitting(false);
      setSuccessMsg(true);
      
      // Reset form fields
      setFormData({
        nama: '',
        email: '',
        noHp: '',
        perihal: 'Konsultasi',
        pesan: ''
      });
      // dismiss success msg later
      setTimeout(() => setSuccessMsg(false), 5000);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Upper header */}
      <div className="border-b border-density-border pb-4">
        <h2 className="text-lg font-bold text-density-text font-sans tracking-tight">
          Kontak dan Layanan Pengaduan
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Hubungi sekretariat Pusdiklatcab Bima Paramantiri, kirim keluhan administrasi, ajukan pertanyaan seputar lisensi KMD/KML, atau konsultasikan diklat mandiri.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Contact Specs Cards Column */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block font-mono">
            Informasi Sekretariat
          </span>

          <div className="grid gap-3">
            {/* Alamat */}
            <div className="bg-white rounded border border-density-border p-4 shadow-3xs flex gap-3.5">
              <div className="h-9 w-9 shrink-0 rounded bg-density-bg border border-density-border/50 text-density-brown flex items-center justify-center">
                <MapPin size={16} />
              </div>
              <div className="space-y-0.5 flex-1">
                <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-wider font-mono">Gedung Sekretariat</h4>
                <p className="text-xs font-bold text-density-text leading-snug">Kampus Pusdiklatcab Bima Paramantiri</p>
                <p className="text-[11px] text-gray-550 leading-relaxed mt-0.5">
                  Jl. Lintas Nasional Komplek GOR No. 1 Desa Panda, Kecamatan Palibelo, Kabupaten Bima, NTB.
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/6282247333347?text=Salam%20Pramuka,%20Kak%20staf%20Pusdiklatcab%20Bima%20Paramantiri..."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded border border-density-border p-4 shadow-3xs flex gap-3.5 hover:border-density-tan transition-all group"
            >
              <div className="h-9 w-9 shrink-0 rounded bg-green-50 text-green-700 border border-green-200/40 flex items-center justify-center group-hover:bg-green-100/50 transition-all">
                <Phone size={15} />
              </div>
              <div className="space-y-0.5 flex-1">
                <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-wider font-mono">WhatsApp Admin Support</h4>
                <p className="text-xs font-bold text-green-800 group-hover:text-green-700 transition-colors">+62 822-4733-3347</p>
                <p className="text-[11px] text-gray-550 mt-0.5">Tanyakan status pendaftaran, perbaikan sertifikat salah cetak, atau LPJ bimbingan narakarya.</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:pusdiklatcab.pramukabima@gmail.cok"
              className="bg-white rounded border border-density-border p-4 shadow-3xs flex gap-3.5 hover:border-density-tan transition-all group"
            >
              <div className="h-9 w-9 shrink-0 rounded bg-density-bg border border-density-border/50 text-density-brown flex items-center justify-center">
                <Mail size={15} />
              </div>
              <div className="space-y-0.5 flex-1">
                <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-wider font-mono">E-mail Resmi</h4>
                <p className="text-xs font-bold text-density-text group-hover:text-density-brown transition-all">pusdiklatcab.pramukabima@gmail.cok</p>
                <p className="text-[11px] text-gray-550 mt-0.5">Kirim naskah makalah LPJ, LPJ Ranting, scan kwitansi, atau SK delegasi resmi.</p>
              </div>
            </a>
          </div>

          {/* Simulated Google Maps Section */}
          <div className="space-y-2 mt-4">
            <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block font-mono">
              Lokasi Cabang (Panda, Palibelo)
            </span>

            <div className="relative overflow-hidden rounded border border-density-border bg-slate-950 aspect-video w-full p-4 flex flex-col justify-between text-white shadow-3xs">
              <div className="absolute inset-0 bg-radial from-[#ffffff]/5 to-transparent pointer-events-none" />
              <div className="absolute top-2 right-2 flex flex-col gap-0.5 text-right font-mono text-[7px] text-slate-400 leading-none">
                <span>Lat: -8.4552° S</span>
                <span>Long: 118.7241° E</span>
              </div>

              <div className="space-y-0.5 relative z-10">
                <span className="rounded bg-density-brown text-[#FDFCF8] font-bold text-[8px] px-1.5 py-0.5 uppercase tracking-wide border border-density-tan">
                  KOMPLEK GOR PANDA BIMA
                </span>
                <p className="text-[11px] text-slate-300 font-semibold mt-1">Jl. Lintas Nasional Komplek GOR No. 1 Desa Panda</p>
              </div>

              <div className="flex items-center justify-between relative z-10 font-mono text-[9px] text-[#C5C1B8]">
                <span>Pusdiklatcab Bima Paramantiri Basecamp</span>
                <a
                  href="https://maps.google.com/?q=GOR+Panda+Palibelo+Bima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-slate-800 bg-white/10 hover:bg-white text-white hover:text-slate-950 px-2.5 py-1 text-[9px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <MapPin size={10} /> Buka Peta Google
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Consulting / Feedback Message formulation Right Column */}
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block font-mono">
            Form Konsultasi & Pengaduan Online
          </span>

          <div className="bg-white rounded border border-density-border p-5 shadow-3xs space-y-4">
            {successMsg && (
              <div className="rounded bg-green-50 border border-green-200/50 p-3.5 flex items-start gap-2 text-xs text-green-900 leading-relaxed shadow-3xs">
                <CheckCircle size={15} className="shrink-0 text-green-600 mt-0.5" />
                <div>
                  <strong>Formulir Berhasil Dikirimkan!</strong>
                  <p className="mt-1 leading-relaxed text-gray-600 text-[11px]">
                    Terima kasih telah berkomunikasi aktif kepada Pusdiklatcab Bima Paramantiri. Simulasi tanggapan pelatih pembimbing telah terdaftar di bawah halaman ini.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs text-density-text">
              <div className="grid gap-3 sm:grid-cols-2">
                {/* Nama */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase font-mono">Nama Lengkap Pengirim</label>
                  <input
                    type="text"
                    required
                    placeholder="Ketik nama lengkap Kakat"
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none focus:ring-1 focus:ring-density-tan/15"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase font-mono">Email Pengirim</label>
                  <input
                    type="email"
                    required
                    placeholder="Contoh: user@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  />
                </div>

                {/* No WA */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase font-mono">No. WhatsApp Aktif</label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 0812xxxxxxxx"
                    value={formData.noHp}
                    onChange={(e) => setFormData({...formData, noHp: e.target.value})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  />
                </div>

                {/* Perihal */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase font-mono">Perihal Layanan</label>
                  <select
                    value={formData.perihal}
                    onChange={(e) => setFormData({...formData, perihal: e.target.value as any})}
                    className="w-full rounded border border-[#DCD7CD] bg-white px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  >
                    <option value="Konsultasi">Konsultasi Materi / Diklat</option>
                    <option value="Pengaduan">Pengaduan Hubungan Kerja</option>
                    <option value="Saran">Saran & Masukan Maslahat</option>
                    <option value="Pertanyaan">Pertanyaan Sertifikasi Narakarya</option>
                  </select>
                </div>

                {/* Pesan */}
                <div className="col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-gray-600 block uppercase font-mono">Pertanyaan atau Laporan Detail</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tulis pesan lengkap Kakak di sini... (contoh: status bimbingan Narakarya II Pelatih Pendamping KML Bima, dsb.)"
                    value={formData.pesan}
                    onChange={(e) => setFormData({...formData, pesan: e.target.value})}
                    className="w-full rounded border border-[#DCD7CD] px-2.5 py-1.5 text-xs text-density-text bg-[#FDFCF8] focus:border-density-tan focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-1.5 text-right">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-4 py-2 text-xs transition-all flex items-center justify-center gap-1 ml-auto cursor-pointer shadow-3xs font-sans disabled:bg-gray-105 disabled:text-gray-410"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Proses...
                    </>
                  ) : (
                    <>
                      <Send size={11} />
                      Kirim Pesan Layanan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Interactive virtual conversations replies blocks */}
          {submissions.length > 0 && (
            <div className="space-y-3.5 mt-4">
              <span className="text-[10px] font-bold text-density-tan-dark uppercase tracking-widest block font-mono">
                Riwayat Konsultasi Masuk (Tanggapan Otomatis)
              </span>

              {submissions.map((sub, idx) => (
                <div key={idx} className="bg-stone-50 rounded border border-density-border p-4.5 space-y-4 shadow-3xs">
                  <div className="flex items-center justify-between text-[9px] text-gray-450 font-mono">
                    <span>ID TICKET: {sub.id}</span>
                    <span>Tgl Pengajuan: {sub.tanggal}</span>
                  </div>

                  {/* User query */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-density-brown bg-[#F1ECE3] rounded px-1.5 py-0.5 font-mono">MASUKAN KAK {sub.nama.toUpperCase()}</span>
                    <p className="text-[11px] text-gray-700 italic bg-white p-2.5 rounded border border-density-border/50 leading-relaxed font-sans">
                      "{sub.pesan}"
                    </p>
                  </div>

                  {/* Admin response */}
                  {sub.jawabanAdmin && (
                    <div className="space-y-1.5 border-t border-density-border/50 pt-3 font-sans">
                      <div className="flex items-center gap-1 text-[9px] font-bold text-blue-800 bg-blue-50 w-fit rounded px-2 py-0.5 font-mono">
                        <MessagesSquare size={10} />
                        TANGGAPAN PUSDIKLATCAB BIMA PARAMANTIRI (Kak Mustain Baladan)
                      </div>
                      <p className="text-xs text-gray-850 leading-relaxed font-semibold bg-blue-50/25 border border-blue-100/50 p-3 rounded">
                        {sub.jawabanAdmin}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
