import { MessageCircle } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5547996478167?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20AF Studio%20Arquitetura.'

export default function WhatsappButton() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-[#1ea952] hover:scale-110 transition-all duration-300 group"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle size={26} />
      <span className="absolute right-16 bg-white text-gray-900 text-sm px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Fale conosco!
      </span>
    </a>
  )
}
