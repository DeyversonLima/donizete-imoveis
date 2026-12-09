import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const contactInfo = [
  { icon: MapPin, title: 'Endereço', desc: 'St. Hab. Vicente Pires Edifício Dona Chiquinha Lote 8 Loja 2 - Plano Piloto, Brasília - DF, 72006-040' },
  { icon: Phone, title: 'Telefone', desc: '(61) 99963-2456' },
  { icon: Mail, title: 'E-mail', desc: 'contato@donizete.com.br' },
  { icon: Clock, title: 'Horário', desc: 'Seg - Sáb: 8h às 18h | Dom: Fechado' },
];

export default function Contato() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false); // Mantido para o estado do botão

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) { 
      toast.error('Preencha os campos obrigatórios'); 
      return; 
    }

    setSending(true);

    const textoWhatsApp = `Olá, meu nome é *${form.name}*.\n` +
                          `*E-mail:* ${form.email}\n` +
                          `*Telefone:* ${form.phone || 'Não informado'}\n` +
                          `*Assunto:* ${form.subject || 'Contato Geral'}\n\n` +
                          `*Mensagem:* ${form.message}`;

    const urlDeEnvio = `https://wa.me/5561999632456?text=${encodeURIComponent(textoWhatsApp)}`;
    
    window.open(urlDeEnvio, '_blank');
    toast.success('Redirecionando para o WhatsApp...');
    
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <div className="pt-20">
      <div className="bg-[#0F172A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Fale Conosco</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Entre em Contato</h1>
            <p className="text-white/60 text-lg">Estamos prontos para ajudá-lo a encontrar o imóvel ideal</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-0.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            <div className="pt-4">
              <a href="https://wa.me/5561999632456" target="_blank" rel="noopener noreferrer">
                <Button className="bg-green-500 hover:bg-green-600 text-white gap-2 w-full">
                  <MessageCircle className="w-4 h-4" /> Falar pelo WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-3 bg-card rounded-2xl border border-border/50 p-8 shadow-sm">
            <h2 className="font-display text-2xl font-bold mb-6">Envie sua mensagem</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Nome completo *" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
                <Input placeholder="E-mail *" type="email" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Telefone" value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))} />
                <Input placeholder="Assunto" value={form.subject} onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <Textarea placeholder="Sua mensagem *" rows={5} value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} />
              <Button onClick={handleSubmit} disabled={sending} size="lg" className="bg-accent hover:bg-accent/90 text-white gap-2">
                <Send className="w-4 h-4" />
                {sending ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}