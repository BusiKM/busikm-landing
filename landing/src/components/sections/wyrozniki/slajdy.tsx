'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  Camera,
  Check,
  ChevronsLeftRight,
  Clock,
  FileArchive,
  Loader2,
  Navigation,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useBezRuchu } from '@/lib/useBezRuchu';
import type { PropsSlajdu, Slajd } from './Galeria';

/**
 * Slajdy galerii „Co wyróżnia BusiKM.”. Co drugi jest zdjęciem z trasy,
 * pozostałe da się dotknąć: suwak motywu, wykres zysku, zdjęcie paragonu,
 * wysyłka do KSeF.
 *
 * Zrzuty ekranów i liczby pochodzą z prawdziwej aplikacji na danych demo
 * (busikm-video, `public/captures/landing-wow` i `dyspozytornia*`). Zdjęcia:
 * Unsplash (licencja Unsplash, bez Unsplash+), źródła w `public/galeria/ZRODLA.md`.
 */

const CZAS_ZDJECIA = 6000;
const CZAS_INTERAKCJI = 9000;

/* --- Wspólne -------------------------------------------------------------- */

/** Nagłówek karty jak u Apple: pierwsza myśl jasna, dopowiedzenie przygaszone. */
function Naglowek({ mocno, reszta, jasny = false }: { mocno: string; reszta: string; jasny?: boolean }) {
  return (
    <p className="relative z-10 max-w-[700px] p-7 text-[21px] leading-[1.22] font-semibold tracking-[-0.015em] text-balance lg:p-12 lg:text-[30px]">
      <span className={jasny ? 'text-ink' : 'text-white'}>{mocno}</span>{' '}
      <span className={jasny ? 'text-ink/55' : 'text-white/72'}>{reszta}</span>
    </p>
  );
}

/** Element wjeżdża od dołu, gdy slajd jest aktywny; `opoznienie` w ms. */
function Wjazd({
  aktywny,
  opoznienie = 0,
  className = '',
  children,
}: {
  aktywny: boolean;
  opoznienie?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        aktywny ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      } ${className}`}
      style={{ transitionDelay: aktywny ? `${opoznienie}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}

function Szklo({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-[20px] border border-white/15 bg-black/35 text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

function Telefon({ src, alt, className = '', children }: { src: string; alt: string; className?: string; children?: ReactNode }) {
  return (
    <div
      className={`relative aspect-[603/1311] overflow-hidden rounded-[34px] border-[5px] border-[#1c1c1f] bg-[#1c1c1f] shadow-[0_30px_80px_rgba(0,0,0,0.45)] ${className}`}
    >
      <Image src={src} alt={alt} fill sizes="300px" className="rounded-[29px] object-cover" />
      {children}
    </div>
  );
}

/** Zdjęcie na całą kartę, z wolnym najazdem, gdy slajd jest aktywny. */
function Zdjecie({ src, pozycja, aktywny }: { src: string | StaticImageData; pozycja: string; aktywny: boolean }) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 1040px, 100vw"
        className={`object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${
          aktywny ? 'scale-[1.07] motion-reduce:scale-100' : 'scale-100'
        }`}
        style={{ objectPosition: pozycja }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/30" />
    </>
  );
}

/** Sekwencja kroków odpalana raz, gdy slajd staje się aktywny. */
function useKroki(aktywny: boolean, czasy: number[]) {
  const [krok, setKrok] = useState(0);
  const [poprzedni, setPoprzedni] = useState(aktywny);
  // Slajd zjechał z toru: następnym razem pokaz zaczyna od początku.
  if (poprzedni !== aktywny) {
    setPoprzedni(aktywny);
    if (!aktywny) setKrok(0);
  }
  const czasyRef = useRef(czasy);
  useEffect(() => {
    if (!aktywny) return;
    const zegary = czasyRef.current.map((t, i) => window.setTimeout(() => setKrok((k) => Math.max(k, i + 1)), t));
    return () => zegary.forEach(clearTimeout);
  }, [aktywny]);
  return [krok, setKrok] as const;
}

/* --- 1. Mapa floty (zdjęcie) ----------------------------------------------- */

function SlajdFlota({ aktywny }: PropsSlajdu) {
  return (
    <div className="absolute inset-0 bg-ink">
      <Zdjecie src="/galeria/foto-noc.jpg" pozycja="30% 50%" aktywny={aktywny} />
      <Naglowek
        mocno="Wiesz, gdzie jest każdy bus."
        reszta="Bez dzwonienia do kierowców. Spóźnienia i wolne auta widzisz od razu."
      />
      <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-2.5 sm:left-auto sm:w-[340px] lg:right-10 lg:bottom-10">
        {[
          { etykieta: 'W trasie', wartosc: '3', opis: '1 spóźni się na okno', ikona: Truck, kolor: 'text-[#ffb340]' },
          { etykieta: 'Do przypisania', wartosc: '4', opis: 'nic pilnego', ikona: Clock, kolor: 'text-white/60' },
          { etykieta: 'Wolne auta', wartosc: '3', opis: 'WB9043M, Antwerpen', ikona: Navigation, kolor: 'text-[#5ee58a]' },
        ].map(({ etykieta, wartosc, opis, ikona: Ikona, kolor }, i) => (
          <Wjazd key={etykieta} aktywny={aktywny} opoznienie={500 + i * 160}>
            <Szklo className="flex items-center gap-3.5 px-4 py-3">
              <span className="flex size-10 flex-none items-center justify-center rounded-full bg-white/12">
                <Ikona className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] text-white/65">{etykieta}</span>
                <span className={`block truncate text-[13px] ${kolor}`}>{opis}</span>
              </span>
              <span className="text-[28px] leading-none font-semibold tabular-nums">{wartosc}</span>
            </Szklo>
          </Wjazd>
        ))}
      </div>
    </div>
  );
}

