# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Opis repozytorium

To jest repozytorium **strony marketingowej** projektu BusiKM — platformy SaaS do zarządzania transportem busami 2,5–3,5 t i automatycznej ewidencji przebiegu pojazdów. Zawiera:

- `landing/` — strona marketingowa busikm.pl (Next.js 16 App Router + Tailwind CSS 4)
- `docs/landing/` — **dokumentacja nowej strony** oparta na finalnej wersji aplikacji (backlog BusiKM v2): inwentarz produktu i tabela twierdzeń, odbiorcy i język, architektura informacji, treść strony głównej i podstron, system animacji, gotowe prompty do Claude Design. **Zacznij tu przed jakąkolwiek zmianą treści na stronie.**

**Poprzednia wersja strony (Astro 6, katalog `site/`) została usunięta** — jest dostępna wyłącznie w historii prywatnego archiwum `BusiKM/busikm-docs` (ostatni commit z `site/` na `main`, sprzed mergu gałęzi `feat/landing-nextjs`). To repozytorium (`busikm-landing`) zaczyna się od stanu z 12.11.2026, bez wcześniejszej historii. Nie odtwarzaj z niej plików bez wyraźnej prośby użytkownika.

Dokumentacja techniczna i biznesowa (`PROJECT_OVERVIEW`, `ARCHITECTURE`, `FEATURES`, `MONETIZATION`, `SUBSCRIPTION_MANAGEMENT`, `MARKETING_PLAN`, user guides itd.) została przeniesiona do repozytorium backendu. Kod źródłowy platformy (backend, mobile, web) znajduje się w oddzielnych repozytoriach.

## Komendy — strona marketingowa (`landing/`)

Wszystkie komendy uruchamiane z katalogu `landing/`:

```bash
cd landing
npm install          # instalacja zależności
npm run dev          # serwer deweloperski na localhost:3000 (Turbopack)
npm run build        # build produkcyjny
npm run start        # podgląd buildu produkcyjnego
npm run lint         # ESLint
```

Deploy: Vercel. **Root Directory projektu w Vercelu musi wskazywać na `landing/`** — wcześniej wskazywał na `site/` (Astro).

## Architektura strony (`landing/`)

- **Framework**: Next.js 16 (App Router, Turbopack) + React 19 + TypeScript 5.9 + Tailwind CSS 4 (przez `@tailwindcss/postcss`)
- **Wejście**: `src/app/[lang]/layout.tsx` (fonty przez `next/font/google`, metadata: title/description, favicony, manifest, OG) → `src/app/[lang]/page.tsx` (kolejność sekcji landingu)
- **Dwa języki**: polski pod adresami bez przedrostka (`/cennik`), angielski pod `/en` z angielskimi slugami (`/en/pricing`). Strony leżą w `src/app/[lang]/…` pod polskimi nazwami katalogów, `src/proxy.ts` przepisuje adres publiczny na wewnętrzny i wybiera język (ciasteczko z przełącznika EN/PL → kraj PL albo polska przeglądarka → reszta świata po angielsku; roboty bez przekierowań). Treść obok siebie w `Tlumaczenia<T>` (`{ pl, en }`), język przez `biezacyJezyk()` (serwer) / `useJezyk()` (klient), odnośniki przez `@/i18n/Link`. **Nowa podstrona = wpis w `src/i18n/trasy.ts`**, inaczej 404 w obu językach. Pełny opis: `docs/landing/15-wersja-angielska.md`
- **Komponenty**:
  - `src/components/layout/` — Header (nawigacja + menu mobilne), Footer, Logo
  - `src/components/sections/` — Hero, HowItWorks, FeatureSection (wspólny szkielet sekcji A–F), Tachograph, DriverApp, OneInvoice, Pricing, Faq, FinalCta
  - `src/components/mockups/` — makiety produktu (DashboardMockup, DriveTimeRings, MileageTable, OrderCard, ReceiptCapture, ProfitCard, ExportPack, TachographCard, DriverPhones)
  - `src/components/ui/` — Button, Container, TechCaption
