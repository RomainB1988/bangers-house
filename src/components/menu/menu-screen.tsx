'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { StickyCartBar } from '@/components/layout/sticky-cart-bar';
import { CategoryNav } from './category-nav';
import { ProductCard } from './product-card';
import { ProductSheet } from '@/components/product/product-sheet';
import { Input } from '@/components/ui/input';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import type { Product } from '@/types/product';
import { useOrderStore } from '@/stores/order-store';
import { useHydrated } from '@/hooks/use-hydrated';

export function MenuScreen() {
  const router = useRouter();
  const hydrated = useHydrated();
  const mode = useOrderStore((s) => s.mode);
  const addItem = useOrderStore((s) => s.addItem);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0]!.id);
  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isClickScrolling = useRef(false);

  // Garde de parcours : sans mode choisi, retour à l'accueil.
  useEffect(() => {
    if (hydrated && !mode) router.replace('/');
  }, [hydrated, mode, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
    );
  }, [query]);

  const grouped = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        products: PRODUCTS.filter((p) => p.category === category.id),
      })).filter((g) => g.products.length > 0),
    [],
  );

  // Scroll spy pour surligner la catégorie visible.
  useEffect(() => {
    if (filtered) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveCategory(visible[0].target.id.replace('cat-', ''));
        }
      },
      { rootMargin: '-140px 0px -60% 0px', threshold: 0 },
    );
    for (const el of Object.values(sectionRefs.current)) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [filtered]);

  function scrollToCategory(id: string) {
    setActiveCategory(id);
    isClickScrolling.current = true;
    const el = sectionRefs.current[id];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 132;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 700);
  }

  function handleQuickAdd(product: Product) {
    // Ajout direct si aucune option ; sinon ouverture de la fiche.
    if (product.optionGroups.length === 0) {
      addItem(product, [], 1);
    } else {
      setSheetProduct(product);
    }
  }

  return (
    <AppShell step="menu" backHref="/">
      {/* Barre catégories + recherche sticky */}
      <div className="sticky top-14 z-20 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="container flex flex-col gap-2.5 py-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un plat…"
              aria-label="Rechercher un produit"
              className="pl-9 pr-9"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Effacer la recherche"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          {!filtered && (
            <CategoryNav
              categories={CATEGORIES}
              activeId={activeCategory}
              onSelect={scrollToCategory}
            />
          )}
        </div>
      </div>

      <div className="container py-5 pb-28">
        {filtered ? (
          <section aria-label="Résultats de recherche">
            <h2 className="mb-3 font-display text-lg font-semibold">
              {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
            </h2>
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border py-14 text-center">
                <p className="font-medium">Aucun plat ne correspond à « {query} »</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Essayez un autre terme, par exemple « smash » ou « fries ».
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={setSheetProduct}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <div className="flex flex-col gap-8">
            {grouped.map(({ category, products }) => (
              <section
                key={category.id}
                id={`cat-${category.id}`}
                ref={(el) => {
                  sectionRefs.current[category.id] = el;
                }}
                aria-label={category.label}
                className="scroll-mt-36"
              >
                <h2 className="mb-3 font-display text-xl font-bold tracking-tight">
                  {category.label}
                </h2>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpen={setSheetProduct}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {sheetProduct && (
        <ProductSheet
          product={sheetProduct}
          open={!!sheetProduct}
          onClose={() => setSheetProduct(null)}
        />
      )}

      <StickyCartBar />
    </AppShell>
  );
}
