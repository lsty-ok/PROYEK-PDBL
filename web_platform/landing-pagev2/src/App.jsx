import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
        }
      })
    }, observerOptions)

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

    // Navbar scroll effect
    const handleScroll = () => {
      const navbar = document.getElementById('navbar')
      if (window.scrollY > 50) {
        navbar.classList.add('bg-white/90', 'shadow-xl', 'shadow-gray-100/50', 'h-16')
        navbar.classList.remove('h-20')
      } else {
        navbar.classList.remove('bg-white/90', 'shadow-xl', 'shadow-gray-100/50', 'h-16')
        navbar.classList.add('h-20')
      }

      // Simple smooth parallax for background elements
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll('.floating')
      parallaxElements.forEach(el => {
        const speed = 0.05
        el.style.transform = `translateY(${scrolled * speed}px)`
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="bg-luminous-gray text-luminous-black overflow-x-hidden selection:bg-luminous-lime selection:text-luminous-black min-h-screen">
      {/* BEGIN: Navigation */}
      <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50 transition-all duration-500 h-20" id="navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-full">
            {/* Logo (Left) */}
            <div className="flex-1 flex items-center">
              <div className="flex-shrink-0 flex items-center cursor-pointer group">
                <span className="font-bold text-2xl tracking-tight font-jakarta group-hover:scale-105 transition-transform duration-300">
                  BudJet<span className="text-luminous-limeDark">.</span>
                </span>
              </div>
            </div>
            {/* Desktop Menu (Center) */}
            <div className="hidden md:flex flex-1 justify-center space-x-8 items-center">
              <a className="text-sm font-medium text-luminous-textGray hover:text-luminous-black transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:bg-luminous-lime after:h-[2px] after:w-0 hover:after:w-full after:transition-all" href="#">Beranda</a>
              <a className="text-sm font-medium text-luminous-textGray hover:text-luminous-black transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:bg-luminous-lime after:h-[2px] after:w-0 hover:after:w-full after:transition-all" href="#fitur">Fitur</a>
              <a className="text-sm font-medium text-luminous-textGray hover:text-luminous-black transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:bg-luminous-lime after:h-[2px] after:w-0 hover:after:w-full after:transition-all" href="#ulasan">Ulasan</a>
            </div>
            {/* Desktop Actions (Right) */}
            <div className="hidden md:flex flex-1 justify-end space-x-6 items-center">
              <a className="text-sm font-medium text-luminous-black hover:text-luminous-textGray transition-colors" href="#">Masuk</a>
              <a className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent rounded-full shadow-md text-sm font-semibold text-luminous-black bg-luminous-lime hover:bg-luminous-limeDark hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300" href="#cta">
                Daftar
              </a>
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button className="text-luminous-textGray hover:text-luminous-black focus:outline-none" type="button">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* END: Navigation */}

      {/* BEGIN: Minimalist Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        {/* Subtle parallax background elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-luminous-lime/10 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl floating-delayed"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-3xl mx-auto reveal reveal-up">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-tight">
              Budget smarter, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-luminous-black via-luminous-textGray to-luminous-black">live better.</span>
            </h1>
            <p className="text-lg md:text-xl text-luminous-textGray mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Capai potensi pengelolaan keuangan dengan cara yang elegan. Luminous membantu Anda mengelola uang tanpa stres dengan sentuhan teknologi modern.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 reveal reveal-up delay-100">
              <a className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-luminous-black bg-luminous-lime hover:bg-luminous-limeDark transition-all shadow-xl shadow-luminous-lime/30 hover:scale-105 active:scale-95" href="#cta">
                Unduh Sekarang
                <svg className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </a>
              <a className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-luminous-black bg-gray-100 hover:bg-gray-200 transition-all hover:scale-105 active:scale-95" href="#fitur">
                Pelajari Lebih Lanjut
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* END: Minimalist Hero */}

      {/* BEGIN: Deep Dive Features */}
      <section className="py-24 bg-luminous-black text-white overflow-hidden" id="fitur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-24 reveal reveal-up">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Fitur Yang Membuat Kami Berbeda</h2>
            <p className="text-gray-400 text-lg font-light">Desain yang memikirkan Anda. Fungsionalitas yang bekerja untuk Anda secara real-time.</p>
          </div>
          {/* Feature 1: Smart Budgeting */}
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
            <div className="w-full lg:w-1/2 order-2 lg:order-1 reveal reveal-left">
              <div className="relative group cursor-pointer overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-luminous-lime/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                <img alt="Daily Smart Budgeting" className="w-full rounded-3xl shadow-2xl border border-gray-800 transform group-hover:scale-105 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida/ADBb0ugb0EDTIfL-_9GRCN34F6kLT2uahReU01vX84vCuBjxp9P0EpKuD7xpFGxLmMMvcNvrZsN1uQTqmFFbTbhsfygLsqklfEfXeYzdziDGWKJqruoNDFuXjj2Slqfrzj8CtFg2Cb20UllaFl1ccowoGh3MuoimtSNmCFSHvzSjBjqk0wJgNjygmzvPQP_DAGGVBfeX3f1K238snD2jFQZpgTjnz8wmgxLmXqyW4cGtJhg0da3CR9P67pGesvxZk-EOc3CDL2JDu7SXQw" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2 reveal reveal-right delay-100">
              <div className="max-w-lg">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-luminous-lime text-xs font-bold uppercase tracking-wider mb-6">
                  Otomatisasi
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">Daily Smart Budgeting</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                  Fitur yang membantu mengelola keuangan secara cerdas dan terkontrol. Luminous secara otomatis mencatat, mengelompokkan, dan menganalisis pengeluaran Anda setiap hari tanpa kerumitan.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start group">
                    <div className="h-6 w-6 rounded-full bg-luminous-lime/20 flex items-center justify-center shrink-0 mr-3 transition-colors group-hover:bg-luminous-lime/40">
                      <svg className="h-4 w-4 text-luminous-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
                    </div>
                    <span className="text-gray-300">Kategorisasi otomatis berbasis AI yang terus belajar.</span>
                  </li>
                  <li className="flex items-start group">
                    <div className="h-6 w-6 rounded-full bg-luminous-lime/20 flex items-center justify-center shrink-0 mr-3 transition-colors group-hover:bg-luminous-lime/40">
                      <svg className="h-4 w-4 text-luminous-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
                    </div>
                    <span className="text-gray-300">Peringatan limit pengeluaran harian yang personal.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Feature 2: Voice Input */}
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
            <div className="w-full lg:w-1/2 reveal reveal-left">
              <div className="max-w-lg lg:ml-auto">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-luminous-lime text-xs font-bold uppercase tracking-wider mb-6">
                  Inovasi
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">Voice Input</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                  Capek nulis pengeluaran? Cukup ucapkan pengeluaranmu, otomatis masuk ke catatan. Teknologi pengenalan suara kami memahami konteks dan nominal dengan akurat.
                </p>
                <blockquote className="border-l-4 border-luminous-lime pl-4 italic text-gray-300 py-2 bg-white/5 rounded-r-lg">
                  "Beli kopi 45 ribu hari ini." — langsung tercatat di kategori Makanan &amp; Minuman.
                </blockquote>
              </div>
            </div>
            <div className="w-full lg:w-1/2 reveal reveal-right delay-100">
              <div className="relative group cursor-pointer overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-tl from-luminous-lime/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                <img alt="Voice Input Feature" className="w-full rounded-3xl shadow-2xl border border-gray-800 transform group-hover:scale-105 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida/ADBb0uiWpXk1pIAwHvVwMfYrBeD5CMKcA7p5EjBMfOgIu9WTMZRnLeLbX3rKLs5hJMrKouuAWDFC2nUqSkR5UfGNQvEOCL6eVeW_xv5zgK-8wCGA2OxOZQhfH-qR711xt7VouR_-G_OKkr1vWJ1zExE_tNHfvRAErBnpcRxURNgk6OqikKOynhCRsZx4EIzb5BQQZk9PQkyIR-Y6FLKoeoLlSIcZ-C3jM5PL2Dl-qJW6CGCROaSK4r8br5ew8wH-SbWhqjYNEumbLsGUPg" />
              </div>
            </div>
          </div>
          {/* Feature 3: Monthly Reports */}
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 order-2 lg:order-1 reveal reveal-left">
              <div className="relative group cursor-pointer overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-luminous-lime/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                <img alt="Laporan Bulanan" className="w-full rounded-3xl shadow-2xl border border-gray-800 transform group-hover:scale-105 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida/ADBb0ugW5I4fmAF9zZa7Jk1wc35PW-Kbvw63vldeVCFhi42AnpAMbHWbLxI86ErnRFbG1y3mv8G6wq6VwCS8M7H4hoZiqgNO4miTGBGOFURyaNm0lyy_4GG6zwOsT5UzAGuWlR7zE0chyyAXIVPL-G0P2sfEYXbH2ptNHTSJLaNLX04fN0TOV_gfN-x8HfbwcF2NsDENv3youVylQ4jh8bRLh3Am1BtutEajbTesmX-2wkUR6-Qn-H2J8v9KTsZ3WTshctP-Tm1BNNP5PA" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2 reveal reveal-right delay-100">
              <div className="max-w-lg">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-luminous-lime text-xs font-bold uppercase tracking-wider mb-6">
                  Analisis
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">Laporan Bulanan</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                  Ingin lihat pengeluaranmu dalam bentuk Excel? Atau ingin membagikan pengeluaranmu ke orang-orang. Sekarang dengan satu klik, kamu bisa mengunduh pengeluaranmu.
                </p>
                <a className="inline-flex items-center text-luminous-lime hover:text-white transition-all font-semibold group" href="#">
                  Lihat contoh laporan
                  <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Deep Dive Features */}

      {/* BEGIN: Performance Metrics */}
      <section className="py-24 bg-white relative" id="performa">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal reveal-up">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-luminous-black">Transparansi Finansial</h2>
            <p className="text-luminous-textGray font-light max-w-2xl mx-auto">Pantau metrik keuangan Anda dengan antarmuka yang bersih dan mudah dipahami.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Metric 1 */}
            <div className="bg-luminous-gray rounded-3xl p-8 border border-gray-100 hover:shadow-2xl hover:shadow-luminous-lime/10 hover:-translate-y-2 transition-all duration-500 reveal reveal-up">
              <p className="text-xs font-bold text-luminous-textGray mb-2 uppercase tracking-widest">Saldo Saya</p>
              <p className="text-4xl font-extrabold text-luminous-black mb-4 font-jakarta">Rp425.000</p>
              <div className="flex items-center text-sm">
                <span className="text-green-600 font-bold flex items-center bg-green-100 px-2.5 py-1 rounded-full">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
                  +12.5%
                </span>
                <span className="text-gray-400 ml-2">dari bulan lalu</span>
              </div>
            </div>
            {/* Metric 2 */}
            <div className="bg-luminous-gray rounded-3xl p-8 border border-gray-100 hover:shadow-2xl hover:shadow-luminous-lime/10 hover:-translate-y-2 transition-all duration-500 reveal reveal-up delay-100">
              <p className="text-xs font-bold text-luminous-textGray mb-2 uppercase tracking-widest">Pengeluaran Hari Ini</p>
              <p className="text-4xl font-extrabold text-luminous-black mb-4 font-jakarta">Rp14.500</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-3 overflow-hidden">
                <div className="bg-luminous-limeDark h-2 rounded-full transition-all duration-1000" style={{ width: '15%' }}></div>
              </div>
              <p className="text-xs font-medium text-gray-500">15% dari limit harian Anda</p>
            </div>
            {/* Metric 3 */}
            <div className="bg-luminous-gray rounded-3xl p-8 border border-gray-100 hover:shadow-2xl hover:shadow-luminous-lime/10 hover:-translate-y-2 transition-all duration-500 reveal reveal-up delay-200">
              <p className="text-xs font-bold text-luminous-textGray mb-2 uppercase tracking-widest">Total Pengeluaran</p>
              <p className="text-4xl font-extrabold text-luminous-black mb-4 font-jakarta">Rp737.500</p>
              <div className="flex items-center text-sm">
                <span className="text-red-500 font-bold flex items-center bg-red-100 px-2.5 py-1 rounded-full">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path></svg>
                  -5.2%
                </span>
                <span className="text-gray-400 ml-2">dari bulan lalu</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Performance Metrics */}

      {/* BEGIN: Final CTA */}
      <section className="bg-luminous-lime py-24 lg:py-32 relative overflow-hidden" id="cta">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern height="40" id="pattern-grid" patternUnits="userSpaceOnUse" width="40">
                <path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="none" stroke="currentColor" strokeWidth="2"></path>
              </pattern>
            </defs>
            <rect className="text-luminous-black" fill="url(#pattern-grid)" height="100%" width="100%"></rect>
          </svg>
        </div>
        {/* Floating UI elements for aesthetic */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-xl rotate-12 floating hidden lg:block"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-white/20 rounded-full floating-delayed hidden lg:block"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="reveal reveal-up">
            <h2 className="text-4xl md:text-6xl font-extrabold text-luminous-black mb-8 tracking-tight font-jakarta">Siap untuk mengubah <br />cara Anda mengelola uang?</h2>
            <p className="text-xl text-luminous-dark mb-12 opacity-80 font-light leading-relaxed">Bergabunglah dengan ribuan mahasiswa yang telah mencapai kebebasan finansial melalui kontrol yang tepat.</p>
            <button className="group bg-luminous-black text-white hover:bg-luminous-dark text-lg font-bold px-12 py-5 rounded-full shadow-2xl transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto flex items-center justify-center mx-auto">
              Mulai Sekarang - Gratis
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            </button>
            <p className="mt-6 text-sm text-luminous-dark font-medium opacity-70">Tersedia untuk iOS dan Android.</p>
          </div>
        </div>
      </section>
      {/* END: Final CTA */}

      {/* BEGIN: Footer */}
      <footer className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 reveal reveal-up">
            <span className="font-extrabold text-2xl tracking-tight font-jakarta">BudJet<span className="text-luminous-limeDark">.</span></span>
            <p className="text-sm text-gray-500 mt-3 font-light">© 2024 Luminous Finance. Hak cipta dilindungi.</p>
          </div>
          <div className="flex space-x-8 reveal reveal-up delay-100">
            <a className="text-sm font-medium text-gray-500 hover:text-luminous-black transition-colors" href="#">Kebijakan Privasi</a>
            <a className="text-sm font-medium text-gray-500 hover:text-luminous-black transition-colors" href="#">Syarat &amp; Ketentuan</a>
            <a className="text-sm font-medium text-gray-500 hover:text-luminous-black transition-colors" href="#">Hubungi Kami</a>
          </div>
        </div>
      </footer>
      {/* END: Footer */}
    </div>
  )
}

export default App
