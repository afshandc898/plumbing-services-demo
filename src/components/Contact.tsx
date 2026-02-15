import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 bg-[#1E40AF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold text-white mb-6">Get a Free Quote</h2>
            <p className="text-blue-100 mb-8">Call us now or fill out the form. We'll respond within 30 minutes.</p>
            <div className="space-y-4">
              <a href="tel:1800123456" className="flex items-center gap-4 text-white"><div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center"><Phone className="w-6 h-6" /></div><div><p className="text-blue-200 text-sm">Emergency Hotline</p><p className="text-xl font-bold">1800 123 456</p></div></a>
              <div className="flex items-center gap-4 text-white"><div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center"><Mail className="w-6 h-6" /></div><div><p className="text-blue-200 text-sm">Email Us</p><p className="text-xl font-bold">info@rapidflow.com.au</p></div></div>
              <div className="flex items-center gap-4 text-white"><div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center"><MapPin className="w-6 h-6" /></div><div><p className="text-blue-200 text-sm">Service Area</p><p className="text-xl font-bold">All Melbourne Metro</p></div></div>
            </div>
          </motion.div>
          <motion.div className="bg-white rounded-2xl p-8" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {submitted ? (
              <div className="text-center py-12"><div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><Send className="w-8 h-8 text-green-600" /></div><h3 className="text-2xl font-bold text-[#111827]">Message Sent!</h3><p className="text-[#6B7280]">We'll call you back within 30 minutes.</p></div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border rounded-xl" required />
                <textarea placeholder="Describe your plumbing issue" rows={4} className="w-full px-4 py-3 border rounded-xl" required />
                <button type="submit" className="w-full py-4 bg-[#1E40AF] text-white rounded-xl font-semibold flex items-center justify-center gap-2"><Send className="w-5 h-5" /> Send Message</button>
                <p className="text-xs text-center text-[#9CA3AF]">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}