import type { Tlumaczenia } from '@/i18n/jezyki';

/**
 * Prace serwisowe: przełącznik na czas, gdy logowanie i rejestracja nie działają.
 * Ostatnio w grudniu 2026, przy przenosinach na nowe serwery.
 *
 * Gdy `praceSerwisowe` jest `true`:
 * - „Zaloguj się”, „Załóż konto” w całym serwisie prowadzą na
 *   `/zaloguj` (po angielsku `/sign-in`), gdzie stoi komunikat o pracach,
 * - demo i dokumenty prawne usługi działają bez przerwy pod app.busikm.pl,
 *   więc ich odnośniki nie zależą od tej flagi.
 *
 * Na koniec prac ustaw `false` i wydaj landing.
 */
export const praceSerwisowe: boolean = false;

export const tekstyPracSerwisowych: Tlumaczenia<{
  plakietka: string;
  naglowek: string;
  lead: string;
  demoTytul: string;
  demoOpis: string;
  demoPrzycisk: string;
  pytanie: string;
  napisz: string;
}> = {
  pl: {
    plakietka: 'Prace serwisowe',
    naglowek: 'Przenosimy BusiKM na nowe serwery',
    lead: 'Logowanie, zakładanie kont i aplikacja BusiKM Kierowca są chwilowo niedostępne. Wrócą wkrótce, a o terminie napiszemy na tej stronie.',
    demoTytul: 'Demo działa bez przerwy',
    demoOpis:
      'Obejrzyj BusiKM na przykładowej firmie: zlecenia, kierowców, koszty i faktury. Bez zakładania konta.',
    demoPrzycisk: 'Zobacz demo',
    pytanie: 'Masz pytanie?',
    napisz: 'Napisz do nas',
  },
  en: {
    plakietka: 'Maintenance',
    naglowek: 'We’re moving BusiKM to new servers',
    lead: 'Sign-in, new accounts and the BusiKM Kierowca app are temporarily unavailable. They’ll be back soon, and we’ll post the date on this page.',
    demoTytul: 'The demo is still running',
    demoOpis:
      'Explore BusiKM on a sample company: orders, drivers, costs and invoices. No account needed.',
    demoPrzycisk: 'See the demo',
    pytanie: 'Got a question?',
    napisz: 'Get in touch',
  },
};
