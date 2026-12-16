'use client';

import { useState } from 'react';
import Link from '@/i18n/Link';
import { Section } from '@/components/ui/Section';
import { VAT_PROCENT } from '@/content/cennik';
import { ListaModulow } from '@/components/pages/cennik/ListaModulow';
import { PakietZalozycielski } from '@/components/pages/cennik/PakietZalozycielski';
import { Porownanie } from '@/components/pages/cennik/Porownanie';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { useJezyk } from '@/i18n/klient';

type Wariant = { naglowek: readonly [string, string]; lead: string; stopka: string };

const TEKSTY: Tlumaczenia<{
  glowna: Wariant;
  pelny: Wariant;
  miesiecznie: string;
  rocznie: string;
  gratis: string;
  /** Odsyłacz pod porównaniem na stronie głównej. */
  wiecej: string;
}> = {
  pl: {
    glowna: {
      naglowek: ['Zacznij za darmo.', 'Dokup to, czego używasz.'],
      lead: 'Darmowy plan nie ma daty końca i\u00a0pozwala sprawdzić każdą funkcję.',
      stopka: `Ceny netto, do każdej faktury doliczamy ${VAT_PROCENT}% VAT.`,
    },
    pelny: {
      naglowek: ['Ile za darmo,', 'ile w pakiecie.'],
      lead: 'Cena jest stała, bez względu na liczbę busów, kierowców i\u00a0osób w\u00a0biurze.',
      stopka: `Ceny netto, do każdej faktury doliczamy ${VAT_PROCENT}% VAT. Po wyłączeniu moduł działa do końca opłaconego okresu, potem wracają darmowe limity. Dane zostają.`,
    },
    miesiecznie: 'Miesięcznie',
    rocznie: 'Rocznie',
    gratis: 'Rocznie 2 miesiące gratis',
    wiecej: 'Zobacz pełne porównanie i pojedyncze moduły',
  },
  en: {
    glowna: {
      naglowek: ['Start for free.', 'Add only what you use.'],
      lead: 'The Free plan has no end date and lets you try every feature.',
      stopka: `Net prices, ${VAT_PROCENT}% VAT is added to every invoice.`,
    },
    pelny: {
      naglowek: ['What’s free,', 'what’s in the bundle.'],
      lead: 'The price is fixed, however many vans, drivers and office people you have.',
      stopka: `Net prices, ${VAT_PROCENT}% VAT is added to every invoice. When you turn a module off, it works until the end of the period you’ve paid for, then the free limits return. Your data stays.`,
    },
    miesiecznie: 'Monthly',
    rocznie: 'Yearly',
    gratis: 'Yearly: 2 months free',
    wiecej: 'See the full comparison and single modules',
  },
};

/**
 * 6.18 - cennik: porównanie darmowego planu z pakietem „Wszystko w jednym”,
 * z przełącznikiem miesięcznie / rocznie.
 *
 * Ta sama sekcja otwiera stronę `/cennik` (`pelny`): nagłówek pierwszego
 * stopnia, pełne porównanie, pod nim moduły kupowane osobno i pakiet
 * założycielski. Przełącznik okresu steruje porównaniem i listą razem.
 */
export function Cennik({ pelny = false }: { pelny?: boolean } = {}) {
  const t = TEKSTY[useJezyk()];
  const tresc = pelny ? t.pelny : t.glowna;
  const Naglowek = pelny ? 'h1' : 'h2';
  const [rocznie, setRocznie] = useState(false);

  const okresy = [
    { etykieta: t.miesiecznie, wartosc: false },
    { etykieta: t.rocznie, wartosc: true },
  ];

  return (
    <Section id="cennik">
      <div className="flex flex-col gap-8 sm:items-center lg:gap-10">
        <div className="flex flex-col gap-4.5 text-center sm:items-center">
          <Naglowek data-reveal className="text-h1-m font-bold text-balance lg:text-h1">
            {tresc.naglowek[0]} <span className="block">{tresc.naglowek[1]}</span>
          </Naglowek>
          <p
            data-reveal
            className="max-w-[640px] text-lead-m text-pretty text-muted lg:text-lead"
          >
            {tresc.lead}
          </p>
        </div>

        <div data-reveal className="flex flex-wrap items-center justify-center gap-3.5">
          <div className="inline-flex rounded-btn border border-line bg-mist p-1">
            {okresy.map(({ etykieta, wartosc }) => (
              <button
                key={etykieta}
                type="button"
                aria-pressed={rocznie === wartosc}
                onClick={() => setRocznie(wartosc)}
                className={`cursor-pointer rounded-[9px] px-5 py-2.5 text-[15px] font-semibold transition-colors ${
                  rocznie === wartosc ? 'bg-white text-ink shadow-tab' : 'text-muted'
                }`}
              >
                {etykieta}
              </button>
            ))}
          </div>
          <span className="text-caption font-semibold text-blue-dark">{t.gratis}</span>
        </div>

        <Porownanie rocznie={rocznie} pelne={pelny} />

        {pelny ? (
          <ListaModulow rocznie={rocznie} />
        ) : (
          <Link
            data-reveal
            href="/cennik"
            className="text-center text-[16px] font-semibold text-balance"
          >
            {t.wiecej}
          </Link>
        )}

        <p
          data-reveal
          className="max-w-[640px] self-center text-center text-caption text-pretty text-muted"
        >
          {tresc.stopka}
        </p>

        {pelny && <PakietZalozycielski />}
      </div>
    </Section>
  );
}
