import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, TrendingUp, Target, Gem } from 'lucide-react';
import SectionTitle from '../components/shared/SectionTitle';
import CTASection from '../components/home/CTASection';

const values = [
  { icon: Shield, title: 'Confiança', desc: 'Transparência e honestidade em cada transação.' },
  { icon: Award, title: 'Excelência', desc: 'Qualidade impecável em todos os nossos serviços.' },
  { icon: Users, title: 'Compromisso', desc: 'Dedicação total à satisfação dos nossos clientes.' },
  { icon: TrendingUp, title: 'Inovação', desc: 'Tecnologia de ponta para experiências modernas.' },
  { icon: Target, title: 'Resultados', desc: 'Foco em entregar os melhores resultados.' },
  { icon: Gem, title: 'Exclusividade', desc: 'Curadoria premium das melhores propriedades.' },
];

export default function Sobre() {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-[#0F172A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Nossa História</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Sobre a Donizete Imobiliária</h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">Há mais de 15 anos transformando o mercado imobiliário com excelência e dedicação.</p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Quem Somos</span>
            <h2 className="font-display text-3xl font-bold mt-3 mb-6">Uma trajetória de sucesso no mercado imobiliário</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Fundada há mais de 15 anos, a Donizete Imobiliária nasceu do desejo de transformar a maneira como as pessoas encontram e adquirem seus imóveis. Com uma equipe altamente qualificada e apaixonada pelo que faz, nos tornamos referência no mercado imobiliário.</p>
              <p>Nossa missão é proporcionar uma experiência excepcional em cada etapa da jornada imobiliária, desde a busca até a entrega das chaves. Trabalhamos com dedicação para entender as necessidades de cada cliente e oferecer soluções personalizadas.</p>
              <p>Ao longo dos anos, já realizamos mais de 500 transações e conquistamos a confiança de mais de 1.000 clientes, nos consolidando como uma das imobiliárias mais respeitadas da região.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
            {[
              { n: '500+', l: 'Imóveis Vendidos' },
              { n: '1000+', l: 'Clientes' },
              { n: '15+', l: 'Anos de Mercado' },
              { n: '30+', l: 'Profissionais' },
            ].map(s => (
              <div key={s.l} className="bg-card border border-border/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-accent mb-1">{s.n}</div>
                <div className="text-sm text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Nossos Valores" title="O que nos move" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-xl p-6 border border-border/50 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-all">
                  <v.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}