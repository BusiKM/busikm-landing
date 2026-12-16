import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { MockupSlot } from '@/components/ui/MockupSlot';
import { Makieta } from '@/components/ui/Makieta';
import { PulpitMockup } from '@/components/mockups/PulpitMockup';
import { LIMITY } from '@/content/cennik';
import { appLinks } from '@/content/navigation';
import { OdznakiSklepow } from '@/components/ui/OdznakiSklepow';
import { IkonyStartu } from '@/components/sections/IkonyStartu';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { biezacyJezyk } from '@/i18n/serwer';

const TEKSTY: Tlumaczenia<{
  dlaKogo: string;
  tytul1: string;
  tytul2: string;
  lead: string;
  leadDalej: string;
  konto: string;
  demo: string;
  nota: string;
  kierowca: string;
  label: string;
  opis: string;
  telefon: string;
  powieksz: string;
  zamknij: string;
}> = {
  pl: {
    dlaKogo: 'Busy 2,5-3,5 t, transport krajowy i międzynarodowy',
    tytul1: 'Kierowca jedzie.',
    tytul2: 'Reszta dzieje się sama.',
    lead: 'Zlecenia, trasy, koszty, faktury i komplet dla księgowej w jednym miejscu.',
    leadDalej: 'Kierowca ma telefon w kieszeni, Ty masz robotę zrobioną.',
    konto: 'Załóż konto',
    demo: 'Zobacz demo',
    nota: `Do ${LIMITY.pojazdy} busów za darmo, bez limitu czasu i bez karty.`,
    kierowca: 'Jesteś kierowcą? Pobierz aplikację BusiKM Kierowca.',
    label: 'Ekran właściciela (desktop 1440)',
    opis: 'Pulpit po zalogowaniu: po lewej „Do zrobienia” z tym, co czeka na Twoją decyzję, po prawej „Dziś” - kursy w trasie, załadunki, dostawy i kto jest teraz w drodze.',
    telefon:
      'Aplikacja kierowcy: ekran „Dziś” z kursem Kraków → Antwerpen i przyciskami Nawiguj, Zadzwoń, Czat.',
    powieksz: 'Powiększ',
    zamknij: 'Zamknij',
  },
  en: {
    dlaKogo: 'Vans 2.5-3.5 t, domestic and international transport',
    tytul1: 'The driver drives.',
    tytul2: 'Everything else just happens.',
    lead: 'Orders, routes, costs, invoices and everything your accountant needs in one place.',
    leadDalej: 'Your driver keeps a phone in their pocket. You get the work done.',
    konto: 'Create account',
    demo: 'See the demo',
    nota: `Free for up to ${LIMITY.pojazdy} vans, with no time limit and no card.`,
    kierowca: 'Are you a driver? Get the BusiKM Kierowca app.',
    label: 'Owner’s screen (desktop 1440)',
    opis: 'Dashboard after signing in: “To do” on the left with what’s waiting for your decision, “Today” on the right - runs on the road, loadings, deliveries and who is driving right now.',
    telefon:
      'Driver app: the “Today” screen with the Kraków → Antwerp run and Navigate, Call and Chat buttons.',
    powieksz: 'Enlarge',
    zamknij: 'Close',
  },
};

/**
 * 6.1 - hero marki na tle premiery aplikacji: niebieska scena z rozsypanymi
 * ikonami BusiKM Kierowca (`IkonyStartu`), biała pierwsza linia, jasnoniebieska
 * druga. Główne przyciski są dla właściciela firmy, odznaki sklepów pod nimi dla
 * kierowcy, który wszedł na stronę z telefonu. Pulpit wychodzi z banera na
 * jasną stronę. Opis: docs/landing/04-homepage.md.
 */
