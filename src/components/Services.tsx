import { motion } from 'framer-motion'
import { Wrench, Droplet, Flame, Home, CheckCircle } from 'lucide-react'

const services = [
  { icon: Droplet, title: 'Blocked Drains', desc: 'Cleared fast with high-pressure jetting', price: 'From $150' },
  { icon: Flame, title: 'Hot Water Systems', desc: 'Repairs & replacements, all brands', price: 'From $200' },
  { icon: Wrench, title: 'Leak Detection', desc: 'Advanced tech to find hidden leaks', price: 'From $180' },
  { icon: Home, title: 'Emergency Repairs', desc: '24/7 response, burst pipes & more', price: 'From $220' },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-[#1E40AF] font-semibold">OUR SERVICES</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mt-4">Expert Plumbing Solutions</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-[#F9FAFB] rounded-2xl p-6 hover:shadow-xl transition-shadow" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#1E40AF]/10 rounded-xl flex items-center justify-center mb-4">
                <service.icon className="w-7 h-7 text-[#1E40AF]" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-2">{service.title}</h3>
              <p className="text-[#6B7280] mb-4">{service.desc}</p>
              <p className="text-[#1E40AF] font-semibold">{service.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}