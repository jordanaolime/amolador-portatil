import { useEffect, ReactNode } from "react";
import { motion } from "framer-motion";
import { 
  Check, 
  ShieldCheck, 
  Truck, 
  Zap, 
  AlertTriangle, 
  UtensilsCrossed, 
  Star 
} from "lucide-react";

// Imports for assets
import imgAction from "@assets/ChatGPT_Image_15_de_fev._de_2026,_21_09_56_1771202727868.png";
import imgDimensions from "@assets/ChatGPT_Image_15_de_fev._de_2026,_21_11_17_1771202727869.png";
import imgProduct from "@assets/ChatGPT_Image_15_de_fev._de_2026,_21_16_52_1771202727869.png";

const CHECKOUT_URL = "https://app.coinzz.com.br/checkout/amolador-portatil-eletrico-79gzw-0";

interface CTAButtonProps {
  text?: string;
  className?: string;
}

const CTAButton = ({ text = "COMPRAR AGORA E PAGAR NA ENTREGA", className = "" }: CTAButtonProps) => (
  <a 
    href={CHECKOUT_URL}
    className={`cta-button w-full block text-center text-white font-bold text-xl md:text-2xl py-4 px-6 rounded-lg uppercase tracking-wide hover:brightness-110 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 ${className}`}
  >
    {text}
    <span className="block text-xs font-normal opacity-90 mt-1">🚚 Frete Rápido para todo o Brasil</span>
  </a>
);

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className = "", id = "" }: SectionProps) => (
  <section id={id} className={`py-12 md:py-16 px-4 ${className}`}>
    <div className="max-w-4xl mx-auto">
      {children}
    </div>
  </section>
);

