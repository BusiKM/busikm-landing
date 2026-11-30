import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';

import { serwis, nieindeksowane, opisSerwisu } from '@/content/seo';
import { pages } from '@/content/pages';
import { KODY, type Jezyk } from '@/i18n/jezyki';
import { jezykZParametrow, type ParametryJezyka } from '@/i18n/serwer';
import { lokalizuj, tylkoPl } from '@/i18n/trasy';

/**
 * Budowanie metadanych stron.
 *
 * Next scala metadane warstwowo, ale **płytko**: gdy podstrona poda własny
 * obiekt `openGraph`, ten z `layout.tsx` przepada w całości – razem z obrazem,
 * nazwą serwisu, językiem i typem. Dlatego każda podstrona dostaje tu pełny
 * `openGraph` i `twitter`, a nie tylko tytuł z opisem.
 */

/**
 * Wymiary obrazu podglądu, odczytane z samego pliku.
 *
 * Czytamy je zamiast wpisywać na sztywno, bo obraz OG powstaje w Figmie
 * i bywa podmieniany – a Facebook i LinkedIn ufają `og:image:width`
 * bardziej niż samemu plikowi, więc rozjazd psuje kadrowanie kafelka.
 *
 * PNG trzyma wymiary w nagłówku IHDR na stałych pozycjach. JPEG wymaga
 * przejścia po segmentach aż do ramki SOF – dlatego dwie ścieżki.
 */
