import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5541987359848?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20Azzo%20Arquitetura.'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center">
              <span className="text-gold font-serif text-xl font-bold">A</span>
            </div>
            <div>
              <span className="text-xl font-serif font-bold text-dark tracking-tight">AZZO</span>
              <span className="block text-xs text-gray-500 tracking-widest uppercase">Arquitetura</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm text-gray-600 hover:text-gold transition-colors">Home</a>
            <a href="#servicos" className="text-sm text-gray-600 hover:text-gold transition-colors">Serviços</a>
            <a href="#projetos" className="text-sm text-gray-600 hover:text-gold transition-colors">Projetos</a>
            <a href="#sobre" className="text-sm text-gray-600 hover:text-gold transition-colors">Sobre</a>
            <a href="#contato" className="text-sm text-gray-600 hover:text-gold transition-colors">Contato</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-dark transition-all shadow-lg shadow-gold/25">
              <Phone size={16} />
              Solicitar Orçamento
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 flex flex-col gap-3">
            <a href="#home" onClick={() => setOpen(false)} className="text-gray-600 py-2">Home</a>
            <a href="#servicos" onClick={() => setOpen(false)} className="text-gray-600 py-2">Serviços</a>
            <a href="#projetos" onClick={() => setOpen(false)} className="text-gray-600 py-2">Projetos</a>
            <a href="#sobre" onClick={() => setOpen(false)} className="text-gray-600 py-2">Sobre</a>
            <a href="#contato" onClick={() => setOpen(false)} className="text-gray-600 py-2">Contato</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
               className="bg-gold text-white text-center px-5 py-3 rounded-full font-medium">
              Solicitar Orçamento
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