export default function SalesPage() {
  useEffect(() => {
    // Preload images for speed
    const images = [imgAction, imgDimensions, imgProduct];
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 overflow-x-hidden">
      
      {/* Sticky Header for Mobile */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 px-4 shadow-sm md:hidden flex justify-between items-center">
        <span className="font-display font-bold text-lg text-slate-900 tracking-tight">AMOLADOR PRO</span>
        <a href={CHECKOUT_URL} className="bg-brand-accent text-white px-4 py-2 rounded font-bold text-sm shadow-sm hover:bg-orange-600 transition-colors">
          COMPRAR
        </a>
      </div>

      {/* HERO SECTION */}
      <header className="pt-24 pb-12 md:pt-32 md:pb-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-50 via-white to-white opacity-60 pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-1.5 rounded-full font-bold text-sm md:text-base mb-6 border border-green-200 shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              PAGUE SOMENTE NA ENTREGA
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-slate-900 mb-6 leading-[1.1] tracking-tight">
              SUAS FACAS NÃO CORTAM <span className="text-red-600 relative inline-block">
                MAIS NADA?
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-red-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Transforme facas velhas e cegas em navalhas afiadas em segundos. <span className="font-bold text-slate-800">Sem esforço, sem risco e sem pagar nada adiantado.</span>
            </p>

            <div className="relative mb-10 md:mb-16 group">
               <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-teal-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
               <img 
                src={imgAction} 
                alt="Amolador afiando faca" 
                className="relative w-full rounded-2xl shadow-2xl border-4 border-white mx-auto md:max-w-3xl transform transition-transform duration-500 hover:scale-[1.01]"
              />
              
              <div className="absolute -bottom-6 right-4 md:-right-6 md:bottom-8 bg-white p-4 md:p-6 rounded-xl shadow-xl border border-slate-100 text-left transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Oferta Relâmpago</p>
                <div className="flex flex-col">
                  <span className="text-slate-400 line-through text-sm">de R$ 129,90</span>
                  <span className="text-4xl md:text-5xl font-bold text-green-600 tracking-tight">R$ 67,90</span>
                </div>
              </div>
            </div>

            <div className="max-w-md mx-auto space-y-6">
              <CTAButton />
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={18} className="text-green-500" />
                  <span>Garantia de Satisfação</span>
                </div>
                <div className="hidden md:block text-slate-300">|</div>
                <div className="flex items-center gap-1.5">
                  <Truck size={18} className="text-green-500" />
                  <span>Entrega em todo Brasil</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* PROBLEM SECTION */}
      <Section className="bg-slate-100 border-y border-slate-200">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-slate-900">VOCÊ JOGA DINHEIRO FORA NA COZINHA?</h2>
          <div className="w-24 h-1.5 bg-red-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6">
            <div className="flex gap-5 items-start p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-full text-red-600 shrink-0">
                <AlertTriangle size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Perigo Constante</h3>
                <p className="text-slate-600 leading-relaxed">Facas cegas são mais perigosas que afiadas. Elas escorregam e causam acidentes graves na cozinha.</p>
              </div>
            </div>
            
            <div className="flex gap-5 items-start p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-full text-red-600 shrink-0">
                <UtensilsCrossed size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Frustração no Preparo</h3>
                <p className="text-slate-600 leading-relaxed">Cortar um tomate vira uma batalha. A carne fica mastigada. Cozinhar deixa de ser prazeroso.</p>
              </div>
            </div>

            <div className="flex gap-5 items-start p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-full text-red-600 shrink-0">
                <Zap size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Desperdício de Dinheiro</h3>
                <p className="text-slate-600 leading-relaxed">Você acaba comprando facas novas todo ano, quando poderia apenas recuperar as que já tem.</p>
              </div>
            </div>
          </div>
          
          <div className="relative h-full min-h-[300px] md:min-h-0">
            <div className="absolute inset-0 bg-slate-200 rounded-2xl transform rotate-3"></div>
            <div className="absolute inset-0 bg-slate-800 rounded-2xl flex items-center justify-center p-8 text-center -rotate-1 shadow-xl">
               <div>
                 <p className="text-7xl mb-6 filter drop-shadow-lg">😤</p>
                 <p className="font-display font-bold text-3xl text-white mb-2">CHEGA DE SOFRER</p>
                 <p className="text-slate-400">Recupere o prazer de cozinhar</p>
               </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SOLUTION SECTION */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold tracking-wider uppercase text-sm mb-2 block">A Solução Definitiva</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-slate-900">AMOLADOR PORTÁTIL ELÉTRICO</h2>
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A tecnologia profissional de afiação agora na bancada da sua cozinha. Rápido, seguro e extremamente eficiente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 md:order-1 relative group">
             <div className="absolute inset-0 bg-green-200 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
             <img src={imgProduct} alt="Produto Isolado" className="relative w-full drop-shadow-2xl transform transition-transform hover:scale-105 duration-500" />
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <h3 className="text-3xl font-bold text-slate-900">Por que ele é diferente?</h3>
            <ul className="space-y-4">
              {[
                "Afia em segundos, sem esforço físico",
                "Pedra de afiação profissional de alta durabilidade",
                "Design seguro que protege seus dedos",
                "Compacto: cabe em qualquer gaveta",
                "Compatível com diversos tipos de facas e tesouras"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="bg-green-100 text-green-600 p-1.5 rounded-full mt-0.5 shrink-0">
                    <Check size={20} strokeWidth={3} />
                  </div>
                  <span className="font-medium text-lg text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="pt-8">
              <CTAButton text="QUERO O MEU AGORA" />
            </div>
          </div>
        </div>
      </Section>

      {/* DEMONSTRATION / DIMENSIONS */}
      <Section className="bg-slate-50 py-20">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-bl-full -z-0"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 text-slate-900">DESIGN INTELIGENTE</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Projetado ergonomicamente para destros e canhotos. Possui base antiderrapante e compartimento para resíduos, mantendo sua bancada sempre limpa.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                 <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center shadow-sm">
                    <span className="block text-4xl font-display font-bold text-slate-900 mb-1">21cm</span>
                    <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Comprimento</span>
                 </div>
                 <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center shadow-sm">
                    <span className="block text-4xl font-display font-bold text-slate-900 mb-1">10cm</span>
                    <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Largura</span>
                 </div>
              </div>
            </div>
            <div className="relative">
              <img src={imgDimensions} alt="Dimensões do produto" className="w-full rounded-2xl shadow-lg" />
              <div className="absolute -bottom-4 -left-4 bg-green-500 text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm md:text-base">
                Compacto e Potente
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SOCIAL PROOF */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">QUEM COMPROU, APROVOU ⭐</h2>
          <p className="text-slate-500 text-lg">Junte-se a milhares de clientes satisfeitos em todo o Brasil</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Maria Helena",
              city: "São Paulo, SP",
              text: "Eu tinha medo de comprar na internet, mas com o pagamento na entrega eu confiei. O produto é maravilhoso, afiou todas as minhas facas!"
            },
            {
              name: "Carlos Eduardo",
              city: "Belo Horizonte, MG",
              text: "Sensacional. Chegou rápido e paguei pro entregador. Minha faca de churrasco agora corta igual navalha."
            },
            {
              name: "Ana Paula",
              city: "Curitiba, PR",
              text: "Muito prático. Não precisa fazer força nenhuma. Recomendo demais pra quem cozinha todo dia."
            }
          ].map((testimonial, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[1,2,3,4,5].map(n => <Star key={n} size={20} fill="currentColor" strokeWidth={0} />)}
              </div>
              <p className="text-slate-700 mb-8 italic text-lg leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
                <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center font-bold text-xl text-brand-accent shadow-sm">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="font-bold text-base text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* AGGRESSIVE OFFER */}
      <Section className="bg-slate-900 text-white relative overflow-hidden py-24">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
        
        <div className="text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-6 py-2 rounded-full border border-green-500/20 mb-8 backdrop-blur-sm">
            <span className="animate-pulse h-2 w-2 bg-green-500 rounded-full"></span>
            <span className="font-bold uppercase text-sm tracking-widest">Estoque Limitado</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
            NÃO JOGUE MAIS <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">DINHEIRO FORA</span>
          </h2>
          <p className="text-slate-300 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-light">
            Garanta hoje o seu Amolador Portátil Elétrico com desconto exclusivo e a segurança total do pagamento na entrega.
          </p>
          
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 max-w-2xl mx-auto border border-white/10 mb-12 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">50% OFF</div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-8 pb-8 border-b border-white/10">
              <div className="text-center md:text-right">
                <p className="text-slate-400 text-sm uppercase tracking-widest mb-1">De</p>
                <span className="text-2xl text-slate-500 line-through decoration-red-500/50 decoration-2">R$ 129,90</span>
              </div>
              <div className="text-center md:text-left">
                <p className="text-green-400 text-sm uppercase tracking-widest mb-1 font-bold">Por Apenas</p>
                <span className="text-6xl md:text-7xl font-bold text-white tracking-tight">R$ 67,90</span>
              </div>
            </div>
            
            <ul className="text-left space-y-4 mb-10 text-slate-200 max-w-sm mx-auto">
              <li className="flex gap-3 items-center text-lg"><div className="bg-green-500/20 p-1 rounded-full"><Check size={16} className="text-green-400" /></div> Pagamento Somente na Entrega</li>
              <li className="flex gap-3 items-center text-lg"><div className="bg-green-500/20 p-1 rounded-full"><Check size={16} className="text-green-400" /></div> Garantia de 30 dias</li>
              <li className="flex gap-3 items-center text-lg"><div className="bg-green-500/20 p-1 rounded-full"><Check size={16} className="text-green-400" /></div> Frete Seguro e Rastreável</li>
            </ul>
            
            <CTAButton text="QUERO PAGAR NA ENTREGA" className="animate-pulse hover:animate-none" />
          </div>
          
          <p className="text-sm text-slate-500">
            *Oferta válida enquanto durarem os estoques. Preço sujeito a alteração sem aviso prévio.
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-white">
        <h2 className="text-3xl font-display font-bold text-center mb-12">PERGUNTAS FREQUENTES</h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            { q: "Como funciona o pagamento na entrega?", a: "É super simples e seguro. Você faz o pedido agora no site, nós enviamos o produto, e você só paga para o correio/entregador quando a caixa chegar na sua mão." },
            { q: "O produto é bivolt?", a: "Este modelo funciona com 4 pilhas AA (não inclusas), garantindo total portabilidade e potência para afiar em qualquer lugar, sem depender de tomadas ou fios atrapalhando." },
            { q: "Serve para tesouras também?", a: "Sim! Ele possui uma fenda específica desenhada para afiar tesouras com precisão e segurança." },
            { q: "Qual o prazo de entrega?", a: "O prazo varia de 7 a 15 dias úteis dependendo da sua região, com código de rastreio enviado em até 48h para você acompanhar." }
          ].map((item, i) => (
            <div key={i} className="border border-slate-200 rounded-xl p-6 hover:border-slate-300 transition-colors">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <span className="text-brand-accent">?</span> {item.q}
              </h3>
              <p className="text-slate-600 leading-relaxed pl-5 border-l-2 border-slate-100">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-slate-50 pt-16 pb-32 md:pb-16 border-t border-slate-200 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-center gap-12 mb-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
             {/* Security Badges placeholders */}
             <div className="flex flex-col items-center gap-2">
                <ShieldCheck size={48} className="text-slate-700" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Compra Segura</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <Truck size={48} className="text-slate-700" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Entrega Garantida</span>
             </div>
          </div>
          
          <div className="text-slate-500 text-sm mb-8 space-y-2">
            <p>© 2026 Amolador Portátil Elétrico. Todos os direitos reservados.</p>
            <div className="flex justify-center gap-4 text-xs text-slate-400">
              <a href="#" className="hover:text-slate-600">Termos de Uso</a>
              <span>•</span>
              <a href="#" className="hover:text-slate-600">Políticas de Privacidade</a>
              <span>•</span>
              <a href="#" className="hover:text-slate-600">Trocas e Devoluções</a>
            </div>
          </div>

          <p className="text-slate-400 text-[10px] max-w-lg mx-auto leading-normal">
            Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Depois que você sair do Facebook, a responsabilidade não é deles e sim do nosso site. Fazemos todos os esforços para indicar claramente e mostrar todas as provas do produto e usar resultados reais.
          </p>
        </div>
      </footer>
      
      {/* Sticky Mobile CTA Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.15)] md:hidden z-40">
        <div className="flex flex-col gap-2">
           <div className="flex justify-between items-center px-1">
              <span className="text-xs font-bold text-green-600 uppercase tracking-wide">● Pagamento na Entrega</span>
              <span className="text-xs text-slate-400 line-through">R$ 129,90</span>
           </div>
          <a 
            href={CHECKOUT_URL}
            className="cta-button w-full flex items-center justify-center gap-2 text-white font-bold text-lg py-3.5 rounded-xl shadow-lg active:scale-[0.98] transition-transform"
          >
            COMPRAR AGORA <span className="bg-white/20 px-2 py-0.5 rounded text-sm">R$ 67,90</span>
          </a>
        </div>
      </div>

    </div>
  );
}