function wymiaryObrazu(plik: string): { width: number; height: number } | null {
  try {
    const b = fs.readFileSync(path.join(process.cwd(), 'public', plik));

    // PNG: sygnatura 8 bajtów, potem długość i „IHDR", więc szerokość
    // leży na bajtach 16–19, a wysokość na 20–23.
    if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
      return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    }

    // JPEG: po 0xFFD8 idą segmenty `FF <znacznik> <długość>`. Wymiary niesie
    // ramka SOF – wszystkie warianty poza 0xC4 (tablice Huffmana), 0xC8
    // (rozszerzenie JPEG) i 0xCC (kodowanie arytmetyczne).
    if (b.length > 4 && b.readUInt16BE(0) === 0xffd8) {
      let i = 2;
      while (i < b.length - 9) {
        if (b[i] !== 0xff) {
          i += 1;
          continue;
        }
        const znacznik = b[i + 1];
        const sof =
          (znacznik >= 0xc0 && znacznik <= 0xcf) &&
          znacznik !== 0xc4 &&
          znacznik !== 0xc8 &&
          znacznik !== 0xcc;
        if (sof) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch {
    /* pusto – obsługa niżej */
  }
  return null;
}

const obrazy = {
  pl: wymiaryObrazu(serwis.ogImage.pl),
  en: wymiaryObrazu(serwis.ogImage.en),
};

for (const j of ['pl', 'en'] as const) {
  if (!obrazy[j]) {
    // Lepiej zatrzymać budowanie niż wypuścić stronę z podglądem, którego nie
    // ma albo którego wymiary są zmyślone – błąd zobaczymy w logu wdrożenia,
    // a nie dopiero w kafelku wklejonym na LinkedInie.
    throw new Error(
      `Nie udało się odczytać wymiarów obrazu podglądu: public${serwis.ogImage[j]}`,
    );
  }
}

/** Obraz podglądu w formie, jakiej oczekuje `Metadata`. */
export function obrazPodgladu(jezyk: Jezyk) {
  return {
    url: serwis.ogImage[jezyk],
    width: obrazy[jezyk]!.width,
    height: obrazy[jezyk]!.height,
    alt: opisSerwisu[jezyk].tytul,
  };
}

/**
 * Adres kanoniczny i wersje językowe strony.
 *
 * Każda wersja wskazuje siebie jako kanoniczną i obie siebie nawzajem przez
 * `hreflang` – tak Google wie, że `/cennik` i `/en/pricing` to ta sama strona
 * w dwóch językach, a nie dwie kopie tej samej treści. `x-default` to polski,
 * bo to wersja podstawowa serwisu.
 */
function adresy(sciezkaPl: string, jezyk: Jezyk): Metadata['alternates'] {
  const pl = sciezkaPl || '/';
  // Strona tylko po polsku nie ma odpowiednika: `hreflang` wskazywałby
  // angielską stronę główną jako tłumaczenie, a to inna treść.
  if (tylkoPl(pl)) return { canonical: pl, languages: { [KODY.pl.lang]: pl, 'x-default': pl } };
  return {
    canonical: lokalizuj(pl, jezyk),
    languages: {
      [KODY.pl.lang]: pl,
      [KODY.en.lang]: lokalizuj(pl, 'en'),
      'x-default': pl,
    },
  };
}

/**
 * Dyrektywy dla robotów.
 *
 * `max-image-preview: large` decyduje o tym, czy Google pokaże przy wyniku
 * duży obrazek, czy miniaturę – bez tego domyślnie dostajemy miniaturę.
 * `max-snippet: -1` zdejmuje limit długości opisu w wyniku.
 */
const roboty = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
} as const;

type Opcje = {
  /** Nadpisuje tytuł zakładki, gdy ten z `pages` nie pasuje. */
  tytul?: string;
  opis?: string;
};

/**
 * Metadane strony, której nie ma w `pages`.
 *
 * Artykuły pomocy żyją w treści, nie w mapie podstron – jest ich kilkanaście
 * i rosną. Powielanie ich opisów w `content/pages.ts` znaczyłoby, że każdy
 * nowy artykuł trzeba dopisać w dwóch miejscach, a zapomnienie o drugim widać
 * dopiero w wyniku wyszukiwania.
 */
export function metadataTresci({
  sciezka,
  tytul,
  opis,
  jezyk,
  obraz,
}: {
  /** Pełna ścieżka polska z wiodącym ukośnikiem, np. `/pomoc/nowe-zlecenie`. */
  sciezka: string;
  tytul: string;
  opis: string;
  jezyk: Jezyk;
  /**
   * Własny obraz podglądu z `public/` (np. okładka kroku serii na Facebooku).
   * Wymiary czytamy z pliku jak przy obrazie serwisu, brak pliku zatrzymuje
   * budowanie.
   */
  obraz?: string;
}): Metadata {
  const pelnyTytul = tytul.includes(serwis.nazwa) ? tytul : `${tytul} | ${serwis.nazwa}`;
  const wIndeksie = !nieindeksowane.includes(sciezka);
  const wlasny = obraz ? wymiaryObrazu(obraz) : null;
  if (obraz && !wlasny) throw new Error(`Nie udało się odczytać wymiarów obrazu podglądu: public${obraz}`);
  const podglad = obraz && wlasny ? { url: obraz, ...wlasny, alt: tytul } : obrazPodgladu(jezyk);

  return {
    title: pelnyTytul,
    description: opis,
    alternates: adresy(sciezka, jezyk),
    robots: wIndeksie ? roboty : { index: false, follow: true },
    openGraph: {
      type: 'article',
      locale: KODY[jezyk].locale,
      siteName: serwis.nazwa,
      url: lokalizuj(sciezka, jezyk),
      title: pelnyTytul,
      description: opis,
      images: [podglad],
    },
    twitter: {
      card: 'summary_large_image',
      title: pelnyTytul,
      description: opis,
      images: [podglad.url],
    },
  };
}

/**
 * Metadane podstrony na podstawie jej ścieżki (bez wiodącego ukośnika).
 *
 * Ta sama funkcja obsługuje strony pełne i szkielety – o tym, czy strona
 * trafia do indeksu, decyduje lista `nieindeksowane` w `content/seo.ts`.
 */
export function pageMetadata(slug: string, jezyk: Jezyk, opcje: Opcje = {}): Metadata {
  const page = pages[jezyk][slug];
  if (!page) throw new Error(`Brak opisu strony: ${slug}`);

  // Tytuł w wyniku wyszukiwania jest rozdzielony od nazwy strony: `seoTitle`
  // mówi językiem zapytań, `title` zostaje krótką nazwą do okruszków i menu.
  // Gdy `seoTitle` nie ma, doklejamy markę – chyba że nazwa już ją niesie
  // („BusiKM dla kierowcy"), bo powtórzenie zjada limit ~60 znaków.
  const nazwa = page.seoTitle ?? page.title;
  const zMarka = nazwa.includes(serwis.nazwa);
  const tytul = opcje.tytul ?? (zMarka ? nazwa : `${nazwa} | ${serwis.nazwa}`);
  const opis = opcje.opis ?? page.description;
  // Podgląd społecznościowy ucina wcześniej niż wyszukiwarka – patrz `opisOg`.
  const opisPodgladu = page.opisOg ?? opis;
  const sciezka = `/${slug}`;
  const wIndeksie = !nieindeksowane.includes(sciezka);

  return {
    title: tytul,
    description: opis,
    alternates: adresy(sciezka, jezyk),
    robots: wIndeksie ? roboty : { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: KODY[jezyk].locale,
      alternateLocale: KODY[jezyk === 'pl' ? 'en' : 'pl'].locale,
      siteName: serwis.nazwa,
      url: lokalizuj(sciezka, jezyk),
      title: tytul,
      description: opisPodgladu,
      images: [obrazPodgladu(jezyk)],
    },
    twitter: {
      card: 'summary_large_image',
      title: tytul,
      description: opisPodgladu,
      images: [serwis.ogImage[jezyk]],
    },
  };
}

/**
 * `generateMetadata` dla podstrony z `pages` – jedna linijka w pliku strony:
 *
 *     export const generateMetadata = metadataPodstrony('cennik');
 */
export function metadataPodstrony(slug: string, opcje: Opcje = {}) {
  return async ({ params }: ParametryJezyka): Promise<Metadata> =>
    pageMetadata(slug, await jezykZParametrow(params), opcje);
}

/** Metadane strony głównej – tytuł bez przyrostka, bo sam niesie markę. */
export function metadataStronyGlownej(jezyk: Jezyk): Metadata {
  const { tytul, opis, opisOg } = opisSerwisu[jezyk];
  return {
    metadataBase: new URL(serwis.url),
    title: {
      default: tytul,
      /** Podstrony podają pełny tytuł same, więc szablon zostawia go w spokoju. */
      template: '%s',
    },
    description: opis,
    applicationName: serwis.nazwa,
    generator: undefined,
    referrer: 'origin-when-cross-origin',
    creator: serwis.nazwa,
    publisher: serwis.nazwa,
    category: 'business',
    alternates: adresy('', jezyk),
    robots: roboty,
    formatDetection: { telephone: false, address: false, email: false },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      locale: KODY[jezyk].locale,
      alternateLocale: KODY[jezyk === 'pl' ? 'en' : 'pl'].locale,
      siteName: serwis.nazwa,
      url: lokalizuj('/', jezyk),
      title: tytul,
      description: opisOg,
      images: [obrazPodgladu(jezyk)],
    },
    twitter: {
      card: 'summary_large_image',
      title: tytul,
      description: opisOg,
      images: [serwis.ogImage[jezyk]],
    },
    /**
     * Kod z Google Search Console. Trzymany w zmiennej środowiskowej, bo
     * dochodzi dopiero przy pierwszej weryfikacji domeny – bez niego
     * Next po prostu nie wypisze znacznika.
     */
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      ],
      apple: '/apple-touch-icon.png',
      other: [{ rel: 'mask-icon', url: '/mask-icon.svg', color: '#0B5FFF' }],
    },
  };
}
