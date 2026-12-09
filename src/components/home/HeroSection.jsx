import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const HERO_IMAGE = '/public/img/homeimage.png';

const propertyTypes = ['Todos', 'Casa', 'Apartamento', 'Terreno', 'Comercial', 'Cobertura'];

export default function HeroSection() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('comprar');
  const [search, setSearch] = useState('');
  const [type, setType] = useState('Todos');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (tab === 'alugar') params.set('transaction', 'aluguel');
    else params.set('transaction', 'venda');
    if (search) params.set('q', search);
    if (type !== 'Todos') params.set('type', type.toLowerCase());
    navigate(`/imoveis?${params.toString()}`);
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={HERO_IMAGE} alt="Luxury property" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Donizete Imobiliária
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Encontre o imóvel
            <span className="block text-accent">ideal para sua vida</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Curadoria exclusiva das propriedades mais extraordinárias da região. Mais de 15 anos realizando sonhos.
          </p>
        </motion.div>

        {/* Search Island */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass-dark rounded-2xl p-2 max-w-3xl mx-auto"
        >
          {/* Tabs */}
          <div className="flex gap-1 mb-2 p-1">
            {['comprar', 'alugar'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === t ? 'bg-accent text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          
          {/* Inputs */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Cidade, bairro ou referência..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus:border-accent/50"
              />
            </div>
            <div className="relative">
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="appearance-none w-full sm:w-44 px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-accent/50 pr-8"
              >
                {propertyTypes.map(t => <option key={t} value={t} className="text-foreground">{t}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
            </div>
            <Button onClick={handleSearch} className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-xl text-sm font-semibold">
              Buscar
            </Button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-12"
        >
          <ChevronDown className="w-6 h-6 text-white/40 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}