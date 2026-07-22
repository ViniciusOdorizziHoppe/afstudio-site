import { Helmet } from 'react-helmet-async'
import { ArrowRight, Star, Quote, CheckCircle, PenTool, Building2, Lightbulb } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5541987359848?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20Azzo%20Arquitetura.'

const servicos = [
  {
    icon: <PenTool size={28} />,
    titulo: 'Projetos Personalizados',
    desc: 'Criamos projetos únicos que refletem sua personalidade e necessidades, unindo estética, funcionalidade e propósito.',
  },
  {
    icon: <Building2 size={28} />,
    titulo: 'Reformas',
    desc: 'Revitalize seu espaço com nossa experiência em projetos de renovação residenciais e comerciais.',
  },
  {
    icon: <Lightbulb size={28} />,
    titulo: 'Consultoria',
    desc: 'Orientação especializada para garantir resultados bem-sucedidos em seus empreendimentos arquitetônicos.',
  },
]

const projetos = [
  { nome: 'Residência MR', tipo: 'Residencial', desc: 'Projeto completo de residência com 250m²', img: null },
  { nome: 'Studio Centro', tipo: 'Comercial', desc: 'Reforma de espaço comercial de 80m²', img: null },
  { nome: 'Casa Jardim', tipo: 'Residencial', desc: 'Projeto arquitetônico com foco em sustentabilidade', img: null },
  { nome: 'Loft Industrial', tipo: 'Residencial', desc: 'Transformação de galpão em loft de 120m²', img: null },
]

const depoimentos = [
  { nome: 'Maria Silva', cidade: 'Presidente Getúlio', texto: 'A equipe da Azzo transformou completamente nossa casa. Cada detalhe foi pensado com muito cuidado. Recomendo demais!' },
  { nome: 'João Santos', cidade: 'Ibirama', texto: 'Contratamos para a reforma do nosso escritório. Profissionalismo impecável, cumpriram prazos e o resultado superou expectativas.' },
  { nome: 'Ana Costa', cidade: 'Presidente Getúlio', texto: 'Fizemos o projeto da nossa casa dos sonhos com a Azzo. O processo foi tranquilo e o resultado é simplesmente incrível.' },
]

const faqs = [
  { q: 'Quanto custa um projeto arquitetônico?', a: 'O valor varia conforme o tamanho e complexidade do projeto. Agende uma consultoria gratuita para receber um orçamento personalizado.' },
  { q: 'Quanto tempo leva um projeto?', a: 'Depende da complexidade. Projetos residenciais simples levam em média 30-60 dias. Reformas podem variar de 45 a 120 dias.' },
  { q: 'Vocês atendem em outras cidades?', a: 'Sim! Atendemos Presidente Getúlio, Ibirama, Rio do Sul e toda a região do Alto Vale do Itajaí.' },
  { q: 'Fazem apenas projetos ou também executam?', a: 'Oferecemos tanto o projeto quanto o acompanhamento da execução. Também trabalhamos em parceria com construtoras de confiança.' },
  { q: 'Preciso ter o terreno para começar o projeto?', a: 'Não necessariamente. Podemos ajudar na escolha do terreno ideal para o seu projeto, avaliando topografia, orientação solar e viabilidade.' },
]

