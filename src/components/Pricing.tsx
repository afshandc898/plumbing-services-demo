import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Pricing() {
  return (
    <section className="py-24 bg-[#F9FAFB]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-bold text-[#111827] mb-4">Transparent Pricing</h2>
          <p className="text-[#6B7280]">No hidden fees, no surprises</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Standard Callout', price: '$150', features: ['First hour included', 'Diagnostic report', 'Fixed price quote'] },
            { name: 'Emergency Service', price: '$250', features: ['24/7 availability', 'Priority response', 'All work guaranteed'], popular: true },
            { name: 'Maintenance Plan', price: '$49/mo', features: ['Quarterly checks', '10% off repairs', 'Priority booking'] },
          ].map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-[#1E40AF] text-white' : 'bg-white'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-[#FBBF24] text-[#111827] text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>}
              <h3 className="text-xl font-bold mt-4">{plan.name}</h3>
              <p className="text-4xl font-bold mt-2">{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2"><Check className={`w-5 h-5 ${plan.popular ? 'text-[#FBBF24]' : 'text-[#10B981]'}`} /> {f}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}