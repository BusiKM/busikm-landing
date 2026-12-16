import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FinalCta } from '@/components/sections/FinalCta';
import { Cennik } from '@/components/sections/Cennik';
import { Akordeon } from '@/components/ui/Akordeon';
import { metadataPodstrony } from '@/lib/metadata';
import { jezykZParametrow, type ParametryJezyka } from '@/i18n/serwer';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { Kalkulator } from '@/components/pages/cennik/Kalkulator';
import { VAT_PROCENT } from '@/content/cennik';

export const generateMetadata = metadataPodstrony('cennik');

type Pytania = readonly (readonly [string, string])[];

const TEKSTY: Tlumaczenia<{ naglowekPytan: string; pytania: Pytania }> = {
  pl: {
    naglowekPytan: 'Pytania o płatności',
    pytania: [
      [
        'Czy darmowy plan kiedyś się kończy?',
        'Nie. Możesz na nim zostać na stałe. Limity miesięczne odnawiają się 1. dnia miesiąca, a Twoje dane zostają.',
      ],
      [
        'Czy do założenia konta potrzebna jest karta?',
        'Nie. Kartę podajesz dopiero wtedy, gdy kupujesz moduł.',
      ],
      [
        'Co się stanie, gdy przekroczę limit?',
        'Pokażemy, kiedy limit się odnowi i który moduł go znosi. Praca zostaje zapisana, np. jedenasta faktura jako szkic. Nic nie znika i nic nie kupuje się samo.',
      ],
      [
        'Czy mogę płacić rocznie?',
        'Tak, rok kosztuje tyle co 10 miesięcy. Na płatność roczną przejdziesz w każdej chwili. Z rocznej na miesięczną wrócisz po opłaconym roku.',
      ],
      [
        'Jak wyłączam moduł?',
        'Sam, w Ustawienia → Moduły. Działa do końca opłaconego okresu, potem wracają darmowe limity. Wszystko, co powstało, dalej otworzysz i pobierzesz.',
      ],
      [
        'Jak dostanę fakturę?',
        `Automatycznie, na maila, po każdej opłacie. Ceny na stronie są netto, na fakturze doliczamy ${VAT_PROCENT}% VAT.`,
      ],
    ],
  },
  en: {
    naglowekPytan: 'Questions about payment',
    pytania: [
      [
        'Does the Free plan ever end?',
        'No. You can stay on it for good. Monthly limits renew on the 1st of the month, and your data stays.',
      ],
      [
        'Do I need a card to create an account?',
        'No. You add a card only when you buy a module.',
      ],
      [
        'What happens when I go over a limit?',
        'We show you when the limit renews and which module removes it. Your work is saved, for example the eleventh invoice as a draft. Nothing disappears and nothing is bought by itself.',
      ],
      [
        'Can I pay yearly?',
        'Yes, a year costs the same as 10 months. You can switch to yearly payment at any time. You can go back to monthly once the paid year is over.',
      ],
      [
        'How do I turn a module off?',
        'Yourself, in Settings → Modules. It works until the end of the period you’ve paid for, then the free limits return. You can still open and download everything you made.',
      ],
      [
        'How do I get an invoice?',
        `Automatically, by email, after every payment. Prices on this page are net, and the invoice adds ${VAT_PROCENT}% VAT.`,
      ],
    ],
  },
};

/**
 * Cennik. Treść: docs/landing/05, rozdział C3.
 *
 * Kolejność odpowiada pytaniom czytelnika: co mam za darmo, co mogę dokupić,
 * ile to będzie u mnie, jak się płaci.
 */
export default async function Page({ params }: ParametryJezyka) {
  const t = TEKSTY[await jezykZParametrow(params)];
  return (
    <>
      <Header />
      <main>
        <Cennik pelny />
        <Kalkulator />
        <Akordeon heading={t.naglowekPytan} items={t.pytania} tone="mist" />
      </main>
      <FinalCta />
      <Footer />
    </>
  );
}
