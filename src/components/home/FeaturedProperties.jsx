import React from 'react';
import properties from '../../data/properties';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionTitle from '../shared/SectionTitle';
import PropertyCard from '../shared/PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedProperties() {
  const isLoading = false;

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Portfólio"
          title="Imóveis em Destaque"
          description="Seleção exclusiva das melhores propriedades disponíveis para você"
        />
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="rounded-xl overflow-hidden">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.slice(0, 6).map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        )}

        

        <div className="text-center mt-12">
          <Link to="/imoveis">
            <Button variant="outline" size="lg" className="gap-2 border-accent text-accent hover:bg-accent hover:text-white">
              Ver Todos os Imóveis
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}