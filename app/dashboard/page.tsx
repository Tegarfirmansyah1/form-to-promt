"use client";

import React, { useState } from 'react';
 import Link from 'next/link'; 
import { 
  Wand2, Copy, Check, ChevronRight, LayoutTemplate, 
  Sparkles, Zap, MessageSquare, Layers, Palette, Type, 
  ExternalLink
} from 'lucide-react';

const listGayaDesain = [
  'Modern & Clean', 'Minimalis', 'Vintage / Retro', 'Futuristik',
  'Streetwear', 'Elegan / Mewah', 'Playful / Anak-anak', 'Tech / Cyberpunk',
  'Profesional', 'Bold & Tegas', 'Organik / Natural'
];

const listElemenUtama = [
  'Tipografi (Teks)', 'Ilustrasi / Kartun', 'Foto Produk', 'Bentuk Geometris',
  'Mascot', 'Garis / Abstrak', 'Pattern / Tekstur', 'Ikon', 'Infografis'
];

const listWarna = [
  { name: 'Merah Terang', hex: '#ef4444' }, 
  { name: 'Biru Elektrik', hex: '#3b82f6' }, 
  { name: 'Hijau Neon', hex: '#22c55e' }, 
  { name: 'Kuning Emas', hex: '#eab308' }, 
  { name: 'Ungu Mistis', hex: '#a855f7' }, 
  { name: 'Oranye Hangat', hex: '#f97316' }, 
  { name: 'Tosca Gelap', hex: '#0f766e' }, 
  { name: 'Putih Bersih', hex: '#ffffff' }, 
  { name: 'Hitam Pekat', hex: '#18181b' }, 
];

