'use client';

import { useEffect, useState } from 'react';

/**
 * Renvoie l'heure courante, rafraîchie périodiquement, pour recalculer les
 * estimations en direct. La valeur initiale est stable pour le rendu serveur.
 */
export function useNow(intervalMs = 30000): Date {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
