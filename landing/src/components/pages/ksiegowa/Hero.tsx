import Link from '@/i18n/Link';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Section';
import { MockupSlot } from '@/components/ui/MockupSlot';
import { CentrumEksportow } from '@/components/mockups/ksiegowa/CentrumEksportow';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { biezacyJezyk } from '@/i18n/serwer';

const TEKSTY: Tlumaczenia<{
  eyebrow: string;
  tytul: [string, string];
  lead: string;
  /** Co jest za darmo, a co w module - pod leadem, w pierwszym ekranie. */
  plan: string;
  cennik: string;
  label: string;
  note: string;
}> = {
  pl: {
    eyebrow: 'Dane dla księgowej firmy transportowej',
    tytul: ['Komplet dokumentów.', 'Jednym przyciskiem.'],
    lead: 'Wybiera miesiąc, klika „Pobierz paczkę dla biura” i ma rejestry, dekrety i JPK_V7M w jednym pliku.',
    plan: 'W darmowym planie jest jedna paczka miesięcznie z rejestrami w Excelu i PDF. Dekrety do programu FK, JPK_V7M i paczki bez limitu są w module Paczka dla księgowej, a pełną paczkę sprawdzisz za darmo za jeden miesiąc.',
    cennik: 'Cennik →',
    label: 'Rozliczenia → Eksporty (desktop)',
    note: 'Rozliczenia, zakładka Eksporty: dekrety do FK z wyborem programu (Comarch Optima, Insert GT, Symfonia), rejestry VAT, lista płac i diety, delegacje kierowców, ewidencje przebiegu, zwrot VAT z UE i JPK_FA, u góry przycisk „Pobierz paczkę dla biura”.',
  },
  en: {
    eyebrow: 'Data for a transport company’s accountant',
    tytul: ['Every document.', 'One button.'],
    lead: 'Your accountant picks a month, clicks “Download the package for the office” and has the registers, journal entries and JPK_V7M in one file.',
    plan: 'The Free plan has one pack a month with the registers in Excel and PDF. Journal entries for accounting software, JPK_V7M and unlimited packs are in the Accountant’s pack module, and you can try the full pack free for one month.',
    cennik: 'Pricing →',
    label: 'Settlements → Exports (desktop)',
    note: 'Settlements, Exports tab: ledger entries with a choice of software (Comarch Optima, Insert GT, Symfonia), VAT registers, payroll and allowances, drivers’ business trips, mileage logs, EU VAT refund and JPK_FA, with a “Download the package for the office” button at the top.',
  },
};

/** Nagłówek strony – ciemny, ze stosem arkuszy. */
export function Hero() {
  const t = TEKSTY[biezacyJezyk()];
  return (
    <section className="relative overflow-hidden bg-ink px-6 pt-24 text-paper lg:px-12 lg:pt-40">
      <Container className="relative flex flex-col gap-6 lg:items-center lg:gap-8 lg:text-center">
        <Eyebrow as="h1" dark>{t.eyebrow}</Eyebrow>
        <p
          data-reveal
          className="max-w-[980px] text-display-m font-bold text-balance lg:text-display"
        >
          {t.tytul[0]} <br className="hidden lg:inline" />
          {t.tytul[1]}
        </p>
        <p
          data-reveal
          className="max-w-[640px] text-lead-m text-pretty text-ink-muted lg:text-lead"
        >
          {t.lead}
        </p>
        <p
          data-reveal
          className="max-w-[640px] rounded-card border border-line-dark bg-surface px-5 py-4 text-[14px] leading-relaxed text-pretty text-ink-muted lg:px-6 lg:text-[15px]"
        >
          {t.plan}{' '}
          <Link href="/cennik" className="font-semibold text-blue-light hover:text-paper">
            {t.cennik}
          </Link>
        </p>
      </Container>

      <Container className="relative mt-16 pb-24 lg:mt-24 lg:pb-40">
        <div data-reveal>
          <MockupSlot
            file="mockup-ksiegowa-eksport-desktop.png"
            label={t.label}
            note={t.note}
            ratio="4:3"
            dark
            noteClassName="mx-auto max-w-[600px]"
          >
            <CentrumEksportow />
          </MockupSlot>
        </div>
      </Container>
    </section>
  );
}
