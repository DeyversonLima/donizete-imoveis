import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '@/lib/whatsapp';

export default function WhatsAppButton() {
  const mensagemFlutuante = "Olá! Gostaria de tirar algumas dúvidas sobre os imóveis da região.";

  return (
    <a
      href={getWhatsAppLink(mensagemFlutuante)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110 group"
    >
      <MessageCircle className="w-6 h-6 text-white" />
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-white dark:bg-card rounded-lg shadow-lg text-sm font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Fale conosco
      </span>
    </a>
  );
}