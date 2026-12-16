'use client';

import { useId, useState } from 'react';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import {
  CENA_PAKIETU,
  LIMITY,
  kwota,
  liniaBrutto,
  NAZWY_PLANOW,
  moduly,
  policzCennik,
  zWaluta,
  type PytanieKalkulatora,
} from '@/content/cennik';
import { appLinks } from '@/content/navigation';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { useJezyk } from '@/i18n/klient';

const TEKSTY: Tlumaczenia<{
  naglowek: string;
  busy: string;
  faktury: string;
  biuro: string;
  pytania: Record<PytanieKalkulatora, string>;
  zaplacisz: string;
  darmowy: string;
  taniej: (osobno: string) => string;
  tyleSamo: string;
  wezwanie: string;
  drobne: string;
}> = {
  pl: {
    naglowek: 'Ile zapłacisz u siebie?',
    busy: 'Busy',
    faktury: 'Faktury w miesiącu',
    biuro: 'Osoby w biurze, razem z Tobą',
    pytania: {
      ksiegowa: 'Księgowa chce JPK albo pliki do swojego programu',
      diety: 'Rozliczam diety więcej niż jednemu kierowcy',
      tachograf: 'Tachograf jest w więcej niż jednym aucie',
      dyspozytornia: 'Klienci pytają, o której dojedzie auto',
      raporty: 'Chcę wiedzieć, na którym kursie zarabiam',
      ai: `Miesięcznie mamy ponad ${LIMITY.zdjeciaKierowcowAi} zdjęć od kierowców albo ${LIMITY.dokumentyAi} dokumentów z biura`,
    },
    zaplacisz: 'Zapłacisz miesięcznie',
    darmowy: 'Mieścisz się w darmowym planie.',
    taniej: (osobno) =>
      `Te moduły osobno kosztują ${osobno}. Pakiet jest tańszy i ma też pozostałe.`,
    tyleSamo: 'Pakiet kosztuje tyle samo, a ma też pozostałe moduły.',
    wezwanie: 'Załóż konto',
    drobne: 'Kartę podajesz dopiero przy zakupie modułu.',
  },
  en: {
    naglowek: 'What would you pay?',
    busy: 'Vans',
    faktury: 'Invoices a month',
    biuro: 'People in the office, including you',
    pytania: {
      ksiegowa: 'My accountant wants JPK or files for their own software',
      diety: 'I settle per diems for more than one driver',
      tachograf: 'More than one van has a tachograph',
      dyspozytornia: 'Clients ask what time the van will arrive',
      raporty: 'I want to know which runs make money',
      ai: `Each month we have over ${LIMITY.zdjeciaKierowcowAi} driver photos or ${LIMITY.dokumentyAi} office documents`,
    },
    zaplacisz: 'You pay per month',
    darmowy: 'You fit in the Free plan.',
    taniej: (osobno) =>
      `Bought separately, these modules cost ${osobno}. The bundle is cheaper and includes the rest too.`,
    tyleSamo: 'The bundle costs the same and includes the remaining modules too.',
    wezwanie: 'Create account',
    drobne: 'You add a card only when you buy a module.',
  },
};

const PYTANIA: readonly PytanieKalkulatora[] = [
  'ksiegowa',
  'diety',
  'tachograf',
  'dyspozytornia',
  'raporty',
  'ai',
];

function Suwak({
  etykieta,
  wartosc,
  min,
  max,
  zmien,
}: {
  etykieta: string;
  wartosc: number;
  min: number;
  max: number;
  zmien: (n: number) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[16px] font-medium lg:text-body">
          {etykieta}
        </label>
        <output
          htmlFor={id}
          className="text-[24px] leading-none font-bold tracking-[-0.02em] tabular-nums lg:text-[28px]"
        >
          {wartosc}
        </output>
      </div>
      {/* Wysokość 28 px: wygodny cel dla palca. */}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={wartosc}
        onChange={(e) => zmien(Number(e.target.value))}
        className="h-7 w-full cursor-pointer accent-blue"
      />
    </div>
  );
}

/**
 * Ile zapłaci ta konkretna firma. Liczy `policzCennik()` z `content/cennik.ts`,
 * tu jest tylko formularz i wynik.
 */