const magicTemplates = [
  {
    id: 'startup-logo',
    icon: '🚀',
    name: 'Logo Startup Tech',
    data: {
      jenisProduk: 'Logo',
      namaBrand: 'NexData',
      industri: 'Teknologi AI & Data',
      gayaDesain: ['Modern & Clean', 'Futuristik'],
      elemenUtama: ['Bentuk Geometris', 'Tipografi (Teks)'],
      warnaBrand: ['Biru Elektrik', 'Hitam Pekat'],
      teksUtama: 'NexData',
      teksTambahan: 'Intelligence Reimagined',
      catatanKhusus: 'Buat logonya terlihat pintar, cepat, dan menggunakan inisial N.'
    }
  },
  {
    id: 'streetwear-kaos',
    icon: '👕',
    name: 'Kaos Streetwear',
    data: {
      jenisProduk: 'Desain Kaos',
      namaBrand: 'URBAN MYTH',
      industri: 'Fashion Anak Muda',
      gayaDesain: ['Streetwear', 'Vintage / Retro'],
      elemenUtama: ['Ilustrasi / Kartun', 'Tipografi (Teks)'],
      warnaBrand: ['Hitam Pekat', 'Merah Terang'],
      teksUtama: 'STAY REBEL',
      teksTambahan: 'Est. 2026',
      catatanKhusus: 'Desain ala anime tahun 90an, garis tebal, warna kontras.'
    }
  },
  {
    id: 'cafe-banner',
    icon: '☕',
    name: 'Banner Kopi Indie',
    data: {
      jenisProduk: 'Banner Promosi',
      namaBrand: 'Kopi Senja',
      industri: 'Food & Beverage',
      gayaDesain: ['Minimalis', 'Elegan / Mewah'],
      elemenUtama: ['Foto Produk', 'Tipografi (Teks)'],
      warnaBrand: ['Kuning Emas', 'Hitam Pekat'],
      teksUtama: 'Beli 1 Gratis 1',
      teksTambahan: 'Khusus Hari Ini. Berlaku kelipatan.',
      catatanKhusus: 'Gunakan foto kopi espresso yang estetik, pencahayaan dramatis.'
    }
  },

  {
    id: 'bengkel-otomotif',
    icon: '🔧',
    name: 'Branding Bengkel',
    data: {
      jenisProduk: 'Logo & Banner Web',
      namaBrand: 'Auto Gear Hub',
      industri: 'Otomotif & Bengkel',
      gayaDesain: ['Vintage / Retro', 'Bold & Tegas'],
      elemenUtama: ['Mascot', 'Tipografi (Teks)'],
      warnaBrand: ['Merah Terang', 'Monochrome'],
      teksUtama: 'Auto Gear Hub',
      teksTambahan: 'Servis Cepat & Terpercaya',
      catatanKhusus: 'Buatkan desain maskot mekanik yang terlihat tangguh dengan sentuhan gaya retro industrial.'
    }
  },
  {
    id: 'eliquid-label',
    icon: '💨',
    name: 'Label E-Liquid',
    data: {
      jenisProduk: 'Label Kemasan',
      namaBrand: 'Vapor Wave',
      industri: 'Vape & E-Liquid',
      gayaDesain: ['Tech / Cyberpunk', 'Modern & Clean'],
      elemenUtama: ['Bentuk Geometris', 'Pattern / Tekstur'],
      warnaBrand: ['Ungu Mistis', 'Biru Elektrik'],
      teksUtama: 'Vapor Wave',
      teksTambahan: 'Premium PG/VG Blend',
      catatanKhusus: 'Berikan nuansa neon cyberpunk yang mencolok untuk menonjolkan profil rasa secara visual.'
    }
  },
  {
    id: 'game-item-icon',
    icon: '🎮',
    name: 'Item Game',
    data: {
      jenisProduk: 'Ikon Aset Game',
      namaBrand: 'Honey Fruit',
      industri: 'Gaming & Modding',
      gayaDesain: ['Playful / Anak-anak', 'Modern & Clean'],
      elemenUtama: ['Ilustrasi / Kartun', 'Bentuk Geometris'],
      warnaBrand: ['Emas Mewah', 'Oranye Hangat'],
      teksUtama: 'Honey Fruit',
      teksTambahan: 'Legendary Item',
      catatanKhusus: 'Fokus pada ikon buah yang bercahaya (glowing) dengan tekstur madu yang menetes, sangat cocok untuk sistem trading di dalam game.'
    }
  },
  {
    id: 'terrarium-brochure',
    icon: '🌿',
    name: 'Brosur Ekosistem',
    data: {
      jenisProduk: 'Brosur Promosi',
      namaBrand: 'Terra Glass',
      industri: 'Hobi & Terrarium',
      gayaDesain: ['Organik / Natural', 'Minimalis'],
      elemenUtama: ['Foto Produk', 'Bentuk Geometris'],
      warnaBrand: ['Hijau Neon', 'Monochrome'],
      teksUtama: 'Mini Ekosistem',
      teksTambahan: 'Bawa alam ke meja kerjamu.',
      catatanKhusus: 'Tonjolkan visual wadah kaca daur ulang dengan berbagai tanaman tropis yang terlihat sangat segar dan berembun.'
    }
  }
];

