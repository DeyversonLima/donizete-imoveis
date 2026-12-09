import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BedDouble,
  Bath,
  Car,
  Maximize,
  MapPin,
  Heart,
  Share2
} from 'lucide-react';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function PropertyCard({ property, index = 0 }) {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setIsFavorited(favorites.includes(property.id));
  }, [property.id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let updatedFavorites;

    if (favorites.includes(property.id)) {
      updatedFavorites = favorites.filter((id) => id !== property.id);
      toast.success('Imóvel removido dos favoritos');
      setIsFavorited(false);
    } else {
      updatedFavorites = [...favorites, property.id];
      toast.success('Imóvel adicionado aos favoritos');
      setIsFavorited(true);
    }

    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/imovel/${property.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: property.title,
          text: property.description,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success('Link copiado para a área de transferência');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fontPrice = (value) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <Link to={`/imovel/${property.id}`}>
          <img
            src={property.images?.[0] || 'https://placehold.co/600x400?text=Imóvel'}
            alt={property.title}
            draggable="false"
            onDragStart={(e) => e.preventDefault()}
            className="w-full h-64 object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-700"
          />
        </Link>

        {/* BADGE */}
        {property.badge && (
          <Badge className="absolute top-4 left-4 pointer-events-none bg-accent text-white">
            {property.badge}
          </Badge>
        )}

        {/* ACTIONS */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={toggleFavorite}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all"
          >
            <Heart className={`w-4 h-4 transition-colors ${isFavorited ? 'fill-red-500 text-black' : 'text-black'}`} />
          </button>

          <button
            onClick={handleShare}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-white transition-all"
          >
            <Share2 className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="font-display text-xl font-semibold line-clamp-1">{property.title}</h3>
          <div className="flex items-center gap-1 text-muted-foreground mt-1">
            <MapPin className="w-4 h-4" />
            <span className="text-sm line-clamp-1">{property.neighborhood}, {property.city}</span>
          </div>
        </div>

        {/* SPECS */}
        <div className="grid grid-cols-4 gap-3 py-4 border-y border-border/50">
          <div className="text-center">
            <BedDouble className="w-4 h-4 mx-auto mb-1 text-accent" />
            <span className="text-sm font-medium">{property.bedrooms}</span>
          </div>
          <div className="text-center">
            <Bath className="w-4 h-4 mx-auto mb-1 text-accent" />
            <span className="text-sm font-medium">{property.bathrooms}</span>
          </div>
          <div className="text-center">
            <Car className="w-4 h-4 mx-auto mb-1 text-accent" />
            <span className="text-sm font-medium">{property.garages}</span>
          </div>
          <div className="text-center">
            <Maximize className="w-4 h-4 mx-auto mb-1 text-accent" />
            <span className="text-sm font-medium">{property.area}m²</span>
          </div>
        </div>

        {/* PRICE */}
        <div className="flex items-center justify-between mt-5">
          <div className="flex items-end gap-1">
            <p className="text-2xl font-bold text-accent leading-none">{fontPrice(property.price)}</p>
            {property.transaction === 'aluguel' && (
              <span className="text-sm text-muted-foreground mb-0.5">/mês</span>
            )}
          </div>

          <Link to={`/imovel/${property.id}`}>
            <Button className="bg-accent hover:bg-accent/90 text-white">Ver Mais</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}