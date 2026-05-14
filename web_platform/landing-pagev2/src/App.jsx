import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { 
  Menu, 
  Download, 
  Check, 
  ArrowRight, 
  Plus, 
  Wallet, 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  ChevronDown 
} from 'lucide-react'

function App() {
  const heroCanvasRef = useRef(null)
  const phoneCanvasRef = useRef(null)

  // 1. Effects for Scroll Animations & Navbar Scroll Effect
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
      if (!navbar) return
      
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

  // 2. Three.js Interactive Animation for Hero Section
  useEffect(() => {
    const canvas = heroCanvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(window.innerWidth, window.innerHeight)

    // Objects: Dynamic Floating Torus
    const geometry = new THREE.TorusGeometry(10, 3, 16, 100)
    const material = new THREE.MeshNormalMaterial({ wireframe: true, opacity: 0.1, transparent: true })
    const torus = new THREE.Mesh(geometry, material)
    scene.add(torus)

    // Objects: Background Particle System
    const particlesGeometry = new THREE.BufferGeometry()
    const count = 500
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 100
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    
    // Create color texture/point material
    const particlesMaterial = new THREE.PointsMaterial({ size: 0.15, color: 0xD4E96A })
    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particles)

    camera.position.z = 30

    let mouseX = 0
    let mouseY = 0
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5
      mouseY = (e.clientY / window.innerHeight) - 0.5
    }
    window.addEventListener('mousemove', handleMouseMove)

    let animationId
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      torus.rotation.x += 0.001
      torus.rotation.y += 0.002
      
      particles.rotation.y += 0.0005
      
      // Dynamic response to mouse
      scene.rotation.y += (mouseX * 0.05 - scene.rotation.y) * 0.05
      scene.rotation.x += (mouseY * 0.05 - scene.rotation.x) * 0.05

      renderer.render(scene, camera)
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    animate()

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
      geometry.dispose()
      material.dispose()
      particlesGeometry.dispose()
      particlesMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  // 3. Three.js Multi-Device Interactive Showcase (iPadOS, iPhone 17 Pro Max, MacBook)
  useEffect(() => {
    const canvas = phoneCanvasRef.current
    if (!canvas) return
    const container = canvas.parentElement
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)

    // Master Group for responsive scaling
    const masterGroup = new THREE.Group()
    scene.add(masterGroup)

    // ------------------ 1. iPadOS (Left Device) ------------------
    const ipadGroup = new THREE.Group()
    ipadGroup.position.set(-4.5, 0, 0)
    ipadGroup.rotation.y = 0.25 // Angled slightly towards the center
    masterGroup.add(ipadGroup)

    // iPad Body/Frame
    const ipadFrameGeom = new THREE.BoxGeometry(4.0, 5.4, 0.15)
    const ipadFrameMat = new THREE.MeshStandardMaterial({ 
      color: 0x2e3033, 
      roughness: 0.2, 
      metalness: 0.8 
    })
    const ipadFrame = new THREE.Mesh(ipadFrameGeom, ipadFrameMat)
    ipadGroup.add(ipadFrame)

    // iPad Screen
    const ipadScreenGeom = new THREE.PlaneGeometry(3.7, 5.1)
    const ipadScreenMat = new THREE.MeshStandardMaterial({ 
      color: 0x0c0e14, 
      emissive: 0x050811,
      roughness: 0.3,
      metalness: 0.7
    })
    const ipadScreen = new THREE.Mesh(ipadScreenGeom, ipadScreenMat)
    ipadScreen.position.z = 0.08
    ipadGroup.add(ipadScreen)

    // iPad Screen Mockup Content
    const cardGeom1 = new THREE.PlaneGeometry(1.6, 2.2)
    const cardMat1 = new THREE.MeshBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.85 })
    const card1 = new THREE.Mesh(cardGeom1, cardMat1)
    card1.position.set(-0.85, 1.0, 0.09)
    ipadGroup.add(card1)

    const chartGeom1 = new THREE.PlaneGeometry(1.4, 1.2)
    const chartMat1 = new THREE.MeshBasicMaterial({ color: 0xBEF264, transparent: true, opacity: 0.9 })
    const chart1 = new THREE.Mesh(chartGeom1, chartMat1)
    chart1.position.set(-0.85, 0.9, 0.10)
    ipadGroup.add(chart1)

    const cardGeom2 = new THREE.PlaneGeometry(1.6, 4.4)
    const cardMat2 = new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.9 })
    const card2 = new THREE.Mesh(cardGeom2, cardMat2)
    card2.position.set(0.85, 0.0, 0.09)
    ipadGroup.add(card2)


    // ------------------ 2. iPhone 17 Pro Max (Center Device) ------------------
    const phoneGroup = new THREE.Group()
    phoneGroup.position.set(0, 0.2, 0.8) // Centered and slightly forward
    masterGroup.add(phoneGroup)

    // iPhone Body/Frame
    const phoneFrameGeom = new THREE.BoxGeometry(2.6, 5.4, 0.18)
    const phoneFrameMat = new THREE.MeshStandardMaterial({ 
      color: 0x18181b, 
      roughness: 0.15, 
      metalness: 0.9 
    })
    const phoneFrame = new THREE.Mesh(phoneFrameGeom, phoneFrameMat)
    phoneGroup.add(phoneFrame)

    // iPhone Screen
    const phoneScreenGeom = new THREE.PlaneGeometry(2.4, 5.2)
    const phoneScreenMat = new THREE.MeshStandardMaterial({ 
      color: 0x000000, 
      emissive: 0x0a0f1d,
      roughness: 0.1,
      metalness: 0.9
    })
    const phoneScreen = new THREE.Mesh(phoneScreenGeom, phoneScreenMat)
    phoneScreen.position.z = 0.1
    phoneGroup.add(phoneScreen)

    // Dynamic Island Pill
    const islandGeom = new THREE.PlaneGeometry(0.6, 0.15)
    const islandMat = new THREE.MeshBasicMaterial({ color: 0x000000 })
    const island = new THREE.Mesh(islandGeom, islandMat)
    island.position.set(0, 2.2, 0.11)
    phoneGroup.add(island)

    // Mini Chart glowing on screen
    const miniChartGeom = new THREE.BoxGeometry(1.8, 1.5, 0.05)
    const miniChartMat = new THREE.MeshBasicMaterial({ color: 0xD4E96A })
    const miniChart = new THREE.Mesh(miniChartGeom, miniChartMat)
    miniChart.position.set(0, 0, 0.11)
    phoneGroup.add(miniChart)


    // ------------------ 3. MacBook (Right Device) ------------------
    const laptopGroup = new THREE.Group()
    laptopGroup.position.set(4.5, -0.6, 0)
    laptopGroup.rotation.y = -0.25 // Angled slightly towards the center
    masterGroup.add(laptopGroup)

    // Laptop Screen Lid
    const lidGeom = new THREE.BoxGeometry(5.2, 3.5, 0.1)
    const lidMat = new THREE.MeshStandardMaterial({ 
      color: 0x3f4045, 
      roughness: 0.2, 
      metalness: 0.85 
    })
    const lid = new THREE.Mesh(lidGeom, lidMat)
    lid.position.set(0, 1.75, 0)
    lid.rotation.x = -0.1 // Tilted back slightly
    laptopGroup.add(lid)

    // Laptop Screen
    const laptopScreenGeom = new THREE.PlaneGeometry(4.9, 3.2)
    const laptopScreenMat = new THREE.MeshStandardMaterial({ 
      color: 0x080a0f, 
      emissive: 0x03060c,
      roughness: 0.2,
      metalness: 0.8
    })
    const laptopScreen = new THREE.Mesh(laptopScreenGeom, laptopScreenMat)
    laptopScreen.position.set(0, 1.75, 0.06)
    laptopScreen.rotation.x = -0.1
    laptopGroup.add(laptopScreen)

    // Laptop screen content
    const barGeom = new THREE.PlaneGeometry(3.5, 0.15)
    const barMat = new THREE.MeshBasicMaterial({ color: 0xBEF264 })
    const mockBar = new THREE.Mesh(barGeom, barMat)
    mockBar.position.set(0, 2.0, 0.08)
    mockBar.rotation.x = -0.1
    laptopGroup.add(mockBar)

    // Laptop Keyboard Base
    const baseGeom = new THREE.BoxGeometry(5.2, 0.1, 3.5)
    const baseMat = new THREE.MeshStandardMaterial({ 
      color: 0x2e2f33, 
      roughness: 0.18, 
      metalness: 0.88 
    })
    const base = new THREE.Mesh(baseGeom, baseMat)
    base.position.set(0, 0, 1.65)
    laptopGroup.add(base)


    // ------------------ Scene Lights ------------------
    const light = new THREE.PointLight(0xD4E96A, 2.5, 25)
    light.position.set(0, 0, -2)
    scene.add(light)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const spotLight = new THREE.SpotLight(0xffffff, 1.5)
    spotLight.position.set(10, 15, 10)
    spotLight.angle = Math.PI / 4
    spotLight.penumbra = 0.5
    scene.add(spotLight)

    camera.position.z = 12

    // Mouse interactive tilt
    let mouseX = 0
    let mouseY = 0
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5
      mouseY = (e.clientY / window.innerHeight) - 0.5
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Responsive scaling and aspect adjustment
    const handleResize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)

      // Automatically scale the entire device cluster on smaller viewports
      const targetScale = Math.min(1.0, width / 950)
      masterGroup.scale.set(targetScale, targetScale, targetScale)
    }
    window.addEventListener('resize', handleResize)
    
    // Initial call
    handleResize()

    let animationId
    const startTime = Date.now()

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      const time = (Date.now() - startTime) * 0.001

      // 1. iPadOS continuous floating & gentle sway
      ipadGroup.position.y = Math.sin(time * 0.8) * 0.18
      ipadGroup.rotation.z = Math.sin(time * 0.4) * 0.03
      ipadGroup.rotation.x = Math.cos(time * 0.5) * 0.03

      // 2. iPhone 17 Pro Max continuous floating & gentle sway
      phoneGroup.position.y = 0.2 + Math.sin(time * 1.2) * 0.22
      phoneGroup.rotation.z = Math.cos(time * 0.6) * 0.04
      phoneGroup.rotation.y = Math.sin(time * 0.5) * 0.05

      // 3. MacBook continuous floating & gentle sway
      laptopGroup.position.y = -0.6 + Math.sin(time * 0.9 + 1.5) * 0.15
      laptopGroup.rotation.z = Math.sin(time * 0.3) * 0.02
      laptopGroup.rotation.x = Math.sin(time * 0.4) * 0.02

      // Subtle responsive cluster tilt toward mouse cursor
      masterGroup.rotation.y += (mouseX * 0.12 - masterGroup.rotation.y) * 0.05
      masterGroup.rotation.x += (mouseY * 0.08 - masterGroup.rotation.x) * 0.05

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup resources to prevent WebGL memory leak
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
      
      ipadFrameGeom.dispose()
      ipadFrameMat.dispose()
      ipadScreenGeom.dispose()
      ipadScreenMat.dispose()
      cardGeom1.dispose()
      cardMat1.dispose()
      chartGeom1.dispose()
      chartMat1.dispose()
      cardGeom2.dispose()
      cardMat2.dispose()

      phoneFrameGeom.dispose()
      phoneFrameMat.dispose()
      phoneScreenGeom.dispose()
      phoneScreenMat.dispose()
      islandGeom.dispose()
      islandMat.dispose()
      miniChartGeom.dispose()
      miniChartMat.dispose()

      lidGeom.dispose()
      lidMat.dispose()
      laptopScreenGeom.dispose()
      laptopScreenMat.dispose()
      barGeom.dispose()
      barMat.dispose()
      baseGeom.dispose()
      baseMat.dispose()

      light.dispose()
      ambientLight.dispose()
      spotLight.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div className="bg-luminous-gray text-luminous-black overflow-x-hidden selection:bg-luminous-lime selection:text-luminous-black min-h-screen">
      {/* BEGIN: Navigation */}
      <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50 transition-all duration-500 h-20" id="navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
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
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      {/* END: Navigation */}

      {/* BEGIN: Hero with 3D Background */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white min-h-[90vh] flex items-center">
        {/* 3D Canvas Background */}
        <canvas ref={heroCanvasRef} id="hero-canvas"></canvas>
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
                <Download className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </a>
              <a className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-luminous-black bg-gray-100 hover:bg-gray-200 transition-all hover:scale-105 active:scale-95" href="#fitur">
                Pelajari Lebih Lanjut
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* END: Hero Section */}

      {/* BEGIN: Interactive 3D App Showcase */}
      <section className="py-20 bg-luminous-black overflow-hidden relative min-h-[800px] flex flex-col justify-center" id="showcase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center mb-16 reveal reveal-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight font-jakarta">
              Pengalaman Finansial di <span className="text-luminous-lime">Genggaman Anda</span>
            </h2>
            <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
              Didesain khusus untuk mobilitas tinggi. Pantau pengeluaran, atur budget, dan terima notifikasi cerdas langsung dari smartphone Anda.
            </p>
          </div>
          {/* Interactive 3D Phone Container */}
          <div className="relative h-[500px] w-full flex justify-center items-center">
            <canvas ref={phoneCanvasRef} id="phone-canvas"></canvas>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 reveal reveal-up delay-300">
            <div className="text-center">
              <div className="text-luminous-lime text-2xl font-bold mb-1">4.9/5</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest">App Store</div>
            </div>
            <div className="text-center">
              <div className="text-luminous-lime text-2xl font-bold mb-1">1M+</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest">Unduhan</div>
            </div>
            <div className="text-center">
              <div className="text-luminous-lime text-2xl font-bold mb-1">99.9%</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-luminous-lime text-2xl font-bold mb-1">24/7</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest">Dukungan</div>
            </div>
          </div>
        </div>
        {/* Decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-luminous-lime/5 blur-[120px] rounded-full pointer-events-none"></div>
      </section>
      {/* END: Interactive 3D App Showcase */}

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
                      <Check className="h-4 w-4 text-luminous-lime" strokeWidth={2.5} />
                    </div>
                    <span className="text-gray-300">Kategorisasi otomatis berbasis AI yang terus belajar.</span>
                  </li>
                  <li className="flex items-start group">
                    <div className="h-6 w-6 rounded-full bg-luminous-lime/20 flex items-center justify-center shrink-0 mr-3 transition-colors group-hover:bg-luminous-lime/40">
                      <Check className="h-4 w-4 text-luminous-lime" strokeWidth={2.5} />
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
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Deep Dive Features */}

      {/* BEGIN: Cara Kerja (How it Works) */}
      <section className="py-24 bg-luminous-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-luminous-lime/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 reveal reveal-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Mulai Dalam 3 Langkah</h2>
            <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">Kami merancang proses yang semudah mungkin agar Anda bisa fokus pada impian finansial Anda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="relative group reveal reveal-up">
              <div className="absolute -top-6 -left-6 text-9xl font-bold text-white/5 pointer-events-none group-hover:text-luminous-lime/10 transition-colors duration-500">01</div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                <div className="w-14 h-14 bg-luminous-lime rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-luminous-lime/20">
                  <Plus className="w-8 h-8 text-luminous-black" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Daftar Akun</h3>
                <p className="text-gray-400 font-light leading-relaxed">Cukup gunakan email atau akun Google Anda. Tidak ada biaya pendaftaran, selamanya.</p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="relative group reveal reveal-up delay-100">
              <div className="absolute -top-6 -left-6 text-9xl font-bold text-white/5 pointer-events-none group-hover:text-luminous-lime/10 transition-colors duration-500">02</div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                <div className="w-14 h-14 bg-luminous-lime rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-luminous-lime/20">
                  <Wallet className="w-8 h-8 text-luminous-black" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Set Budget</h3>
                <p className="text-gray-400 font-light leading-relaxed">Tentukan batas pengeluaran harian atau bulanan sesuai gaya hidup dan tujuan menabung Anda.</p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="relative group reveal reveal-up delay-200">
              <div className="absolute -top-6 -left-6 text-9xl font-bold text-white/5 pointer-events-none group-hover:text-luminous-lime/10 transition-colors duration-500">03</div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                <div className="w-14 h-14 bg-luminous-lime rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-luminous-lime/20">
                  <BarChart3 className="w-8 h-8 text-luminous-black" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Pantau &amp; Analisis</h3>
                <p className="text-gray-400 font-light leading-relaxed">Lihat laporan real-time dan biarkan AI kami memberi saran untuk penghematan maksimal.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Cara Kerja */}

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
                  <TrendingUp className="w-4 h-4 mr-1" strokeWidth={2.5} />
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
                  <TrendingDown className="w-4 h-4 mr-1" strokeWidth={2.5} />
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
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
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