export function Kalkulator() {
  const jezyk = useJezyk();
  const t = TEKSTY[jezyk];
  const [busy, setBusy] = useState(2);
  const [faktury, setFaktury] = useState(8);
  const [biuro, setBiuro] = useState(1);
  const [zaznaczone, setZaznaczone] = useState<readonly PytanieKalkulatora[]>([]);

  const wynik = policzCennik({ busy, faktury, biuro, zaznaczone });
  const pozycje = moduly[jezyk].filter((m) => wynik.moduly.includes(m.id));

  const przelacz = (id: PytanieKalkulatora) =>
    setZaznaczone((z) => (z.includes(id) ? z.filter((x) => x !== id) : [...z, id]));

  return (
    <Section id="kalkulator" tone="ink">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
        <div className="flex flex-col gap-7 lg:gap-9">
          <h2 data-reveal className="text-h2-m font-semibold text-balance lg:text-h2">
            {t.naglowek}
          </h2>

          <div className="flex flex-col gap-5">
            <Suwak etykieta={t.busy} wartosc={busy} min={1} max={25} zmien={setBusy} />
            <Suwak etykieta={t.faktury} wartosc={faktury} min={0} max={60} zmien={setFaktury} />
            <Suwak etykieta={t.biuro} wartosc={biuro} min={1} max={10} zmien={setBiuro} />
          </div>

          <div className="flex flex-col">
            {PYTANIA.map((id) => (
              <label
                key={id}
                className="flex cursor-pointer items-center gap-3.5 border-t border-line-dark py-3 text-[16px] leading-snug"
              >
                <input
                  type="checkbox"
                  checked={zaznaczone.includes(id)}
                  onChange={() => przelacz(id)}
                  className="size-5 flex-none cursor-pointer accent-blue"
                />
                {t.pytania[id]}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-panel border border-line-dark bg-surface p-7 lg:gap-6 lg:p-12">
          <div aria-live="polite" className="flex flex-col gap-4 lg:gap-5">
            <div className="text-caption text-ink-muted">{t.zaplacisz}</div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {jezyk === 'en' && (
                <span className="text-[20px] font-medium text-ink-muted lg:text-[24px]">PLN</span>
              )}
              <span className="text-[64px] leading-none font-bold tracking-[-0.04em] tabular-nums lg:text-[96px]">
                {kwota(wynik.cena, jezyk)}
              </span>
              <span className="text-[20px] font-medium text-ink-muted lg:text-[24px]">
                {jezyk === 'pl' ? 'zł netto' : 'net'}
              </span>
            </div>

            {wynik.cena === 0 ? (
              <p className="text-lead-m font-semibold lg:text-lead">{t.darmowy}</p>
            ) : (
              <>
                <p className="text-[16px] text-ink-muted lg:text-body">
                  {liniaBrutto(wynik.cena, jezyk)}
                </p>
                <ul className="flex flex-col border-t border-line-dark pt-4 text-[16px]">
                  {wynik.pakiet ? (
                    <li className="flex justify-between gap-4 py-1 font-semibold">
                      <span>{NAZWY_PLANOW[jezyk].pakiet}</span>
                      <span className="whitespace-nowrap">{zWaluta(CENA_PAKIETU, jezyk)}</span>
                    </li>
                  ) : (
                    pozycje.map((m) => (
                      <li key={m.id} className="flex justify-between gap-4 py-1">
                        <span>{m.nazwa}</span>
                        <span className="whitespace-nowrap">{zWaluta(m.cena, jezyk)}</span>
                      </li>
                    ))
                  )}
                </ul>
                {wynik.pakiet && (
                  <p className="text-[16px] leading-relaxed text-pretty text-ink-muted">
                    {wynik.osobno > CENA_PAKIETU
                      ? t.taniej(zWaluta(wynik.osobno, jezyk))
                      : t.tyleSamo}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="mt-2 flex flex-col gap-2.5">
            <Button href={appLinks.rejestracja} fullWidth>
              {t.wezwanie}
            </Button>
            <p className="text-[13px] text-ink-muted lg:text-caption">{t.drobne}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
