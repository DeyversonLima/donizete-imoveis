import React, { useState, useMemo, useEffect } from 'react';
import properties from '../data/properties';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { motion, AnimatePresence } from 'framer-motion';
import PropertyCard from '../components/shared/PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function Imoveis() {
  const urlParams = new URLSearchParams(window.location.search);
  const [showFilters, setShowFilters] = useState(false);

  const ITEMS_PER_PAGE = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const [isSectionLoading, setIsSectionLoading] = useState(true);

  const maxPriceFromData = useMemo(() => {
    if (!properties || properties.length === 0) return 5000000;
    return Math.max(...properties.map(p => p.price || 0));
  }, []);

  const [filters, setFilters] = useState({
    transaction: urlParams.get('transaction') || 'todos',
    type: urlParams.get('type') || 'todos',
    search: urlParams.get('q') || '',
    bedrooms: 'todos',
    priceRange: [0, maxPriceFromData],
    sortBy: '-created_date',
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const normalizeText = (text) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  };

  const allFilteredResults = useMemo(() => {
    let result = [...properties];

    if (filters.transaction !== 'todos') {
      result = result.filter(p => p.transaction === filters.transaction);
    }

    if (filters.type !== 'todos') {
      result = result.filter(p => p.type === filters.type);
    }

    if (filters.bedrooms !== 'todos') {
      result = result.filter(p => p.bedrooms >= parseInt(filters.bedrooms, 10));
    }

    if (filters.search) {
      const q = normalizeText(filters.search);
      result = result.filter(p =>
        normalizeText(p.title).includes(q) ||
        normalizeText(p.city).includes(q) ||
        normalizeText(p.neighborhood).includes(q) ||
        normalizeText(p.type).includes(q) ||
        String(p.id).includes(q)
      );
    }

    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    if (filters.sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === '-created_date') {
      result.sort((a, b) => new Date(b.created_date || 0) - new Date(a.created_date || 0));
    }

    return result;
  }, [filters]);

  const totalPages = Math.ceil(allFilteredResults.length / ITEMS_PER_PAGE);

  // Paginação fatiada diretamente da lista filtrada estabilizada
  const currentPropertiesList = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return allFilteredResults.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [allFilteredResults, currentPage]);

  // Efeito reativo unificado de carregamento estrutural
  useEffect(() => {
    setIsSectionLoading(true);
    const timer = setTimeout(() => {
      setIsSectionLoading(false);
    }, 400); // Garante a exibição uniforme dos skeletons por ciclo de busca/paginação

    return () => clearTimeout(timer);
  }, [filters, currentPage]);

  const formatPrice = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);

  const clearFilters = () => {
    setFilters({
      transaction: 'todos',
      type: 'todos',
      search: '',
      bedrooms: 'todos',
      priceRange: [0, maxPriceFromData],
      sortBy: '-created_date',
    });
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    const gridElement = document.getElementById('catalogo-imoveis');
    if (gridElement) {
      gridElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          disabled={isSectionLoading}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
            currentPage === i
              ? 'bg-accent text-white shadow-md'
              : 'bg-card border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground disabled:opacity-50'
          }`}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-[#0F172A] py-16 lg:py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Nossos Imóveis</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">Encontre a propriedade perfeita entre nossa seleção exclusiva</p>
        </div>
      </div>

      <div id="catalogo-imoveis" className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-24">
        
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
            <input
              type="text"
              placeholder="Buscar por cidade, bairro, tipo ou código..."
              value={filters.search}
              onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
              className="w-full pl-10 pr-10 py-2.5 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all"
            />
            {filters.search && (
              <button 
                onClick={() => setFilters(f => ({ ...f, search: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="flex gap-2 flex-wrap sm:flex-nowrap">
            <Select value={filters.transaction} onValueChange={(v) => setFilters(f => ({ ...f, transaction: v }))}>
              <SelectTrigger className="w-full sm:w-36"><SelectValue placeholder="Tipo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="venda">Comprar</SelectItem>
                <SelectItem value="aluguel">Alugar</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.sortBy} onValueChange={(v) => setFilters(f => ({ ...f, sortBy: v }))}>
              <SelectTrigger className="w-full sm:w-36"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="-created_date">Mais Recentes</SelectItem>
                <SelectItem value="price_asc">Menor Preço</SelectItem>
                <SelectItem value="price_desc">Maior Preço</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className={`gap-2 w-full sm:w-auto ${showFilters ? 'bg-muted' : ''}`}>
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filtros</span>
            </Button>
          </div>
        </div>

        {/* Expanded Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="bg-card rounded-xl p-6 border border-border/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Tipo de Imóvel</label>
                  <Select value={filters.type} onValueChange={(v) => setFilters(f => ({ ...f, type: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="casa">Casa</SelectItem>
                      <SelectItem value="apartamento">Apartamento</SelectItem>
                      <SelectItem value="terreno">Terreno</SelectItem>
                      <SelectItem value="comercial">Comercial</SelectItem>
                      <SelectItem value="cobertura">Cobertura</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Quartos (mín.)</label>
                  <Select value={filters.bedrooms} onValueChange={(v) => setFilters(f => ({ ...f, bedrooms: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium mb-3 block">
                    Faixa de Preço: {formatPrice(filters.priceRange[0])} — {formatPrice(filters.priceRange[1])}
                    {filters.priceRange[1] >= maxPriceFromData && '+'}
                  </label>
                  <Slider
                    min={0} 
                    max={maxPriceFromData} 
                    step={50000}
                    value={filters.priceRange}
                    onValueChange={(v) => setFilters(f => ({ ...f, priceRange: v }))}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            {isSectionLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />}
            <span>{allFilteredResults.length} imóveis encontrados</span>
          </p>
          {(filters.search || 
            filters.transaction !== 'todos' || 
            filters.type !== 'todos' || 
            filters.bedrooms !== 'todos' || 
            filters.priceRange[0] !== 0 || 
            filters.priceRange[1] !== maxPriceFromData) && (
            <button onClick={clearFilters} className="text-xs text-accent font-semibold hover:underline flex items-center gap-1">
              Limpar Filtros
            </button>
          )}
        </div>

        {/* Grid Principal */}
        {allFilteredResults.length === 0 && !isSectionLoading ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-2">Nenhum imóvel encontrado</h3>
            <p className="text-muted-foreground text-sm mb-4">Tente ajustar os filtros ou o termo de busca.</p>
            <Button variant="outline" size="sm" onClick={clearFilters}>Resetar filtros</Button>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[750px] relative">
              <AnimatePresence mode="wait">
                {isSectionLoading ? (
                  <motion.div
                    key="skeleton-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 col-span-full"
                  >
                    {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
                      <div key={`skeleton-card-${i}`} className="bg-card border border-border rounded-xl p-4 flex flex-col justify-between h-full space-y-4">
                        <div className="space-y-3">
                          <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                          <Skeleton className="h-4 w-1/3" />
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                        </div>
                        <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                          <Skeleton className="h-4 w-1/4" />
                          <Skeleton className="h-6 w-1/3" />
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="properties-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 col-span-full"
                  >
                    {currentPropertiesList.map((p, i) => (
                      <PropertyCard key={p.id} property={p} index={i} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SISTEMA DE PAGINAÇÃO NUMERADA */}
            {totalPages > 1 && (
              <div className="flex flex-col items-center gap-4 mt-12 pt-6 border-t border-border">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                    disabled={currentPage === 1 || isSectionLoading}
                    className="w-10 h-10 rounded-lg border border-border flex items-center justify-center bg-card text-muted-foreground hover:text-foreground disabled:opacity-40 transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {renderPageNumbers()}
                  </div>

                  <button
                    onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                    disabled={currentPage === totalPages || isSectionLoading}
                    className="w-10 h-10 rounded-lg border border-border flex items-center justify-center bg-card text-muted-foreground hover:text-foreground disabled:opacity-40 transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}