- **Server Components domyślnie**; `'use client'` tylko tam, gdzie jest stan (nagłówek, cennik, akordeony, formularze)
- **Responsywność**: mobile-first, przełącznikiem na desktop jest breakpoint `lg:` (projekt powstał z artboardów 390 i 1440)
- **Assety statyczne**: `landing/public/`: favicony i PWA (`favicon.*`, `apple-touch-icon.png`, `mask-icon.svg`, `site.webmanifest`, `web-app-manifest-*.png`), `logo/logo.svg`, `og-image/busikm-pl.jpg` i `busikm-pl-en.jpg` (podgląd w mediach społecznościowych, PL i EN; nowa grafika = nowa nazwa pliku), pitch deck PDF, oficjalne odznaki sklepów w `sklepy/`. `llms.txt` nie leży w `public/`: treść jest w `src/content/llms/llms.txt`, a plik generuje przy buildzie `src/app/llms.txt/route.ts` (zamiany zależne od flagi `NEXT_PUBLIC_IOS_W_SKLEPIE`)
- **Formularz kontaktowy**: `src/lib/firebase.ts` + `src/lib/wiadomosci.ts` → Firestore (kolekcja `wiadomosci`, reguły w `landing/firestore.rules`), powiadomienie mailem przez `src/app/api/powiadom/route.ts` (Resend). Bez zmiennych Firebase formularz cofa się do `mailto:` i nadal działa. Pełny opis i kroki uruchomienia: `docs/landing/11-formularz-kontaktowy.md`
- **Demo i lista wczesnego dostępu**: demo działa w aplikacji (`DEMO_URL` w `src/content/navigation.ts`, domyślnie `app.busikm.pl/demo/`), a `/demo` tylko je opisuje i prowadzi dalej. Rejestracja jest publiczna w panelu (`PANEL_URL` w `navigation.ts`: domyślnie `app.busikm.pl`). „Zaloguj się” prowadzi do `/login/` panelu (stamtąd jest przejście do rejestracji), „Załóż konto” wprost do `/register/`, a `/zaloguj` na landingu tylko przekierowuje. Historia list wczesnego dostępu: `docs/landing/12-listy-wczesnego-dostepu.md`
- **Sklepy z aplikacją**: jedno źródło linków i odznak w `src/content/sklepy.ts`. Flaga `NEXT_PUBLIC_IOS_W_SKLEPIE=1` włącza App Store (odznaki w hero, kafel w stopce, nota o znakach Apple, iOS w danych strukturalnych); bez niej strona zostaje przy samym Google Play. Na produkcji włączamy ją dopiero po zatwierdzeniu aplikacji przez Apple. Niezależnie od flagi nad nawigacją stoi ciemny pasek `PasekAppStore` (aplikacja chwilowo niedostępna w App Store w Polsce, link do Google Play), dopóki `pasekAppStore` w `sklepy.ts` jest `true`. Wyłączamy go, gdy aplikację da się pobrać z polskiego App Store
- **Sprzedawca i ceny**: dane firmy (JDG Movgranto Łukasz Głowacz, czynny podatnik VAT) w `src/content/firma.ts`; ceny netto w `src/content/cennik.ts`, brutto liczy `brutto()` ze stałej `VAT_PROCENT`. Nigdy nie wpisuj kwot brutto ręcznie. Model od 16.12.2026: darmowy plan z limitami, dziewięć modułów o stałej cenie i pakiet „Wszystko w jednym”; limity, ceny, nazwy i wiersze porównania są tylko w `cennik.ts` i muszą zgadzać się z katalogiem backendu (`apps/billing/modules.py`), pilnuje tego `src/lib/cennik.test.ts`. Wyjątek: `src/content/llms/llms.txt` ma kwoty wpisane w tekście, popraw je razem z cennikiem
- **Zgody marketingowe**: jedno brzmienie w `src/content/zgoda.ts`, wersjonowane i zapisywane razem z adresem (rozliczalność, art. 7 ust. 1 RODO). Na `/demo` zgoda **wymagana** — usługą jest lista; w `/kontakt` **nieobowiązkowa** — usługą jest odpowiedź. Podstawa: art. 6 ust. 1 lit. a RODO + **art. 398 PKE** (art. 10 uśude uchylony 10.11.2024). Tagi `demo`/`rejestracja`/`formularz` w polu `zrodlo`. Pełny opis i droga do Klaviyo: `docs/landing/13-zgody-i-lista-mailingowa.md`
- **Rolki**: `/rolki` (`src/components/pages/rolki/`) odtwarza filmy z R2 we własnym odtwarzaczu, nie z Facebooka. Katalog `rolki/katalog.json` leży w R2, a nowa rolka nie wymaga wdrożenia: co 15 minut przenosi ją z Facebooka `media-worker/rolki/synchronizuj.mjs` (GitHub Actions, uruchamiane cronem Workera `busikm-media`, bo harmonogram GitHuba gubi terminy). Adres strony na Facebooku: `firma.facebook`. Pełny opis: `docs/landing/17-rolki.md`
- **SEO i analityka**: `src/content/seo.ts` (adresy, lista tras, wykluczenia z indeksu) → `src/lib/metadata.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/components/seo/` (dane strukturalne), `src/components/analytics/` (GA4 za zgodą + baner cookie). Pełny opis: `docs/landing/10-seo-i-analityka.md`. **Nowa podstrona musi dostać wpis w `trasy` w `seo.ts`**, inaczej nie trafi do mapy strony. `robots.txt` i `sitemap.xml` są generowane — nie dokładaj ich do `public/`

