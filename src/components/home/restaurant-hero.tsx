'use client';

import { Bike, Clock, MapPin, ShoppingBag, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { RESTAURANT } from '@/data/restaurant';
import { formatEuros } from '@/lib/currency';
import { cn } from '@/lib/utils';

export function RestaurantHero({ isOpen }: { isOpen: boolean }) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 100% at 15% 0%, hsl(14 90% 52%), hsl(8 78% 42%) 55%, hsl(18 60% 24%))',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.5), transparent 40%), radial-gradient(circle at 30% 90%, rgba(0,0,0,0.35), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative pb-8 pt-10 text-white sm:pb-10 sm:pt-14">
        <div className="mb-4 flex items-center gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
              isOpen ? 'bg-white/20 text-white' : 'bg-black/30 text-white',
            )}
          >
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                isOpen ? 'bg-emerald-300' : 'bg-red-300',
              )}
              aria-hidden="true"
            />
            {isOpen ? 'Ouvert' : 'Fermé'}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-medium">
            <Star className="h-4 w-4 fill-current text-amber-300" aria-hidden="true" />
            {RESTAURANT.rating.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
            <span className="text-white/70">({RESTAURANT.reviewCount.toLocaleString('fr-FR')} avis)</span>
          </span>
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {RESTAURANT.name}
        </h1>
        <p className="mt-1.5 max-w-md text-base text-white/85">{RESTAURANT.tagline}</p>

        <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/90">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Temps estimé</dt>
            <dd>15–40 min selon le mode</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Minimum de commande</dt>
            <dd>Min. {formatEuros(RESTAURANT.deliveryMinimum)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Bike className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Frais de livraison</dt>
            <dd>Livraison {formatEuros(RESTAURANT.deliveryFee)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Adresse</dt>
            <dd>
              {RESTAURANT.address}, {RESTAURANT.postalCode} {RESTAURANT.city}
            </dd>
          </div>
        </dl>

        {!isOpen && (
          <div className="mt-5 rounded-xl bg-black/25 px-4 py-3 text-sm">
            <Badge variant="warning" className="mb-1">Restaurant fermé</Badge>
            <p className="text-white/85">
              La commande immédiate est indisponible. Vous pouvez programmer votre commande pour un
              prochain créneau d’ouverture.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
