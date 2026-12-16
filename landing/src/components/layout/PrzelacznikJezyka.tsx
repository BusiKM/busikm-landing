'use client';

import { Globe } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { CIASTKO_JEZYKA, type Jezyk } from '@/i18n/jezyki';
import { odpowiednik, rozpoznaj } from '@/i18n/trasy';

/** Rok – wybór języka nie ma powodu wygasać szybciej. */
const ROK = 60 * 60 * 24 * 365;

const NAZWY: Record<Jezyk, string> = { pl: 'Polski', en: 'English' };

function zapamietaj(jezyk: Jezyk) {
  document.cookie = `${CIASTKO_JEZYKA}=${jezyk}; path=/; max-age=${ROK}; samesite=lax`;
}

/**
 * Przełącznik języka: globus i język, na który można przejść.
 *
 * Prowadzi na **tę samą stronę** w drugim języku, a nie na stronę główną –
 * kto czyta cennik, chce czytać cennik. Wybór trafia do ciasteczka, które
 * `proxy.ts` stawia ponad wykrywaniem kraju i języka przeglądarki; bez tego
 * Polak czytający wersję angielską byłby odsyłany z powrotem przy każdym
 * wejściu.
 *
 * Zwykłe `<a>`, nie `next/link`: zmiana języka podmienia układ główny
 * (`<html lang>`), więc i tak kończy się pełnym przeładowaniem.
 *
 * Ciasteczko jest niezbędne do działania wybranej funkcji – zapamiętuje
 * wybór, którego czytelnik sam dokonał – więc nie wymaga zgody z banera.
 */
export function PrzelacznikJezyka({
  className = '',
  pelnaNazwa = false,
}: {
  className?: string;
  /** „English” zamiast „EN”, gdy jest miejsce (menu na telefonie). */
  pelnaNazwa?: boolean;
}) {
  const { jezyk: biezacy, sciezkaPl } = rozpoznaj(usePathname() ?? '/');
  const drugi: Jezyk = biezacy === 'pl' ? 'en' : 'pl';

  return (
    <a
      href={odpowiednik(sciezkaPl, drugi)}
      hrefLang={drugi}
      lang={drugi}
      aria-label={NAZWY[drugi]}
      onClick={() => zapamietaj(drugi)}
      className={`flex min-h-10 items-center gap-1.5 px-2 text-[14px] font-medium transition-colors ${className}`}
    >
      <Globe className="size-[17px]" strokeWidth={1.7} aria-hidden />
      {pelnaNazwa ? NAZWY[drugi] : drugi.toUpperCase()}
    </a>
  );
}