## Design system (`landing/src/app/globals.css`)

Cały system designu zdefiniowany w `@theme {}` — to jedyne źródło tokenów:

- **Kolory**: `--color-ink` #0A0A0B, `--color-paper` #FAFAFA, `--color-surface` #111113, `--color-mist` #F2F2F4, `--color-line` #E3E3E6, `--color-muted` #6E6E76, `--color-blue` #0B5FFF (+ `-dark` #0A46C0 na hover, `-soft` #E8EFFE — pigułka aktywnej pozycji w nawigacji), `--color-amber` #FF9500 (tylko sekcja tachografu), `--color-green` #30D158
- **Fonty**: `--font-sans` (Inter), `--font-mono` (IBM Plex Mono) — ładowane przez `next/font/google` jako zmienne CSS
- **Skala typograficzna**: `--text-display`, `-h1`, `-h2`, `-h3`, `-lead`, `-body`, `-caption` oraz warianty mobilne z sufiksem `-m` (`--text-display-m`, `--text-h1-m`, …), każdy z własnym `--line-height` i `--letter-spacing`
- **Promienie**: `--radius-btn` 12px, `--radius-card` 20px, `--radius-panel` 28px
- **Cienie**: `--shadow-card`, `--shadow-hero`, `--shadow-blue`, `--shadow-phone`, `--shadow-tab`, `--shadow-nav` (pasek nawigacji po przewinięciu 24px)

Używaj tokenów z `@theme` zamiast hardkodowanych wartości kolorów i rozmiarów.

> Uwaga: **same pliki favicon** pochodzą jeszcze z poprzedniej identyfikacji — narysowane w #005CE8, podczas gdy landing używa #0B5FFF. `site.webmanifest` i `theme-color` zostały już poprawione na #0B5FFF, więc pasek przeglądarki jest zgodny; niespójny zostaje wyłącznie kolor samych ikon. Zestaw trzeba wygenerować ponownie (RealFaviconGenerator).

## Stack technologiczny platformy (dokumentowany w repo backendu, nie w tym repo)

| Warstwa | Technologia |
|---------|-------------|
| Backend | Django 5.x + DRF + Celery + Daphne (ASGI) |
| Mobile | React Native + Expo SDK 52+ + Expo Router v4 + Zustand |
| Web | Next.js 16 (App Router) + Tailwind + SWR + Recharts + Mapbox |
| Bazy danych | PostgreSQL 16 + MongoDB 7 + Redis 7 |
| CI/CD | GitHub Actions + EAS Build + Vercel |

## Kluczowe wzorce architektoniczne platformy (dokumentowane)

- **RBAC** — 4 role: `driver`, `owner`, `accountant`, `accounting_firm`
- **CompanyScopedMixin** — izolacja danych między firmami (tenant isolation)
- **TenantContextMiddleware** — przełączanie kontekstu firmy (header `X-Company-Context`)
- **AbstractFKIntegration** — wzorzec Strategy dla integracji z systemami FK
- **API-first** — schema OpenAPI z DRF → klient TS przez orval

## Konwencje

- Strona marketingowa (`landing/`) w języku polskim, komponenty React + Tailwind CSS 4 utility classes
- **Conventional Commits** — format: `<type>(<scope>): <opis>`
- **Git flow** — `feat/*` → `develop` → `main`

## Gałęzie i wdrożenie

```
feat/nazwa  ──PR──▶  develop  ──PR──▶  main  ──▶  Vercel (produkcja)
```

- **`main`** to produkcja. Vercel wdraża **wyłącznie stąd** — po scaleniu
  strona jest na busikm.pl w kilka minut.
