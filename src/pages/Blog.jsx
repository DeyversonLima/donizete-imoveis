import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import posts from '../data/posts';
import { Calendar, User, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

export default function Blog() {
  const isLoading = false;
  const POSTS_PER_PAGE = 20; // 5 linhas de 4 colunas

  // Estados para controle de busca, filtros e paginação
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [currentPage, setCurrentPage] = useState(1);

  // Extrai as categorias existentes nos posts dinamicamente
  const categories = useMemo(() => {
    const list = posts.map(post => post.category).filter(Boolean);
    return ['Todas', ...new Set(list)];
  }, []);

  // Mecanismo de Filtro Avançado (Título, Conteúdo, Autor e Data)
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const isPublished = post.published !== false;
      const matchesCategory = selectedCategory === 'Todas' || post.category === selectedCategory;
      
      const searchLower = searchQuery.toLowerCase().trim();
      
      // Se não há texto digitado, passa direto
      if (searchLower === '') {
        return isPublished && matchesCategory;
      }

      // Prepara a data formatada por extenso para que o usuário possa buscar por "Maio", "Mai" ou "2026"
      let formattedDateString = '';
      if (post.created_date) {
        try {
          formattedDateString = format(new Date(post.created_date), "d 'de' MMMM 'de' yyyy d MMM yyyy", { locale: ptBR }).toLowerCase();
        } catch (e) {
          formattedDateString = '';
        }
      }

      // Checa todas as possibilidades de campos textuais
      const matchesSearch = 
        post.title?.toLowerCase().includes(searchLower) ||
        post.excerpt?.toLowerCase().includes(searchLower) ||
        post.author?.toLowerCase().includes(searchLower) ||
        formattedDateString.includes(searchLower);

      return isPublished && matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Calcula o total de páginas com base nos posts filtrados
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  // Pagina os posts que passaram pelos filtros
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  // Auxiliares para resetar a página ao mudar filtros ou busca
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="pt-20">
      {/* Header do Blog */}
      <div className="bg-[#0F172A] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Conteúdo</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Blog</h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Dicas, novidades e tendências do mercado imobiliário</p>
          </motion.div>

          {/* BARRA DE PESQUISA */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-md mx-auto mt-8 relative"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80 z-10" />
              <input
                type="text"
                placeholder="Busque por título, autor, data ou assunto..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-full py-3.5 pl-12 pr-12 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all backdrop-blur-sm text-sm"
              />
              {searchQuery && (
                <button 
                  onClick={() => handleSearchChange('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors z-10"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Filtros de Categoria */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase transition-all ${
                  selectedCategory === category
                    ? 'bg-accent text-white shadow-md shadow-accent/20'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Listagem Dinâmica */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i}>
                <Skeleton className="aspect-[16/9] rounded-xl" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : paginatedPosts.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-20 max-w-sm mx-auto"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-5 h-5 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">Nenhum resultado encontrado</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Não encontramos artigos para "{searchQuery}". Tente buscar por termos mais genéricos.
            </p>
            {(searchQuery || selectedCategory !== 'Todas') && (
              <button
                onClick={() => { handleSearchChange(''); handleCategoryChange('Todas'); }}
                className="text-sm text-accent font-semibold hover:underline"
              >
                Limpar filtros e busca
              </button>
            )}
          </motion.div>
        ) : (
          <>
            {/* Grid adaptado para 4 colunas (xl:grid-cols-4) */}
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {paginatedPosts.map((post) => (
                  <motion.div 
                    key={post.id} 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link to={`/blog/${post.id}`} className="group block bg-card rounded-xl overflow-hidden border border-border/50 hover:shadow-lg transition-all h-full flex flex-col justify-between">
                      <div className="p-5">
                        {post.category && (
                          <span className="inline-block bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md mb-3">
                            {post.category}
                          </span>
                        )}
                        
                        <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-accent transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        
                        <p className="text-sm text-muted-foreground line-clamp-4">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="px-5 pb-5 pt-0">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground border-t border-border/40 pt-3">
                          {post.author && <div className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</div>}
                          {post.created_date && <div className="flex items-center gap-1"><Calendar className="w-3 h-3" />{format(new Date(post.created_date), "d MMM yyyy", { locale: ptBR })}</div>}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Sistema de Seções/Paginação */}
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
      </div>
    </div>
  );
}