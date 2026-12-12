import { redirect } from 'next/navigation';
import { Wrench } from 'lucide-react';

import Link from '@/i18n/Link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { appLinks } from '@/content/navigation';
import { praceSerwisowe, tekstyPracSerwisowych } from '@/content/praceSerwisowe';
import { metadataPodstrony } from '@/lib/metadata';
import { jezykZParametrow, type ParametryJezyka } from '@/i18n/serwer';

export const generateMetadata = metadataPodstrony('zaloguj');

/**
 * `/zaloguj` (po angielsku `/sign-in`) prowadziło na listę wczesnego dostępu.
 * Rejestracja jest już otwarta w panelu (BKM-1858), więc adres tylko
 * przekierowuje do logowania, a stamtąd jest przejście do zakładania konta.
 * Zostaje, żeby stare odnośniki, zakładki i wyniki wyszukiwania działały.
 * Zapisy z listy (`zapisy-konto`) czekają w Firestore na obiecaną wiadomość
 * w dniu otwarcia: docs/landing/12-listy-wczesnego-dostepu.md.
 *
 * W czasie prac serwisowych (`praceSerwisowe`) tu prowadzą wszystkie
 * „Zaloguj się” i „Załóż konto”, a strona mówi, co się dzieje, i kieruje
 * do demo, które działa bez przerwy.
 */
export default async function Page({ params }: ParametryJezyka) {
  if (!praceSerwisowe) redirect(appLinks.login);

  const jezyk = await jezykZParametrow(params);
  const t = tekstyPracSerwisowych[jezyk];
  return (
    <>
      <Header />
      <main className="bg-paper px-6 pt-16 pb-20 lg:px-12 lg:pt-28 lg:pb-32">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-6 text-center lg:gap-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber/15 px-3.5 py-1.5 text-[13px] font-medium text-amber-ink">
            <Wrench aria-hidden className="size-4" />
            {t.plakietka}
          </span>

          <h1 className="text-display-m font-bold text-balance lg:text-[52px] lg:leading-[1.08] lg:tracking-[-0.03em]">
            {t.naglowek}
          </h1>

          <p className="text-[17px] leading-relaxed text-pretty text-muted lg:text-[19px]">
            {t.lead}
          </p>

          <div className="flex w-full flex-col gap-2 rounded-card border border-line bg-white px-6 py-6 text-left lg:px-7">
            <h2 className="text-[17px] font-semibold lg:text-[19px]">{t.demoTytul}</h2>
            <p className="text-[15px] leading-relaxed text-muted lg:text-[16px]">{t.demoOpis}</p>
            <Button href={appLinks.demo} fullWidth className="mt-3 lg:w-auto lg:self-start">
              {t.demoPrzycisk}
            </Button>
          </div>

          <p className="text-[14px] text-muted">
            {t.pytanie}{' '}
            <Link href="/kontakt" className="font-medium text-blue">
              {t.napisz}
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
