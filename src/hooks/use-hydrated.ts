'use client';

import { useEffect, useState } from 'react';

/**
 * Vrai une fois le composant monté côté client. Permet d'éviter les divergences
 * d'hydratation SSR/CSR liées à l'état persisté dans localStorage.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