export function Hero() {
  const t = TEKSTY[biezacyJezyk()];

  const tresc = (
    <>
      <p data-reveal className="hidden text-[16px] font-medium text-white/80 lg:block">
        {t.dlaKogo}
      </p>

      <h1
        data-reveal
        className="max-w-[980px] text-display-m font-bold text-balance text-white lg:text-display"
      >
        {t.tytul1} <span className="block text-blue-mist">{t.tytul2}</span>
      </h1>

      <p data-reveal className="max-w-[700px] text-lead-m text-pretty text-white/85 lg:text-lead">
        {/* Na telefonie tylko pierwsze zdanie: odznaki sklepów mają być widać od razu. */}
        {t.lead} <span className="hidden lg:inline">{t.leadDalej}</span>
      </p>

      <div data-reveal className="flex flex-col gap-3 lg:mt-2 lg:items-center lg:gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            href={appLinks.rejestracja}
            className="!bg-white !text-blue hover:!bg-blue-soft lg:w-auto"
          >
            {t.konto}
          </Button>
          <Button
            href={appLinks.demo}
            className="!border !border-white/45 !bg-transparent !text-white hover:!bg-white/10 lg:w-auto"
          >
            {t.demo}
          </Button>
        </div>
        <p className="text-[14px] text-white/80 lg:text-center">{t.nota}</p>
      </div>

      <div data-reveal className="flex flex-col items-center gap-3">
        <p className="text-center text-[14px] font-medium text-balance text-white lg:text-[15px]">
          {t.kierowca}
        </p>
        <OdznakiSklepow miejsce="hero" rozmiar="sekcja" priorytet />
      </div>
    </>
  );

  // Przyciemnione boki jak na banerze. Tylko w poziomie, żeby tło banera
  // i pasmo za laptopem łączyły się bez szwu.
  const winieta =
    'bg-[linear-gradient(90deg,rgba(4,22,90,.38),transparent_28%,transparent_72%,rgba(4,22,90,.38))]';

  return (
    <section id="hero" className="relative overflow-hidden bg-paper">
      <div className="relative bg-blue px-6 pt-32 lg:px-12 lg:pt-44">
        <div aria-hidden className={`absolute inset-0 ${winieta}`} />
        {/* Jaśniejszy środek u góry, jak scena pod reflektorem. */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_45%_60%_at_50%_18%,rgba(185,206,255,0.35),transparent_70%)]"
        />
        <div aria-hidden className="absolute inset-x-0 top-12 bottom-0 lg:top-16">
          <IkonyStartu />
        </div>
        <Container className="relative flex flex-col gap-6 lg:items-center lg:gap-8 lg:text-center">
          {tresc}
        </Container>
        <div className="h-16 lg:h-24" />
      </div>

      {/* Niebieski schodzi za górną połowę laptopa: wysokość to połowa
          pudła bez dolnego odstępu (pb-24, na desktopie pb-40). */}
      <div className="relative -mt-px px-6 lg:px-12">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[calc((100%-6rem)/2)] bg-blue lg:h-[calc((100%-10rem)/2)]"
        >
          <div className={`absolute inset-0 ${winieta}`} />
        </div>
        <Container className="relative pb-24 lg:pb-40">
          <div
            aria-hidden
            className="absolute right-[10%] bottom-35 left-[10%] h-30 rounded-[50%] bg-blue opacity-30 blur-[70px] lg:bottom-50 lg:h-50 lg:opacity-28 lg:blur-[120px]"
          />
          <div data-reveal className="relative">
            <MockupSlot
              file="mockup-hero-pulpit-desktop.png"
              label={t.label}
              note={t.opis}
              ratio="16:10"
              noteClassName="mx-auto max-w-[600px]"
            >
              <PulpitMockup />
            </MockupSlot>
            {/*
              Telefon kierowcy oparty o prawy dolny róg laptopa: biuro i kierowca
              na jednym obrazku, zanim czytelnik przewinie dalej. Pozycja liczona
              od pudła 16:10 – ekran laptopa kończy się na 88% szerokości
              i 80% wysokości, więc telefon zachodzi na róg ekranu, nie zasłania
              listy „Do zrobienia”.
            */}
            <div
              className="absolute right-[-2%] bottom-[-2%] w-[30%] max-w-[320px] drop-shadow-[0_24px_40px_rgba(10,10,11,0.35)] lg:right-[-1%] lg:bottom-[0%] lg:w-[26%]"
              style={{ aspectRatio: '1226 / 2064' }}
            >
              <Makieta
                src="/mockups/mockup-hero-telefon-phone.png"
                alt={t.telefon}
                sizes="(max-width: 1024px) 30vw, 320px"
                unoptimized={false}
                imgClassName="object-contain"
                etykietaPowieksz={t.powieksz}
                etykietaZamknij={t.zamknij}
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
