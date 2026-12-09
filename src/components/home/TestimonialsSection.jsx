import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../shared/SectionTitle';

const testimonials = [
  { name: 'Ana Oliveira', role: 'Compradora', tag: 'Apartamento dos Sonhos', text: 'A Donizete Imobiliária superou todas as minhas expectativas. O atendimento foi impecável e encontrei o apartamento dos meus sonhos em tempo recorde.' },
  { name: 'Carlos Santos', role: 'Investidor', tag: 'Patrimônio de Alto Nível', text: 'Profissionalismo de altíssimo nível. A equipe me orientou em cada detalhe do investimento. Hoje meu patrimônio cresceu significativamente.' },
  { name: 'Marina Costa', role: 'Vendedora', tag: 'Venda em 3 semanas', text: 'Venderam minha casa em apenas 3 semanas pelo valor que eu esperava. A avaliação precisa e a estratégia de marketing foram excepcionais.' },
  { name: 'Roberto Lima', role: 'Locatário', tag: 'Processo Descomplicado', text: 'Encontrei o imóvel perfeito para minha família. O processo de locação foi simples, rápido e transparente. Recomendo a todos!' },
  { name: 'Ricardo Mendes', role: 'Investidor', tag: 'Retorno Garantido', text: 'Excelente assessoria na compra de salas comerciais. O retorno sobre o investimento superou as projeções da minha empresa.' },
  { name: 'Camila Rocha', role: 'Compradora', tag: 'Primeiro Imóvel', text: 'Como era meu primeiro imóvel, estava muito insegura. A paciência e transparência da equipe me deram a certeza do melhor negócio.' },
  { name: 'Fernanda Lima', role: 'Vendedora', tag: 'Tranquilidade Total', text: 'Todo o processo burocrático e de cartório foi resolvido por eles. Eu não precisei me preocupar com absolutamente nada.' },
  { name: 'Marcos Souza', role: 'Locatário', tag: 'Ótimo Custo-Benefício', text: 'Aluguei um galpão para minha distribuidora. Negociação justa, rápida e sem aquelas exigências abusivas do mercado.' },
  { name: 'Juliana Prado', role: 'Compradora', tag: 'Casa em Condomínio', text: 'Encontraram o condomínio fechado perfeito, com toda a segurança que eu queria para os meus filhos. Nota 10!' },
  { name: 'Gabriel Antunes', role: 'Investidor', tag: 'Parceria de Anos', text: 'Já é o quarto imóvel que compro com a Donizete. A confiança que tenho no trabalho deles não tem preço no mercado imobiliário.' }
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayRef = useRef(null);

  // Avança para o próximo slide de forma circular
  const next = () => {
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  // Volta para o slide anterior de forma circular
  const prev = () => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  // Lógica do Autoplay com suporte a Pausa (Efeito Hover)
  useEffect(() => {
    if (!isPaused) {
      autoplayRef.current = setInterval(() => {
        next();
      }, 5000); // Passa automaticamente a cada 5 segundos
    }

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isPaused, current]);

  // Função utilitária para gerar avatares com as iniciais do cliente
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const t = testimonials[current];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-muted/30 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle label="Depoimentos" title="O que nossos clientes dizem" />
        
        <div 
          className="relative mt-12"
          onMouseEnter={() => setIsPaused(true)}   // Pausa quando o mouse entra
          onMouseLeave={() => setIsPaused(false)}  // Retoma quando o mouse sai
        >
          {/* Caixa de Depoimento Principal */}
          <div className="relative min-h-[380px] md:min-h-[320px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full bg-card rounded-3xl p-8 md:p-12 text-center border border-border/60 shadow-xl shadow-muted/20 relative"
              >
                {/* Ícone Decorativo */}
                <Quote className="w-12 h-12 text-accent/10 absolute top-6 left-6" />
                
                {/* Tag Contextual */}
                <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full mb-6">
                  {t.tag}
                </span>

                {/* Texto do cliente */}
                <p className="text-lg md:text-xl text-foreground font-display italic leading-relaxed mb-8 px-2 md:px-6">
                  "{t.text}"
                </p>

                {/* Estrelas */}
                <div className="flex justify-center gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Perfil do Usuário */}
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent to-accent/70 text-white flex items-center justify-center font-bold text-base shadow-md">
                    {getInitials(t.name)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-base">{t.name}</p>
                    <p className="text-xs text-muted-foreground tracking-wider uppercase font-medium">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Setas Laterais de Navegação Manual */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 z-10">
            <button 
              onClick={prev} 
              className="w-11 h-11 rounded-full bg-card border border-border/80 hover:bg-accent hover:text-white hover:border-accent flex items-center justify-center transition-all shadow-md active:scale-95"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 z-10">
            <button 
              onClick={next} 
              className="w-11 h-11 rounded-full bg-card border border-border/80 hover:bg-accent hover:text-white hover:border-accent flex items-center justify-center transition-all shadow-md active:scale-95"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Paginação por Indicadores (Bolinhas) */}
          <div className="flex justify-center gap-2 mt-8 flex-wrap max-w-xs md:max-w-none mx-auto">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current 
                    ? 'bg-accent w-6' 
                    : 'bg-border/80 hover:bg-accent/40 w-2'
                }`}
                aria-label={`Ir para o slide ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}