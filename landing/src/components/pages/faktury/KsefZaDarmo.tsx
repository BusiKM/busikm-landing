import { Section } from '@/components/ui/Section';
import Link from '@/i18n/Link';
import { LIMITY, cenaModulu, zWaluta } from '@/content/cennik';
import type { Jezyk, Tlumaczenia } from '@/i18n/jezyki';
import { biezacyJezyk } from '@/i18n/serwer';

const TEKSTY: Tlumaczenia<{
  tytul: string;
  lead: string;
  wiersze: readonly (readonly [string, string])[];
  cennik: string;
}> = {
  pl: {
    tytul: `KSeF za darmo do ${LIMITY.faktury} faktur miesięcznie`,
    lead: 'Od 1 stycznia 2027 w KSeF wystawiają też najmniejsze firmy. W BusiKM faktura powstaje ze zlecenia i idzie do KSeF jednym przyciskiem.',
    wiersze: [
      [`Do ${LIMITY.faktury} faktur miesięcznie`, zWaluta(0, 'pl')],
      [
        'Więcej faktur, proformy, noty i przypomnienia',
        `${zWaluta(cenaModulu('faktury'), 'pl')} netto miesięcznie`,
      ],
      ['Korekty', 'nie liczą się do limitu'],
    ],
    cennik: 'Zobacz cennik',
  },
  en: {
    tytul: `KSeF free for up to ${LIMITY.faktury} invoices a month`,
    lead: 'From 1 January 2027 even the smallest Polish companies issue invoices in KSeF. In BusiKM the invoice is built from the order and goes to KSeF in one click.',
    wiersze: [
      [`Up to ${LIMITY.faktury} invoices a month`, zWaluta(0, 'en')],
      [
        'More invoices, pro formas, debit notes and reminders',
        `${zWaluta(cenaModulu('faktury'), 'en')} net a month`,
      ],
      ['Corrections', 'don’t count towards the limit'],
    ],
    cennik: 'See pricing',
  },
};

function Wiersze({ jezyk }: { jezyk: Jezyk }) {
  return (
    <dl className="flex flex-col border-t border-line">
      {TEKSTY[jezyk].wiersze.map(([co, ile]) => (
        <div
          key={co}
          className="flex items-baseline justify-between gap-6 border-b border-line py-4 lg:py-5"
        >
          <dt className="text-[16px] text-pretty lg:text-body">{co}</dt>
          <dd className="max-w-[45%] text-right text-[16px] font-semibold text-balance lg:text-body">
            {ile}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Sekcja na stronie „Zlecenia i faktury”. */
export function KsefZaDarmo() {
  const jezyk = biezacyJezyk();
  const t = TEKSTY[jezyk];
  return (
    <Section tone="paper">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="flex flex-col gap-4 lg:gap-6">
          <h2 data-reveal className="text-h2-m font-semibold text-balance lg:text-h2">
            {t.tytul}
          </h2>
          <p data-reveal className="text-[16px] leading-relaxed text-muted lg:text-body">
            {t.lead}
          </p>
          <Link data-reveal href="/cennik" className="text-[16px] font-semibold lg:text-body">
            {t.cennik}
          </Link>
        </div>
        <div data-reveal>
          <Wiersze jezyk={jezyk} />
        </div>
      </div>
    </Section>
  );
}

/** Ten sam blok w wąskiej kolumnie strony z materiałem (`/ksef`). */
export function KsefZaDarmoRamka() {
  const jezyk = biezacyJezyk();
  const t = TEKSTY[jezyk];
  return (
    <section className="mt-10 lg:mt-14">
      <h2 className="text-[22px] leading-tight font-bold tracking-[-0.015em] text-balance lg:text-[28px]">
        {t.tytul}
      </h2>
      <p className="mt-2.5 mb-5 text-[16px] leading-relaxed text-pretty text-muted">{t.lead}</p>
      <Wiersze jezyk={jezyk} />
    </section>
  );
}
