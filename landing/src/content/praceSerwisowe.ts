import type { Tlumaczenia } from '@/i18n/jezyki';

/**
 * Prace serwisowe: przenosimy BusiKM z DigitalOcean na nowe serwery.
 *
 * Gdy `praceSerwisowe` jest `true`:
 * - „Zaloguj się”, „Załóż konto” i „Wypróbuj” w całym serwisie prowadzą na
 *   `/zaloguj` (po angielsku `/sign-in`), gdzie stoi komunikat o pracach,
 * - przyciski demo prowadzą do demo w aplikacji (`DEMO_ZASTEPCZE`), które
 *   działa bez przerwy,
 * - dokumenty prawne usługi (regulamin, polityki, podprocesorzy) prowadzą do
 *   aplikacji pod app.busikm.pl, która działa już na nowych serwerach.
 *
 * Po przeniesieniu panelu pod app.busikm.pl ustaw `false` i wydaj landing.
 */
export const praceSerwisowe: boolean = true;

/** Aplikacja, która działa w czasie prac (od 12.12.2026 na Railway i Vercelu). */
export const ADRES_ZASTEPCZY = 'https://app.busikm.pl';

export const DEMO_ZASTEPCZE = `${ADRES_ZASTEPCZY}/demo/`;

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
