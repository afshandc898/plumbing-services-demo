import { motion } from 'framer-motion'
import { Phone, Shield, Clock, Award } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6">Why Choose Rapid Flow?</h2>
            <p className="text-[#6B7280] mb-6">With over 15 years serving Melbourne, we've built our reputation on reliability, quality workmanship, and fair pricing.</p>
            <div className="grid grid-cols-2 gap-6">
              {[{ icon: Shield, label: 'Licensed & Insured' }, { icon: Clock, label: 'On-Time Guarantee' }, { icon: Award, label: '15+ Years Experience' }, { icon: Phone, label: '24/7 Availability' }].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1E40AF]/10 rounded-lg flex items-center justify-center"><item.icon className="w-5 h-5 text-[#1E40AF]" /></div>
                  <span className="font-medium text-[#111827]">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div className="bg-[#F9FAFB] rounded-3xl p-8" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="grid grid-cols-2 gap-6">
              {[{ value: '15K+', label: 'Jobs Completed' }, { value: '4.9★', label: 'Customer Rating' }, { value: '30min', label: 'Avg Response' }, { value: '100%', label: 'Guaranteed Work' }].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-[#1E40AF]">{stat.value}</p>
                  <p className="text-sm text-[#6B7280]">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}