'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useBezRuchu } from '@/lib/useBezRuchu';

export type PropsSlajdu = {
  /** Slajd jest na środku toru: tylko wtedy gra jego animacja. */
  aktywny: boolean;
  /** Człowiek dotknął slajdu (suwak, przycisk): galeria przestaje sama jechać. */
  wstrzymaj: () => void;
};

export type Slajd = {
  id: string;
  /** Krótka nazwa dla czytnika ekranu i kropek. */
  nazwa: string;
  /** Ile milisekund slajd stoi, zanim galeria przejdzie dalej. */
  czas: number;
  Tresc: (props: PropsSlajdu) => ReactNode;
};

/**
 * Galeria jak „Co je wyróżnia.” na apple.com: duże karty w torze przewijanym
 * w bok, kolejna wystaje zza krawędzi. Galeria rusza sama, gdy jest na
 * ekranie, i przechodzi do następnej karty po końcu postępu w aktywnej
 * kropce. Przewinięcie palcem albo kółkiem i każdy dotyk slajdu ją
 * zatrzymuje; przycisk obok kropek wznawia (WCAG 2.2.2). Po ostatnim slajdzie
 * staje, a przycisk zaczyna od nowa. Przy `prefers-reduced-motion` czeka na
 * „odtwórz”.
 *
 * Tor wychodzi poza kontener na całą szerokość okna, a pierwsza karta stoi
 * równo z nagłówkiem sekcji (`--wciecie`).
 */
