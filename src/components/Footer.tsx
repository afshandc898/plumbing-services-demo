import { Droplets, Mail, MapPin, ArrowUp, Star } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-blue-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Droplets className="w-10 h-10 text-blue-400" />
              <span className="text-2xl font-bold font-['Space_Grotesk']">Rapid Flow Plumbing</span>
            </div>
            <p className="text-blue-200 mb-6 max-w-sm">Melbourne's trusted 24/7 plumbing service. Fast response, honest pricing, quality workmanship guaranteed.</p>
            <div className="space-y-3">
              <a href="mailto:info@rapidflowplumbing.com.au" className="flex items-center gap-3 text-blue-200 hover:text-white transition-colors"><Mail className="w-5 h-5 text-blue-400" />info@rapidflowplumbing.com.au</a>
              <div className="flex items-center gap-3 text-blue-200"><MapPin className="w-5 h-5 text-blue-400" />Servicing All Melbourne Suburbs</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-blue-200 hover:text-white transition-colors">Emergency Repairs</a></li>
              <li><a href="#services" className="text-blue-200 hover:text-white transition-colors">Blocked Drains</a></li>
              <li><a href="#services" className="text-blue-200 hover:text-white transition-colors">Hot Water Systems</a></li>
              <li><a href="#pricing" className="text-blue-200 hover:text-white transition-colors">GBP Management</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <div className="text-blue-200 space-y-2">
              <p>Emergency: 0400 000 000</p>
              <p>Available 24/7</p>
            </div>
          </div>
        </div>
        <div className="py-6 border-t border-blue-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-sm">© {currentYear} Rapid Flow Plumbing. All rights reserved.</p>
          <p className="text-blue-300 text-sm">Licensed Plumber | Demo by <a href="mailto:hello@crateweb.com.au" className="underline">CrateWeb</a></p>
        </div>
      </div>
      <button onClick={scrollToTop} className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 z-50"><ArrowUp className="w-5 h-5" /></button>
    </footer>
  )
}
export default Footer