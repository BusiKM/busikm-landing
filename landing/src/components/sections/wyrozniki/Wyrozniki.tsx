'use client';

import { useRef, useState } from 'react';
import { PlayCircle, X } from 'lucide-react';
import { Galeria } from './Galeria';
import { SLAJDY } from './slajdy';

/**
 * Sekcja jak „Co je wyróżnia.” na apple.com: nagłówek z linkiem „Obejrzyj
 * film”, pod nim galeria slajdów (`Galeria`, `slajdy`), a film otwiera się
 * dopiero po kliknięciu, na cały ekran.
 *
 * Warstwa z filmem: `<dialog>` z `showModal()` daje pułapkę fokusu, Esc
 * i wyłączenie reszty strony dla czytników. Film rusza od początku
 * z dźwiękiem, bo otwarcie jest kliknięciem. Odtwarzacz rolek
 * (`pages/rolki/Odtwarzacz`) nie pasuje: jest pionowy, z kolejką i opisem,
 * a tu wystarczą natywne kontrolki.
 */
export function Wyrozniki({
  teksty,
  film,
}: {
  teksty: {
    naglowek: string;
    link: string;
    zamknij: string;
    galeria: string;
    zatrzymaj: string;
    odtworz: string;
    odNowa: string;
    slajd: string;
    z: string;
  };
  film: { src: string; poster: string; label: string };
}) {
  const okno = useRef<HTMLDialogElement>(null);
  const wideo = useRef<HTMLVideoElement>(null);
  const przycisk = useRef<HTMLButtonElement>(null);
  const [otwarte, setOtwarte] = useState(false);

  const otworz = () => {
    const dialog = okno.current;
    const video = wideo.current;
    if (!dialog || !video || dialog.open) return;
    setOtwarte(true);
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  /** Wspólne dla krzyżyka i Esc: Esc zamyka `<dialog>` sam, a tu sprzątamy. */
  const poZamknieciu = () => {
    wideo.current?.pause();
    document.documentElement.style.overflow = '';
    setOtwarte(false);
    przycisk.current?.focus();
  };

  return (
    <div className="flex flex-col gap-8 lg:gap-12">
      <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <h2 data-reveal className="text-h1-m font-bold text-balance lg:text-h1">
          {teksty.naglowek}
        </h2>
        <button
          ref={przycisk}
          type="button"
          data-reveal
          onClick={otworz}
          className="inline-flex min-h-11 flex-none cursor-pointer items-center justify-center gap-2 text-[17px] font-medium text-blue-light underline-offset-[0.18em] hover:underline lg:pb-1.5 lg:text-[21px]"
        >
          {teksty.link}
          <PlayCircle className="size-5 lg:size-6" strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <Galeria slajdy={SLAJDY} wstrzymana={otwarte} teksty={teksty} />

      <dialog
        ref={okno}
        aria-label={film.label}
        onClose={poZamknieciu}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-ink p-0 text-paper backdrop:bg-ink"
      >
        <button
          type="button"
          onClick={() => okno.current?.close()}
          aria-label={teksty.zamknij}
          className="absolute top-4 right-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-line-dark-2/85 text-paper backdrop-blur-md transition-colors hover:bg-[#4a4a52] motion-reduce:transition-none lg:top-6 lg:right-6"
        >
          <X className="size-5" strokeWidth={2.25} aria-hidden />
        </button>
        {/* Telefon obrócony poziomo: film zajmuje cały ekran, bez marginesów
            i zaokrągleń, a krzyżyk leży na nim. */}
        <div className="flex h-full items-center justify-center px-4 lg:px-[13vw] [@media(orientation:landscape)_and_(max-height:540px)]:px-0">
          <video
            ref={wideo}
            src={film.src}
            poster={film.poster}
            aria-label={film.label}
            controls
            playsInline
            preload="none"
            className="block aspect-video w-full max-w-[calc((100dvh-144px)*16/9)] rounded-card bg-ink object-contain [@media(orientation:landscape)_and_(max-height:540px)]:aspect-auto [@media(orientation:landscape)_and_(max-height:540px)]:h-full [@media(orientation:landscape)_and_(max-height:540px)]:max-w-none [@media(orientation:landscape)_and_(max-height:540px)]:rounded-none"
          />
        </div>
      </dialog>
    </div>
  );
}
