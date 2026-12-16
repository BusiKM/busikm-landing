'use client';

import { cenaRoczna, moduly, zWaluta } from '@/content/cennik';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { useJezyk } from '@/i18n/klient';

const TEKSTY: Tlumaczenia<{ naglowek: string; lead: string }> = {
  pl: {
    naglowek: 'Potrzebujesz tylko jednej rzeczy?',
    lead: 'Weź pojedynczy moduł. Daje więcej niż darmowy plan i\u00a0działa bez innych modułów.',
  },
  en: {
    naglowek: 'Need just one thing?',
    lead: 'Take a single module. It gives you more than the Free plan and works without the others.',
  },
};

/** Moduły kupowane osobno. Ceny idą za przełącznikiem okresu z sekcji `Cennik`. */
export function ListaModulow({ rocznie }: { rocznie: boolean }) {
  const jezyk = useJezyk();
  const t = TEKSTY[jezyk];

  return (
    <div className="mt-8 w-full max-w-[1040px] lg:mt-10">
      <div className="flex flex-col gap-4 text-center lg:items-center">
        <h2 data-reveal className="text-h2-m font-bold text-balance lg:text-h2">
          {t.naglowek}
        </h2>
        <p data-reveal className="max-w-[640px] text-lead-m text-pretty text-muted lg:text-lead">
          {t.lead}
        </p>
      </div>

      <ul data-reveal className="mt-9 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {moduly[jezyk].map((m) => (
          <li
            key={m.id}
            className="grid grid-cols-[1fr_auto] content-start gap-x-4 gap-y-0.5 border-t border-line py-4.5"
          >
            <span className="text-[16px] font-semibold">{m.nazwa}</span>
            <span className="text-[16px] font-bold whitespace-nowrap">
              {zWaluta(rocznie ? cenaRoczna(m.cena) : m.cena, jezyk)}
            </span>
            <span className="col-span-2 text-caption text-muted">{m.opis}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
