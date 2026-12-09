import React from 'react';
import { MessageCircle, Mail, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import CTASection from '../components/home/CTASection';
import { getWhatsAppLink } from '@/lib/whatsapp';

const team = [
  { name: 'Donizete Silva', role: 'Diretor Geral', specialty: 'Gestão Imobiliária', initials: 'DS' },
  { name: 'Amanda Souza', role: 'Corretora Sênior', specialty: 'Imóveis de Luxo', initials: 'AS' },
  { name: 'Rafael Oliveira', role: 'Corretor', specialty: 'Apartamentos', initials: 'RO' },
  { name: 'Juliana Costa', role: 'Corretora', specialty: 'Casas e Terrenos', initials: 'JC' },
  { name: 'Bruno Almeida', role: 'Consultor', specialty: 'Investimentos', initials: 'BA' },
  { name: 'Carla Mendes', role: 'Analista', specialty: 'Avaliações', initials: 'CM' },
  { name: 'Lucas Ferreira', role: 'Corretor', specialty: 'Comerciais', initials: 'LF' },
  { name: 'Patrícia Lima', role: 'Atendimento', specialty: 'Relacionamento', initials: 'PL' },
];

export default function Equipe() {
  return (
    <div className="pt-20">
      <div className="bg-[#0F172A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Profissionais</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Nossa Equipe</h1>
            <p className="text-white/60 text-lg">Especialistas dedicados a encontrar o melhor para você</p>
          </motion.div>
        </div>
      </div>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => {
            const mensagemEquipe = `Olá! Vi o perfil do(a) ${m.name} (${m.role}) no site da Donizete Imóveis e gostaria de iniciar um atendimento.`;

            return (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-lg transition-all group text-center"
              >
                <div className="pt-8 pb-4">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent transition-all">
                    <span className="text-accent group-hover:text-white text-xl font-display font-bold transition-colors">{m.initials}</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg">{m.name}</h3>
                  <p className="text-accent text-sm font-medium">{m.role}</p>
                </div>
                <div className="px-6 pb-6">
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-4">
                    <Award className="w-3.5 h-3.5" />
                    <span>{m.specialty}</span>
                  </div>
                  <div className="flex gap-2 justify-center">
                    
                    {/* 3. Passa a mensagem customizada para a URL do WhatsApp */}
                    <a 
                      href={getWhatsAppLink(mensagemEquipe)} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-9 h-9 rounded-lg bg-green-500/10 text-green-600 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    
                    <a href="mailto:contato@donizete.com.br" className="w-9 h-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <CTASection />
    </div>
  );
}