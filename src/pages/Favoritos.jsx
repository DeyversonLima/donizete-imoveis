import React, { useEffect, useState, useMemo } from 'react';
import properties from '../data/properties';
import { Heart, Search, SlidersHorizontal, X, Trash2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PropertyCard from '../components/shared/PropertyCard';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

export default function Favoritos() {
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const PROPERTIES_PER_PAGE = 12; // 3 linhas de 4 colunas
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Carrega os favoritos do localStorage
  useEffect(() => {
    const storedFavorites = JSON.parse(
      localStorage.getItem('favorites') || '[]'
    );
    setFavorites(storedFavorites);
  }, []);

  // 2. Filtra a base bruta trazendo apenas os imóveis favoritados pelo usuário
  const favoriteProperties = useMemo(() => {
    return properties.filter((property) => favorites.includes(property.id));
  }, [favorites]);

  // 3. Define o teto dinâmico de preço baseado apenas nos imóveis salvos
  const maxPriceFromFavorites = useMemo(() => {
    if (favoriteProperties.length === 0) return 5000000;
    return Math.max(...favoriteProperties.map(p => p.price || 0));
  }, [favoriteProperties]);

  // 4. Estados dos Filtros
  const [filters, setFilters] = useState({
    transaction: 'todos',
    type: 'todos',
    search: '',
    bedrooms: 'todos',
    priceRange: [0, 5000000],
    sortBy: '-created_date',
  });

  // Garante que o slider se ajuste caso o valor máximo mude
  useEffect(() => {
    setFilters(f => ({ ...f, priceRange: [f.priceRange[0], maxPriceFromFavorites] }));
  }, [maxPriceFromFavorites]);

  // Função auxiliar para remover acentos e facilitar a busca
  const normalizeText = (text) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  };

  // 5. Processamento dos filtros na lista de favoritos
  const filteredFavorites = useMemo(() => {
    let result = [...favoriteProperties];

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
  }, [favoriteProperties, filters]);

  // 6. Paginação dos favoritos filtrados
  const totalPages = Math.ceil(filteredFavorites.length / PROPERTIES_PER_PAGE);

  const paginatedFavorites = useMemo(() => {
    const startIndex = (currentPage - 1) * PROPERTIES_PER_PAGE;
    return filteredFavorites.slice(startIndex, startIndex + PROPERTIES_PER_PAGE);
  }, [filteredFavorites, currentPage]);

  // Handlers para atualizar filtros resetando para a página 1
  const updateFilter = (key, value) => {
    setFilters(f => ({ ...f, [key]: value }));
    setCurrentPage(1);
  };

  const handleToggleFavorite = (propertyId) => {
    const updatedFavorites = favorites.filter((id) => id !== propertyId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    
    // Ajusta a página atual caso a remoção deixe a página vazia
    const newTotalPages = Math.ceil((filteredFavorites.length - 1) / PROPERTIES_PER_PAGE);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    }
  };

  const handleClearAllFavorites = () => {
    setFavorites([]);
    localStorage.setItem('favorites', JSON.stringify([]));
    setIsConfirmOpen(false);
    setCurrentPage(1);
  };

  const formatPrice = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);

  const clearFilters = () => {
    setFilters({
      transaction: 'todos',
      type: 'todos',
      search: '',
      bedrooms: 'todos',
      priceRange: [0, maxPriceFromFavorites],
      sortBy: '-created_date',
    });
    setCurrentPage(1);
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-[#0F172A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Salvos</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Meus Favoritos</h1>
            <p className="text-white/60 text-lg">Imóveis que você marcou como favoritos</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {favoriteProperties.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-display text-xl font-semibold mb-2">Nenhum favorito ainda</h3>
            <p className="text-muted-foreground mb-6">Explore nossos imóveis e salve os que mais gostar!</p>
            <Link to="/imoveis">
              <Button className="bg-accent hover:bg-accent/90 text-white">Ver Imóveis</Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Barra de Pesquisa e Filtros Integrada */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                <input
                  type="text"
                  placeholder="Buscar nos favoritos por cidade, bairro, código..."
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 border border-border rounded-lg bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all"
                />
                {filters.search && (
                  <button 
                    onClick={() => updateFilter('search', '')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                <Select value={filters.transaction} onValueChange={(v) => updateFilter('transaction', v)}>
                  <SelectTrigger className="w-full sm:w-36"><SelectValue placeholder="Tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="venda">Comprar</SelectItem>
                    <SelectItem value="aluguel">Alugar</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filters.sortBy} onValueChange={(v) => updateFilter('sortBy', v)}>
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

            {/* Painel de Filtros Expandido */}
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
                      <Select value={filters.type} onValueChange={(v) => updateFilter('type', v)}>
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
                      <Select value={filters.bedrooms} onValueChange={(v) => updateFilter('bedrooms', v)}>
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
                        {filters.priceRange[1] >= maxPriceFromFavorites && '+'}
                      </label>
                      <Slider
                        min={0} max={maxPriceFromFavorites} step={50000}
                        value={filters.priceRange}
                        onValueChange={(v) => updateFilter('priceRange', v)}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Contador de Resultados e Área de Ações */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <p className="text-sm text-muted-foreground">{filteredFavorites.length} favoritos encontrados</p>
                {(filters.search || filters.transaction !== 'todos' || filters.type !== 'todos' || filters.bedrooms !== 'todos' || filters.priceRange[0] !== 0 || filters.priceRange[1] !== maxPriceFromFavorites) && (
                  <button onClick={clearFilters} className="text-xs text-accent font-semibold hover:underline flex items-center gap-1">
                    Limpar Filtros
                  </button>
                )}
              </div>
              
              <button
                onClick={() => setIsConfirmOpen(true)}
                className="text-xs text-destructive hover:text-destructive/80 font-medium flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-destructive/5 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Limpar Todos
              </button>
            </div>

            {/* Renderização da Grade de Favoritos (xl:grid-cols-4) */}
            {filteredFavorites.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold mb-2">Nenhum favorito corresponde à busca</h3>
                <p className="text-muted-foreground text-sm mb-4">Tente mudar os termos da busca ou redefinir os filtros.</p>
                <Button variant="outline" size="sm" onClick={clearFilters}>Resetar filtros</Button>
              </motion.div>
            ) : (
              <>
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                  <AnimatePresence mode="popLayout">
                    {paginatedFavorites.map((property, index) => (
                      <motion.div
                        key={property.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <PropertyCard
                          property={property}
                          index={index}
                          isFavorited={true}
                          onToggleFavorite={handleToggleFavorite}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Sistema de Seções / Paginação */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12 border-t border-border/40 pt-6">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-md border border-border bg-card text-muted-foreground hover:bg-muted disabled:opacity-50 disabled:hover:bg-card transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      return (
                        <button
                          key={pageNumber}
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`w-9 h-9 rounded-md text-sm font-medium transition-all ${
                            currentPage === pageNumber
                              ? 'bg-accent text-white shadow-sm'
                              : 'border border-border bg-card text-muted-foreground hover:bg-muted'
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}

                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-md border border-border bg-card text-muted-foreground hover:bg-muted disabled:opacity-50 disabled:hover:bg-card transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      {/* MODAL DE CONFIRMAÇÃO */}
      <AnimatePresence>
        {isConfirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsConfirmOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              className="bg-card border border-border rounded-xl max-w-md w-full p-6 relative z-10 shadow-2xl"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Limpar todos os favoritos?
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    Tem certeza de que deseja remover todos os {favoriteProperties.length} imóveis salvos? Essa ação não poderá ser desfeita.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 mt-6">
                <button
                  onClick={() => setIsConfirmOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleClearAllFavorites}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-destructive hover:bg-destructive/90 text-white shadow-sm shadow-destructive/10 transition-colors"
                >
                  Sim, remover tudo
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}