/**
 * Ceny, moduły i limity darmowego planu: jedno źródło.
 *
 * Model od 16.12.2026 (decyzja właściciela z 12.12.2026): BusiKM jest darmowy
 * z limitami, a każdy moduł zdejmuje jeden limit za stałą cenę, bez względu na
 * liczbę busów, kierowców i osób w biurze. Pakiet „Wszystko w jednym” zawiera
 * wszystkie moduły. Nie ma planów, okresu próbnego ani ceny za pojazd.
 *
 * Te same liczby czytają: sekcja Cennik, strona /cennik z kalkulatorem, dane
 * strukturalne (`components/seo/schema.ts`), pomoc i teksty podstron. Rozjazd
 * między ceną na stronie a ceną w wyniku wyszukiwania Google zgłasza jako
 * „niezgodna cena” i odbiera wynik rozszerzony.
 *
 * Wartości muszą zgadzać się z katalogiem w backendzie
 * (`apps/billing/modules.py`, `CATALOGUE`). Pilnuje tego `lib/cennik.test.ts`.
 *
 * Plik bez `'use client'`: wartość wyeksportowana z modułu klienckiego
 * dociera do serwera jako odsyłacz do komponentu, nie jako tablica.
 */

import type { Jezyk, Tlumaczenia } from '@/i18n/jezyki';

/**
 * Stawka VAT w procentach. Jedna stała dla całej strony: zmiana stawki to
 * zmiana tej liczby, a kwoty brutto przeliczą się wszędzie same.
 */
export const VAT_PROCENT = 23;

/** Rok kosztuje tyle co 10 miesięcy, czyli 2 miesiące gratis. */
export const MIESIACE_W_ROKU = 10;

/** Limity darmowego planu. */
export const LIMITY = {
  // Stałe
  pojazdy: 3,
  biuro: 2,
  // Odnawiane 1. dnia miesiąca
  faktury: 10,
  paczki: 1,
  dietyKierowcy: 1,
  tachografPojazdy: 1,
  zleceniaNaZywo: 20,
  raportyWPliku: 3,
  dokumentyAi: 20,
  // Osobna pula, żeby paragony kierowców nie zabrały limitu biuru
  zdjeciaKierowcowAi: 60,
  // Próba, raz na firmę
  kosztyKsef: 10,
  proformy: 3,
  noty: 3,
  przypomnienia: 3,
  pelnaPaczkaMiesiace: 1,
  raportyZaOkres: 3,
} as const;

/** Ostatni dzień, w którym założone konto dostaje pakiet założycielski. */
export const ZALOZYCIELSKI = {
  doDnia: { pl: '31 marca 2027', en: '31 March 2027' } satisfies Tlumaczenia<string>,
  miesiecy: 12,
} as const;

/** Ceny netto za miesiąc. Kolejność jak w panelu i na stronie. */
const CENY_MODULOW = [
  ['faktury', 29],
  ['ksiegowa', 49],
  ['diety', 39],
  ['tachograf', 39],
  ['dyspozytornia', 49],
  ['raporty', 29],
  ['ai', 19],
  ['flota', 49],
  ['zespol', 19],
] as const;

export type ModulId = (typeof CENY_MODULOW)[number][0];

/** „Wszystko w jednym”, netto za miesiąc. */
export const CENA_PAKIETU = 149;

/** Suma cen modułów kupionych osobno. */
export const SUMA_MODULOW: number = CENY_MODULOW.reduce((suma, [, cena]) => suma + cena, 0);

/** Cena netto modułu za miesiąc. */
export function cenaModulu(id: ModulId): number {
  return CENY_MODULOW.find(([m]) => m === id)![1];
}

/** Cena za rok z ceny za miesiąc. */
export function cenaRoczna(miesiecznie: number): number {
  return miesiecznie * MIESIACE_W_ROKU;
}

/**
 * Kwota brutto z kwoty netto, zaokrąglona do grosza.
 *
 * Liczone w groszach na liczbach całkowitych, żeby 149 × 1,23 nie wyszło
 * jako 183,26999… i nie zaokrągliło się w złą stronę.
 */
