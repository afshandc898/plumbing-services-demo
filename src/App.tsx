import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code, Globe, Droplets, Phone, Zap, Shield, Clock, CheckCircle, Wrench } from 'lucide-react'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => { window.addEventListener('scroll', () => setIsScrolled(window.scrollY > 50), { passive: true }) }, [])
  return (
    <>
      <div className="demo-banner">✨ Demo by CrateWeb — Get Your Website <a href="https://crateweb.com.au">→</a></div>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-[40px] left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-[#1E40AF] shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2"><Code className="w-8 h-8 text-[#60A5FA]" /><span className="font-bold text-xl text-white">CrateWeb</span></a>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Pricing', 'Contact'].map((item) => (<button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-[#60A5FA] font-medium">{item}</button>))}
            <a href="tel:1800123456" className="bg-[#60A5FA] text-[#1E40AF] px-6 py-2.5 rounded-full font-semibold">Free Quote</a>
          </div>
        </div>
      </motion.nav>
    </>
  )
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 pb-20 bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#60A5FA]/20 text-[#BFDBFE] px-4 py-2 rounded-full text-sm font-semibold mb-6"><Wrench className="w-4 h-4" /> Websites for Plumbers</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">Professional Websites for <span className="text-[#60A5FA]">Plumbers</span></h1>
            <p className="text-lg text-white/80 mb-8">Get more calls with a website that ranks on Google and converts visitors into customers. Mobile-friendly and built for local SEO.</p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:1800123456" className="bg-[#60A5FA] text-[#1E40AF] px-8 py-4 rounded-full font-semibold text-lg">Get Free Quote</a>
              <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10">View Pricing</button>
            </div>
            <div className="flex gap-8 mt-8 text-white/60 text-sm">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#60A5FA]" /> Google Business Ready</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#60A5FA]" /> Emergency Call Button</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#60A5FA]" /> Fast Loading</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto bg-white/10 backdrop-blur rounded-3xl flex items-center justify-center">
              <Globe className="w-40 h-40 text-[#60A5FA]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: Globe, title: 'Local SEO', desc: 'Rank higher on Google when customers search "plumber near me"' },
    { icon: Phone, title: 'Click-to-Call', desc: 'One-tap calling from mobile devices' },
    { icon: Shield, title: 'Trust Elements', desc: 'Showcase licenses, reviews, and guarantees' },
    { icon: Zap, title: 'Speed Optimized', desc: 'Loads in under 2 seconds' },
  ]
  return (
    <section id="services" className="py-24 bg-[#EFF6FF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#1E40AF] font-semibold">WEBSITES FOR PLUMBERS</span><h2 className="text-4xl font-bold text-[#1E40AF] mt-4">Built to Get You Calls</h2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-white rounded-2xl p-6 shadow-lg" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#1E40AF]/10 rounded-xl flex items-center justify-center mb-4"><service.icon className="w-7 h-7 text-[#1E40AF]" /></div>
              <h3 className="text-xl font-bold text-[#1E40AF] mb-2">{service.title}</h3>
              <p className="text-[#64748B]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    { name: 'Starter', price: '$500', features: ['1-page site', 'Mobile responsive', 'Click-to-call', 'Google Maps', 'Contact form'] },
    { name: 'Business', price: '$1,200', popular: true, features: ['Up to 5 pages', 'Services showcase', 'Customer reviews', 'Photo gallery', 'SEO optimization', '6 months support'] },
    { name: 'Pro', price: '$2,500', features: ['Unlimited pages', 'Quote request forms', 'Service area maps', 'Blog for SEO', 'Speed optimization', '12 months support'] },
  ]
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#1E40AF] font-semibold">PLUMBER WEBSITES</span><h2 className="text-4xl font-bold text-[#1E40AF] mt-4">Pricing Packages</h2></div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-[#1E40AF] text-white' : 'bg-[#EFF6FF] border border-blue-200'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-[#60A5FA] text-[#1E40AF] text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>}
              <h3 className={`text-xl font-bold mt-4 ${plan.popular ? '' : 'text-[#1E40AF]'}`}>{plan.name}</h3>
              <p className={`text-4xl font-bold mt-2 ${plan.popular ? '' : 'text-[#1E40AF]'}`}>{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><CheckCircle className={`w-5 h-5 ${plan.popular ? 'text-[#60A5FA]' : 'text-[#1E40AF]'}`} /> <span className={plan.popular ? '' : 'text-[#64748B]'}>{f}</span></li>))}
              </ul>
              <button className={`w-full mt-8 py-3 rounded-full font-semibold ${plan.popular ? 'bg-[#60A5FA] text-[#1E40AF]' : 'bg-[#1E40AF] text-white'}`}>Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <section id="contact" className="py-24 bg-[#1E40AF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">Get Your Plumbing Website</h2>
            <p className="text-white/80 mb-8">More calls, more jobs. Get started today.</p>
            <div className="flex items-center gap-4"><Phone className="w-6 h-6 text-[#60A5FA]" /><div><p className="text-white/60 text-sm">Call us</p><p className="text-xl font-bold">1800 123 456</p></div></div>
          </div>
          <div className="bg-white rounded-2xl p-8">
            {submitted ? <div className="text-center py-12"><CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" /><h3 className="text-2xl font-bold text-[#1E40AF]">Request Sent!</h3></div> : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
                <input type="text" placeholder="Business Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border rounded-xl" required />
                <button type="submit" className="w-full py-4 bg-[#1E40AF] text-white rounded-xl font-semibold">Get Free Quote</button>
                <p className="text-xs text-center text-gray-400">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main><Hero /><Services /><Pricing /><Contact /></main>
      <footer className="bg-[#0F172A] text-white py-8 text-center">
        <p>© 2024 CrateWeb — Websites for Plumbers</p>
      </footer>
    </div>
  )
}

export default App