export default function DashboardPage() {
  type FormDataType = {
    jenisProduk: string;
    namaBrand: string;
    industri: string;
    gayaDesain: string[];
    elemenUtama: string[];
    warnaBrand: string[];
    teksUtama: string;
    teksTambahan: string;
    catatanKhusus: string;
  };
  const [activeTab, setActiveTab] = useState('produk'); // 'produk' | 'desain' | 'konten'
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    jenisProduk: '',
    namaBrand: '',
    industri: '',
    gayaDesain: [] as string[], 
    elemenUtama: [] as string[], 
    warnaBrand: [] as string[], 
    teksUtama: '',
    teksTambahan: '',
    catatanKhusus: ''
  });

  const updateForm = (key: keyof FormDataType, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value } as FormDataType));
  };

  const toggleArrayItem = (key: 'gayaDesain'|'elemenUtama'|'warnaBrand', itemValue: string) => {
    setFormData(prev => {
      const currentArray = prev[key];
      if (currentArray.includes(itemValue)) {
        return { ...prev, [key]: currentArray.filter(i => i !== itemValue) };
      } else {
        return { ...prev, [key]: [...currentArray, itemValue] };
      }
    });
  };

  const handleApplyTemplate = (templateData: Partial<FormDataType>) => {
    setFormData(prev => ({ ...prev, ...templateData }));
    setActiveTab('konten'); // Auto-pindah ke tab konten setelah template dipilih
  };

  const handleGeneratePrompt = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const productContext = `I need a professional design for a ${formData.jenisProduk || 'design project'}. The brand name is "${formData.namaBrand || 'Unknown Brand'}" operating in the ${formData.industri || 'general'} industry.`;

      const styleContext = formData.gayaDesain.length > 0 
        ? `The overall visual style should be ${formData.gayaDesain.join(', ')}.` 
        : '';
      
      const elementsContext = formData.elemenUtama.length > 0
        ? `Please prominently feature the following visual elements: ${formData.elemenUtama.join(' and ')}.`
        : '';
      
      const colorsContext = formData.warnaBrand.length > 0
        ? `The primary color palette must use ${formData.warnaBrand.join(' and ')}.`
        : 'Use a visually pleasing color palette suitable for the industry.';

      const textContext = formData.teksUtama
        ? `Important: The design MUST clearly include the text "${formData.teksUtama}" as the main heading.`
        : '';
      
      const subTextContext = formData.teksTambahan
        ? `Also include the secondary text: "${formData.teksTambahan}".`
        : '';
      
      const notesContext = formData.catatanKhusus
        ? `\nAdditional requirements from the client: ${formData.catatanKhusus}`
        : '';

      const finalString = `
${productContext}
${styleContext} ${elementsContext} ${colorsContext}
${textContext} ${subTextContext}
${notesContext}

Ensure the final output is high-quality, professional, and ready for commercial use. Do not include random text or watermarks.
      `.trim();

      setGeneratedPrompt(finalString);
      setIsGenerating(false);
    }, 800);
  };

  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#09090b] text-white font-sans selection:bg-white/30"> 
      
      {/* Top Navbar Dashboard */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 shrink-0 bg-black">
        <div className="flex items-center gap-3">
          {/* Diganti pakai <a> biasa agar tidak error di preview */}
          <Link 
            href="/"
            className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors mr-2"
            title="Kembali ke Home"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </Link>
          <div className="w-6 h-6 rounded-sm bg-white flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-black" />
          </div>
          <span className="font-semibold text-sm">FormToPrompt Workspace</span>
        </div>
      </header>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        
        {}
        <div className="w-full lg:w-[60%] flex flex-col border-b lg:border-b-0 lg:border-r border-white/10 relative shrink-0 lg:shrink">
          
          {/* Magic Templates Bar */}
          <div className="p-4 border-b border-white/5 bg-white/[0.02] shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-semibold text-zinc-300 uppercase tracking-widest">Magic Templates</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
              {magicTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleApplyTemplate(template.data)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all whitespace-nowrap"
                >
                  <span className="text-lg">{template.icon}</span>
                  <span className="text-sm font-medium text-zinc-300">{template.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Navigation */}
          {/* Tab Navigation */}
          {/* Perubahan: px-4 di mobile, px-8 di desktop. Ditambah overflow-x-auto untuk layar sangat kecil */}
          <div className="flex border-b border-white/10 shrink-0 px-4 lg:px-8 pt-4 lg:pt-6 overflow-x-auto scrollbar-hide">
            <button 
              onClick={() => setActiveTab('produk')}
              className={`flex items-center gap-1.5 lg:gap-2 px-3 py-2.5 lg:px-4 lg:py-3 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'produk' ? 'border-white text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              <Layers className="w-3.5 h-3.5 lg:w-4 lg:h-4" /> <span className="font-medium text-xs lg:text-sm">1. Produk</span>
            </button>
            <button 
              onClick={() => setActiveTab('desain')}
              className={`flex items-center gap-1.5 lg:gap-2 px-3 py-2.5 lg:px-4 lg:py-3 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'desain' ? 'border-white text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              <Palette className="w-3.5 h-3.5 lg:w-4 lg:h-4" /> <span className="font-medium text-xs lg:text-sm">2. Desain</span>
            </button>
            <button 
              onClick={() => setActiveTab('konten')}
              className={`flex items-center gap-1.5 lg:gap-2 px-3 py-2.5 lg:px-4 lg:py-3 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'konten' ? 'border-white text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              <Type className="w-3.5 h-3.5 lg:w-4 lg:h-4" /> <span className="font-medium text-xs lg:text-sm">3. Konten</span>
            </button>
          </div>

          {}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            <div className="max-w-xl mx-auto">
              
                {/* --- TAB 1: PRODUK --- */}
                {activeTab === 'produk' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Jenis Desain / Produk</label>
                      <input 
                        type="text" 
                        value={formData.jenisProduk}
                        onChange={(e) => updateForm('jenisProduk', e.target.value)}
                        placeholder="Contoh: Banner Promosi, Kaos Polo, Logo Esport" 
                        className="w-full bg-black border border-white/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-zinc-400 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Nama Brand / Klien</label>
                      <input 
                        type="text" 
                        value={formData.namaBrand}
                        onChange={(e) => updateForm('namaBrand', e.target.value)}
                        placeholder="Ketik nama brand..." 
                        className="w-full bg-black border border-white/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-zinc-400 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Industri / Kategori Bisnis</label>
                      <input 
                        type="text" 
                        value={formData.industri}
                        onChange={(e) => updateForm('industri', e.target.value)}
                        placeholder="Contoh: Kuliner, Teknologi, Fashion" 
                        className="w-full bg-black border border-white/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-zinc-400 text-white"
                      />
                    </div>
                  </div>
                )}

                {/* --- TAB 2: DESAIN --- */}
                {activeTab === 'desain' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-8">
                    
                    <div>
                      <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-4 border-b border-white/5 pb-2">Gaya Desain (Bisa pilih {'>'} 1)</h3>
                      <div className="flex flex-wrap gap-2">
                        {listGayaDesain.map((item) => {
                          const isSelected = formData.gayaDesain.includes(item);
                          return (
                            <button
                              key={item}
                              onClick={() => toggleArrayItem('gayaDesain', item)}
                              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                                isSelected 
                                  ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)]' 
                                  : 'border-white/30 hover:border-white/50 text-zinc-400'
                              }`}
                            >
                              {item}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4 border-b border-white/5 pb-2">Elemen Utama</h3>
                      <div className="flex flex-wrap gap-2">
                        {listElemenUtama.map((item) => {
                          const isSelected = formData.elemenUtama.includes(item);
                          return (
                            <button
                              key={item}
                              onClick={() => toggleArrayItem('elemenUtama', item)}
                              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                                isSelected 
                                  ? 'border-white bg-white text-black font-medium' 
                                  : 'border-white/30 hover:border-white/50 text-zinc-400'
                              }`}
                            >
                              {item}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4 border-b border-white/5 pb-2">Warna Dominan</h3>
                      <div className="flex flex-wrap gap-4">
                        {listWarna.map((warna) => {
                          const isSelected = formData.warnaBrand.includes(warna.name);
                          return (
                            <button
                              key={warna.name}
                              onClick={() => toggleArrayItem('warnaBrand', warna.name)}
                              title={warna.name}
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isSelected ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-black' : 'hover:scale-110'}`}
                              style={{ backgroundColor: warna.hex }}
                            >
                              {isSelected && <Check className="w-5 h-5 text-black drop-shadow-md mix-blend-difference" />}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                    
                  </div>
                )}

                {/* --- TAB 3: KONTEN --- */}
                {activeTab === 'konten' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Teks Utama (Heading)</label>
                      <input 
                        type="text" 
                        value={formData.teksUtama}
                        onChange={(e) => updateForm('teksUtama', e.target.value)}
                        placeholder="Contoh: DISKON 50%" 
                        className="w-full bg-black border border-white/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-zinc-400 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Teks Tambahan (Sub-heading)</label>
                      <input 
                        type="text" 
                        value={formData.teksTambahan}
                        onChange={(e) => updateForm('teksTambahan', e.target.value)}
                        placeholder="Syarat & Ketentuan berlaku" 
                        className="w-full bg-black border border-white/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-zinc-400 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Catatan Khusus (Untuk AI)</label>
                      <textarea 
                        rows={4}
                        value={formData.catatanKhusus}
                        onChange={(e) => updateForm('catatanKhusus', e.target.value)}
                        placeholder="Contoh: Jangan gunakan warna merah gelap, pastikan fontnya mudah dibaca, dll." 
                        className="w-full bg-black border border-white/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all placeholder:text-zinc-400 text-white resize-none"
                      ></textarea>
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>

        {}
        {/* KANAN: Hasil Prompt */}
        <div className="w-full lg:w-[40%] bg-black flex flex-col relative shrink-0 lg:shrink">
          
          {/* Header & Generate Button */}
          <div className="p-6 border-b gap-2 border-white/10 flex items-center justify-between bg-black z-10 sticky top-0">
            <h2 className="text-[10px] md:text-[12px] font-medium flex items-center gap-2 text-zinc-400">
              <MessageSquare className="w-4 h-4" /> Final Prompt
            </h2>
            <button
              onClick={handleGeneratePrompt}
              disabled={isGenerating}
              className={`px-3 md:px-8 md:py-3 py-2 text-[10px] md:text-[12px] rounded-full font-semibold flex items-center gap-2 transition-all ${
                isGenerating 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-zinc-200 hover:scale-105'
              }`}
            >
              {isGenerating ? (
                <><span className="w-4 h-4 rounded-full border-2 border-zinc-500 border-t-transparent animate-spin"></span> Merakit...</>
              ) : (
                <><Wand2 className="w-4 h-4" /> Generate</>
              )}
            </button>
          </div>

          {/* Kotak Teks Hasil */}
          <div className="flex-1 p-6 lg:overflow-y-auto relative min-h-[400px] lg:min-h-0">
            <div className={`h-full min-h-[300px] rounded-xl border p-5 relative group transition-all duration-500 ${
              generatedPrompt ? 'bg-zinc-900/50 border-white/20' : 'bg-black border-white/5 border-dashed flex items-center justify-center'
            }`}>
              
              {!generatedPrompt ? (
                <div className="text-center text-zinc-400">
                  <LayoutTemplate className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">Isi form di samping lalu klik <br/><b>Generate Prompt</b></p>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <p className="text-zinc-200 text-sm leading-relaxed whitespace-pre-wrap font-mono flex-1">
                    {generatedPrompt}
                  </p>
                  
                  {/* Floating Action Menu untuk Copy */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button
                        onClick={handleCopy}
                        className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-md shadow-lg transition-colors border border-white/10"
                        title="Copy to Clipboard"
                      >
                        {isCopied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                  </div>

                  {/* Tombol Quick Launch ChatGPT */}
                  <div className="mt-8 pt-6 border-t border-white/10 shrink-0">
                    <a 
                      href={`https://chatgpt.com/?q=${encodeURIComponent(generatedPrompt)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 bg-[#10a37f]/10 text-[#10a37f] border border-[#10a37f]/30 hover:bg-[#10a37f]/20 rounded-lg text-sm font-semibold transition-colors w-full justify-center"
                    >
                      Buka & Paste otomatis di ChatGPT <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}