export function brutto(netto: number): number {
  return Math.round(netto * (100 + VAT_PROCENT)) / 100;
}

/**
 * Kwota do pokazania: po polsku „1 490” albo „183,27”, po angielsku „1,490”
 * albo „183.27”. Tysiące rozdzielone zawsze, także przy czterech cyfrach
 * (polska norma domyślnie zostawia „1490”). Grosze tylko tam, gdzie są.
 */
export function kwota(n: number, jezyk: Jezyk, grosze = false): string {
  return new Intl.NumberFormat(jezyk === 'pl' ? 'pl-PL' : 'en-GB', {
    minimumFractionDigits: grosze ? 2 : 0,
    maximumFractionDigits: grosze ? 2 : 0,
    useGrouping: 'always',
  }).format(n);
}

/** Kwota z walutą: „183,27 zł” albo „PLN 183.27”, z niełamliwą spacją w środku. */
export function zWaluta(n: number, jezyk: Jezyk, grosze = false): string {
  return jezyk === 'pl' ? `${kwota(n, jezyk, grosze)}\u00a0zł` : `PLN\u00a0${kwota(n, jezyk, grosze)}`;
}

/** Linia pod ceną netto: „183,27 zł brutto (z 23% VAT)”. */
export function liniaBrutto(netto: number, jezyk: Jezyk): string {
  const b = zWaluta(brutto(netto), jezyk, true);
  return jezyk === 'pl'
    ? `${b} brutto (z ${VAT_PROCENT}% VAT)`
    : `${b} gross (incl. ${VAT_PROCENT}% VAT)`;
}

/* --- Kalkulator --------------------------------------------------------- */

/** Pytania zadawane polem wyboru. Suwaki obsługują faktury, flotę i zespół. */
export type PytanieKalkulatora = Exclude<ModulId, 'faktury' | 'flota' | 'zespol'>;

export type WyborKalkulatora = {
  busy: number;
  faktury: number;
  biuro: number;
  zaznaczone: readonly PytanieKalkulatora[];
};

export type WynikKalkulatora = {
  /** Moduły potrzebne przy tych liczbach, w kolejności cennika. */
  moduly: ModulId[];
  /** Suma ich cen kupionych osobno. */
  osobno: number;
  /** Do zapłaty miesięcznie netto: tańsze z dwóch, moduły albo pakiet. */
  cena: number;
  pakiet: boolean;
};

/**
 * Ile zapłaci konkretna firma. Gdy moduły osobno kosztują tyle co pakiet albo
 * więcej, liczy się pakiet: za te same pieniądze ma też pozostałe moduły.
 */
export function policzCennik({ busy, faktury, biuro, zaznaczone }: WyborKalkulatora): WynikKalkulatora {
  const potrzebne = new Set<ModulId>(zaznaczone);
  if (faktury > LIMITY.faktury) potrzebne.add('faktury');
  if (busy > LIMITY.pojazdy) potrzebne.add('flota');
  if (biuro > LIMITY.biuro) potrzebne.add('zespol');

  const moduly = CENY_MODULOW.map(([id]) => id).filter((id) => potrzebne.has(id));
  const osobno = moduly.reduce((suma, id) => suma + cenaModulu(id), 0);
  const pakiet = osobno >= CENA_PAKIETU;
  return { moduly, osobno, cena: pakiet ? CENA_PAKIETU : osobno, pakiet };
}

/* --- Teksty ------------------------------------------------------------- */

export type Modul = {
  id: ModulId;
  /** Netto za miesiąc. Rok liczy `cenaRoczna()`, brutto `brutto()`. */
  cena: number;
  nazwa: string;
  /** Jedno zdanie: co daje ponad darmowy plan. */
  opis: string;
};

type TekstModulu = Omit<Modul, 'id' | 'cena'>;

const L = LIMITY;

