'use client';

import { Fragment } from 'react';
import Link from '@/i18n/Link';
import { Licznik } from '@/components/motion/Licznik';
import {
  CENA_PAKIETU,
  NAZWY_PLANOW,
  SUMA_MODULOW,
  brutto,
  cenaRoczna,
  porownanie,
  zWaluta,
  type Wartosc,
  type WierszPorownania,
} from '@/content/cennik';
import { appLinks } from '@/content/navigation';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { useJezyk } from '@/i18n/klient';

const TEKSTY: Tlumaczenia<{
  tytul: string;
  funkcja: string;
  cena: string;
  okres: { rok: string; miesiac: string };
  zero: string;
  /** Dwa zdania, każde łamane w całości. */
  kwoty: (brutto: string, osobno: string) => readonly [string, string];
  konto: string;
  wybierz: string;
}> = {
  pl: {
    tytul: 'Porównanie darmowego planu i pakietu Wszystko w jednym',
    funkcja: 'Co dostajesz',
    cena: 'Cena',
    okres: { rok: 'zł netto rocznie', miesiac: 'zł netto miesięcznie' },
    zero: 'Bez limitu czasu, bez karty',
    kwoty: (b, osobno) => [`${b} brutto.`, `Osobno ${osobno} netto.`],
    konto: 'Załóż konto',
    wybierz: 'Wybierz pakiet',
  },
  en: {
    tytul: 'The Free plan and the Everything in one bundle compared',
    funkcja: 'What you get',
    cena: 'Price',
    okres: { rok: 'net a year', miesiac: 'net a month' },
    zero: 'No time limit, no card',
    kwoty: (b, osobno) => [`${b} gross.`, `${osobno} net separately.`],
    konto: 'Create account',
    wybierz: 'Choose the bundle',
  },
};

/** Telefon: nazwa na całą szerokość, pod nią dwie kolumny. Od 640 px trzy kolumny. */
const KOLUMNY =
  'grid-cols-2 gap-x-2 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-0';

/** Niebieska kolumna od 640 px: treść odsunięta od krawędzi tła, linie półprzezroczyste. */
const PAKIET_OD_SM = 'sm:col-start-3 sm:mx-7 sm:px-0 sm:text-white';

const PRZYCISK =
  'mt-auto flex h-12 items-center justify-center rounded-btn px-1 text-[14px] font-semibold whitespace-nowrap transition-colors sm:px-4 sm:text-[16px]';

function Komorka({ wartosc, pakiet = false }: { wartosc: Wartosc; pakiet?: boolean }) {
  return (
    <div
      role="cell"
      className={`mb-3 rounded-btn px-3.5 pt-3 pb-3.5 sm:mb-0 sm:rounded-none sm:border-t sm:bg-transparent sm:py-[17px] ${
        pakiet
          ? `bg-blue-soft text-blue-dark sm:border-white/20 ${PAKIET_OD_SM}`
          : 'bg-mist sm:col-start-2 sm:border-line sm:px-7'
      }`}
    >
      <b className="text-[18px] font-bold tracking-[-0.01em] sm:text-[20px]">{wartosc.ile}</b>{' '}
      {wartosc.czego && (
        <span
          className={`block text-caption sm:inline ${pakiet ? 'sm:text-white/90' : 'text-muted'}`}
        >
          {wartosc.czego}
        </span>
      )}
    </div>
  );
}

function Wiersz({ wiersz, pierwszy }: { wiersz: WierszPorownania; pierwszy: boolean }) {
  return (
    <div role="row" className={`grid ${KOLUMNY}`}>
      <div
        role="rowheader"
        className={`col-span-2 border-line pt-3.5 pb-2 text-[15px] font-medium text-pretty sm:col-span-1 sm:border-t sm:pt-5 sm:pb-3.5 sm:pr-7 sm:text-[16px] ${
          pierwszy ? '' : 'border-t'
        }`}
      >
        {wiersz.nazwa}{' '}
        {wiersz.opis && (
          <span className="block text-caption font-normal text-muted">{wiersz.opis}</span>
        )}
      </div>
      <Komorka wartosc={wiersz.darmowy} />
      <Komorka wartosc={wiersz.pakiet} pakiet />
    </div>
  );
}

/**
 * Ile za darmo, ile w pakiecie: dwie kolumny obok siebie, liczby z
 * `content/cennik.ts`. Strona główna pokazuje krótką listę, `/cennik` (`pelne`)
 * wszystkie limity w grupach.
 *
 * Układ siatki wymaga `div`-ów, więc role tabeli są podane wprost: czytnik
 * ekranu czyta przy liczbie nazwę wiersza i kolumny. Tło niebieskiej kolumny
 * leży poza tabelą, bo ma jedno zaokrąglenie na całą wysokość.
 */