- **`develop`** to gałąź domyślna w GitHubie, więc nowy PR celuje w nią sam
  z siebie. Tu ląduje codzienna praca. Landing nie ma osobnej gałęzi
  staging: jego stagingiem jest podgląd develop w Vercelu (projekt
  `busikm-docs` na koncie lukaszglowaczs-projects, adres
  `busikm-docs-git-develop-lukaszglowaczs-projects.vercel.app`). Środowisko
  Preview ma `NEXT_PUBLIC_IOS_W_SKLEPIE=1`. Zmienne `NEXT_PUBLIC_PANEL_URL`
  i `NEXT_PUBLIC_DEMO_URL` w Preview wskazują na wycofywany
  `staging.busikm.pl` i są do usunięcia: domyślne adresy to `app.busikm.pl`.
  Pozostałe zmienne (Firebase, GA, Klaviyo, Resend) są ustawione tylko
  w Production. Nowa zmienna zaczyna działać dopiero w kolejnym buildzie.
- **`feat/*`** — jedna gałąź na jedno zadanie, kasowana po scaleniu.
  Tak samo `fix/*`, `chore/*`, `docs/*`, `refactor/*`.

Obie długożyjące gałęzie mają zabezpieczenie: **nie da się ich usunąć ani
nadpisać force pushem**, a scalenie wymaga zielonego CI. Przegląd kodu nie
jest wymagany — projekt prowadzi jedna osoba.

Zabezpieczenie nie obejmuje administratora, więc w awarii da się je ominąć.
Ta furtka istnieje na wypadek zepsutego CI, nie do codziennego użytku.

### Wydanie na produkcję

```bash
git checkout develop && git pull
gh pr create --base main --title "release: <co wchodzi>"
gh pr merge <NR> --merge          # BEZ --delete-branch
```

⚠️ **Nigdy `--delete-branch` przy PR z `develop` do `main`.** Kasujemy
wyłącznie gałęzie `feat/*` i pokrewne, po ich scaleniu do `develop`.

## CI (`.github/workflows/ci.yml`)

Rusza przy każdym PR i pushu na `develop` i `main`. Cztery kontrole, każda
widzi coś, czego pozostałe nie:

| Kontrola | Co łapie |
|---|---|
| `tsc --noEmit` | Typy. Nie uruchamia kodu, więc widzi ścieżki, w które test nie wejdzie. |
| `npm run lint` | Wzorce. Typy się zgadzają, a kod i tak jest zły — nieaktualne domknięcie, stan ustawiany w efekcie. |
| `npm run build` | Prawda. Prerender wykonuje kod na serwerze i wywala się na rzeczach niewidocznych dla dwóch powyższych. |
| gitleaks | Sekrety. Repozytorium jest **publiczne** — klucz w historii jest jawny od pierwszej sekundy. |

Build **nie potrzebuje żadnych sekretów**: analityka, Firebase, Resend
i Klaviyo są opcjonalne, a strona bez nich cofa się do zachowania
zastępczego. Nie dokładaj do CI zmiennych, bez których build miałby padać —
to znaczyłoby, że strona przestała działać bez konfiguracji.

Skaner sekretów sprawdza **stan bieżący, nie historię**: w starych commitach
siedzą przykładowe tokeny JWT z usuniętej dokumentacji API i CI wisiałoby na
nich bez końca.

## Aktualizacja statystyk sprintów / ticketów

⚠️ **Strona `/roadmapa` i sekcja `STATUS PRODUKTU` nie zostały jeszcze przeniesione do `landing/`** — zniknęły razem z Astro. Do czasu ich odtworzenia jedynym miejscem ze statystykami postępu jest:

1. **`landing/src/content/llms/llms.txt`** — sekcja "Stan wdrożenia".

Po odtworzeniu roadmapy w Next.js dojdą dwa kolejne miejsca (strona roadmapy + sekcja statusu na stronie głównej) i **wszystkie trzeba będzie aktualizować razem** — pojedyncza zmiana tylko na roadmapie powoduje rozjazd narracji na stronie głównej.

Źródłem prawdy są zamknięte sprinty w Jirze (BusiKM Cloud, cloudId `5b62c056-d341-4ff3-90d4-8dd0a04df072`) — sprawdzaj przez `closedSprints()` JQL.

## UPDATE ROADMAP — pełen cykl aktualizacji

Komenda **`UPDATE ROADMAP`** (lub jej wariant po polsku) uruchamia pełną resynchronizację strony z aktualnym stanem Jiry, łącznie z **predykcją daty MVP** na podstawie rzeczywistego tempa pracy.