/* --- 2. Jasny i ciemny motyw (suwak) ----------------------------------------- */

function SlajdMotyw({ aktywny, wstrzymaj }: PropsSlajdu) {
  const bezRuchu = useBezRuchu();
  const [poz, setPoz] = useState(50);
  const [reczny, setReczny] = useState(false);

  // Suwak sam pokazuje, że da się go przesunąć, dopóki człowiek go nie złapie.
  useEffect(() => {
    if (!aktywny || reczny || bezRuchu) return;
    let ramka = 0;
    const start = performance.now();
    const krok = (t: number) => {
      const s = (t - start) / 1000;
      setPoz(50 + 30 * Math.sin(s * 1.1) * Math.min(1, s / 0.8));
      ramka = requestAnimationFrame(krok);
    };
    ramka = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(ramka);
  }, [aktywny, reczny, bezRuchu]);

  return (
    <div className="absolute inset-0 bg-[linear-gradient(160deg,#f5f5f7_0%,#e6e8ee_100%)]">
      <Naglowek
        jasny
        mocno="Cała firma na jednym ekranie."
        reszta="Przesuń i zobacz Dyspozytornię w jasnym i ciemnym motywie."
      />
      <div className="absolute inset-x-5 top-[44%] bottom-0 overflow-hidden rounded-t-[16px] border border-b-0 border-black/10 shadow-[0_-10px_60px_rgba(16,24,40,0.18)] lg:inset-x-16 lg:top-[30%]">
        <div className="relative size-full">
          <Image
            src="/galeria/dyspozytornia-jasny.webp"
            alt="Dyspozytornia BusiKM w jasnym motywie"
            fill
            sizes="(min-width: 1024px) 920px, 100vw"
            className="object-cover object-left-top"
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${poz}%)` }}>
            <Image
              src="/galeria/dyspozytornia-ciemny.webp"
              alt="Dyspozytornia BusiKM w ciemnym motywie"
              fill
              sizes="(min-width: 1024px) 920px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]" style={{ left: `${poz}%` }}>
            <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_6px_20px_rgba(0,0,0,0.3)]">
              <ChevronsLeftRight className="size-5" aria-hidden />
            </span>
          </div>
          <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-ink backdrop-blur">
            Jasny
          </span>
          <span className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-black/70 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">
            Ciemny
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={poz}
            aria-label="Porównaj jasny i ciemny motyw Dyspozytorni"
            onPointerDown={() => {
              setReczny(true);
              wstrzymaj();
            }}
            onChange={(e) => {
              setReczny(true);
              wstrzymaj();
              setPoz(Number(e.target.value));
            }}
            className="absolute inset-0 m-0 size-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </div>
  );
}

/* --- 3. Trasa (zdjęcie) -------------------------------------------------------- */

function SlajdTrasa({ aktywny }: PropsSlajdu) {
  return (
    <div className="absolute inset-0 bg-ink">
      <Zdjecie src="/galeria/foto-trasa.jpg" pozycja="60% 60%" aktywny={aktywny} />
      <Naglowek
        mocno="Trasa dobiera się sama."
        reszta="Z uwzględnieniem ruchu na drodze. Gdy kurs się spóźni, powiadomisz klienta jednym kliknięciem."
      />
      <Wjazd aktywny={aktywny} opoznienie={600} className="absolute right-5 bottom-5 left-5 sm:left-auto sm:w-[360px] lg:right-10 lg:bottom-10">
        <Szklo className="p-4">
          <div className="flex items-start gap-3">
            <span className="flex size-10 flex-none items-center justify-center rounded-full bg-[#ff9f0a]/20 text-[#ffb340]">
              <Clock className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-semibold">Kraków - Antwerpen spóźni się 40 min</div>
              <div className="mt-0.5 text-[13px] text-white/65">Na miejscu ok. 18:54, rozładunek do 18:14</div>
            </div>
          </div>
          <div className="mt-3 flex justify-end">
            <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink">Powiadom klienta</span>
          </div>
        </Szklo>
      </Wjazd>
    </div>
  );
}

/* --- 4. Zysk (wykres) ------------------------------------------------------------ */

const MIESIACE = [
  { krotko: 'maj', w: 'maju', przychod: 178455.83, koszty: 133015.72 },
  { krotko: 'cze', w: 'czerwcu', przychod: 215291.51, koszty: 141447.51 },
  { krotko: 'lip', w: 'lipcu', przychod: 214900.66, koszty: 145613.63 },
  { krotko: 'sie', w: 'sierpniu', przychod: 211874.7, koszty: 138622.86 },
  { krotko: 'wrz', w: 'wrześniu', przychod: 192612.38, koszty: 139311.15 },
  { krotko: 'paź', w: 'październiku', przychod: 199896.79, koszty: 150004.37 },
];
const MAKS = Math.max(...MIESIACE.map((m) => m.przychod - m.koszty));
const zl = (n: number) => `${Math.round(n).toLocaleString('pl-PL')} zł`;

function SlajdZysk({ aktywny, wstrzymaj }: PropsSlajdu) {
  const [wybrany, setWybrany] = useState(MIESIACE.length - 1);
  const [reczny, setReczny] = useState(false);
  const [poprzedni, setPoprzedni] = useState(aktywny);
  if (poprzedni !== aktywny) {
    setPoprzedni(aktywny);
    if (aktywny && !reczny) setWybrany(0);
  }

  // Po wzroście słupków wykres sam przechodzi miesiąc po miesiącu.
  useEffect(() => {
    if (!aktywny || reczny) return;
    const zegary = MIESIACE.map((_, i) => window.setTimeout(() => setWybrany(i), 1100 + i * 1050));
    return () => zegary.forEach(clearTimeout);
  }, [aktywny, reczny]);

  const m = MIESIACE[wybrany];
  const zysk = m.przychod - m.koszty;

  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_100%,#0f6b37_0%,#07331b_45%,#03140b_100%)]">
      <Naglowek mocno="Zysk z każdego miesiąca, na żywo." reszta="Przychód, koszty i marża bez czekania na księgową." />

      <div className="absolute inset-x-7 bottom-7 lg:inset-x-12 lg:bottom-12">
        <div aria-live="polite" className="mb-5 flex flex-wrap items-end gap-x-8 gap-y-2 lg:mb-8">
          <div>
            <div className="text-[13px] text-white/60 lg:text-[15px]">Zysk w {m.w} 2026</div>
            <div className="text-[40px] leading-none font-bold tracking-[-0.02em] text-[#5ee58a] tabular-nums lg:text-[64px]">
              {zl(zysk)}
            </div>
          </div>
          <div className="flex gap-6 pb-1 text-[13px] text-white/70 lg:text-[15px]">
            <span>
              Przychód <b className="block font-semibold text-white tabular-nums">{zl(m.przychod)}</b>
            </span>
            <span>
              Koszty <b className="block font-semibold text-white tabular-nums">{zl(m.koszty)}</b>
            </span>
            <span>
              Marża <b className="block font-semibold text-white tabular-nums">{Math.round((zysk / m.przychod) * 100)}%</b>
            </span>
          </div>
        </div>

        <div className="flex h-[150px] items-end gap-2.5 sm:h-[190px] lg:h-[210px] lg:gap-5">
          {MIESIACE.map((mc, i) => {
            const ten = i === wybrany;
            const wys = ((mc.przychod - mc.koszty) / MAKS) * 100;
            return (
              <button
                key={mc.krotko}
                type="button"
                onClick={() => {
                  setReczny(true);
                  wstrzymaj();
                  setWybrany(i);
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  setReczny(true);
                  wstrzymaj();
                  setWybrany(i);
                }}
                aria-label={`Pokaż ${mc.w}`}
                aria-pressed={ten}
                className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2"
              >
                <span
                  className={`block w-full max-w-[72px] rounded-[10px] transition-[height,background-color] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    ten ? 'bg-[#5ee58a] shadow-[0_0_40px_rgba(94,229,138,0.45)]' : 'bg-[#5ee58a]/30 group-hover:bg-[#5ee58a]/55'
                  }`}
                  style={{ height: aktywny || reczny ? `${wys}%` : '4%', transitionDelay: `${i * 70}ms` }}
                />
                <span className={`text-[12px] lg:text-[14px] ${ten ? 'font-semibold text-white' : 'text-white/55'}`}>{mc.krotko}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* --- 5. Kierowca (zdjęcie + telefon) ---------------------------------------------- */

function SlajdKierowca({ aktywny }: PropsSlajdu) {
  return (
    <div className="absolute inset-0 bg-ink">
      <Zdjecie src="/galeria/foto-kierowca.jpg" pozycja="62% 40%" aktywny={aktywny} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
      <Naglowek
        mocno="Kierowca wchodzi kodem."
        reszta="Bez zakładania konta. Trasę, zlecenia i czat z biurem ma w aplikacji BusiKM Kierowca."
      />
      <Wjazd aktywny={aktywny} opoznienie={500} className="absolute bottom-[-90px] left-7 w-[200px] sm:left-auto sm:right-10 sm:w-[230px] lg:right-14 lg:bottom-[-70px] lg:w-[270px]">
        <Telefon src="/galeria/telefon-dzis.webp" alt="Ekran Dziś w aplikacji BusiKM Kierowca: trasa Poznań - Warszawa w toku" />
      </Wjazd>
    </div>
  );
}

/* --- 6. Paragon (zdjęcie aparatem) ---------------------------------------------- */

function SlajdParagon({ aktywny, wstrzymaj }: PropsSlajdu) {
  const [krok, setKrok] = useKroki(aktywny, [1900]);
  const zrobione = krok >= 1;

  return (
    <div className="absolute inset-0 bg-[linear-gradient(145deg,#ff9f1c_0%,#ff6a13_48%,#e0361b_100%)]">
      <Naglowek mocno="Paragon w kosztach w kilka sekund." reszta="Kierowca robi zdjęcie, a Ty widzisz kwotę, zanim wróci do bazy." />
      <div className="relative z-10 -mt-2 px-7 lg:-mt-4 lg:px-12">
          {!zrobione ? (
          <button
            type="button"
            onClick={() => {
              wstrzymaj();
              setKrok(1);
            }}
            className="inline-flex cursor-pointer whitespace-nowrap items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
          >
            <Camera className="size-4" aria-hidden />
            Zrób zdjęcie
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              wstrzymaj();
              setKrok(0);
            }}
            className="inline-flex cursor-pointer whitespace-nowrap items-center justify-center gap-2 rounded-full bg-black/70 px-4 py-2.5 text-[14px] font-semibold text-white backdrop-blur"
          >
            <RotateCcw className="size-4" aria-hidden />
            Jeszcze raz
          </button>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-6 px-5 lg:justify-end lg:gap-10 lg:px-14">
        <div
          className={`mb-8 hidden w-[340px] transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:block ${
            zrobione ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
          }`}
        >
          <div className="rounded-[20px] bg-white p-5 text-ink shadow-[0_24px_60px_rgba(80,20,0,0.35)]">
            <div className="flex items-center justify-between text-[13px] text-muted">
              Koszty
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f8ee] px-2.5 py-0.5 font-medium text-green-ink">
                <Check className="size-3.5" aria-hidden /> Dodano
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#fff1e5] text-[#e0581b]">
                <Camera className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-semibold">Paliwo</div>
                <div className="truncate text-[13px] text-muted">Stacja paliw przykładowa</div>
              </div>
              <div className="text-[18px] font-bold tabular-nums">360,07 PLN</div>
            </div>
            <div className="mt-3 flex gap-2 text-[12px]">
              <span className="rounded-full bg-blue-soft px-2.5 py-0.5 font-medium text-blue">Odczyt AI</span>
              <span className="rounded-full bg-mist px-2.5 py-0.5 text-muted">52,4 l, Diesel (ON)</span>
            </div>
          </div>
        </div>

        <div className="relative mb-[-160px] w-[210px] sm:mb-[-110px] sm:w-[230px] lg:mb-[-90px] lg:w-[270px]">
          <Telefon
            src={zrobione ? '/galeria/telefon-wydatek.webp' : '/galeria/telefon-aparat.webp'}
            alt={zrobione ? 'Szczegóły wydatku: paliwo, 360,07 PLN' : 'Aparat w aplikacji BusiKM Kierowca: zdjęcie paragonu'}
          >
            {zrobione && <span key="blysk" className="blysk pointer-events-none absolute inset-0 bg-white" />}
          </Telefon>
        </div>
      </div>
    </div>
  );
}

/* --- 7. KSeF ------------------------------------------------------------------------ */

function SlajdKsef({ aktywny, wstrzymaj }: PropsSlajdu) {
  const [krok, setKrok] = useKroki(aktywny, [2000, 3600]);

  return (
    <div className="absolute inset-0 bg-[radial-gradient(110%_90%_at_85%_100%,#3a7eff_0%,#0b5fff_35%,#06227a_100%)]">
      <Naglowek mocno="Faktura prosto ze zlecenia." reszta="Do KSeF jednym kliknięciem. Numer KSeF wraca sam." />

      <div className="absolute inset-x-5 bottom-5 sm:inset-x-auto sm:right-10 sm:bottom-10 sm:w-[420px] lg:right-14 lg:bottom-14">
        <div className="rounded-[22px] bg-white p-5 text-ink shadow-[0_30px_80px_rgba(0,20,80,0.45)] lg:p-6">
          <div className="flex items-center gap-2 text-[13px] text-muted">
            <Truck className="size-4" aria-hidden />
            ZL-DT/0369/2026, Venlo NL → Wrocław PL
          </div>
          <div className="mt-3 text-[13px] text-muted">FV/014/11/2026</div>
          <div className="text-[17px] leading-snug font-semibold">Elektro-Hurt Dolny Śląsk Sp. z o.o.</div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="text-[26px] font-bold tracking-[-0.01em] tabular-nums">1 010,00 €</div>
            {krok >= 2 ? (
              <span className="wchodzi inline-flex items-center gap-1.5 rounded-full bg-[#e8f8ee] px-3 py-1 text-[13px] font-semibold text-green-ink">
                <ShieldCheck className="size-4" aria-hidden /> W KSeF
              </span>
            ) : (
              <span className="rounded-full bg-mist px-3 py-1 text-[13px] text-muted">Do wysłania</span>
            )}
          </div>

          <div aria-live="polite" className="mt-4 min-h-[52px] border-t border-line pt-4">
            {krok >= 2 ? (
              <div className="wchodzi">
                <div className="text-[12px] text-muted">Numer KSeF</div>
                <div className="font-mono text-[12.5px] font-medium break-all sm:text-[13px]">5252344078-20261109-143F85B446F7-C3</div>
              </div>
            ) : (
              <button
                type="button"
                disabled={krok === 1}
                onClick={() => {
                  wstrzymaj();
                  setKrok(1);
                  window.setTimeout(() => setKrok(2), 1500);
                }}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-btn bg-blue text-[15px] font-semibold text-white transition-colors hover:bg-blue-dark disabled:cursor-default"
              >
                {krok === 1 ? (
                  <>
                    <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden /> Wysyłam do KSeF
                  </>
                ) : (
                  'Wyślij do KSeF'
                )}
              </button>
            )}
          </div>
          {krok >= 2 && (
            <button
              type="button"
              onClick={() => {
                wstrzymaj();
                setKrok(0);
              }}
              className="mt-3 inline-flex cursor-pointer items-center justify-center gap-1.5 text-[13px] font-medium text-blue"
            >
              <RotateCcw className="size-3.5" aria-hidden /> Jeszcze raz
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* --- 8. Księgowa (zdjęcie) ------------------------------------------------------------ */

function SlajdKsiegowa({ aktywny }: PropsSlajdu) {
  return (
    <div className="absolute inset-0 bg-ink">
      <Zdjecie src="/galeria/foto-rozladunek.jpg" pozycja="70% 70%" aktywny={aktywny} />
      <Naglowek
        mocno="Księgowa dostaje komplet jednym przyciskiem."
        reszta="Faktury, koszty i ewidencja gotowe do Insert GT, Comarch ERP Optima albo Symfonii."
      />
      <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-2.5 sm:left-auto sm:w-[330px] lg:right-10 lg:bottom-10">
        <Wjazd aktywny={aktywny} opoznienie={500}>
          <Szklo className="flex items-center gap-3.5 px-4 py-3.5">
            <span className="flex size-10 flex-none items-center justify-center rounded-full bg-white/12">
              <FileArchive className="size-5" aria-hidden />
            </span>
            <span className="flex-1 text-[15px] font-semibold">Komplet za październik</span>
            <Check className="size-5 text-[#5ee58a]" aria-hidden />
          </Szklo>
        </Wjazd>
        <Wjazd aktywny={aktywny} opoznienie={750} className="flex flex-wrap gap-2">
          {['Insert GT', 'Comarch ERP Optima', 'Symfonia'].map((p) => (
            <span key={p} className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-xl">
              {p}
            </span>
          ))}
        </Wjazd>
      </div>
    </div>
  );
}

export const SLAJDY: Slajd[] = [
  { id: 'flota', nazwa: 'Każdy bus na mapie', czas: CZAS_ZDJECIA, Tresc: SlajdFlota },
  { id: 'motyw', nazwa: 'Jasny i ciemny motyw', czas: CZAS_INTERAKCJI, Tresc: SlajdMotyw },
  { id: 'trasa', nazwa: 'Trasa z ruchem na drodze', czas: CZAS_ZDJECIA, Tresc: SlajdTrasa },
  { id: 'zysk', nazwa: 'Zysk na żywo', czas: CZAS_INTERAKCJI, Tresc: SlajdZysk },
  { id: 'kierowca', nazwa: 'Aplikacja BusiKM Kierowca', czas: CZAS_ZDJECIA, Tresc: SlajdKierowca },
  { id: 'paragon', nazwa: 'Paragon w kosztach', czas: CZAS_INTERAKCJI, Tresc: SlajdParagon },
  { id: 'ksef', nazwa: 'Faktura do KSeF', czas: CZAS_INTERAKCJI, Tresc: SlajdKsef },
  { id: 'ksiegowa', nazwa: 'Komplet dla księgowej', czas: CZAS_ZDJECIA, Tresc: SlajdKsiegowa },
];
