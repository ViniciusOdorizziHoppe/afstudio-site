import { Mail, Phone, MapPin } from 'lucide-react'

function InstagramIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function FacebookIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center">
                <span className="text-dark font-serif text-xl font-bold">A</span>
              </div>
              <div>
                <span className="text-xl font-serif font-bold tracking-tight">AZZO</span>
                <span className="block text-xs text-gray-400 tracking-widest uppercase">Arquitetura</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Arquitetura com propósito, feita para você. Transformando espaços em experiências desde 2020.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-gold font-serif text-sm uppercase tracking-wider mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-white text-sm transition-colors">Home</a></li>
              <li><a href="#servicos" className="text-gray-400 hover:text-white text-sm transition-colors">Serviços</a></li>
              <li><a href="#projetos" className="text-gray-400 hover:text-white text-sm transition-colors">Projetos</a></li>
              <li><a href="#sobre" className="text-gray-400 hover:text-white text-sm transition-colors">Sobre</a></li>
              <li><a href="#contato" className="text-gray-400 hover:text-white text-sm transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-gold font-serif text-sm uppercase tracking-wider mb-4">Serviços</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400 text-sm">Projetos Residenciais</span></li>
              <li><span className="text-gray-400 text-sm">Projetos Comerciais</span></li>
              <li><span className="text-gray-400 text-sm">Reformas</span></li>
              <li><span className="text-gray-400 text-sm">Consultoria</span></li>
              <li><span className="text-gray-400 text-sm">Design de Interiores</span></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-gold font-serif text-sm uppercase tracking-wider mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone size={14} className="text-gold shrink-0" />
                <a href="tel:+5541987359848" className="hover:text-white transition-colors">(41) 98735-9848</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail size={14} className="text-gold shrink-0" />
                <a href="mailto:contato@azzoarquitetura.com.br" className="hover:text-white transition-colors">contato@azzoarquitetura.com.br</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={14} className="text-gold shrink-0" />
                <span>Presidente Getúlio, SC</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="https://www.instagram.com/azzo.arq/" target="_blank" rel="noopener noreferrer"
                 className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold transition-colors group">
                <InstagramIcon size={16} className="text-gray-400 group-hover:text-dark transition-colors" />
              </a>
              <a href="https://www.facebook.com/azzoarquitetura/" target="_blank" rel="noopener noreferrer"
                 className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold transition-colors group">
                <FacebookIcon size={16} className="text-gray-400 group-hover:text-dark transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Azzo Arquitetura. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            Presidente Getúlio — Santa Catarina
          </p>
        </div>
      </div>
    </footer>
  )
}
