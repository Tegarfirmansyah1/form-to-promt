"use client";

import React, { useState, MouseEvent } from 'react';

// --- KOMPONEN BANTUAN (UI) ---
// Komponen untuk Judul Seksi (contoh: "JENIS PRODUK -----")
type SectionHeadingProps = {
  title: string;
};

const SectionHeading = ({ title }: SectionHeadingProps) => (
  <div className="flex items-center my-6">
    <span className="text-xs font-bold tracking-widest text-slate-500 uppercase mr-4">
      {title}
    </span>
    <div className="flex-grow border-t border-slate-200"></div>
  </div>
);

// Komponen untuk tombol pilihan tunggal (Single Select Chip)
type ChipProps = {
  label: string;
  selected: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
};

const ChipSingle = ({ label, selected, onClick }: ChipProps) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
      selected
        ? 'border-red-500 text-red-600 bg-red-50'
        : 'border-slate-300 text-slate-600 hover:border-slate-400 bg-white'
    }`}
  >
    {label}
  </button>
);


// Komponen untuk tombol pilihan ganda (Multi Select Chip)
type ChipMultiProps = {
  label: string;
  selected: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
};

const ChipMulti = ({ label, selected, onClick }: ChipMultiProps) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
      selected
        ? 'border-red-500 text-red-600 bg-red-50 shadow-sm'
        : 'border-slate-300 text-slate-600 hover:border-slate-400 bg-white'
    }`}
  >
    {label}
  </button>
);

