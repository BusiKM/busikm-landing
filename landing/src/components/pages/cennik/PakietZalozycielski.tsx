'use client';

import Link from '@/i18n/Link';
import { ZALOZYCIELSKI } from '@/content/cennik';
import { appLinks } from '@/content/navigation';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { useJezyk } from '@/i18n/klient';

const { doDnia, miesiecy } = ZALOZYCIELSKI;

const TEKSTY: Tlumaczenia<{ tytul: string; tresc: string; przycisk: string }> = {
  pl: {
    tytul: 'Pakiet założycielski',
    tresc: `Załóż konto do ${doDnia.pl}, a przez ${miesiecy} miesięcy od pierwszego zakupu zapłacisz połowę ceny za moduły i pakiet.`,
    przycisk: 'Załóż konto',
  },
  en: {
    tytul: 'Founder offer',
    tresc: `Create your account by ${doDnia.en} and pay half price for modules and the bundle for ${miesiecy} months from your first purchase.`,
    przycisk: 'Create account',
  },
};

/** Zniżka dla pierwszych firm. Po terminie usunąć razem z wpisem w `cennik.ts`. */
export function PakietZalozycielski() {
  const t = TEKSTY[useJezyk()];
  return (
    <div
      data-reveal
      className="flex w-full flex-col gap-5 rounded-card border border-blue-soft-line bg-blue-soft p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:rounded-panel lg:p-9"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[19px] font-semibold lg:text-[22px]">{t.tytul}</h2>
        <p className="max-w-[640px] text-[16px] leading-relaxed text-pretty lg:text-body">
          {t.tresc}
        </p>
      </div>
      <Link
        href={appLinks.rejestracja}
        className="flex h-12 flex-none items-center justify-center rounded-btn bg-blue px-6 text-[16px] font-semibold text-white transition-colors hover:bg-blue-dark hover:text-white lg:h-13"
      >
        {t.przycisk}
      </Link>
    </div>
  );
}