⚠️ **Stan po przejściu na Next.js**: strona roadmapy nie istnieje jeszcze w `landing/`. Kroki 1–4 (dane z Jiry, drift, predykcja MVP) wykonuj bez zmian — ich wynik jest potrzebny do `llms.txt`. Kroki 5 i 6.1–6.2 (restrukturyzacja kart sprintów i faz na stronie) wykonasz dopiero po odtworzeniu roadmapy w Next.js; do tego czasu aktualizujesz wyłącznie `landing/public/llms.txt`. Opis struktury `roadmapa.astro` poniżej zostaje jako specyfikacja tego, co trzeba odtworzyć.

### Krok 1 — pobierz dane z Jiry (Atlassian MCP)

Odpytaj Atlassian MCP (`searchJiraIssuesUsingJql`) i zapisz w pamięci roboczej:

- **Sprinty zamknięte**: nazwa, planowana data zakończenia (z poprzedniej wersji roadmapy — dopóki strony nie ma, weź ją z sekcji "Stan wdrożenia" w `llms.txt` albo z historii archiwum `BusiKM/busikm-docs`: `git show <commit>:site/src/pages/roadmapa.astro`), faktyczna `completeDate` (Jira), liczba `Done` ticketów.
- **Sprinty aktywne i przyszłe**: nazwa, planowane `startDate` / `endDate`.
- **Backlog**: liczba ticketów w statusach innych niż Done (mapowanie do "ticketów w backlogu").
- **Łączna liczba ticketów Done** (suma per sprint zamknięty).

### Krok 2 — policz drift (algorytm predykcji)

```
ORIG_MVP = "2026-05-30"   // pierwotna data MVP LIVE w roadmapie
```

Dla **każdego** zamkniętego sprintu policz:
```
delta_i = actual_complete_date - planned_end_date   // w dniach (ujemne = szybciej, dodatnie = wolniej)
```

**Drift kumulatywny** (jak daleko jesteśmy od pierwotnego planu w momencie ostatnio zamkniętego sprintu):
```
drift_total = delta_ostatniego_zamknietego_sprintu
```
(używamy ostatniego, bo sprinty są sekwencyjne — drift propaguje się do następnych)

**Drift per sprint** (czy systematycznie idziemy szybciej/wolniej, czy to chwilowe):
```
avg_drift = mean([delta_1, delta_2, ..., delta_n])
```

### Krok 3 — przesuń przyszłe sprinty

Dla każdego sprintu w `futureSprints` (jeszcze niezamkniętego):
```
new_start = planned_start + drift_total
new_end   = planned_end   + drift_total
```

Jeśli `avg_drift` jest spójnie ujemny lub dodatni (wszystkie ostatnie 3 sprinty miały ten sam znak driftu), dodaj **dodatkowy bufor**:
```
new_end_sprint_k = new_end + (k * avg_drift)
```
gdzie `k` to numer sprintu od ostatniego zamkniętego (sprinty oddalone w czasie kumulują niepewność).

### Krok 4 — przewidziana data MVP LIVE

```
predicted_MVP = last_future_sprint.new_end
```

Jeśli `|predicted_MVP - ORIG_MVP| <= 2 dni` → zostaw **30 maja 2026** (małe wahnięcia nie zmieniają komunikacji).

Jeśli odchylenie > 2 dni → zaktualizuj datę MVP wszędzie:
- format krótki: `"29 maj"`, `"3 cze"`, `"27 maj"` (skróty miesięcy: sty, lut, mar, kwi, maj, cze, lip, sie, wrz, paź, lis, gru)
- format długi: `"29-30 maja 2026"`, `"3-4 czerwca 2026"` (zakres 2 dni — pierwszy dzień to zakończenie ostatniego sprintu, drugi to bufor wdrożeniowy)

### Krok 5 — restrukturyzacja roadmapy (sprinty + fazy)

`roadmapa.astro` ma dwie sekcje:
- **"UKOŃCZONE SPRINTY"** — wszystkie zamknięte sprinty z datami faktycznego zakończenia.
- **"FAZY PRZED NAMI"** — pogrupowane przyszłe sprinty (Faza 1, Faza 2, …) z planowanymi datami.

**5a. Przenieś nowo zamknięte sprinty do "Ukończone sprinty"**

