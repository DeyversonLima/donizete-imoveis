import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '@/lib/whatsapp'; 

export default function CTASection() {
  const mensagemCTA = "Olá! Vi o site da Donizete Imóveis e gostaria de falar com um especialista para encontrar um imóvel.";

  return (
    <section className="py-20 lg:py-28 bg-[#1c253b] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-4">
            Pronto para começar?
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Encontre seu imóvel ideal hoje
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
            Nossa equipe de especialistas está pronta para ajudá-lo a encontrar a propriedade perfeita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* 3. Troca a string antiga pela execução da nossa função dentro das chaves */}
            <a href={getWhatsAppLink(mensagemCTA)} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white gap-2 w-full sm:w-auto">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </a>
            <Link to="/contato">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 gap-2 w-full sm:w-auto">
                <Phone className="w-4 h-4" />
                Contato
              </Button>
            </Link>
            <Link to="/imoveis">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white gap-2 w-full sm:w-auto">
                <Home className="w-4 h-4" />
                Ver Imóveis
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}