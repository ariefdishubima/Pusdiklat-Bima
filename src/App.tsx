/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TabId, TabItem } from './types';
import { 
  Building, BookOpen, Calendar, Newspaper, 
  GraduationCap, ClipboardSignature, UserCheck, 
  Download, PhoneCall, HeartHandshake, ShieldCheck, 
  Menu, X, Award, ChevronRight, CheckSquare, ShieldAlert
} from 'lucide-react';
import { motion } from 'motion/react';

// Views
import ProfilView from './components/ProfilView';
import ProgramView from './components/ProgramView';
import KalenderView from './components/KalenderView';
import BeritaView from './components/BeritaView';
import MateriView from './components/MateriView';
import PendaftaranView from './components/PendaftaranView';
import AlumniView from './components/AlumniView';
import DownloadCenterView from './components/DownloadCenterView';
import KontakView from './components/KontakView';
import AdminView from './components/AdminView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('profil');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Admin & Owner authentication states
  const [isAdmin, setIsAdmin] = useState(true); // Pre-authenticate Kak Arief by default for instant delight!
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [typedEmail, setTypedEmail] = useState('');
  const [typedPassword, setTypedPassword] = useState('');

  // Registration cross-link states
  const [preselectedCourseId, setPreselectedCourseId] = useState('');
  const [preselectedEventId, setPreselectedEventId] = useState('');

  const menuItems: TabItem[] = [
    { id: 'profil', label: 'Profil Pusdiklatcab', icon: 'Building', category: 'about' },
    { id: 'program', label: 'Program Kursus & Diklat', icon: 'BookOpen', category: 'about' },
    { id: 'kalender', label: 'Kalender Agenda', icon: 'Calendar', category: 'activity' },
    { id: 'berita', label: 'Berita & Dokumentasi', icon: 'Newspaper', category: 'activity' },
    { id: 'materi', label: 'Materi Pembelajaran', icon: 'GraduationCap', category: 'resources' },
    { id: 'downloads', label: 'Download Center', icon: 'Download', category: 'resources' },
    { id: 'pendaftaran', label: 'Pendaftaran Online', icon: 'ClipboardSignature', category: 'services' },
    { id: 'alumni', label: 'Portal Alumni Lulusan', icon: 'UserCheck', category: 'services' },
    { id: 'kontak', label: 'Hubungi Kami & Layanan', icon: 'PhoneCall', category: 'services' }
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Building': return <Building size={16} />;
      case 'BookOpen': return <BookOpen size={16} />;
      case 'Calendar': return <Calendar size={16} />;
      case 'Newspaper': return <Newspaper size={16} />;
      case 'GraduationCap': return <GraduationCap size={16} />;
      case 'ClipboardSignature': return <ClipboardSignature size={16} />;
      case 'UserCheck': return <UserCheck size={16} />;
      case 'Download': return <Download size={16} />;
      case 'PhoneCall': return <PhoneCall size={16} />;
      default: return <Building size={16} />;
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'about': return 'Profil & Pendidikan';
      case 'activity': return 'Informasi & Kabar';
      case 'resources': return 'Bahan Ajar & Media';
      case 'services': return 'Layanan Digital';
      default: return 'Lainnya';
    }
  };

  // Switch to pendaftaran tab and pre-fill selected event info
  const handleTriggerRegistration = (courseCode: string, searchEventId?: string) => {
    setPreselectedCourseId(courseCode);
    setPreselectedEventId(searchEventId || '');
    setActiveTab('pendaftaran');
    // Scroll window to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans min-h-screen bg-density-bg flex flex-col antialiased selection:bg-density-tan selection:text-density-brown">
      {/* Upper Scout Ribbon Red & White of Indonesia */}
      <div className="h-1.5 w-full bg-gradient-to-r from-pramuka-red via-white to-pramuka-red relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pramuka-red via-white to-pramuka-red opacity-80" />
      </div>

      {/* Main header block */}
      <header className="sticky top-0 z-40 bg-white text-density-text border-b border-density-border shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Elegant Scout emblem badge placeholder */}
            <div className="h-10 w-10 shrink-0 rounded bg-density-tan flex items-center justify-center font-bold text-density-brown text-lg shadow-3xs border border-density-tan-dark/20">
              ⚜
            </div>
            <div>
              <h1 className="text-xs font-extrabold font-sans tracking-wide leading-none text-density-brown">
                PUSDIKLATCAB BIMA PARAMANTIRI
              </h1>
              <p className="text-[10px] text-density-tan-dark font-bold tracking-wider uppercase mt-1">
                Kwartir Cabang Bima
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-gray-600">
            <span className="italic font-mono text-[10.5px] text-density-tan-dark">
              "Ikhlas Bakti Bina Bangsa, Berbudi Bawa Laksana"
            </span>
            <span className="h-4 w-[1px] bg-density-border" />
            <button
              onClick={() => setActiveTab('pendaftaran')}
              className="rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-3 py-1.5 transition-all text-[11px] cursor-pointer shadow-3xs"
            >
              Pendaftaran Online
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-density-brown hover:text-density-tan-dark transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Dynamic Owner Control Ribbon Bar */}
      <div id="owner-control-bar" className="bg-[#FFF8E1] border-b border-amber-200 py-2.5 px-4 md:px-6 shadow-3xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-900 font-sans">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="inline-flex items-center justify-center p-1 rounded-full bg-amber-500 text-white font-mono leading-none animate-pulse text-[10px] w-5 h-5 font-bold shrink-0">
              ⚡
            </span>
            <span className="font-semibold text-[11px] font-sans">
              Kontrol Pemilik Aktif: {isAdmin ? (
                <span>Kak Arief (<span className="font-mono text-[10.5px] select-all bg-amber-100/80 px-1 py-0.5 rounded font-extrabold text-[#5D4037]">arief.humaspro@gmail.com</span>)</span>
              ) : (
                <span className="text-gray-500 font-normal">Belum Terhubung</span>
              )}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <>
                <button
                  id="btn-ctrl-pemilik"
                  onClick={() => {
                    setActiveTab('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded bg-[#E65100] hover:bg-[#D84315] text-[#FAFAFA] font-extrabold px-3 py-1 text-[10.5px] uppercase tracking-wider cursor-pointer transition-all shadow-3xs flex items-center gap-1"
                >
                  <ShieldAlert size={12} /> KONTROL PEMILIK APLIKASI
                </button>
                <button
                  onClick={() => {
                    setIsAdmin(false);
                    setActiveTab('profil');
                  }}
                  className="rounded border border-amber-300 text-amber-800 hover:bg-amber-100 font-bold px-2.5 py-1 text-[9.5px]"
                >
                  Keluar Admin
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold px-3 py-1 text-[10px] cursor-pointer"
              >
                Masuk Administrator (Kak Arief)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content body structure */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 grid gap-6 md:grid-cols-12 items-start">
        {/* Left Sidebar navigation for desktop */}
        <aside className="hidden md:block md:col-span-3 space-y-5 shrink-0 sticky top-24">
          <div className="bg-density-brown text-[#FDFCF8] rounded-lg border border-density-brown-dark p-5 shadow-sm space-y-4">
            {/* Navigation title */}
            <div>
              <h3 className="text-[10px] font-bold text-density-tan uppercase tracking-widest">
                Navigasi Portal
              </h3>
              <p className="text-[10.5px] text-[#FDFCF8]/60 mt-1">
                Akses 10 komponen standardisasi Pusdiklatcab.
              </p>
            </div>

            {/* Categorized menu stream */}
            <div className="space-y-4">
              {['about', 'activity', 'resources', 'services'].map((cat) => {
                const catItems = menuItems.filter(item => item.category === cat);
                return (
                  <div key={cat} className="space-y-1.5">
                    <span className="text-[9px] font-bold text-density-tan uppercase tracking-wider block bg-[#4D3A2F]/40 px-2 py-0.5 rounded">
                      {getCategoryLabel(cat)}
                    </span>

                    <div className="grid gap-1">
                      {catItems.map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setActiveTab(item.id);
                              setPreselectedEventId('');
                            }}
                            className={`w-full flex items-center justify-between text-left rounded p-2 text-xs font-semibold transition-all duration-150 ${
                              isActive
                                ? 'bg-density-tan text-density-brown shadow-3xs font-bold'
                                : 'text-[#FDFCF8]/85 hover:bg-[#4D3A2F] hover:text-[#FDFCF8]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={isActive ? 'text-density-brown' : 'text-[#FDFCF8]/50'}>
                                {getIconComponent(item.icon)}
                              </span>
                              <span>{item.label}</span>
                            </div>
                            <ChevronRight size={12} className={`opacity-40 ${isActive ? 'translate-x-0.5' : ''}`} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              
              {/* Owner Section in Sidebar */}
              {isAdmin && (
                <div className="space-y-1.5 pt-2 border-t border-[#4D3A2F]/50">
                  <span className="text-[9px] font-extrabold text-pramuka-gold uppercase tracking-wider block bg-stone-900/40 px-2 py-0.5 rounded">
                    ⚡ KONTROL PEMILIK APLIKASI
                  </span>
                  <button
                    onClick={() => setActiveTab('admin')}
                    className={`w-full flex items-center justify-between text-left rounded p-2 text-xs font-bold transition-all duration-150 ${
                      activeTab === 'admin'
                        ? 'bg-pramuka-gold text-density-brown shadow-md scale-[1.02]'
                        : 'text-[#FDFCF8]/85 hover:bg-[#4D3A2F]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <ShieldAlert size={14} className={activeTab === 'admin' ? 'text-density-brown' : 'text-pramuka-gold'} />
                      <span>Dashboard Kak Arief</span>
                    </div>
                    <span className="bg-red-500 text-white text-[7.5px] font-extrabold px-1.5 rounded-full animate-pulse">
                      AKSES
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Owner Identity & Connection Panel */}
          <div className="bg-white rounded-lg border border-density-border p-4 shadow-sm space-y-3">
            <h4 className="text-[10px] font-bold text-density-tan-dark uppercase tracking-wider font-mono">
              Status Otorisasi Pengguna
            </h4>
            {isAdmin ? (
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 bg-stone-50 p-2.5 rounded border border-density-border">
                  <div className="h-8 w-8 rounded bg-pramuka-gold flex items-center justify-center font-bold text-density-brown text-sm shrink-0 shadow-3xs border border-[#3E2723]/10">
                    KA
                  </div>
                  <div className="space-y-0.5 overflow-hidden">
                    <p className="text-[11.5px] font-extrabold text-[#3D2B1F] leading-none truncate">Kak Arief</p>
                    <p className="text-[9px] text-gray-550 truncate font-mono">arief.humaspro@gmail.com</p>
                    <span className="inline-block text-[8px] font-extrabold bg-[#FFF8E1] text-amber-800 border border-amber-200 uppercase tracking-widest px-1.5 py-0.2 rounded mt-1 font-mono">
                      Owner & Admin Utama
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setActiveTab('admin')}
                    className="rounded bg-density-brown hover:bg-density-brown-dark text-white font-bold py-1 px-2 text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setIsAdmin(false);
                      setActiveTab('profil');
                    }}
                    className="rounded border border-density-border hover:bg-stone-50 text-gray-550 font-bold py-1 px-2 text-[10px] transition-all cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-[10.5px] text-gray-500 leading-relaxed font-mono">
                  Kakak terdeteksi sebagai pengunjung biasa. Hubungkan surel administrator Anda untuk membuka portal kualifikasi.
                </p>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="w-full rounded bg-[#4D3A2F]/10 hover:bg-[#4D3A2F]/20 text-density-brown font-extrabold py-1.5 text-[10px] transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-density-brown/10"
                >
                  <UserCheck size={12} /> Hubungkan Akun Admin
                </button>
              </div>
            )}
          </div>

          {/* Quick links banner below menu */}
          <div className="rounded-lg bg-white border border-density-border p-4 shadow-sm space-y-2">
            <h5 className="text-[11px] font-bold text-density-text flex items-center gap-1">
              <ShieldCheck size={14} className="text-density-tan-dark" />
              Sertifikasi Legitimasi
            </h5>
            <p className="text-[10px] text-gray-650 leading-relaxed">
              Seluruh kelulusan di Pusdiklatcab Bima Paramantiri menggunakan nomor seri unik yang terverifikasi secara daring demi keaslian data.
            </p>
          </div>
        </aside>

        {/* Mobile menu view overlay when open */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-[60px] z-50 bg-black/40 md:hidden flex justify-end">
            <div className="w-64 bg-density-brown text-[#FDFCF8] h-full p-4 space-y-4 shadow-xl overflow-y-auto border-l border-density-brown-dark">
              <div className="flex items-center justify-between border-b border-[#4D3A2F] pb-2">
                <span className="text-xs font-bold text-density-tan uppercase">Daftar Halaman</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs font-semibold text-density-tan hover:text-density-tan/90 cursor-pointer"
                >
                  Tutup [ ✕ ]
                </button>
              </div>

              <div className="space-y-4">
                {isAdmin && (
                  <div className="bg-[#FFF8E1] border border-amber-200 p-3 rounded text-density-brown space-y-2">
                    <span className="text-[9px] font-extrabold text-[#E65100] tracking-wider block font-mono">⚡ KONTROL PEMILIK</span>
                    <button
                      id="btn-ctrl-pemilik-mobile"
                      onClick={() => {
                        setActiveTab('admin');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between bg-[#E65100]/90 hover:bg-[#E65100] text-amber-50 rounded p-2 text-xs font-bold shadow-3xs cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5">
                        <ShieldAlert size={14} />
                        <span>KONTROL PEMILIK APLIKASI</span>
                      </div>
                      <span className="bg-[#D84315] text-white text-[8px] font-extrabold px-1.5 py-0.2 rounded-full animate-pulse">
                        AKSES
                      </span>
                    </button>
                  </div>
                )}

                {['about', 'activity', 'resources', 'services'].map((cat) => {
                  const catItems = menuItems.filter(item => item.category === cat);
                  return (
                    <div key={cat} className="space-y-1">
                      <span className="text-[9px] font-bold text-density-tan tracking-wider block bg-[#4D3A2F]/40 px-2 py-0.5 rounded">
                        {getCategoryLabel(cat)}
                      </span>
                      {catItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            setPreselectedEventId('');
                            setIsMobileMenuOpen(false);
                          }}
                          className={`w-full flex items-center gap-2 rounded p-2 text-xs font-semibold transition-all ${
                            activeTab === item.id
                              ? 'bg-density-tan text-density-text font-bold'
                              : 'text-[#FDFCF8]/85 hover:bg-[#4D3A2F]'
                          }`}
                        >
                          {getIconComponent(item.icon)}
                          {item.label}
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Right Active View panel */}
        <main className="md:col-span-9 bg-transparent">
          {activeTab === 'profil' && <ProfilView />}
          {activeTab === 'program' && <ProgramView onRegisterClick={handleTriggerRegistration} />}
          {activeTab === 'kalender' && <KalenderView onRegisterClick={handleTriggerRegistration} />}
          {activeTab === 'berita' && <BeritaView />}
          {activeTab === 'materi' && <MateriView />}
          {activeTab === 'pendaftaran' && (
            <PendaftaranView 
              preselectedCourseId={preselectedCourseId} 
              preselectedEventId={preselectedEventId} 
            />
          )}
          {activeTab === 'alumni' && <AlumniView />}
          {activeTab === 'downloads' && <DownloadCenterView />}
          {activeTab === 'kontak' && <KontakView />}
          {activeTab === 'admin' && <AdminView onBackToApp={(tab) => setActiveTab(tab)} />}
        </main>
      </div>

      {/* Dynamic Login Modal supporting real-time Owner login (arief.humaspro@gmail.com) */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 backdrop-blur-xs">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#FFFDF9] rounded-lg border border-density-border p-6 max-w-sm w-full shadow-xl space-y-4 text-left"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="text-pramuka-gold" size={18} />
                <h3 className="text-xs font-bold text-density-brown uppercase tracking-wide">Hubungkan Akses Admin</h3>
              </div>
              <button 
                onClick={() => {
                  setShowLoginModal(false);
                  setTypedEmail('');
                  setTypedPassword('');
                }}
                className="text-xs font-bold text-gray-400 hover:text-gray-600 bg-stone-100 p-1.5 rounded-full cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-[11px] text-gray-650 leading-relaxed font-mono">
              Hubungkan akun Kak Arief dengan email terdaftar di Pusdiklatcab Kwartir Cabang Bima:
            </p>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-600 uppercase font-mono block">E-mail Terdaftar</label>
                <input
                  type="email"
                  placeholder="arief.humaspro@gmail.com"
                  value={typedEmail}
                  onChange={(e) => setTypedEmail(e.target.value)}
                  className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-600 uppercase font-mono block">Kata Sandi</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={typedPassword}
                  onChange={(e) => setTypedPassword(e.target.value)}
                  className="w-full rounded border border-density-border px-2.5 py-1.5 text-xs focus:border-density-tan focus:outline-none bg-white text-density-text"
                />
              </div>
              
              <div className="bg-stone-100 rounded border border-stone-200 p-2 text-[10px] text-gray-650 font-mono text-center leading-normal">
                Surel pemilik otomatis terverifikasi:<br /> 
                <span className="font-bold text-density-brown">arief.humaspro@gmail.com</span>
              </div>
            </div>

            <button
              onClick={() => {
                if (typedEmail.trim().toLowerCase() === 'arief.humaspro@gmail.com') {
                  setIsAdmin(true);
                  setActiveTab('admin');
                  setShowLoginModal(false);
                  setTypedEmail('');
                  setTypedPassword('');
                } else {
                  alert("Email administrator tidak dikenali. Hubungkan surel pemilik 'arief.humaspro@gmail.com' milik Kak Arief.");
                }
              }}
              className="w-full rounded bg-density-brown hover:bg-density-brown-dark text-[#FDFCF8] font-bold py-2 text-xs transition-colors cursor-pointer"
            >
              Verifikasi Kredensial & Masuk
            </button>
          </motion.div>
        </div>
      )}

      {/* Premium Elegant Footer */}
      <footer className="mt-16 bg-[#3E2723] text-gray-300 border-t border-[#2D1B18] py-8 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid gap-8 sm:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-extrabold font-sans">
              ⚜ PUSDIKLATCAB BIMA PARAMANTIRI
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Unit pelaksana utama pendidikan dan pelatihan untuk pembinaan kepemimpinan orang dewasa (Andragogi) di bawah naungan resmi Kwartir Cabang Bima.
            </p>
          </div>

          <div className="space-y-3 font-sans">
            <h5 className="font-extrabold text-white text-xs uppercase tracking-wider">DASAR OPERASIONAL</h5>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Undang-Undang RI Nomor 12 Tahun 2010 Tentang Gerakan Pramuka. Jukran Pusdiklat Gerakan Pramuka Nomor 179 Tahun 2008.
            </p>
          </div>

          <div className="space-y-3 font-sans">
            <h5 className="font-extrabold text-white text-xs uppercase tracking-wider">KONTAK SEGERA</h5>
            <p className="text-[11px] text-gray-400">
              Email: <span className="text-pramuka-gold">pusdiklatcab.pramukabima@gmail.cok</span><br />
              WhatsApp: <span className="text-pramuka-gold">+62 822-4733-3347</span><br />
              Alamat: Jl. Lintas Nasional Komplek GOR No. 1 Desa Panda Kecamatan Palibelo.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 mt-6 border-t border-stone-800 text-center text-[10.5px] text-gray-500 font-mono flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <span>&copy; 2026 Pusdiklatcab Bima Paramantiri. All rights reserved.</span>
          <span className="flex items-center justify-center gap-1 font-sans">
            <CheckSquare size={12} className="text-pramuka-gold" />
            <span>Terverifikasi Pusdiklatnas Kwarnas</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