export default function Home() {
  const scrollToContato = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Helmet>
        <title>Azzo Arquitetura | Projetos com Propósito em Presidente Getúlio SC</title>
        <meta name="description" content="Arquitetura com propósito, feita para você. Projetos residenciais e comerciais, reformas e consultoria em Presidente Getúlio SC. Solicite seu orçamento!" />
      </Helmet>

      {/* ===== HERO ===== */}
      <section id="home" className="relative min-h-[90vh] flex items-center bg-cream overflow-hidden">
        {/* Decorative bg */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #c9a96e 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-gold font-medium text-sm tracking-widest uppercase mb-4">
                Presidente Getúlio, SC
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-dark leading-tight mb-6">
                Arquitetura com<br />
                <span className="text-gold">propósito</span>,<br />
                feita para você
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                Cada traço, uma intenção. Cada espaço, uma experiência. 
                Projetamos ambientes que expressam sua identidade, unindo estética, funcionalidade e propósito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center justify-center gap-2 bg-gold text-white px-8 py-4 rounded-full text-base font-medium hover:bg-gold-dark transition-all shadow-xl shadow-gold/25">
                  Solicitar Orçamento
                  <ArrowRight size={18} />
                </a>
                <button onClick={scrollToContato}
                   className="inline-flex items-center justify-center gap-2 border-2 border-dark text-dark px-8 py-4 rounded-full text-base font-medium hover:bg-dark hover:text-white transition-all">
                  Conheça nossos serviços
                </button>
              </div>

              {/* Trust */}
              <div className="flex items-center gap-6 mt-10 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Star size={16} className="text-gold fill-gold" />
                  <Star size={16} className="text-gold fill-gold" />
                  <Star size={16} className="text-gold fill-gold" />
                  <Star size={16} className="text-gold fill-gold" />
                  <Star size={16} className="text-gold fill-gold" />
                </div>
                <span>50+ projetos realizados</span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hidden md:block">
              <div className="w-full h-[500px] bg-dark rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-8xl font-serif text-gold font-bold">A</span>
                    <p className="text-white/60 text-sm mt-2 tracking-widest uppercase">Azzo Arquitetura</p>
                  </div>
                </div>
                {/* Decorative lines */}
                <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-gold/40 rounded-tl-2xl" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-gold/40 rounded-br-2xl" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]">
                <p className="text-3xl font-bold text-dark">50+</p>
                <p className="text-xs text-gray-500 mt-1">Projetos entregues com excelência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVIÇOS ===== */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Serviços</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mt-3 mb-4">
              Explore nossa gama de serviços
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              De projetos inovadores a soluções sustentáveis, damos vida à sua visão com excelência e atenção aos detalhes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {servicos.map((s, i) => (
              <div key={i} className="group bg-cream rounded-2xl p-8 hover:bg-dark hover:text-white transition-all duration-500 cursor-default">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-dark transition-all duration-500 mb-6 shadow-sm">
                  {s.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-gold transition-colors">{s.titulo}</h3>
                <p className="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJETOS ===== */}
      <section id="projetos" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Portfólio</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mt-3 mb-4">
              Nossos projetos recentes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conheça alguns dos trabalhos que refletem nossa paixão por transformar espaços.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projetos.map((p, i) => (
              <div key={i} className="group relative bg-dark rounded-2xl overflow-hidden h-80">
                {/* Placeholder visual */}
                <div className="absolute inset-0 bg-gradient-to-br from-dark-light to-dark flex items-center justify-center">
                  <div className="text-center p-6">
                    <span className="text-6xl font-serif text-gold/30 font-bold">{p.nome.charAt(0)}</span>
                    <p className="text-white/40 text-sm mt-2">{p.tipo}</p>
                  </div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <span className="text-gold text-xs tracking-widest uppercase">{p.tipo}</span>
                  <h3 className="text-white text-xl font-serif font-bold mt-1">{p.nome}</h3>
                  <p className="text-gray-300 text-sm mt-2">{p.desc}</p>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1 text-gold text-sm mt-4 hover:underline">
                    Quero um projeto assim <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 text-dark hover:text-gold font-medium transition-colors">
              Ver mais projetos no Instagram
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ===== SOBRE ===== */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <div className="relative">
              <div className="w-full h-[400px] bg-cream rounded-3xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: 'radial-gradient(circle, #c9a96e 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                <div className="relative text-center">
                  <span className="text-6xl font-serif text-gold font-bold">A</span>
                  <p className="text-gray-400 text-sm tracking-widest uppercase mt-2">desde 2020</p>
                </div>
              </div>
              {/* Floating check card */}
              <div className="absolute -bottom-4 -right-4 bg-dark text-white rounded-xl p-4 shadow-lg">
                <CheckCircle size={20} className="text-gold mb-2" />
                <p className="text-xs text-gray-300">+50 projetos</p>
                <p className="text-xs text-gray-300">+30 clientes satisfeitos</p>
              </div>
            </div>

            {/* Texto */}
            <div>
              <span className="text-gold font-medium text-sm tracking-widest uppercase">Sobre nós</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mt-3 mb-6 leading-tight">
                Cada espaço tem o poder de<br />
                <span className="text-gold">contar histórias</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Na <strong className="text-dark">Azzo Arquitetura</strong>, acreditamos que cada espaço tem o poder de 
                  contar histórias, provocar sensações e transformar realidades.
                </p>
                <p>
                  Para nós, arquitetura não é apenas o que se vê — é o que se sente. 
                  Nossa missão é projetar espaços personalizados que expressem a identidade 
                  de cada cliente, unindo estética, funcionalidade e propósito.
                </p>
                <p>
                  Atuamos em <strong className="text-dark">Presidente Getúlio, SC</strong> e região do Alto Vale do Itajaí, 
                  oferecendo serviços de arquitetura residencial, comercial, reformas e consultoria.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { num: '50+', label: 'Projetos' },
                  { num: '30+', label: 'Clientes' },
                  { num: '5+', label: 'Anos Exp.' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-4 bg-cream rounded-xl">
                    <p className="text-2xl font-bold text-gold">{s.num}</p>
                    <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DEPOIMENTOS ===== */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">Depoimentos</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mt-3 mb-4">
              O que nossos clientes dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {depoimentos.map((d, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <Quote size={32} className="text-gold/20 mb-3" />
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{d.texto}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                    <span className="text-gold font-bold text-sm">{d.nome.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-dark">{d.nome}</p>
                    <p className="text-xs text-gray-400">{d.cidade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #c9a96e 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Pronto para transformar seu espaço?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Agende uma consultoria gratuita e descubra como podemos dar vida ao seu projeto.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 bg-gold text-dark px-10 py-5 rounded-full text-lg font-bold hover:bg-gold-light transition-all shadow-xl shadow-gold/25">
            <span>💬</span> Falar no WhatsApp
            <ArrowRight size={20} />
          </a>
          <p className="text-gray-500 text-sm mt-4">Resposta em até 24 horas</p>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold font-medium text-sm tracking-widest uppercase">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mt-3 mb-4">
              Perguntas frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-cream rounded-xl p-6 cursor-pointer hover:bg-cream-dark transition-colors">
                <summary className="flex justify-between items-center font-medium text-dark list-none">
                  {f.q}
                  <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-600 text-sm mt-4 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTATO ===== */}
      <section id="contato" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <span className="text-gold font-medium text-sm tracking-widest uppercase">Contato</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark mt-3 mb-6">
                Vamos conversar<br />sobre seu projeto
              </h2>
              <p className="text-gray-600 mb-8">
                Preencha o formulário ou entre em contato diretamente pelo WhatsApp. 
                Retornamos em até 24 horas.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold">📱</div>
                  <div>
                    <p className="text-xs text-gray-400">WhatsApp</p>
                    <a href={WHATSAPP} className="text-dark hover:text-gold font-medium">(41) 98735-9848</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold">✉️</div>
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <a href="mailto:contato@azzoarquitetura.com.br" className="text-dark hover:text-gold font-medium">contato@azzoarquitetura.com.br</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold">📍</div>
                  <div>
                    <p className="text-xs text-gray-400">Localização</p>
                    <span className="text-dark font-medium">Presidente Getúlio, SC</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form className="bg-white rounded-2xl p-8 shadow-sm" onSubmit={(e) => {
              e.preventDefault()
              const nome = e.target.nome.value
              const tel = e.target.tel.value
              const msg = e.target.msg.value
              window.open(`https://wa.me/5541987359848?text=Olá!%20Me%20chamo%20${encodeURIComponent(nome)}.%20${encodeURIComponent(msg)}%20Telefone:%20${encodeURIComponent(tel)}`, '_blank')
            }}>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                  <input type="text" name="nome" required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-sm"
                    placeholder="Seu nome completo" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone *</label>
                  <input type="tel" name="tel" required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-sm"
                    placeholder="(47) 99999-9999" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email (opcional)</label>
                  <input type="email" name="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-sm"
                    placeholder="seu@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descreva seu projeto *</label>
                  <textarea name="msg" required rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-sm resize-none"
                    placeholder="Conte um pouco sobre o que você precisa..." />
                </div>
                <button type="submit"
                  className="w-full bg-gold text-white py-4 rounded-xl font-medium hover:bg-gold-dark transition-all shadow-lg shadow-gold/25">
                  Enviar para WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