const TEKSTY_MODULOW: Tlumaczenia<Record<ModulId, TekstModulu>> = {
  pl: {
    faktury: { nazwa: 'Faktury bez limitu', opis: 'Także proformy, noty i koszty z KSeF' },
    ksiegowa: { nazwa: 'Paczka dla księgowej', opis: 'JPK_V7M i pliki do programów księgowych' },
    diety: { nazwa: 'Diety i delegacje', opis: 'Dokumenty dla wszystkich kierowców' },
    tachograf: { nazwa: 'Tachograf i czas pracy', opis: 'Pliki ze wszystkich pojazdów' },
    dyspozytornia: {
      nazwa: 'Dyspozytornia na żywo',
      opis: 'Godzina przyjazdu dla każdego zlecenia',
    },
    raporty: { nazwa: 'Raporty i wynik firmy', opis: 'Dowolny okres i pliki bez limitu' },
    ai: { nazwa: 'Odczyt dokumentów AI', opis: 'Bez limitu, z biura i od kierowców' },
    flota: { nazwa: 'Flota bez limitu', opis: `Więcej niż ${L.pojazdy} pojazdy` },
    zespol: { nazwa: 'Zespół biura', opis: `Więcej niż ${L.biuro} osoby w biurze` },
  },
  en: {
    faktury: { nazwa: 'Unlimited invoices', opis: 'Plus pro formas, debit notes and costs from KSeF' },
    ksiegowa: { nazwa: 'Accountant’s pack', opis: 'JPK_V7M and files for accounting software' },
    diety: { nazwa: 'Per diems and business trips', opis: 'Documents for every driver' },
    tachograf: { nazwa: 'Tachograph and working time', opis: 'Files from every vehicle' },
    dyspozytornia: { nazwa: 'Live dispatch', opis: 'Arrival time for every order' },
    raporty: { nazwa: 'Reports and results', opis: 'Any period and unlimited files' },
    ai: { nazwa: 'AI document reading', opis: 'Unlimited, from the office and drivers' },
    flota: { nazwa: 'Unlimited fleet', opis: `More than ${L.pojazdy} vehicles` },
    zespol: { nazwa: 'Office team', opis: `More than ${L.biuro} people in the office` },
  },
};

function modulyWJezyku(jezyk: Jezyk): readonly Modul[] {
  return CENY_MODULOW.map(([id, cena]) => ({ id, cena, ...TEKSTY_MODULOW[jezyk][id] }));
}

export const moduly: Tlumaczenia<readonly Modul[]> = {
  pl: modulyWJezyku('pl'),
  en: modulyWJezyku('en'),
};

/** Nazwy kolumn porównania, ofert w danych strukturalnych i kalkulatora. */
export const NAZWY_PLANOW: Tlumaczenia<{ darmowy: string; pakiet: string }> = {
  pl: { darmowy: 'Darmowy', pakiet: 'Wszystko w jednym' },
  en: { darmowy: 'Free', pakiet: 'Everything in one' },
};

/** Wartość w kolumnie porównania: „10” i „miesięcznie”, „Bez limitu”. */
export type Wartosc = { ile: string; czego?: string };

export type WierszPorownania = {
  nazwa: string;
  opis?: string;
  darmowy: Wartosc;
  pakiet: Wartosc;
  /** Wiersz stoi też w krótkim porównaniu na stronie głównej. */
  glowny?: boolean;
};

export type GrupaPorownania = { nazwa: string; wiersze: readonly WierszPorownania[] };

const BEZ_LIMITU: Tlumaczenia<Wartosc> = { pl: { ile: 'Bez limitu' }, en: { ile: 'Unlimited' } };

function ile(n: number, czego?: string): Wartosc {
  return { ile: String(n), czego };
}

/**
 * Ile w darmowym planie, ile w pakiecie: KAŻDY limit z `LIMITY` ma tu swój
 * wiersz (pilnuje tego `lib/cennik.test.ts`). Strona główna pokazuje wiersze
 * z `glowny`, `/cennik` całość w grupach.
 */
