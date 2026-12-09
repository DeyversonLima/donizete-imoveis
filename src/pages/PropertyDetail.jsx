import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import properties from '../data/properties';

import {
  MapPin,
  BedDouble,
  Bath,
  Car,
  Maximize,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  Check,
  ArrowLeft
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

import { toast } from 'sonner';

import PropertyCard from '../components/shared/PropertyCard';
// 1. Importa a função utilitária do WhatsApp
import { getWhatsAppLink } from '@/lib/whatsapp';

export default function PropertyDetail() {
  const { id } = useParams();

  const [imgIndex, setImgIndex] = useState(0);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [sending, setSending] = useState(false);

  const isLoading = false;

  // Busca o imóvel pelo ID
  const property = properties.find(
    (p) => String(p.id) === String(id)
  );

  // Imóveis similares
  const similar = properties.filter(
    (p) =>
      p.type === property?.type &&
      p.id !== property?.id
  );

  const formatPrice = (v) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(v);

  const handleContact = async () => {
    if (!form.name || !form.email || !form.message) {
      toast.error('Preencha os campos obrigatórios');
      return;
    }

    setSending(true);

    setTimeout(() => {
      toast.success('Mensagem enviada com sucesso!');

      setForm({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

      setSending(false);
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="pt-24 max-w-7xl mx-auto px-4 py-12">
        <Skeleton className="w-full aspect-[16/9] rounded-xl mb-6" />
        <Skeleton className="h-8 w-1/2 mb-4" />
        <Skeleton className="h-5 w-1/3" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="pt-24 text-center py-20">
        <h2 className="font-display text-2xl font-bold mb-4">
          Imóvel não encontrado
        </h2>

        <Link to="/imoveis">
          <Button>Ver todos os imóveis</Button>
        </Link>
      </div>
    );
  }

  const images =
    property.images?.length > 0
      ? property.images
      : [
          'https://images.unsplash.com/photo-1568605114967-8130f3a36994'
        ];

  // 2. Monta o texto contextualizado com os dados específicos deste imóvel
  const mensagemImovel = `Olá! Gostaria de mais informações sobre o imóvel: "${property.title}" localizado em ${property.neighborhood} (${property.city}), no valor de ${formatPrice(property.price)}.`;

  return (
    <div className="pt-20">

      {/* Voltar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          to="/imoveis"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos imóveis
        </Link>
      </div>

      {/* Galeria */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">

        <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden">
          <img
            src={images[imgIndex]}
            alt={property.title}
            draggable="false"
            onDragStart={(e) => e.preventDefault()}
            className="w-full h-full object-cover select-none"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setImgIndex(
                    (i) => (i - 1 + images.length) % images.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() =>
                  setImgIndex(
                    (i) => (i + 1) % images.length
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Miniaturas */}
        {images.length > 1 && (
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                className={`w-20 h-14 rounded-lg overflow-hidden border-2 ${
                  i === imgIndex
                    ? 'border-accent'
                    : 'border-transparent opacity-60'
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Informações */}
          <div className="lg:col-span-2 space-y-8">

            <div>
              <div className="flex items-start justify-between gap-4 mb-3">

                <div>
                  {property.badge && (
                    <Badge className="bg-accent text-white mb-2">
                      {property.badge}
                    </Badge>
                  )}

                  <h1 className="font-display text-2xl md:text-3xl font-bold">
                    {property.title}
                  </h1>
                </div>

                <span className="text-2xl md:text-3xl font-bold text-accent whitespace-nowrap">
                  {formatPrice(property.price)}
                </span>
              </div>

              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4" />

                <span>
                  {property.neighborhood}, {property.city}
                </span>
              </div>
            </div>

            {/* Especificações */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

              {property.bedrooms > 0 && (
                <div className="bg-muted/50 rounded-xl p-4 text-center">
                  <BedDouble className="w-5 h-5 text-accent mx-auto mb-2" />
                  <div className="font-bold text-lg">
                    {property.bedrooms}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Quartos
                  </div>
                </div>
              )}

              {property.bathrooms > 0 && (
                <div className="bg-muted/50 rounded-xl p-4 text-center">
                  <Bath className="w-5 h-5 text-accent mx-auto mb-2" />
                  <div className="font-bold text-lg">
                    {property.bathrooms}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Banheiros
                  </div>
                </div>
              )}

              {property.garages > 0 && (
                <div className="bg-muted/50 rounded-xl p-4 text-center">
                  <Car className="w-5 h-5 text-accent mx-auto mb-2" />
                  <div className="font-bold text-lg">
                    {property.garages}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Vagas
                  </div>
                </div>
              )}

              {property.area > 0 && (
                <div className="bg-muted/50 rounded-xl p-4 text-center">
                  <Maximize className="w-5 h-5 text-accent mx-auto mb-2" />
                  <div className="font-bold text-lg">
                    {property.area}m²
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Área
                  </div>
                </div>
              )}

            </div>

            {/* Descrição */}
            <div>
              <h2 className="font-display text-xl font-semibold mb-3">
                Descrição
              </h2>

              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Características */}
            {property.features?.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold mb-3">
                  Características
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">

                  {property.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-accent" />
                      <span>{f}</span>
                    </div>
                  ))}

                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>

            <div className="sticky top-24 space-y-4">

              <div className="bg-card rounded-xl border border-border/50 p-6 shadow-sm">

                <h3 className="font-display font-semibold text-lg mb-4">
                  Tenho interesse
                </h3>

                <div className="space-y-3">

                  <Input
                    placeholder="Nome *"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value
                      })
                    }
                  />

                  <Input
                    placeholder="E-mail *"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value
                      })
                    }
                  />

                  <Input
                    placeholder="Telefone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value
                      })
                    }
                  />

                  <Textarea
                    placeholder="Mensagem *"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value
                      })
                    }
                  />

                  <Button
                    onClick={handleContact}
                    disabled={sending}
                    className="w-full bg-accent hover:bg-accent/90 text-white"
                  >
                    {sending ? 'Enviando...' : 'Enviar Mensagem'}
                  </Button>

                </div>
              </div>

              {/* 3. Botão do WhatsApp atualizado com a nossa função utilitária */}
              <a
                href={getWhatsAppLink(mensagemImovel)}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  variant="outline"
                  className="w-full gap-2 border-green-500 text-green-600 hover:bg-green-50"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>

              {/* 4. Link direto de chamada ajustado para o número correto de Brasília */}
              <a
                href="tel:+5561999632456"
                className="block"
              >
                <Button
                  variant="outline"
                  className="w-full gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Ligar Agora
                </Button>
              </a>

            </div>
          </div>
        </div>

        {/* Similares */}
        {similar.length > 0 && (
          <div className="mt-16">

            <h2 className="font-display text-2xl font-bold mb-6">
              Imóveis Similares
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {similar.slice(0, 3).map((p, i) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  index={i}
                />
              ))}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}