export default function Home() {
  // --- STATE MANAGEMENT ---
  const [activeTab, setActiveTab] = useState('Produk'); // 'Produk', 'Desain', 'Konten'
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  // Wadah utama untuk semua data formulir
    type FormDataType = {
      // Tab 1: Spesifikasi Produk
      jenisProduk: string;
      ukuranStandar: string;
      orientasi: string;
      jumlahHalaman: string;
      jenisKertas: string;
      modeWarna: string;
      dpiPrinting: string | number | undefined;
      // Tab 2: Gaya Visual
      gayaDesain: (string | number)[];
      paletWarna: (string | number)[];
      gayaFont: string;
      densitasTeks: string;
      elemenVisual: (string | number)[];
      // Tab 3: Konten & Pesan
      namaBisnis: string;
      industri: string;
      tagline: string;
      pesanUtama: string;
      kelompokUsia: string;
      jenisAudiens: string;
      kontak: string;
      catatanKhusus: string;
      [key: string]: unknown;
    };

    const [formData, setFormData] = useState<FormDataType>({
      // Tab 1: Spesifikasi Produk
      jenisProduk: '',
      ukuranStandar: '',
      orientasi: '',
      jumlahHalaman: '',
      jumlahEksemplar: 1,
      jenisKertas: '',
      modeWarna: '',
      dpiPrinting: undefined,
      // Tab 2: Gaya Visual
      gayaDesain: [],
      paletWarna: [],
      gayaFont: 'Sans Serif',
      densitasTeks: 'Sedang',
      elemenVisual: [],
      // Tab 3: Konten & Pesan
      namaBisnis: '',
      industri: '',
      tagline: '',
      pesanUtama: '',
      kelompokUsia: 'Semua Umur',
      jenisAudiens: 'B2C',
      kontak: '',
      catatanKhusus: ''
    });

  // Fungsi untuk update data form (Single value)
  const updateForm = (key: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Fungsi untuk update data form (Multi value / Array)


function toggleArray<T extends keyof typeof formData>(key: T, value: (typeof formData)[T] extends (infer U)[] ? U : never) {
  setFormData(prev => {
    const arr = prev[key] as unknown[];
    if (arr.includes(value)) {
      return { ...prev, [key]: arr.filter(item => item !== value) };
    }
    return { ...prev, [key]: [...arr, value] };
  });
}

  // --- DATA OPSI MENU ---
  const opsiJenisProduk = ['Brosur', 'Flyer', 'Banner', 'Kartu Nama', 'Poster', 'Kalender', 'Undangan', 'Stiker', 'Spanduk', 'Catalog'];
  const opsiGayaDesain = ['Modern & Clean', 'Profesional', 'Elegan & Mewah', 'Playful & Fun', 'Minimalis', 'Retro / Vintage', 'Organik / Natural', 'Teknologi / Digital', 'Bold & Tegas'];
  const opsiElemenVisual = ['Foto Produk', 'Ilustrasi', 'Ikon', 'Infografis', 'Peta / Denah', 'QR Code', 'Barcode', 'Tabel Data'];
  // Warna palet dasar (kode hex untuk tampilan)
  const opsiWarna = [
    { name: 'Merah', hex: '#ef4444' }, { name: 'Navy', hex: '#1e3a8a' }, { name: 'Hijau', hex: '#166534' },
    { name: 'Kuning', hex: '#eab308' }, { name: 'Biru', hex: '#2563eb' }, { name: 'Ungu', hex: '#9333ea' },
    { name: 'Oranye', hex: '#f97316' }, { name: 'Teal', hex: '#0f766e' }, { name: 'Putih', hex: '#ffffff' },
    { name: 'Hitam', hex: '#171717' }
  ];

  // --- FUNGSI GENERATE PROMPT ---
  const handleGenerate = () => {
    const prompt = `
Tolong buatkan desain untuk keperluan cetak dengan spesifikasi berikut:

--- SPESIFIKASI PRODUK ---
- Jenis Produk: ${formData.jenisProduk}
- Ukuran & Dimensi: ${formData.ukuranStandar} (${formData.orientasi})
- Jumlah Halaman: ${formData.jumlahHalaman}
- Spesifikasi Cetak: Kertas ${formData.jenisKertas}, Warna ${formData.modeWarna}
- Dpi Printing: ${formData.dpi} dpi

--- GAYA & VISUAL ---
- Gaya Desain: ${formData.gayaDesain.length > 0 ? formData.gayaDesain.join(', ') : 'Sesuai standar'}
- Palet Warna Utama: ${formData.paletWarna.length > 0 ? formData.paletWarna.join(', ') : 'Bebas / Sesuai tema'}
- Tipografi: Font ${formData.gayaFont}, Kepadatan teks ${formData.densitasTeks}
- Elemen Visual Tambahan: ${formData.elemenVisual.length > 0 ? formData.elemenVisual.join(', ') : 'Tidak ada'}

--- KONTEN & PESAN ---
- Nama Brand/Bisnis: ${formData.namaBisnis || '[Belum diisi]'}
- Industri: ${formData.industri || 'Umum'}
- Tagline: ${formData.tagline || '-'}
- Target Audiens: ${formData.kelompokUsia} (${formData.jenisAudiens})
- Pesan Utama: ${formData.pesanUtama || '-'}
- Info Kontak: ${formData.kontak || '-'}

Catatan Tambahan: 
${formData.catatanKhusus || 'Buat semenarik mungkin dan perhatikan margin batas aman cetak (bleed).'}
    `;
    setGeneratedPrompt(prompt.trim());
    
    // Scroll ke bawah untuk melihat hasil
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  return (
    <main className="min-h-screen bg-[#fcfbf9] py-10 px-4 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* --- NAVIGASI TAB --- */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          {[
            { id: 'Produk', label: 'Produk &\nSpesifikasi' },
            { id: 'Desain', label: 'Desain &\nGaya' },
            { id: 'Konten', label: 'Konten &\nPesan' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 px-2 text-center text-sm font-bold whitespace-pre-line transition-colors ${
                activeTab === tab.id
                  ? 'bg-zinc-800 text-white'
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-10">
          
          {/* =========================================================================
              TAB 1: PRODUK & SPESIFIKASI
              ========================================================================= */}
          <div className={activeTab === 'Produk' ? 'block' : 'hidden'}>
            
            <SectionHeading title="JENIS PRODUK" />
            <div className="flex flex-wrap gap-3">
              {opsiJenisProduk.map(item => (
                <ChipSingle 
                  key={item} 
                  label={item} 
                  selected={formData.jenisProduk === item} 
                  onClick={() => updateForm('jenisProduk', item)} 
                />
              ))}
            </div>

            <SectionHeading title="UKURAN & DIMENSI" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Ukuran Standar</label>
                <select 
                  value={formData.ukuranStandar}
                  onChange={(e) => updateForm('ukuranStandar', e.target.value)}
                  className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                >
                  <option value="A4">A4 (21 x 29.7 cm)</option>
                  <option value="A5">A5 (14.8 x 21 cm)</option>
                  <option value="A3">A3 (29.7 x 42 cm)</option>
                  <option value="Custom">Ukuran Kustom...</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Orientasi</label>
                <div className="flex gap-3 bg-slate-50 p-1 rounded-xl border border-slate-200">
                  <button 
                    onClick={() => updateForm('orientasi', 'Portrait')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg ${formData.orientasi === 'Portrait' ? 'bg-white shadow-sm border border-slate-200 text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                  >Portrait</button>
                  <button 
                    onClick={() => updateForm('orientasi', 'Landscape')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg ${formData.orientasi === 'Landscape' ? 'bg-white shadow-sm border border-slate-200 text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                  >Landscape</button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Jumlah Halaman</label>
                <select 
                  value={formData.jumlahHalaman}
                  onChange={(e) => updateForm('jumlahHalaman', e.target.value)}
                  className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                >
                  <option value="1 Muka">1 Muka</option>
                  <option value="2 Muka (Bolak Balik)">2 Muka (Bolak Balik)</option>
                  <option value="Lebih dari 2 Halaman">Multi-halaman</option>
                </select>
              </div>
              <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">DPI Printing</label>
                    <select 
                      value={formData.dpiPrinting}
                      onChange={(e) => updateForm('dpiPrinting', e.target.value)}
                      className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                    >
                      <option value="72">72 DPI</option>
                      <option value="150">150 DPI</option>
                      <option value="300">300 DPI</option>
                      <option value="400">400 DPI</option>
                      <option value="600">600 DPI</option>
                      <option value="1200">1200 DPI</option>
                    </select>
                </div>
            </div>

            <SectionHeading title="SPESIFIKASI CETAK" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Jenis Kertas</label>
                <select 
                  value={formData.jenisKertas}
                  onChange={(e) => updateForm('jenisKertas', e.target.value)}
                  className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                >
                  <option value="Art Paper 150gsm">Art Paper 150gsm</option>
                  <option value="Art Carton 260gsm">Art Carton 260gsm</option>
                  <option value="HVS 80gsm">HVS 80gsm</option>
                  <option value="Flexi 280gsm">Bahan Flexi 280gsm</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Mode Warna</label>
                <div className="flex gap-2">
                  {['CMYK', 'RGB', 'Hitam Putih'].map(mode => (
                    <ChipSingle 
                      key={mode} label={mode} 
                      selected={formData.modeWarna === mode} 
                      onClick={() => updateForm('modeWarna', mode)} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              TAB 2: DESAIN & GAYA
              ========================================================================= */}
          <div className={activeTab === 'Desain' ? 'block' : 'hidden'}>
            
            <SectionHeading title="GAYA DESAIN" />
            <div className="flex flex-wrap gap-3">
              {opsiGayaDesain.map(item => (
                <ChipMulti 
                  key={item} label={item} 
                  selected={formData.gayaDesain.includes(item)} 
                  onClick={() => toggleArray('gayaDesain', item)} 
                />
              ))}
            </div>

            <SectionHeading title="PALET WARNA UTAMA" />
            <div className="flex flex-wrap gap-4">
              {opsiWarna.map(warna => (
                <button
                  key={warna.name}
                  onClick={() => toggleArray('paletWarna', warna.name)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${formData.paletWarna.includes(warna.name) ? 'ring-4 ring-offset-2 ring-red-500 scale-110' : 'ring-1 ring-slate-300 hover:scale-105'}`}
                  style={{ backgroundColor: warna.hex }}
                  title={warna.name}
                >
                  {formData.paletWarna.includes(warna.name) && (
                    <svg className={`w-6 h-6 ${warna.name === 'Putih' || warna.name === 'Kuning' ? 'text-black' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  )}
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-500 mt-3">Warna dipilih: {formData.paletWarna.length > 0 ? formData.paletWarna.join(', ') : 'Belum ada'}</p>

            <SectionHeading title="TIPOGRAFI & ELEMEN" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Gaya Font</label>
                <select 
                  value={formData.gayaFont}
                  onChange={(e) => updateForm('gayaFont', e.target.value)}
                  className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                >
                  <option value="Sans Serif (Modern)">Sans Serif (Modern)</option>
                  <option value="Serif (Klasik/Elegan)">Serif (Klasik/Elegan)</option>
                  <option value="Handwritten (Santai)">Handwritten (Santai)</option>
                  <option value="Bebas/Mix">Bebas dari desainer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Densitas Teks</label>
                <div className="flex gap-2">
                  {['Sedikit', 'Sedang', 'Padat'].map(densitas => (
                    <ChipSingle 
                      key={densitas} label={densitas} 
                      selected={formData.densitasTeks === densitas} 
                      onClick={() => updateForm('densitasTeks', densitas)} 
                    />
                  ))}
                </div>
              </div>
            </div>

            <label className="block text-sm font-semibold text-slate-700 mb-3">Elemen Visual</label>
            <div className="flex flex-wrap gap-3">
              {opsiElemenVisual.map(item => (
                <ChipMulti 
                  key={item} label={item} 
                  selected={formData.elemenVisual.includes(item)} 
                  onClick={() => toggleArray('elemenVisual', item)} 
                />
              ))}
            </div>
          </div>

          {/* =========================================================================
              TAB 3: KONTEN & PESAN
              ========================================================================= */}
          <div className={activeTab === 'Konten' ? 'block' : 'hidden'}>
            
            <SectionHeading title="INFORMASI BISNIS" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Bisnis / Brand</label>
                <input 
                  type="text" 
                  value={formData.namaBisnis}
                  onChange={(e) => updateForm('namaBisnis', e.target.value)}
                  placeholder="Contoh: Kopi Senja"
                  className="w-full p-3 bg-zinc-800 text-white placeholder-zinc-400 rounded-xl outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Industri / Kategori</label>
                <select 
                  value={formData.industri}
                  onChange={(e) => updateForm('industri', e.target.value)}
                  className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                >
                  <option value="">-- Pilih Industri --</option>
                  <option value="F&B (Makanan/Minuman)">F&B (Makanan/Minuman)</option>
                  <option value="Retail / Toko">Retail / Toko</option>
                  <option value="Jasa / Korporat">Jasa / Korporat</option>
                  <option value="Kesehatan / Kecantikan">Kesehatan / Kecantikan</option>
                  <option value="Pendidikan">Pendidikan</option>
                </select>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Tagline / Slogan</label>
              <input 
                type="text" 
                value={formData.tagline}
                onChange={(e) => updateForm('tagline', e.target.value)}
                placeholder="Contoh: Cita Rasa Asli, Dari Hati"
                className="w-full p-3 bg-zinc-800 text-white placeholder-zinc-400 rounded-xl outline-none"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Pesan Utama yang Ingin Disampaikan</label>
              <textarea 
                value={formData.pesanUtama}
                onChange={(e) => updateForm('pesanUtama', e.target.value)}
                placeholder="Jelaskan inti pesan atau informasi promosi..."
                rows={2}
                className="w-full p-3 bg-zinc-800 text-white placeholder-zinc-400 rounded-xl outline-none resize-none"
              ></textarea>
            </div>

            <SectionHeading title="TARGET AUDIENS" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Kelompok Usia</label>
                <select 
                  value={formData.kelompokUsia}
                  onChange={(e) => updateForm('kelompokUsia', e.target.value)}
                  className="w-full p-3 bg-zinc-800 text-white rounded-xl outline-none"
                >
                  <option value="Semua Umur">Semua Umur</option>
                  <option value="Anak-anak (0-12)">Anak-anak (0-12)</option>
                  <option value="Remaja (13-20)">Remaja (13-20)</option>
                  <option value="Dewasa Muda (21-35)">Dewasa Muda (21-35)</option>
                  <option value="Dewasa (36+)">Dewasa (36+)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Jenis Audiens</label>
                <div className="flex gap-2">
                  {['B2C (Konsumen)', 'B2B (Bisnis)', 'B2C & B2B'].map(audiens => (
                    <ChipSingle 
                      key={audiens} label={audiens} 
                      selected={formData.jenisAudiens === audiens} 
                      onClick={() => updateForm('jenisAudiens', audiens)} 
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Kontak & Informasi Tambahan</label>
              <textarea 
                value={formData.kontak}
                onChange={(e) => updateForm('kontak', e.target.value)}
                placeholder="Nomor telepon, alamat, medsos..."
                rows={2}
                className="w-full p-3 bg-zinc-800 text-white placeholder-zinc-400 rounded-xl outline-none resize-none"
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Catatan Tambahan</label>
              <textarea 
                value={formData.catatanKhusus}
                onChange={(e) => updateForm('catatanKhusus', e.target.value)}
                placeholder="Contoh: Data Diri"
                rows={2}
                className="w-full p-3 bg-zinc-800 text-white placeholder-zinc-400 rounded-xl outline-none resize-none"
              ></textarea>
            </div>

          </div>

          {/* --- TOMBOL EKSEKUSI UTAMA --- */}
          <div className="mt-10 pt-6 border-t border-slate-200">
            <button 
              onClick={handleGenerate}
              className="w-full bg-red-600 hover:bg-red-700 text-white text-lg font-bold py-4 px-6 rounded-xl transition duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Buat Prompt Sekarang
            </button>
          </div>

        </div>
      </div>

      {/* --- AREA HASIL --- */}
      {generatedPrompt && (
        <div className="max-w-4xl mx-auto mt-8 bg-zinc-900 rounded-2xl shadow-xl overflow-hidden animate-fade-in-up border border-zinc-800">
          <div className="flex justify-between items-center bg-zinc-800 px-6 py-4 border-b border-zinc-700">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Prompt Berhasil Dibuat!
            </h3>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(generatedPrompt);
                // Kita gunakan pengganti alert yang halus
                const btn = document.getElementById('copyBtn');
                if (btn) {
                  btn.innerText = 'Tersalin!';
                  setTimeout(() => {
                    if (btn) btn.innerText = 'Salin Teks';
                  }, 2000);
                }
              }}
              id="copyBtn"
              className="bg-white text-zinc-900 hover:bg-slate-200 text-sm font-semibold py-2 px-4 rounded-lg transition"
            >
              Salin Teks
            </button>
          </div>
          <div className="p-6">
            <pre className="whitespace-pre-wrap text-slate-300 font-mono text-sm leading-relaxed">
              {generatedPrompt}
            </pre>
          </div>
        </div>
      )}
    </main>
  );
}