export function Galeria({
  slajdy,
  wstrzymana,
  teksty,
}: {
  slajdy: Slajd[];
  /** Coś zasłania galerię (np. film na cały ekran). */
  wstrzymana: boolean;
  teksty: { galeria: string; zatrzymaj: string; odtworz: string; odNowa: string; slajd: string; z: string };
}) {
  const tor = useRef<HTMLDivElement>(null);
  const karty = useRef<(HTMLDivElement | null)[]>([]);
  const dotyk = useRef<{ x: number; y: number } | null>(null);
  const bezRuchu = useBezRuchu();
  const [aktywny, setAktywny] = useState(0);
  // null = jeszcze nikt nie kliknął: decyduje ustawienie ruchu.
  const [wybor, setWybor] = useState<boolean | null>(null);
  const [koniec, setKoniec] = useState(false);
  const [widoczna, setWidoczna] = useState(false);
  const [przebieg, setPrzebieg] = useState(0);

  const gra = (wybor ?? !bezRuchu) && !koniec;
  const biegnie = gra && widoczna && !wstrzymana;

  useEffect(() => {
    const el = tor.current;
    if (!el) return;
    const obserwator = new IntersectionObserver(([wpis]) => setWidoczna(wpis.isIntersecting), {
      threshold: 0.5,
    });
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, []);

  // Która karta stoi w torze: przewinięcie ręczne też zmienia aktywny slajd.
  useEffect(() => {
    const el = tor.current;
    if (!el) return;
    const obserwator = new IntersectionObserver(
      (wpisy) => {
        for (const wpis of wpisy) {
          if (!wpis.isIntersecting) continue;
          const i = karty.current.indexOf(wpis.target as HTMLDivElement);
          if (i >= 0) setAktywny(i);
        }
      },
      { root: el, threshold: 0.6 },
    );
    karty.current.forEach((k) => k && obserwator.observe(k));
    return () => obserwator.disconnect();
  }, [slajdy.length]);

  const idz = useCallback((i: number) => {
    const el = tor.current;
    const karta = karty.current[i];
    if (!el || !karta) return;
    const wciecie = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const lewo = karta.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - wciecie;
    el.scrollTo({ left: lewo, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setAktywny(i);
    setPrzebieg((p) => p + 1);
  }, []);

  const poPostepie = () => {
    if (aktywny < slajdy.length - 1) idz(aktywny + 1);
    else setKoniec(true);
  };

  const wstrzymaj = useCallback(() => setWybor(false), []);

  const przycisk = () => {
    if (koniec) {
      setKoniec(false);
      setWybor(true);
      idz(0);
      return;
    }
    setWybor(!gra);
  };

  return (
    <div
      role="region"
      aria-roledescription="karuzela"
      aria-label={teksty.galeria}
      className="relative left-1/2 w-screen -translate-x-1/2 [--wciecie:max(24px,calc((100vw-1120px)/2))] lg:[--wciecie:max(48px,calc((100vw-1120px)/2))]"
    >
      <div
        ref={tor}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) wstrzymaj();
        }}
        // Pokaz staje tylko od przesunięcia w bok. Przewijanie strony palcem
        // w pionie po galerii (na telefonie karta zajmuje prawie cały ekran)
        // nie może go zatrzymać.
        onTouchStart={(e) => {
          dotyk.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchMove={(e) => {
          const start = dotyk.current;
          if (!start) return;
          const dx = Math.abs(e.touches[0].clientX - start.x);
          const dy = Math.abs(e.touches[0].clientY - start.y);
          if (dx > 10 && dx > dy) {
            dotyk.current = null;
            wstrzymaj();
          }
        }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-(--wciecie) [scroll-padding-inline:var(--wciecie)] [scrollbar-width:none] lg:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {slajdy.map((s, i) => {
          const obok = i !== aktywny;
          return (
            <div
              key={s.id}
              ref={(el) => {
                karty.current[i] = el;
              }}
              role="group"
              aria-roledescription={teksty.slajd}
              aria-label={`${i + 1} ${teksty.z} ${slajdy.length}: ${s.nazwa}`}
              // Karta wystająca zza krawędzi przewija się na środek po kliknięciu
              // myszką, jak na apple.com. Klawiatura i czytnik mają kropki.
              onClick={
                obok
                  ? () => {
                      wstrzymaj();
                      idz(i);
                    }
                  : undefined
              }
              className={`relative h-[560px] w-[calc(100vw-48px)] max-w-[1040px] flex-none snap-start overflow-hidden rounded-[28px] sm:h-[600px] lg:h-[640px] lg:w-[min(1040px,80vw)] ${
                obok ? 'cursor-pointer' : ''
              }`}
            >
              {/* Suwak i przyciski sąsiedniej karty nie łapią kliknięcia, zanim stanie na środku. */}
              <div className={`absolute inset-0 ${obok ? 'pointer-events-none' : ''}`}>
                <s.Tresc aktywny={i === aktywny && widoczna && !wstrzymana} wstrzymaj={wstrzymaj} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3.5 px-6 lg:mt-10">
        <button
          type="button"
          onClick={przycisk}
          aria-label={koniec ? teksty.odNowa : gra ? teksty.zatrzymaj : teksty.odtworz}
          className="flex size-14 flex-none cursor-pointer items-center justify-center rounded-full bg-line-dark-2/80 text-paper backdrop-blur-md transition-colors hover:bg-line-dark-2 motion-reduce:transition-none"
        >
          {koniec ? (
            <RotateCcw className="size-5" strokeWidth={2.25} aria-hidden />
          ) : gra ? (
            <Pause className="size-5" fill="currentColor" strokeWidth={0} aria-hidden />
          ) : (
            <Play className="ml-0.5 size-5" fill="currentColor" strokeWidth={0} aria-hidden />
          )}
        </button>
        <div className="flex h-14 items-center rounded-full bg-line-dark-2/80 px-3.5 backdrop-blur-md">
          {slajdy.map((s, i) => {
            const ten = i === aktywny;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  wstrzymaj();
                  idz(i);
                }}
                aria-label={`${teksty.slajd} ${i + 1}: ${s.nazwa}`}
                aria-current={ten ? 'true' : undefined}
                className="group flex h-11 cursor-pointer items-center px-[5px]"
              >
                <span
                  className={`relative block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    ten ? 'w-11 bg-paper/35' : 'w-2 bg-paper/55 group-hover:bg-paper/80'
                  }`}
                >
                  {ten && (
                    <span
                      key={`${i}-${przebieg}`}
                      onAnimationEnd={poPostepie}
                      className="postep-slajdu absolute inset-0 rounded-full bg-paper"
                      style={{
                        animationDuration: `${s.czas}ms`,
                        animationPlayState: biegnie ? 'running' : 'paused',
                        // Po ostatnim slajdzie kropka zostaje pełna.
                        ...(koniec ? { animation: 'none', transform: 'none' } : {}),
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
