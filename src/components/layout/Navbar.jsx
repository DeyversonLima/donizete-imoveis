import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Sun, Moon, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getWhatsAppLink } from '@/lib/whatsapp';

const navLinks = [
  { label: 'Início', path: '/' },
  { label: 'Imóveis', path: '/imoveis' },
  { label: 'Serviços', path: '/servicos' },
  { label: 'Equipe', path: '/equipe' },
  { label: 'Blog', path: '/blog' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const mensagemNavbar = "Olá! Acessei o site da Donizete Imóveis e gostaria de falar com um atendente.";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const navBg = scrolled || !isHome
    ? 'bg-white/90 dark:bg-[#0A1128]/90 backdrop-blur-xl shadow-sm border-b border-border/50'
    : 'bg-transparent';
  const textColor = scrolled || !isHome
    ? 'text-foreground'
    : 'text-white';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">D</span>
            </div>
            <div className={`hidden sm:block ${textColor}`}>
              <span className="font-display font-bold text-lg tracking-tight">Donizete</span>
              <span className="text-accent font-display text-lg ml-1">Imobiliária</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-accent/10 hover:text-accent ${
                  location.pathname === link.path
                    ? 'text-accent'
                    : textColor
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className={`p-2 rounded-lg transition-colors hover:bg-accent/10 ${textColor}`}>
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link to="/favoritos" className={`p-2 rounded-lg transition-colors hover:bg-accent/10 ${textColor}`}>
              <Heart className="w-4 h-4" />
            </Link>
            
            {/* 3. Substituição da URL antiga pela chamada da nossa função utilitária */}
            <a href={getWhatsAppLink(mensagemNavbar)} target="_blank" rel="noopener noreferrer" className="hidden sm:flex">
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-white gap-2">
                <Phone className="w-3.5 h-3.5" />
                Contato
              </Button>
            </a>
            
            <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 ${textColor}`}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0A1128] border-t border-border/50 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-accent/10 text-accent'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}