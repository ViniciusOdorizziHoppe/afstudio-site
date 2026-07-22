import { Helmet } from 'react-helmet-async'
import { ArrowRight, Star, Quote, CheckCircle, PenTool, Building2, Lightbulb } from 'lucide-react'

const WHATSAPP = 'https://wa.me/5547996478167?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20AF Studio%20Arquitetura.'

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
  { nome: 'Quarto Residence', tipo: 'Residencial', desc: 'Projeto de quarto com paleta terrosa e iluminação natural', img: '/projeto-quarto.webp' },
  { nome: 'Projeto Premium', tipo: 'Residencial', desc: 'Design contemporâneo com identidade e personalidade', img: '/projeto-quarto.webp' },
  { nome: 'Casa Jardim', tipo: 'Residencial', desc: 'Projeto arquitetônico com foco em sustentabilidade', img: '/projeto-quarto.webp' },
  { nome: 'Loft Industrial', tipo: 'Comercial', desc: 'Transformação de espaço comercial em ambiente funcional', img: '/projeto-quarto.webp' },
]

const depoimentos = [
  { nome: 'Thaise Suélen', cidade: 'Presidente Getúlio', texto: 'Uns queridos!! Super atenciosos e detalhistas do começo ao fim. Equipe maravilhosa, atentos às necessidades do cliente. Amamos o nosso projeto!' },
  { nome: 'Rafael Tanchela', cidade: 'Presidente Getúlio', texto: 'Excelente atendimento. Todos são muito atenciosos. Fizemos uma mudança grande na nossa casa e sempre estavam auxiliando. Qualidade top!' },
  { nome: 'Claudete Corilazzo', cidade: 'Presidente Getúlio', texto: 'Atendimento excelente, as meninas são muito queridas! Com certeza, faremos mais projetos juntos.' },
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
        <title>AF Studio | Arquitetura e Engenharia | Projetos com Propósito em Presidente Getúlio SC</title>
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
              <span className="inline-block text-accent font-medium text-sm tracking-widest uppercase mb-4">
                Tv. Luís Rigo, 261 - Sl 102 - Centro, Presidente Getúlio - SC
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-brand leading-tight mb-6">
                Arquitetura com<br />
                <span className="text-accent">propósito</span>,<br />
                feita para você
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                Cada traço, uma intenção. Cada espaço, uma experiência. 
                Projetamos ambientes que expressam sua identidade, unindo estética, funcionalidade e propósito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full text-base font-medium hover:bg-accent-dark transition-all shadow-xl shadow-accent/25">
                  Solicitar Orçamento
                  <ArrowRight size={18} />
                </a>
                <button onClick={scrollToContato}
                   className="inline-flex items-center justify-center gap-2 border-2 border-brand text-brand px-8 py-4 rounded-full text-base font-medium hover:bg-brand hover:text-white transition-all">
                  Conheça nossos serviços
                </button>
              </div>

              {/* Trust */}
              <div className="flex items-center gap-6 mt-10 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Star size={16} className="text-accent fill-accent" />
                  <Star size={16} className="text-accent fill-accent" />
                  <Star size={16} className="text-accent fill-accent" />
                  <Star size={16} className="text-accent fill-accent" />
                  <Star size={16} className="text-accent fill-accent" />
                </div>
                <span>50+ projetos realizados</span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hidden md:block">
              <div className="w-full h-[500px] bg-brand rounded-3xl overflow-hidden relative">
                <img src="/projeto-quarto.webp" alt="Projeto AF Studio | Arquitetura e Engenharia" className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-tl from-brand/60 to-transparent" />
                {/* Decorative lines */}
                <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-accent/40 rounded-tl-2xl" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-accent/40 rounded-br-2xl" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]">
                <p className="text-3xl font-bold text-brand">50+</p>
                <p className="text-xs text-gray-500 mt-1">Projetos entregues</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVIÇOS ===== */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent font-medium text-sm tracking-widest uppercase">Serviços</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand mt-3 mb-4">
              Explore nossa gama de serviços
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              De projetos inovadores a soluções sustentáveis, damos vida à sua visão com excelência e atenção aos detalhes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {servicos.map((s, i) => (
              <div key={i} className="group bg-cream rounded-2xl p-8 hover:bg-brand hover:text-white transition-all duration-500 cursor-default">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-brand transition-all duration-500 mb-6 shadow-sm">
                  {s.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-accent transition-colors">{s.titulo}</h3>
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
            <span className="text-accent font-medium text-sm tracking-widest uppercase">Portfólio</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand mt-3 mb-4">
              Nossos projetos recentes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conheça alguns dos trabalhos que refletem nossa paixão por transformar espaços.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projetos.map((p, i) => (
              <div key={i} className="group relative bg-brand rounded-2xl overflow-hidden h-80">
                <img src={p.img} alt={p.nome} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/20 to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <span className="text-accent text-xs tracking-widest uppercase">{p.tipo}</span>
                  <h3 className="text-white text-xl font-serif font-bold mt-1">{p.nome}</h3>
                  <p className="text-gray-300 text-sm mt-2">{p.desc}</p>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1 text-accent text-sm mt-4 hover:underline">
                    Quero um projeto assim <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 text-brand hover:text-accent font-medium transition-colors">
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
              <div className="w-full h-[400px] rounded-3xl overflow-hidden">
                <img src="/747613031_18142488226537045_2285968640119569461_n(1).jpg" alt="Projeto AF Studio | Arquitetura e Engenharia" className="w-full h-full object-cover" />
              </div>
              {/* Floating check card */}
              <div className="absolute -bottom-4 -right-4 bg-brand text-white rounded-xl p-4 shadow-lg">
                <CheckCircle size={20} className="text-accent mb-2" />
                <p className="text-xs text-gray-300">+50 projetos</p>
                <p className="text-xs text-gray-300">+30 clientes satisfeitos</p>
              </div>
            </div>

            {/* Texto */}
            <div>
              <span className="text-accent font-medium text-sm tracking-widest uppercase">Sobre nós</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand mt-3 mb-6 leading-tight">
                Cada espaço tem o poder de<br />
                <span className="text-accent">contar histórias</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Na <strong className="text-brand">AF Studio | Arquitetura e Engenharia</strong>, acreditamos que cada espaço tem o poder de 
                  contar histórias, provocar sensações e transformar realidades.
                </p>
                <p>
                  Para nós, arquitetura não é apenas o que se vê — é o que se sente. 
                  Nossa missão é projetar espaços personalizados que expressem a identidade 
                  de cada cliente, unindo estética, funcionalidade e propósito.
                </p>
                <p>
                  Atuamos em <strong className="text-brand">Tv. Luís Rigo, 261 - Sl 102 - Centro, Presidente Getúlio - SC</strong> e região do Alto Vale do Itajaí, 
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
                    <p className="text-2xl font-bold text-accent">{s.num}</p>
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
            <span className="text-accent font-medium text-sm tracking-widest uppercase">Depoimentos</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand mt-3 mb-4">
              O que nossos clientes dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {depoimentos.map((d, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="text-accent fill-accent" />
                  ))}
                </div>
                <Quote size={32} className="text-accent/20 mb-3" />
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{d.texto}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                    <span className="text-accent font-bold text-sm">{d.nome.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand">{d.nome}</p>
                    <p className="text-xs text-gray-400">{d.cidade}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-brand relative overflow-hidden">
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
             className="inline-flex items-center gap-2 bg-accent text-brand px-10 py-5 rounded-full text-lg font-bold hover:bg-accent-light transition-all shadow-xl shadow-accent/25">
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
            <span className="text-accent font-medium text-sm tracking-widest uppercase">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand mt-3 mb-4">
              Perguntas frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-cream rounded-xl p-6 cursor-pointer hover:bg-cream-dark transition-colors">
                <summary className="flex justify-between items-center font-medium text-brand list-none">
                  {f.q}
                  <span className="text-accent text-xl group-open:rotate-45 transition-transform">+</span>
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
              <span className="text-accent font-medium text-sm tracking-widest uppercase">Contato</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand mt-3 mb-6">
                Vamos conversar<br />sobre seu projeto
              </h2>
              <p className="text-gray-600 mb-8">
                Preencha o formulário ou entre em contato diretamente pelo WhatsApp. 
                Retornamos em até 24 horas.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">📱</div>
                  <div>
                    <p className="text-xs text-gray-400">WhatsApp</p>
                    <a href={WHATSAPP} className="text-brand hover:text-accent font-medium">(47) 99647-8167</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">✉️</div>
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <a href="mailto:contato@afstudioarquitetura.com.br" className="text-brand hover:text-accent font-medium">contato@afstudioarquitetura.com.br</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">📍</div>
                  <div>
                    <p className="text-xs text-gray-400">Localização</p>
                    <span className="text-brand font-medium">Tv. Luís Rigo, 261 - Sl 102 - Centro, Presidente Getúlio - SC</span>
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
              window.open(`https://wa.me/5547996478167?text=Olá!%20Me%20chamo%20${encodeURIComponent(nome)}.%20${encodeURIComponent(msg)}%20Telefone:%20${encodeURIComponent(tel)}`, '_blank')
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
                  className="w-full bg-accent text-white py-4 rounded-xl font-medium hover:bg-accent-dark transition-all shadow-lg shadow-accent/25">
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
