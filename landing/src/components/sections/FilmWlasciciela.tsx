import { Section } from '@/components/ui/Section';
import { MEDIA } from '@/content/media';
import { biezacyJezyk } from '@/i18n/serwer';
import { Wyrozniki } from './wyrozniki/Wyrozniki';

const TEKSTY = {
  naglowek: 'Co wyróżnia BusiKM.',
  link: 'Obejrzyj film',
  zamknij: 'Zamknij film',
  galeria: 'Co wyróżnia BusiKM',
  zatrzymaj: 'Zatrzymaj pokaz slajdów',
  odtworz: 'Odtwórz pokaz slajdów',
  odNowa: 'Pokaż slajdy od początku',
  slajd: 'Slajd',
  z: 'z',
};

const FILM = {
  src: `${MEDIA}/film/landing-wow-pl.mp4`,
  poster: `${MEDIA}/film/landing-wow-pl.jpg`,
  label: 'Film: BusiKM na prawdziwych ekranach aplikacji, 23 sekundy',
};

/**
 * „Co wyróżnia BusiKM.” zaraz pod hero: galeria slajdów i film po kliknięciu.
 *
 * Tylko po polsku: napisy w filmie i treść slajdów są polskie, a angielskiej
 * wersji jeszcze nie ma. Strona EN pomija sekcję.
 * Film: busikm-video, `out/landing-wow/web/landing-wow-pl.mp4` w R2 (bucket
 * `busikm-public`). Plik musi mieć `+faststart`. Worker trzyma pliki w cache
 * przez dobę, więc nowa wersja filmu dostaje nową nazwę i nowy adres tutaj.
 */
export function FilmWlasciciela() {
  if (biezacyJezyk() !== 'pl') return null;
  return (
    <Section tone="ink">
      <Wyrozniki teksty={TEKSTY} film={FILM} />
    </Section>
  );
}
