'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useOrderStore } from '@/stores/order-store';
import { isScenarioId } from '@/lib/scenarios';

function ScenarioSyncInner() {
  const params = useSearchParams();
  const setScenario = useOrderStore((s) => s.setScenario);

  useEffect(() => {
    const value = params.get('scenario');
    if (isScenarioId(value)) {
      setScenario(value);
    }
  }, [params, setScenario]);

  return null;
}

/** Applique le scénario passé en paramètre d'URL (?scenario=...). */
export function ScenarioSync() {
  return (
    <Suspense fallback={null}>
      <ScenarioSyncInner />
    </Suspense>
  );
}
