import React from 'react';
import posts from '../../data/posts';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import SectionTitle from '../shared/SectionTitle';

export default function BlogPreview() {
  const isLoading = false;

  if (posts.length === 0) return null;

  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Blog" title="Dicas e Novidades" description="Fique por dentro do mercado imobiliário" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 6).map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/blog/${post.id}`} className="group block bg-card rounded-xl overflow-hidden border border-border/50 hover:shadow-lg transition-all">
                {post.image_url && (
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-5">
                  {post.category && (
                    <span className="text-accent text-xs font-semibold uppercase tracking-wider">{post.category}</span>
                  )}
                  <h3 className="font-display font-semibold text-lg mt-2 mb-2 group-hover:text-accent transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {post.created_date && format(new Date(post.created_date), "d 'de' MMM, yyyy", { locale: ptBR })}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/blog" className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all">
            Ver todos os artigos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}