export function Porownanie({ rocznie, pelne = false }: { rocznie: boolean; pelne?: boolean }) {
  const jezyk = useJezyk();
  const t = TEKSTY[jezyk];
  const plany = NAZWY_PLANOW[jezyk];
  const cena = rocznie ? cenaRoczna(CENA_PAKIETU) : CENA_PAKIETU;
  const osobno = rocznie ? cenaRoczna(SUMA_MODULOW) : SUMA_MODULOW;
  const grupy = porownanie[jezyk];

  const naglowek =
    'rounded-t-2xl border border-b-0 px-3 pt-4.5 text-[15px] font-semibold tracking-[-0.015em] whitespace-nowrap max-[24rem]:px-2 max-[24rem]:text-[14px] sm:rounded-none sm:border-0 sm:pt-8 sm:text-[20px]';
  const kwota =
    'mb-3 flex flex-col rounded-b-2xl border border-t-0 px-3 pt-2 pb-4.5 max-[24rem]:px-2 sm:mb-0 sm:rounded-none sm:border-0 sm:pb-7';
  const liczba = 'text-h1-m font-bold tabular-nums sm:text-[52px]';
  // `Licznik` stoi na dolnej krawędzi pola cyfry, nie na linii pisma, stąd podniesienie tekstu obok.
  const okres = 'w-full text-caption sm:w-auto sm:-translate-y-[7px] sm:text-[16px]';
  const waluta = '-translate-y-[5px] text-caption sm:-translate-y-[7px]';
  const wiersz = 'flex flex-wrap items-baseline gap-x-1 sm:flex-nowrap sm:gap-x-1.5';
  const drobne = 'mt-1 mb-4 text-caption text-pretty sm:mb-5';

  return (
    <div data-reveal className="relative -mx-2 sm:mx-0 sm:w-full sm:max-w-[1040px] sm:pb-4">
      <div aria-hidden className={`absolute inset-0 hidden sm:grid ${KOLUMNY}`}>
        <div className="col-start-3 rounded-panel bg-blue shadow-phone" />
      </div>

      <div role="table" aria-label={t.tytul} className="relative">
        <div role="rowgroup">
          <div role="row" className={`grid ${KOLUMNY}`}>
            <span role="columnheader" className="sr-only">
              {t.funkcja}
            </span>
            <div role="columnheader" className={`${naglowek} border-line bg-white sm:col-start-2 sm:bg-transparent sm:px-7`}>
              {plany.darmowy}
            </div>
            <div role="columnheader" className={`${naglowek} border-blue bg-blue text-white ${PAKIET_OD_SM}`}>
              {plany.pakiet}
            </div>
          </div>

          <div role="row" className={`grid ${KOLUMNY}`}>
            <span role="rowheader" className="sr-only">
              {t.cena}
            </span>
            <div role="cell" className={`${kwota} border-line bg-white sm:col-start-2 sm:bg-transparent sm:px-7`}>
              <div className={wiersz}>
                {jezyk === 'en' && <span className={`${waluta} text-muted`}>PLN</span>}
                <Licznik wartosc={0} className={liczba} />{' '}
                {jezyk === 'pl' && <span className={`${okres} text-muted`}>zł</span>}
              </div>
              <p className={`${drobne} text-muted`}>{t.zero}</p>
              <Link
                href={appLinks.rejestracja}
                className={`${PRZYCISK} bg-blue text-white hover:bg-blue-dark hover:text-white`}
              >
                {t.konto}
              </Link>
            </div>
            <div role="cell" className={`${kwota} border-blue bg-blue text-white ${PAKIET_OD_SM}`}>
              <div className={wiersz}>
                {jezyk === 'en' && <span className={`${waluta} text-white/90`}>PLN</span>}
                {/* Kwota dolicza się od poprzedniej, patrz `Licznik`. */}
                <Licznik wartosc={cena} className={liczba} />{' '}
                <span className={`${okres} text-white/90`}>
                  {rocznie ? t.okres.rok : t.okres.miesiac}
                </span>
              </div>
              <p className={`${drobne} text-white/90`}>
                {t.kwoty(zWaluta(brutto(cena), jezyk, true), zWaluta(osobno, jezyk)).map((zdanie) => (
                  <Fragment key={zdanie}>
                    <span className="inline-block">{zdanie}</span>{' '}
                  </Fragment>
                ))}
              </p>
              <Link
                href={appLinks.rejestracja}
                className={`${PRZYCISK} bg-white text-blue hover:bg-blue-soft hover:text-blue`}
              >
                {t.wybierz}
              </Link>
            </div>
          </div>
        </div>

        {pelne ? (
          grupy.map((grupa) => (
            <div key={grupa.nazwa} role="rowgroup">
              <div role="row">
                <div
                  role="rowheader"
                  aria-colspan={3}
                  className="pt-6 pb-1 text-caption font-semibold text-muted sm:pt-[34px] sm:pb-2.5"
                >
                  {grupa.nazwa}
                </div>
              </div>
              {grupa.wiersze.map((w, i) => (
                <Wiersz key={w.nazwa} wiersz={w} pierwszy={i === 0} />
              ))}
            </div>
          ))
        ) : (
          <div role="rowgroup">
            {grupy
              .flatMap((g) => g.wiersze)
              .filter((w) => w.glowny)
              .map((w, i) => (
                <Wiersz key={w.nazwa} wiersz={w} pierwszy={i === 0} />
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
