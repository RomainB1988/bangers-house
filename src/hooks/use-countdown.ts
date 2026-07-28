'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Compte à rebours simple en secondes. `restart` relance depuis `seconds`.
 */
export function useCountdown(initialSeconds: number) {
  const [remaining, setRemaining] = useState(initialSeconds);
  const activeRef = useRef(true);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => {
      setRemaining((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [remaining]);

  const restart = useCallback((seconds: number) => {
    activeRef.current = true;
    setRemaining(seconds);
  }, []);

  return { remaining, restart, isFinished: remaining <= 0 };
}
