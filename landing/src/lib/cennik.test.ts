import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  AI_W_MODULE,
  AI_W_PAKIECIE,
  CENA_PAKIETU,
  LIMITY,
  SUMA_MODULOW,
  brutto,
  cenaRoczna,
  moduly,
  policzCennik,
  porownanie,
  zWaluta,
} from '../content/cennik.ts';

const pusty = { busy: 2, faktury: 8, biuro: 1, zaznaczone: [] } as const;

describe('ceny i limity zgodne z katalogiem w backendzie (apps/billing/modules.py)', () => {
  it('dziewięć modułów, pakiet i suma', () => {
    assert.deepEqual(
      moduly.pl.map((m) => m.cena),
      [29, 49, 39, 39, 49, 29, 19, 49, 19],
    );
    assert.equal(SUMA_MODULOW, 321);
    assert.equal(CENA_PAKIETU, 149);
    assert.equal(cenaRoczna(CENA_PAKIETU), 1490);
    assert.equal(cenaRoczna(SUMA_MODULOW), 3210);
  });
  it('limity darmowego planu', () => {
    assert.deepEqual(LIMITY, {
      pojazdy: 3,
      biuro: 2,
      faktury: 10,
      paczki: 1,
      dietyKierowcy: 1,
      tachografPojazdy: 1,
      zleceniaNaZywo: 20,
      raportyWPliku: 3,
      dokumentyAi: 20,
      kosztyKsef: 10,
      proformy: 3,
      noty: 3,
      przypomnienia: 3,
      pelnaPaczkaMiesiace: 1,
      raportyZaOkres: 3,
    });
    assert.equal(AI_W_MODULE, 300);
    assert.equal(AI_W_PAKIECIE, 500);
  });
  it('obie wersje językowe mają te same moduły, ceny i liczbę wierszy', () => {
    const klucz = (m: { id: string; cena: number }) => `${m.id}:${m.cena}`;
    assert.deepEqual(moduly.en.map(klucz), moduly.pl.map(klucz));
    const ksztalt = (j: 'pl' | 'en') =>
      porownanie[j].map((g) => g.wiersze.map((w) => w.glowny ?? false));
    assert.deepEqual(ksztalt('en'), ksztalt('pl'));
  });
  it('strona główna pokazuje dziewięć wierszy', () => {
    assert.equal(porownanie.pl.flatMap((g) => g.wiersze).filter((w) => w.glowny).length, 9);
  });
  it('każdy limit stoi w porównaniu', () => {
    const tekst = (w: { ile: string; czego?: string }) => [w.ile, w.czego].filter(Boolean).join(' ');
    const darmowy = Object.fromEntries(
      porownanie.pl.flatMap((g) => g.wiersze).map((w) => [w.nazwa, tekst(w.darmowy)]),
    );
    assert.deepEqual(darmowy, {
      Pojazdy: '3',
      'Osoby w biurze': '2',
      'Kierowcy z aplikacją': 'Bez limitu',
      'Zlecenia i CMR z podpisem': 'Bez limitu',
      'Trasy GPS, mapa floty i ewidencja przebiegu': 'Bez limitu',
      'Godzina przyjazdu na żywo': '20 zleceń miesięcznie',
      'Pliki z tachografu': '1 pojazd miesięcznie',
      'Faktury z wysyłką do KSeF': '10 miesięcznie',
      'Proformy, noty i przypomnienia o płatności': 'Po 3 na próbę',
      'Faktury kosztowe z KSeF': '10 na próbę',
      'Koszty i paragony': 'Bez limitu',
      'Dokumenty odczytane przez AI': '20 miesięcznie',
      'Paczka dla księgowej': '1 miesięcznie',
      'JPK_V7M i pliki do programów księgowych': '1 miesiąc na próbę',
      'Dokumenty diet': '1 kierowca miesięcznie',
      'Raporty w pliku': '3 miesięcznie',
      'Raporty za dłuższy okres': '3 na próbę',
    });
    // Jeden wiersz „Po 3” mówi o trzech limitach naraz.
    assert.equal(LIMITY.proformy, LIMITY.noty);
    assert.equal(LIMITY.proformy, LIMITY.przypomnienia);
  });
});

describe('policzCennik', () => {
  it('na granicy limitów zostaje darmowy plan', () => {
    const w = policzCennik({ ...pusty, busy: 3, faktury: 10, biuro: 2 });
    assert.equal(w.cena, 0);
    assert.deepEqual(w.moduly, []);
  });
  it('7 busów i 25 faktur to 78 zł', () => {
    const w = policzCennik({ ...pusty, busy: 7, faktury: 25 });
    assert.deepEqual(w.moduly, ['faktury', 'flota']);
    assert.equal(w.cena, 78);
    assert.equal(w.pakiet, false);
  });
  it('przy wszystkich potrzebach liczy się pakiet', () => {
    const w = policzCennik({
      busy: 25,
      faktury: 60,
      biuro: 10,
      zaznaczone: ['ksiegowa', 'diety', 'tachograf', 'dyspozytornia', 'raporty', 'ai'],
    });
    assert.equal(w.osobno, 321);
    assert.equal(w.cena, 149);
    assert.equal(w.pakiet, true);
  });
  it('gdy moduły osobno są tańsze, nie proponuje pakietu', () => {
    const w = policzCennik({ ...pusty, zaznaczone: ['ksiegowa', 'dyspozytornia', 'diety'] });
    assert.equal(w.osobno, 137);
    assert.equal(w.pakiet, false);
  });
});

describe('kwoty', () => {
  it('brutto do grosza', () => {
    assert.equal(brutto(149), 183.27);
    assert.equal(brutto(29), 35.67);
    assert.equal(brutto(1490), 1832.7);
  });
  it('waluta po obu stronach', () => {
    assert.equal(zWaluta(29, 'pl'), '29\u00a0zł');
    assert.equal(zWaluta(1490, 'en'), 'PLN\u00a01,490');
  });
});
