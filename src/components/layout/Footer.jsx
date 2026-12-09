import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUp, Facebook, Instagram, Linkedin } from 'lucide-react';

const quickLinks = [
  { label: 'Imóveis à Venda', path: '/imoveis?transaction=venda' },
  { label: 'Imóveis para Alugar', path: '/imoveis?transaction=aluguel' },
  { label: 'Nossos Serviços', path: '/servicos' },
  { label: 'Nossa Equipe', path: '/equipe' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contato', path: '/contato' },
];

const institucional = [
  { label: 'Sobre Nós', path: '/sobre' },
  { label: 'Política de Privacidade', path: '/politica-privacidade' },
  { label: 'Termos de Uso', path: '/termos' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">D</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg">Donizete</span>
                <span className="text-accent font-display text-lg ml-1">Imobiliária</span>
              </div>
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Há mais de 15 anos realizando sonhos e conectando pessoas aos melhores imóveis da região.
            </p>

            <div className="flex gap-3">
              {[
                { name: 'Facebook', url: 'https://facebook.com/seu-perfil', icon: <Facebook className="w-5 h-5" /> },
                { name: 'Instagram', url: 'https://instagram.com/seu-perfil', icon: <Instagram className="w-5 h-5" /> },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/seu-perfil', icon: <Linkedin className="w-5 h-5" /> }
              ].map(social => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div> {/* <--- Essa div estava faltando fechar aqui! */}

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Institucional</h4>
            <ul className="space-y-2">
              {institucional.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contato</h4>
            <div className="space-y-3 text-sm text-white/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>St. Hab. Vicente Pires Edifício Dona Chiquinha Lote 8 Loja 2 - Plano Piloto, 72006-040<br />Brasília - DF</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <span>(61) 99963-2456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <span>contato@donizete.com.br</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent flex-shrink-0" />
                <span>Seg - Sáb: 8h às 18h | Dom: Fechado</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 relative flex items-center justify-center">
        <p className="absolute left-4 text-xs text-white/50">
          © {new Date().getFullYear()} Donizete Imobiliária. Todos os direitos reservados.
        </p>
        <button
          onClick={scrollToTop}
          className="p-2 rounded-lg bg-white/10 hover:bg-accent transition-all"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}