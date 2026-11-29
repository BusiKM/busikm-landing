'use client';

import { useSyncExternalStore } from 'react';

const ZAPYTANIE = '(prefers-reduced-motion: reduce)';

function subskrybuj(zmiana: () => void) {
  const media = window.matchMedia(ZAPYTANIE);
  media.addEventListener('change', zmiana);
  return () => media.removeEventListener('change', zmiana);
}

/**
 * `prefers-reduced-motion` jako stan Reacta, z odświeżeniem przy zmianie
 * ustawienia. Na serwerze zakładamy ruch, żeby HTML był ten sam co u
 * większości odwiedzających.
 */
export function useBezRuchu() {
  return useSyncExternalStore(
    subskrybuj,
    () => window.matchMedia(ZAPYTANIE).matches,
    () => false,
  );
}
