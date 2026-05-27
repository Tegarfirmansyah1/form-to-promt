import { Sparkles, ArrowRight, Zap, Target, Layers } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center bg-[#09090b] text-white selection:bg-white/30 font-sans overflow-x-hidden">
      
      {/* Navbar Minimalis - Dihilangkan tombol masuk workspace sesuai permintaan */}
      <nav className="fixed top-0 w-full p-6 flex justify-center lg:justify-start items-center z-50 backdrop-blur-md bg-[#09090b]/80 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-black" />
          </div>
          <span className="font-bold text-lg tracking-tight">FormToPrompt</span>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center w-full px-4 pt-40 lg:pt-32 pb-32 lg:pb-40 z-10 relative">
        
        {/* Lencana Versi */}
        <div className="mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] sm:text-xs font-medium tracking-wide flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          MEMPERKENALKAN VERSI 2.0
        </div>

        {/* Judul Utama - Diperkecil untuk Mobile */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-center tracking-tighter leading-[1.1] md:leading-[0.9] max-w-5xl mb-6 md:mb-8">
          UBAH IDE JADI <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30">
            PROMPT SEMPURNA.
          </span>
        </h1>

        {/* Sub Judul - Diperkecil & Disesuaikan padding untuk Mobile */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-400 font-light text-center max-w-2xl mb-10 md:mb-12 px-2">
          Hentikan membuang waktu memikirkan kata-kata untuk AI. Isi form sederhana, 
          dan biarkan sistem kami merakit prompt desain yang sangat spesifik.
        </p>

        {/* Tombol CTA - Responsif (Lebar penuh di HP, auto di Desktop) */}
        <a 
          href="/dashboard"
          className="group relative w-50% text-[10px] md:text-[12px] sm:w-auto flex justify-center items-center md:px-8 md:py-4 px-4 py-4 bg-white text-black rounded-full font-semibold uppercase tracking-widest text-sm hover:scale-105 transition-all duration-300"
        >
          Mulai Buat Prompt
          <ArrowRight className="inline-block ml-2 w-2 h-2 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
        </a>

      </main>

      {/* Bagian Lantai Lengkung 3D */}
      <div className="absolute top-[70vh] md:bottom-0 md:top-auto left-1/2 -translate-x-1/2 w-[200vw] h-[30vh] rounded-[100%] border-t border-white/10 shadow-[0_-50px_100px_-20px_rgba(255,255,255,0.05)] bg-[#09090b] z-0"></div>

      {/* Fitur Cards Section */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 z-10 relative">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Didesain untuk Kreator.</h2>
          <p className="text-sm sm:text-base text-zinc-500">Tiga alasan mengapa FormToPrompt adalah teman terbaik AI-mu.</p>
        </div>

        {/* Grid Kartu Fitur - 1 Kolom di HP, 3 Kolom di Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Card 1 */}
          <div className="group bg-black border border-white/10 p-6 sm:p-8 rounded-2xl hover:bg-zinc-900/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-3">Sangat Cepat</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Tidak perlu memikirkan struktur prompt. Gunakan Magic Templates kami dan dapatkan prompt yang siap dipakai dalam hitungan detik.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group bg-black border border-white/10 p-6 sm:p-8 rounded-2xl hover:bg-zinc-900/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-3">Presisi Tinggi</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Pilih gaya, elemen, dan warna spesifik. AI akan mengerti dengan tepat apa yang ada di kepalamu tanpa miskomunikasi.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group bg-black border border-white/10 p-6 sm:p-8 rounded-2xl hover:bg-zinc-900/50 transition-all duration-300 relative overflow-hidden">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-3">Terstruktur</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Pisahkan antara konteks produk, gaya desain, dan pesan inti. Prompt yang rapi menghasilkan karya seni AI yang berkualitas tinggi.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 py-8 text-center z-10 bg-black mt-auto">
        <p className="text-xs text-zinc-300">
          © 2026 FormToPrompt. Dibuat dengan sepenuh hati untuk masa depan.
        </p>
      </footer>
    </div>
  );
}