export const porownanie: Tlumaczenia<readonly GrupaPorownania[]> = {
  pl: [
    {
      nazwa: 'Firma',
      wiersze: [
        { nazwa: 'Pojazdy', darmowy: ile(L.pojazdy), pakiet: BEZ_LIMITU.pl, glowny: true },
        { nazwa: 'Osoby w biurze', darmowy: ile(L.biuro), pakiet: BEZ_LIMITU.pl, glowny: true },
        {
          nazwa: 'Kierowcy z aplikacją',
          opis: 'iPhone i telefony z systemem Android',
          darmowy: BEZ_LIMITU.pl,
          pakiet: BEZ_LIMITU.pl,
          glowny: true,
        },
      ],
    },
    {
      nazwa: 'W trasie',
      wiersze: [
        {
          nazwa: 'Zlecenia i CMR z podpisem',
          darmowy: BEZ_LIMITU.pl,
          pakiet: BEZ_LIMITU.pl,
          glowny: true,
        },
        {
          nazwa: 'Trasy GPS, mapa floty i ewidencja przebiegu',
          darmowy: BEZ_LIMITU.pl,
          pakiet: BEZ_LIMITU.pl,
        },
        {
          nazwa: 'Godzina przyjazdu na żywo',
          darmowy: ile(L.zleceniaNaZywo, 'zleceń miesięcznie'),
          pakiet: { ile: 'Każde', czego: 'zlecenie' },
          glowny: true,
        },
        {
          nazwa: 'Pliki z tachografu',
          darmowy: ile(L.tachografPojazdy, 'pojazd miesięcznie'),
          pakiet: { ile: 'Wszystkie', czego: 'pojazdy' },
        },
      ],
    },
    {
      nazwa: 'Faktury i koszty',
      wiersze: [
        {
          nazwa: 'Faktury z wysyłką do KSeF',
          darmowy: ile(L.faktury, 'miesięcznie'),
          pakiet: BEZ_LIMITU.pl,
          glowny: true,
        },
        {
          nazwa: 'Proformy, noty i przypomnienia o płatności',
          darmowy: { ile: `Po ${L.proformy}`, czego: 'na próbę' },
          pakiet: BEZ_LIMITU.pl,
        },
        {
          nazwa: 'Faktury kosztowe z KSeF',
          darmowy: ile(L.kosztyKsef, 'na próbę'),
          pakiet: BEZ_LIMITU.pl,
        },
        { nazwa: 'Koszty i paragony', darmowy: BEZ_LIMITU.pl, pakiet: BEZ_LIMITU.pl },
        {
          nazwa: 'Zdjęcia od kierowców odczytane przez AI',
          opis: 'np. paragony za paliwo',
          darmowy: ile(L.zdjeciaKierowcowAi, 'miesięcznie'),
          pakiet: BEZ_LIMITU.pl,
          glowny: true,
        },
        {
          nazwa: 'Dokumenty z biura odczytane przez AI',
          opis: 'np. faktury kosztowe i polisy',
          darmowy: ile(L.dokumentyAi, 'miesięcznie'),
          pakiet: BEZ_LIMITU.pl,
        },
      ],
    },
    {
      nazwa: 'Księgowość i raporty',
      wiersze: [
        {
          nazwa: 'Paczka dla księgowej',
          opis: 'Excel i PDF',
          darmowy: ile(L.paczki, 'miesięcznie'),
          pakiet: BEZ_LIMITU.pl,
          glowny: true,
        },
        {
          nazwa: 'JPK_V7M i pliki do programów księgowych',
          darmowy: ile(L.pelnaPaczkaMiesiace, 'miesiąc na próbę'),
          pakiet: BEZ_LIMITU.pl,
        },
        {
          nazwa: 'Dokumenty diet',
          darmowy: ile(L.dietyKierowcy, 'kierowca miesięcznie'),
          pakiet: { ile: 'Wszyscy', czego: 'kierowcy' },
          glowny: true,
        },
        {
          nazwa: 'Raporty w pliku',
          darmowy: ile(L.raportyWPliku, 'miesięcznie'),
          pakiet: BEZ_LIMITU.pl,
        },
        {
          nazwa: 'Raporty za dłuższy okres',
          darmowy: ile(L.raportyZaOkres, 'na próbę'),
          pakiet: BEZ_LIMITU.pl,
        },
      ],
    },
  ],
  en: [
    {
      nazwa: 'Company',
      wiersze: [
        { nazwa: 'Vehicles', darmowy: ile(L.pojazdy), pakiet: BEZ_LIMITU.en, glowny: true },
        { nazwa: 'Office users', darmowy: ile(L.biuro), pakiet: BEZ_LIMITU.en, glowny: true },
        {
          nazwa: 'Drivers with the app',
          opis: 'iPhone and Android phones',
          darmowy: BEZ_LIMITU.en,
          pakiet: BEZ_LIMITU.en,
          glowny: true,
        },
      ],
    },
    {
      nazwa: 'On the road',
      wiersze: [
        {
          nazwa: 'Orders and signed CMRs',
          darmowy: BEZ_LIMITU.en,
          pakiet: BEZ_LIMITU.en,
          glowny: true,
        },
        {
          nazwa: 'GPS routes, fleet map and mileage log',
          darmowy: BEZ_LIMITU.en,
          pakiet: BEZ_LIMITU.en,
        },
        {
          nazwa: 'Live arrival time',
          darmowy: ile(L.zleceniaNaZywo, 'orders a month'),
          pakiet: { ile: 'Every', czego: 'order' },
          glowny: true,
        },
        {
          nazwa: 'Tachograph files',
          darmowy: ile(L.tachografPojazdy, 'vehicle a month'),
          pakiet: { ile: 'Every', czego: 'vehicle' },
        },
      ],
    },
    {
      nazwa: 'Invoices and costs',
      wiersze: [
        {
          nazwa: 'Invoices sent to KSeF',
          darmowy: ile(L.faktury, 'a month'),
          pakiet: BEZ_LIMITU.en,
          glowny: true,
        },
        {
          nazwa: 'Pro formas, debit notes and payment reminders',
          darmowy: { ile: `${L.proformy} each`, czego: 'to try' },
          pakiet: BEZ_LIMITU.en,
        },
        {
          nazwa: 'Cost invoices from KSeF',
          darmowy: ile(L.kosztyKsef, 'to try'),
          pakiet: BEZ_LIMITU.en,
        },
        { nazwa: 'Costs and receipts', darmowy: BEZ_LIMITU.en, pakiet: BEZ_LIMITU.en },
        {
          nazwa: 'Driver photos read by AI',
          opis: 'e.g. fuel receipts',
          darmowy: ile(L.zdjeciaKierowcowAi, 'a month'),
          pakiet: BEZ_LIMITU.en,
          glowny: true,
        },
        {
          nazwa: 'Office documents read by AI',
          opis: 'e.g. cost invoices and insurance policies',
          darmowy: ile(L.dokumentyAi, 'a month'),
          pakiet: BEZ_LIMITU.en,
        },
      ],
    },
    {
      nazwa: 'Accounting and reports',
      wiersze: [
        {
          nazwa: 'Accountant’s pack',
          opis: 'Excel and PDF',
          darmowy: ile(L.paczki, 'a month'),
          pakiet: BEZ_LIMITU.en,
          glowny: true,
        },
        {
          nazwa: 'JPK_V7M and files for accounting software',
          darmowy: ile(L.pelnaPaczkaMiesiace, 'month to try'),
          pakiet: BEZ_LIMITU.en,
        },
        {
          nazwa: 'Per diem documents',
          darmowy: ile(L.dietyKierowcy, 'driver a month'),
          pakiet: { ile: 'Every', czego: 'driver' },
          glowny: true,
        },
        {
          nazwa: 'Report files',
          darmowy: ile(L.raportyWPliku, 'a month'),
          pakiet: BEZ_LIMITU.en,
        },
        {
          nazwa: 'Reports for a longer period',
          darmowy: ile(L.raportyZaOkres, 'to try'),
          pakiet: BEZ_LIMITU.en,
        },
      ],
    },
  ],
};
