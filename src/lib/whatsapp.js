// src/lib/whatsapp.js

// Centraliza o telefone da Donizete Imóveis
const WHATSAPP_NUMBER = '5561999632456';

/**
 * Gera um link direto para o WhatsApp com uma mensagem personalizada
 * @param {string} text - O texto que será enviado na mensagem
 * @returns {string} - URL pronta para uso
 */
export const getWhatsAppLink = (text) => {
  if (!text) return `https://wa.me/${WHATSAPP_NUMBER}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

/**
 * Formata a mensagem padrão do formulário de contato
 */
export const formatContactMessage = (form) => {
  return `Olá, meu nome é *${form.name}*.\n` +
         `*E-mail:* ${form.email}\n` +
         `*Telefone:* ${form.phone || 'Não informado'}\n` +
         `*Assunto:* ${form.subject || 'Contato Geral'}\n\n` +
         `*Mensagem:* ${form.message}`;
};