Dla każdego sprintu który właśnie został zamknięty (jest w Jirze `closed`, ale w `roadmapa.astro` siedzi w sekcji fazowej):
- Wytnij kartę z odpowiedniej fazy (zazwyczaj Faza 1).
- Wstaw na koniec sekcji "Ukończone sprinty" (chronologicznie).
- Zmień status: zwykły `DONE` badge (taki sam jak wszystkie pozostałe karty zamknięte). **NIE dodawaj badge "DONE · ŚWIEŻO" ani border-2 — to wygląda tandetnie.** Ostatni zamknięty sprint wygląda identycznie jak reszta.
- W tytule i podtytule karty wpisuj tylko nazwę sprintu, datę i liczbę ticketów. Bez dopisków typu "ukończony 4 maja" czy "ostatni ukończony sprint".

**5b. Renumeracja faz**

Jeśli **wszystkie** sprinty z Fazy 1 zostały zamknięte:
- Faza 1 znika z sekcji "Fazy przed nami" (jej sprinty siedzą już w "Ukończone").
- Faza 2 staje się **Fazą 1** (zmień nagłówek, identyfikator `id="faza-1"`, kolor jeśli zależy od indeksu, kolejność w tablicy `phases`).
- Faza 3 → Faza 2, Faza 4 → Faza 3, …
- Zaktualizuj wszystkie wewnętrzne odwołania (anchor linki `#faza-N`, etykiety w komponentach `<a href="#faza-...">`).

Jeśli faza jest **częściowo** zamknięta (część sprintów done, część nie) → numer fazy zostaje, w kartach zamknięte sprinty są wycięte (poszły do "Ukończone"), zostają tylko aktywne/przyszłe.

**5c. Liczba faz przed nami**

W hero (lub stat-pasie pod hero) jeśli jest komunikat typu "X faz do MVP" / "Faza 1 z 4" — przelicz po renumeracji:
- `total_phases_remaining = liczba_faz_z_co_najmniej_jednym_otwartym_sprintem`
- Zaktualizuj tekst.

### Krok 6 — update wszystkich plików

Zaktualizuj synchronicznie:

1. **`landing/src/content/llms/llms.txt`** — sekcja "Stan wdrożenia": dzisiejsza data, liczby, data MVP, lista zamkniętych sprintów. **To jedyny plik do aktualizacji, dopóki roadmapa nie wróci na stronę.**
2. *(po odtworzeniu roadmapy w Next.js)* strona roadmapy:
   - Hero stats: liczba ukończonych ticketów, `N/35` sprintów, ticketów w backlogu, data MVP LIVE (skrócona).
   - Tytuł hero "X sprintów za nami".
   - Sekcja "Ukończone sprinty" — wstawione nowe karty (krok 5a).
   - Sekcja "Fazy przed nami" — renumerowane (krok 5b), daty po driftowaniu (krok 3).
   - Wszystkie anchor linki (`#faza-1`, `#faza-2`, …) i komponenty `<a>` zsynchronizowane z nową numeracją.
3. *(po odtworzeniu sekcji `STATUS PRODUKTU` na stronie głównej)*:
   - Tytuł "X sprintów za nami. MVP LIVE …".
   - 4 karty (`ukończonych ticketów`, `N/35 sprintów gotowych`, `3 integracje FK`, skrócona data MVP).

### Krok 7 — raport zmian

Po aktualizacji wypisz krótkie podsumowanie:
```
Drift: -2 dni (szybciej niż plan)
Zamknięte: S6b (132 ticketów łącznie, +8 vs poprzednia synchronizacja)
Faza 1 zamknięta → Faza 2 staje się Fazą 1
MVP: 30 maja 2026 → 28 maja 2026 (skrót: "28 maj")
Pliki: llms.txt
```

Następnie zaproponuj commit (`fix(roadmap): sync sprint X done · MVP shifted to …`) i czekaj na komendę commitu — nie commituj automatycznie.

### Edge cases

- **Brak `completeDate` w Jirze** dla sprintu oznaczonego jako closed → użyj `endDate` (planowanej).
- **Wszystkie zamknięte sprinty mają `delta = 0`** → drift = 0, nie ruszaj dat.
- **Drift > 14 dni** → sygnał ostrzegawczy, dopytaj użytkownika czy datę MVP rzeczywiście przesuwać tak mocno.
- **Sprinty rozłożone na fazy** (np. Faza 1 / Faza 2 w `roadmapa.astro`) → drift propaguje przez WSZYSTKIE następne sprinty bez względu na fazę.
