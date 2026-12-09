import React from 'react';
import { Shield, HeadphonesIcon, BarChart3, Landmark, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionTitle from '../shared/SectionTitle';

const items = [
  { icon: Shield, title: 'Segurança Total', desc: 'Documentação verificada e processos seguros em todas as transações.' },
  { icon: HeadphonesIcon, title: 'Atendimento Premium', desc: 'Suporte personalizado com os melhores profissionais do mercado.' },
  { icon: BarChart3, title: 'Avaliação Imobiliária', desc: 'Análise precisa do valor de mercado com metodologia exclusiva.' },
  { icon: Landmark, title: 'Financiamento', desc: 'Assessoria completa para aprovação de crédito e financiamento.' },
  { icon: Briefcase, title: 'Consultoria', desc: 'Orientação estratégica para investimentos imobiliários rentáveis.' },
];

export default function DifferentialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Diferenciais"
          title="Por que escolher a Donizete?"
          description="Excelência e confiança em cada etapa da sua jornada imobiliária"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border/50 group"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent group-hover:text-white transition-all">
                <item.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}