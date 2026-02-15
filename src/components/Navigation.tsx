import { motion } from 'framer-motion'
import { Droplets, Phone, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div className="demo-banner">
        ✨ Demo by CrateWeb — Melbourne's Digital Agency
        <a href="https://crateweb.com.au" target="_blank">Get Your Website →</a>
      </div>
      <motion.nav 
        initial={{ y: -100 }} 
        animate={{ y: 0 }} 
        className={`fixed top-[40px] left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#1E40AF] rounded-xl flex items-center justify-center">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-[#111827]">Rapid Flow</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Contact'].map((item) => (
              <button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })} className="text-[#374151] hover:text-[#1E40AF] font-medium">
                {item}
              </button>
            ))}
            <a href="tel:1800123456" className="flex items-center gap-2 bg-[#EF4444] text-white px-5 py-2.5 rounded-full font-semibold animate-pulse">
              <Phone className="w-4 h-4" /> 1800 123 456
            </a>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>
    </>
  )
}