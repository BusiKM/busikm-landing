# 04 · Strona główna — sekcja po sekcji

Treść gotowa do wklejenia. Nagłówki są dobrane pod rytm — jeśli je zmieniasz, zmieniaj
całe zdanie, nie pojedyncze słowa.

**Rytm tła:** J = jasna (`paper`), C = ciemna (`ink`). Naprzemiennie, ciemna sekcja to
moment, w którym chcemy, żeby ktoś się zatrzymał.

**Makiety:** wszędzie, gdzie niżej jest napisane „makieta”, do czasu powstania kodu stoi
**ramka zastępcza** z opisem zawartości i nazwą pliku do podmiany. Ramki, nazwy plików
i oprawa graficzna każdej sekcji — w `08-makiety-i-zdjecia.md`.

| # | Sekcja | Tło | Odpowiada na pytanie |
|---|---|---|---|
| 1 | Nawigacja | — | — |
| 2 | Hero | J | Co to jest? |
| 3 | Cztery rzeczy, których nie będziesz już robił | J | Czy to o mnie? |
| 4 | Cztery osoby. Jeden system | **C** | Kto z tego korzysta u mnie? |
| 5 | Trzy ruchy | J | Jak to działa? |
| 6 | Dyspozytornia | J | Jak wygląda mój dzień? |
| 7 | Aplikacja kierowcy | **C** | Czy kierowca to ruszy? |
| 8 | Zlecenie → faktura → klient | J | Co z fakturami? |
| 9 | Ile zostaje | **C** | Czy ja na tym zarabiam? |
| 10 | Mapa i trasa | J | Gdzie są moi ludzie? |
| 11 | Czas pracy i przerwy | **C** | Czy coś przeoczymy? |
| 12 | Koszty i paragony | J | Co z tą reklamówką? |
| 13 | Koniec miesiąca | **C** | Co z księgową? |
| 14 | Dokumenty i terminy | J | Co mi wygaśnie? |
| 15 | Rzeczy, które widać dopiero w robocie | **C** | Czy ktoś o tym pomyślał? |
| 16 | Demo | J | Mogę zobaczyć bez zobowiązań? |
| 17 | Pierwszy dzień | J | Ile mi to zajmie? |
| 18 | Jedna faktura zamiast czterech | J | Za co płacę? |
| 19 | Cennik | J | Ile? |
| 20 | Twoje dane zostają Twoje | **C** | A jak coś pójdzie nie tak? |
| 21 | Pytania | J | *(reszta obiekcji)* |
| 22 | Finał | **C** | Jak zacząć? |
| 23 | Stopka | **C** | — |

---

## 1 · Nawigacja

Opisana w `03`. Dwa rozwijane menu z korzyściami, Cennik, Pomoc, „Zaloguj się”,
niebieski przycisk „Zobacz demo”.

---

## 2 · Hero — J

> **Zmiana 18.11.2026: hero to baner marki.** Wygląda jak okładka na Facebooku i baner na YouTube:
> niebieskie tło (`blue`) z przyciemnionymi bokami, pierwsza linia nagłówka biała, druga
> jasnoniebieska (`blue-mist`, #B9CEFF), podtytuł i nadtytuł białe z przezroczystością.
> Przyciski: „Zobacz demo” biały z niebieskim tekstem, „Zapisz się na start” z białym obrysem.
> Niebieski schodzi do połowy laptopa, niżej zaczyna się jasna strona. To standard: nowy baner
> (Facebook, YouTube, obrazek do udostępniania) powtarza te kolory i dwukolorowy nagłówek.
> Kod: `landing/src/components/sections/Hero.tsx`.

> **Zmiana 18.11.2026: hero premiery BusiKM Kierowca na Androida.** Na czas startu w Google Play
> hero ogłasza aplikację. Kolory banera marki zostają, zmienia się treść i scena:
>
> - nad nagłówkiem ikona aplikacji pod jasnym światłem (gradient radialny) i pigułka
>   „Nowość” + „Dla kierowców Twojej firmy”,
> - nagłówek „BusiKM Kierowca” / „już na system Android™.” (od 19.11.2026), druga linia w `blue-mist`; ™ przy
>   pierwszym „Android” wymagają wytyczne marki Android,
> - podtytuł mówi wprost, że kierowca loguje się kodem zaproszenia od firmy, więc sama
>   aplikacja nie wystarczy do założenia konta,
> - główny przycisk to oficjalna odznaka Google Play w języku strony (`odznakaGooglePlay`:
>   `/sklepy/google-play-pl.png` „POBIERZ Z”, `/sklepy/google-play-en.png` „GET IT ON”,
>   oba pliki bez zmian z play.google.com/intl/en_us/badges;
>   link z `linkGooglePlay('hero')`), obok biały „Zobacz demo”; „Zapisz się na start” zszedł
>   z hero (zostaje w nawigacji i niżej na stronie),
> - pod przyciskami „Wersja na iPhone wkrótce.” i nota o demo, bez dat.
>
> **Po publikacji w App Store** (flaga `NEXT_PUBLIC_IOS_W_SKLEPIE=1`, `src/content/sklepy.ts`):
> nagłówek „BusiKM Kierowca” / „już w App Store i Google Play.”, w miejscu przycisków dwie
> oficjalne czarne odznaki tej samej wysokości (App Store pierwsza, `OdznakiSklepow`), bez
> „Zobacz demo” (jest w pasku nawigacji) i bez robota Androida (`robotWHero`). Pod
> odznakami: „Konto firmy zakładasz sam, pierwsze 14 dni bez opłat.” Wytyczne Apple
> dopuszczają jedną odznakę App Store na układ, więc stopka ma zamiast odznak kafel
> z odnośnikami tekstowymi do obu sklepów (`KafelAplikacji`).
>
> **Ikony w tle** (`landing/src/components/sections/IkonyStartu.tsx`): oficjalny robot Androida
> w 3D od Google (`/marki/android-robot-3d.png`, licencja CC BY 3.0) i ikona BusiKM Kierowca,
> rozsypane w trzech planach jak w obiektywie: z tyłu małe, rozmyte i przygaszone, z przodu
> duże i ostre. Unoszą się powoli (`.ikona-unosi` w `globals.css`) i przesuwają za kursorem,
> tym mocniej, im bliżej stoją. Przy „ogranicz ruch” stoją w miejscu. Na telefonie widać trzy
> ikony w prawym górnym rogu, reszta znika poniżej `lg`.
>
> **Czego tu nie ma i dlaczego:** samodzielnej ikony Google Play (Google pozwala jej używać tylko
> w oficjalnej odznace) ani napisu „android” (logotyp jest zastrzeżony do użytku Google).
> Robot w pliku ma 303 px szerokości, więc na stronie najwyżej 150 px, żeby na ekranie retina
> nie był powiększany ponad oryginał.
>
> **Zmiana 19.11.2026: uwagi zespołu marki Android** (Partner Marketing Hub, zgłoszenie
> a384508e8b7b, runda 1). Wprowadzone:
>
> - nazwy „Android” nie odmieniamy: „już na system Android™.”, „z systemem Android”,
>   nigdy „na Androida”, „z Androidem”; ™ przy pierwszym albo najbardziej widocznym użyciu,
> - „w Google Play” zamiast „z Google Play” w tekstach (odznaka zostaje oficjalna),
> - wokół odznaki Google Play wolne pole co najmniej 1/4 jej wysokości (w hero odstęp 24 px),
> - unoszące się roboty usunięte, w tle zostają ikony BusiKM Kierowca; plik
>   `android-robot-3d.png` usunięty,
> - głowa robota wolno tylko przy krawędzi (podstawa równo z krawędzią, cała, bez
>   przycięcia) i zawsze ze znakiem słownym Android po przeciwnej stronie. W hero: głowa
>   z lewej krawędzi banera, logo „Android” przy prawej (`MarkaAndroid` w `Hero.tsx`).
>   Na telefonie głowa wychodzi z prawej krawędzi na wysokości ikony aplikacji, a logo
>   „Android” stoi nad ikoną przy lewej; dwie ikony BusiKM z prawego górnego rogu wtedy
>   znikają (`ustepujeMarce` w `IkonyStartu.tsx`). Logo nie stoi obok ikony aplikacji, żeby
>   nie wyglądało jak wspólny znak BusiKM i Android. Pliki z Partner Marketing Hub są poufne do akceptacji Google, a repo jest
>   publiczne, więc ich tu nie ma; włącza je przełącznik `markaAndroid` w
>   `src/content/sklepy.ts` (lokalnie `NEXT_PUBLIC_MARKA_ANDROID=1`),
> - nota w stopce: „Android i Google Play są znakami towarowymi Google LLC.”, nota
>   o licencji robota tylko razem z głową robota,
> - bez nazw Mapy Google, Waze i Android Auto na całej stronie (każda wymagałaby osobnej
>   akceptacji): „nawigacja, której kierowca używa na co dzień”, „ekran w kabinie”.
>   Uwaga: makiety ekranu „Czym nawigujesz?” nadal pokazują logo aplikacji map.
>
> **Powrót do hero marki** po okresie startu: treść poprzedniego hero („Kierowca jedzie. Reszta
> dzieje się sama.”) jest w historii gita, w commicie przed zmianą „hero premiery”.

> **Zmiana 16.12.2026: hero marki wraca na tło premiery.** To jest stan obecny, wcześniejsze
> uwagi w tej ramce to historia. Niebieska scena z ikonami BusiKM Kierowca i pulpitem
> wychodzącym z banera zostaje bez zmian, a treść mówi do właściciela firmy. Główne przyciski
> prowadzą do konta i dema, odznaki sklepów pod nimi są dla kierowcy. Hero nie zależy już od
> flagi App Store poza tym, które odznaki pokazuje `OdznakiSklepow`. Głowa robota, logo
> Android, komponent `MarkaAndroid`, `ustepujeMarce` i przełączniki `markaAndroid`
> i `robotWHero` (`NEXT_PUBLIC_MARKA_ANDROID`) są usunięte, razem z notą o licencji robota.

**Nadtytuł** *(biały, tylko na komputerze)*
> Busy 2,5-3,5 t, transport krajowy i międzynarodowy

**Nagłówek** *(display, druga linia w `blue-mist`)*
> Kierowca jedzie.
> Reszta dzieje się sama.

**Podtytuł** *(lead)*
> Zlecenia, trasy, koszty, faktury i komplet dla księgowej w jednym miejscu.
> Kierowca ma telefon w kieszeni, Ty masz robotę zrobioną.

Na telefonie tylko pierwsze zdanie, żeby odznaki sklepów było widać od razu.

**Przyciski:** `Załóż konto` (biały) i `Zobacz demo` (obrysowany)

**Pod przyciskami, drobnym** *(liczba z `LIMITY` w `content/cennik.ts`)*
> Do 3 busów za darmo, bez limitu czasu i bez karty.

**Nad odznakami sklepów, na środku:**
> Jesteś kierowcą? Pobierz aplikację BusiKM Kierowca.

**Makieta:** pulpit właściciela wychodzi z niebieskiego banera na jasną stronę, obok telefon
z ekranem „Dziś”.

**Animacja:** sekwencja wejścia (nagłówek → podtytuł → przyciski → makieta),
makieta unosi się i lekko powiększa. Przy przewijaniu delikatnie odjeżdża w górę.
Szczegóły w `06`, poziom 2.

---

## 3 · Cztery rzeczy, których nie będziesz już robił — J

> **Zmiana 16.11.2026:** sekcja nie stoi już osobno. Same zdania bez obrazu źle się czytały tuż pod hero, więc każde „przed” trafiło jako dopisek „Koniec z:” do ruchu, którego dotyczy, w sekcji „Trzy ruchy” (z ekranami aplikacji). Kod: `landing/src/components/sections/TrzyRuchy.tsx`.

Wąski pas tuż pod hero, tło `mist`. Bez makiety, sama typografia.

**Nagłówek** *(h2)*
> Cztery rzeczy, których nie będziesz już robił.

Cztery kolumny, każda: przekreślone zdanie „przed” i zdanie „po”.

| Przed | Po |
|---|---|
| ~~Dzwonisz do kierowcy: „gdzie jesteś?”~~ | Widzisz go na mapie |
| ~~Wieczorem przepisujesz do Excela~~ | Liczy się samo, w trakcie |
| ~~Zbierasz paragony z reklamówki~~ | Kierowca robi zdjęcie w trasie |
| ~~Odpisujesz księgowej, czego brakuje~~ | Dostaje komplet jednym przyciskiem |

**Animacja:** cztery kolumny wchodzą kaskadą, przekreślenie „przed” rysuje się
od lewej do prawej, gdy kolumna staje się widoczna.

---

## 4 · Cztery osoby. Jeden system — C

Sekcja przyklejona *(sticky)*. To jest odpowiedź na „kto z tego korzysta u mnie”.

**Nadtytuł** *(caption, wersaliki, szary)*: CZTERY ROLE

**Nagłówek**
> Cztery osoby. Jeden system.
> Każdy widzi swoje.

Cztery zakładki przełączane przewijaniem — po lewej nazwa roli i korzyść,
po prawej makieta jej ekranu.

**Właściciel** · przeglądarka
> **Widzisz, ile zostaje. Dziś, nie po miesiącu.**
> Przychód, koszty i zysk na pierwszym ekranie po zalogowaniu. Cała flota na mapie.
> Marża na każdym kursie z osobna.

**Dyspozytor** · przeglądarka
> **Cały dzień pracy na jednym ekranie.**
> Zlecenia, mapa, kierowcy i rozmowa obok siebie. Przypisujesz kierowcę i pojazd,
> trasa układa się sama.

**Księgowa** · przeglądarka
> **Koniec miesiąca w jednym kliknięciu.**
> Komplet dokumentów za wybrany miesiąc, w formacie jej programu. Zamyka miesiąc
> i nikt nie zmienia już danych wstecz.

**Kierowca** · telefon
> **Rusz. Resztą zajmuje się telefon.**
> Zlecenie, nawigacja, przerwy i koszty w jednej aplikacji. Bez zakładania konta,
> bez wpisywania czegokolwiek w trasie.

**Pod spodem, drobnym:**
> Jesteś właścicielem i dyspozytorem w jednej osobie? Normalne.
> Przełączasz widok jednym kliknięciem.

**Animacja:** sekcja trzyma się ekranu przez cztery „takty” przewijania,
makieta po prawej podmienia się z przejściem, aktywna rola podświetla się po lewej.
Szczegóły w `06`, poziom 3.

---

## 5 · Trzy ruchy — J

**Nagłówek**
> Trzy ruchy. Reszta dzieje się bez Ciebie.

Trzy kolumny z numerami.

**01 — Kierowca rusza**
> Włącza trasę w telefonie. Robi zdjęcie licznika. Tyle.

**02 — Dane same lecą**
> Trasa, kilometry, czas pracy, paragony. Wszystko ląduje u Ciebie — nawet wtedy,
> gdy kierowca nie ma zasięgu.

**03 — Miesiąc się zamyka**
> Faktury dla klientów, koszty, przebieg i komplet dla księgowej. Jednym przyciskiem.

**Animacja:** kolumny kaskadą co 90 ms, numery liczone od zera.

---

## 6 · Dyspozytornia — J

**Nagłówek**
> Cały dzień pracy na jednym ekranie.

**Treść**
> Zlecenia, mapa, kierowcy i rozmowa — obok siebie. Nie przełączasz zakładek
> i nie szukasz numeru w telefonie. Przypisujesz kierowcę i pojazd, a system podpowiada,
> kto ma wszystko ważne.

**Trzy punkty**
- Zlecenie od przyjęcia po rozliczenie, w jednym miejscu
- Kierowca i pojazd przypisani w dwie sekundy
- Rozmowa z kierowcą bez wychodzenia z ekranu

**Podpis techniczny** *(szary, drobny)*
> Dyspozytor ma w BusiKM własne stanowisko i własny dostęp — widzi to,
> czego potrzebuje do prowadzenia tras.

**Makieta:** jeden szeroki ekran podzielony na trzy części — lista zleceń po lewej,
mapa w środku, panel kierowcy z rozmową po prawej.

**Link:** `Zobacz, jak pracuje dyspozytor →` `/co-robi/dyspozytornia`

---

## 7 · Aplikacja kierowcy — C, pełny ekran

Najważniejsza sekcja dla obiekcji „mój kierowca tego nie ruszy”.

**Nadtytuł** *(caption, wersaliki)*: BUSIKM KIEROWCA · iPHONE I ANDROID

**Nagłówek**
> Cały dzień pracy w jednej aplikacji.

**Treść**
> Kierowca dostaje kod, wpisuje go raz i jest w środku. Nie zakłada konta,
> nie wymyśla hasła, nie dzwoni do Ciebie z pytaniem, jak się zalogować.

**Sześć punktów** — dwa rzędy po trzy, każdy z małą ikoną:

| | |
|---|---|
| **Nawigacja jest w środku** | Trasa ze zlecenia prowadzi go od razu. Nie przeskakuje między aplikacjami |
| **Koszt jednym przyciskiem** | Zatankował, pstryknął, jedzie dalej |
| **Działa bez zasięgu** | Tunel, góry, terminal promowy. Wszystko dośle, gdy złapie sygnał |
| **Widzi, co czeka na wysłanie** | Żadnego zgadywania, czy dane doszły |
| **Sześć języków** | Kierowca czyta w swoim języku, nie w Twoim |
| **Tryb nocny** | O trzeciej nad ranem ekran nie razi w oczy |

**Na dole:** dwie odznaki sklepów z prawdziwymi znakami — jabłko App Store i czterokolorowy
trójkąt Google Play. Aplikacja nie jest jeszcze opublikowana, więc odznaki nie prowadzą nigdzie;
adresy dodajemy po wydaniu (`StoreBadges`, tablica `stores`).

**Makieta:** dwa telefony pod lekkim kątem. Lewy — nawigacja z trasą i kartą zlecenia
u dołu. Prawy — ekran dodawania kosztu ze zdjęciem paragonu. Oba w trybie nocnym,
podświetlone od dołu.

**Link:** `Zobacz aplikację kierowcy →` `/co-robi/aplikacja-kierowcy`

---

## 8 · Zlecenie → faktura → klient — J

**Nagłówek**
> Ze zlecenia robi się faktura.
> Klient ma ją, zanim wrócisz do biura.

**Treść**
> Zlecenie i faktura to jedno. Kierowca kończy kurs, Ty sprawdzasz kwotę i wysyłasz —
> plik na mail klienta i zgłoszenie do systemu e-faktur, jednym kliknięciem.
> Nic nie przepisujesz.

**Trzy punkty**
- Faktura powstaje z danych zlecenia
- Wysyłka do klienta i do systemu e-faktur — jedno kliknięcie
- Korekty i zaliczki idą tą samą ścieżką

**Makieta:** karta zlecenia po lewej, faktura po prawej, między nimi strzałka.
Na fakturze przycisk „Wyślij”, obok dwa znaczniki: „mail” i „e-faktura”.

**Link:** `Zobacz, jak działają faktury →` `/co-robi/zlecenia-i-faktury`

---

## 9 · Ile zostaje — C

**Nagłówek**
> Wiesz, ile zostaje.
> Na tym kursie. Dziś.

**Treść**
> Fracht minus paliwo, opłaty drogowe, hotel i dieta kierowcy. Kierowca dodaje paragon
> w trasie — liczba na Twoim ekranie zmienia się od razu. Nie na koniec kwartału.

**Trzy punkty**
- Przychód, koszty i zysk na pulpicie, na bieżąco
- Marża na każdym zleceniu z osobna
- Koszty w obcych walutach przeliczone po kursie z dnia

**Makieta:** karta jednego zlecenia — Warszawa → Mediolan — z rozbiciem kosztów
w wierszach i dużą liczbą zysku na dole. Obok mały wykres dzienny.

**Animacja:** liczba zysku liczy się od zera; po chwili do listy „dopada” nowy koszt
i liczba przelicza się w dół. To jest ta jedna animacja, którą warto zrobić dokładnie.

**Link:** `Zobacz rentowność →` `/co-robi/rentownosc`

---

## 10 · Mapa i trasa — J

**Nagłówek**
> Klient pyta, gdzie jest ładunek.
> Odpowiadasz w pięć sekund.

**Treść**
> Każdy bus na mapie, na żywo. Klikasz — widzisz kierowcę, zlecenie i o której będzie
> na miejscu.

**Druga część sekcji, mniejszy nagłówek** *(h3)*
> Trasa układa się sama.

> System proponuje przejazd i bierze pod uwagę, co się dzieje na drodze. Coś się zmienia
> w trakcie — poprawiasz trasę u siebie, a kierowca ma nową wersję w telefonie
> w tej samej chwili.

**Makieta:** mapa Europy z linią trasy i trzema znacznikami pojazdów; jeden dymek
z numerem rejestracyjnym, kierowcą i godziną dojazdu.

**Link:** `Zobacz mapę i trasy →` `/co-robi/trasy-i-mapa`

---

## 11 · Czas pracy i przerwy — C

**Nagłówek**
> Wiesz, kiedy kierowca musi stanąć.
> Zanim stanie za późno.

**Treść**
> Jazda, przerwy i odpoczynki liczą się same. Kierowca dostaje przypomnienie wcześniej,
> nie po fakcie. Ty widzisz to samo, ze swojego biura.

**Trzy punkty**
- Liczniki działają też wtedy, gdy telefon nie ma zasięgu
- Miesięczna karta czasu pracy gotowa do wydruku
- Dni w każdym kraju liczone z trasy, nie z notatek kierowcy

**Druga część sekcji, mniejszy nagłówek** *(h3)*
> Tachograf zapisuje. BusiKM pokazuje.

> Tachograf jest wymagany i robi swoje — rejestruje. BusiKM go nie zastępuje i nie udaje.
> Jest po to, żeby kierowca **widział na ekranie**, ile jeszcze może jechać i kiedy musi
> stanąć. Wcześniej, a nie po fakcie.

**Makieta:** trzy pierścienie postępu (jazda, przerwa, odpoczynek), obok lista kierowców
ze statusem: *w normie · przerwa za 40 min · odpoczynek*.

**Link:** `Zobacz czas pracy →` `/co-robi/czas-pracy`

---

## 12 · Koszty i paragony — J

**Nagłówek**
> Reklamówka paragonów. Do wyrzucenia.

**Treść**
> Kierowca robi zdjęcie na stacji. Kwota, data i sprzedawca wpisują się same,
> a koszt trafia do właściwego zlecenia i właściwego pojazdu.

**Trzy punkty**
- Paliwo, opłaty drogowe, hotel, prom, parking, naprawa
- Obca waluta przeliczona automatycznie, po kursie z dnia
- Zdjęcie zostaje jako dowód — nikt niczego nie szuka po miesiącu

**Makieta:** telefon ze zdjęciem paragonu, obok wypełniony formularz z polami
podświetlonymi na zielono jako rozpoznane.

**Link:** `Zobacz koszty →` `/co-robi/koszty-i-paragony`

---

## 13 · Koniec miesiąca — C

**Nagłówek**
> Księgowa dostaje komplet.
> Jednym przyciskiem.

**Treść**
> Wybiera miesiąc, klika raz i ma wszystko: sprzedaż, koszty, przebieg, delegacje
> i czas pracy. W formacie, który wczyta do programu, którego już używa.

**Trzy punkty**
- Insert, Comarch Optima, Symfonia albo zwykły arkusz
- System sam mówi, czego brakuje — zanim plik pójdzie dalej
- Zamyka miesiąc i nikt nie zmienia już danych wstecz

**Pod spodem, drobnym:**
> Księgowa może być z zewnątrz. Zapraszasz ją mailem, dostaje własny dostęp
> i widzi tylko to, co powinna.

**Makieta:** lista dziewięciu zestawień z licznikami pozycji, u góry jeden duży przycisk
„Pobierz komplet za sierpień”, obok wybór formatu.

**Link:** `Zobacz, co dostaje księgowa →` `/co-robi/dane-dla-ksiegowej`

---

## 14 · Dokumenty i terminy — J

**Nagłówek**
> Nic nie wygaśnie po cichu.

**Treść**
> Ubezpieczenie, przegląd, licencja, prawo jazdy, badania kierowców. System pilnuje dat
> i mówi wcześniej — Tobie i kierowcy.

**Trzy punkty**
- Wszystko w jednym miejscu: pojazdy, firma, kierowcy
- Przypomnienie na długo przed terminem — Tobie i kierowcy
- Jeden ekran pokazuje, co wymaga uwagi w tym miesiącu

**Makieta:** lista dokumentów posortowana po dniach do końca ważności,
z paskami statusu w trzech kolorach. **To jedyne miejsce na stronie z kolorem `amber`** —
dokument, który zaraz wygaśnie.

**Link:** `Zobacz dokumenty i terminy →` `/co-robi/dokumenty-i-terminy`

---

## 15 · Rzeczy, które widać dopiero w robocie — C

Siatka ośmiu kafelków, każdy: krótki nagłówek i jedno zdanie. Bez makiet.
To sekcja, która buduje zaufanie do produktu jako do czegoś **przemyślanego**.

**Nagłówek**
> Rzeczy, które widać dopiero w robocie.

| Kafelek | Zdanie |
|---|---|
| **Tryb nocny** | W telefonie kierowcy i w przeglądarce. Oczy podziękują — Twoje i jego |
| **Sześć języków** | Kierowca z Ukrainy, Rumunii czy Mołdawii czyta w swoim |
| **Bez zasięgu też działa** | Dane czekają w telefonie i dosyłają się same |
| **System sam się odzywa** | Dostajesz powiadomienie, gdy coś wymaga uwagi. Nie musisz zaglądać |
| **Nic nie instalujesz** | Otwierasz w przeglądarce — na laptopie i na telefonie |
| **Na starcie nie przytłacza** | Widzisz tylko to, co potrzebne. Reszta pojawia się z czasem |
| **Widać, kto co zmienił** | Każda zmiana ma autora i godzinę |
| **Dane zostają w Europie** | I zostają Twoje — także po rezygnacji |

---

## 16 · Demo — J

**Nagłówek**
> Nie wierz na słowo. Wejdź i poklikaj.

**Treść**
> To prawdziwa aplikacja z przykładową firmą. Bez zakładania konta, bez podawania
> czegokolwiek. Niczego nie zepsujesz — dane wracają do porządku każdej nocy.

**Cztery kafelki: co warto zobaczyć w środku**
- Pulpit z zyskiem miesiąca
- Dyspozytornia z mapą
- Zlecenie, z którego powstaje faktura
- Komplet dokumentów dla księgowej

**Przycisk:** `Wejdź do demo` (niebieski)
---

## 17 · Pierwszy dzień — J *(tło `mist`)*

**Nagłówek**
> Pierwsza trasa jeszcze dziś.

Trzy kroki w rzędzie, z czasem przy każdym.

**Dodajesz pojazd** · 2 minuty
> Numer rejestracyjny i tyle. Resztę uzupełnisz kiedyś przy kawie.

**Zapraszasz kierowcę** · 1 minuta
> Dostaje kod. Wpisuje go w aplikacji i już jest w środku.

**Kierowca rusza** · od razu
> Pierwsza trasa pojawia się u Ciebie na ekranie tego samego dnia.

**Pod spodem, drobnym:**
> Nie ma wdrożenia, szkolenia ani spotkania z handlowcem.

---

## 18 · Jedna faktura zamiast czterech — J

**Nagłówek**
> Jedna faktura zamiast czterech.

Dwie kolumny, bez nazw konkurencji i bez cen cudzych produktów.

**Dziś płacisz osobno za:**
> lokalizator w busie · program do rozliczania czasu pracy ·
> system do zleceń i faktur · arkusz, który prowadzisz sam

**Z BusiKM:**
> Jedno konto. Jeden rachunek. Wszystko rozmawia ze sobą.

---

## 19 · Cennik — J

Porównanie lewa/prawa zaakceptowane przez właściciela 16.12.2026. Zastąpiło karty planów.

**Nagłówek**
> Zacznij za darmo.
> Dokup to, czego używasz.

**Podtytuł**
> Darmowy plan nie ma daty końca i pozwala sprawdzić każdą funkcję.

**Przełącznik:** Miesięcznie / Rocznie, obok „Rocznie 2 miesiące gratis”, nie procent.

**Porównanie** (`components/pages/cennik/Porownanie.tsx`): z lewej **Darmowy** za 0 zł, z prawej
niebieska kolumna **Wszystko w jednym** z ceną netto, brutto i sumą modułów kupionych osobno
w tym samym okresie. Dziewięć wierszy: pojazdy, osoby w biurze, kierowcy, zlecenia i CMR,
godzina przyjazdu na żywo, faktury z KSeF, dokumenty AI, paczka dla księgowej, dokumenty diet.
Na telefonie nazwa wiersza stoi nad dwiema komórkami.

Wszystkie liczby, ceny i wiersze są w `content/cennik.ts` (`LIMITY`, `porownanie`); wiersz
z `glowny: true` trafia na stronę główną, `/cennik` pokazuje wszystkie. Nie wpisuj ich tutaj
ani w komponencie. Układ z siatki ma role tabeli, żeby czytnik ekranu czytał nazwę wiersza
i kolumny przy każdej liczbie.

**Przyciski:** `Załóż konto` i `Wybierz pakiet`, ta sama szerokość i wysokość, jedna linia.

**Pod porównaniem:** odsyłacz „Zobacz pełne porównanie i pojedyncze moduły” do `/cennik`
i zdanie o cenach netto.

---

## 20 · Twoje dane zostają Twoje — C

**Nagłówek**
> Twoje dane zostają Twoje.

Cztery krótkie punkty w rzędzie:
- Trzymamy je w Europie
- Kopia zapasowa codziennie
- Rezygnujesz — pobierasz wszystko, w komplecie
- Widać, kto co zmienił i kiedy

**Pod spodem, drobnym:** linki do dokumentów prawnych w stopce.

---

## 21 · Pytania — J

Akordeon, domyślnie zamknięty. Dziewięć pozycji — to są prawdziwe obiekcje,
w kolejności, w jakiej padają.

**Czy naprawdę jest za darmo?** (od 16.12.2026)
> Tak, do 3 busów, bez limitu czasu i bez karty. Płacisz dopiero, gdy sam dokupisz moduł.

**Mój kierowca tego nie ruszy.**
> Kierowca ma trzy przyciski: rusz, zrób zdjęcie, zakończ. Dostaje kod, wpisuje go raz
> i jest w środku — nie zakłada konta i nie wymyśla hasła. Aplikacja jest w jego języku.

**Czy moja księgowa będzie musiała się przestawiać?**
> Nie. Pobiera plik i wczytuje do programu, którego już używa — Insert, Comarch, Symfonia
> albo zwykły arkusz. Jeśli jest z zewnątrz, zapraszasz ją mailem.

**Mam już lokalizator w busach.**
> To zostaw go albo wypowiedz — jak wolisz. BusiKM pokazuje pozycję z telefonu kierowcy
> i łączy ją z tym, czego lokalizator nie umie: ze zleceniem, kosztami i rozliczeniem.

**Mam tachograf. Po co mi jeszcze to?**
> Tachograf zapisuje, bo musi. BusiKM pokazuje — kierowca widzi na ekranie, ile jeszcze
> może jechać i kiedy musi stanąć, a Ty widzisz to samo z biura. To nie to samo urządzenie
> i nie ta sama robota.

**Co, gdy kierowca nie ma zasięgu?**
> Aplikacja pracuje dalej i zapisuje wszystko w telefonie. Kierowca widzi, co czeka
> na wysłanie. Gdy złapie sygnał, dane dojeżdżają same.

**Ile trwa uruchomienie?**
> Dodajesz pojazd, zapraszasz kierowcę, kierowca instaluje aplikację.
> Pierwsza trasa pojawia się u Ciebie tego samego dnia.

**Czy dyspozytor widzi, ile zarabiam?**
> Nie musi. Dyspozytor prowadzi trasy i zlecenia. Pieniądze widzi właściciel
> i osoba od rozliczeń.

**Czy przyczepa liczy się jako pojazd?**
> Nie. Do limitu pojazdów liczą się tylko pojazdy z silnikiem.

**Co z danymi, gdy zrezygnuję?**
> Zostają Twoje. Pobierzesz je w komplecie, w formatach do wczytania gdzie indziej.

---

## 22 · Finał — C

**Nagłówek** *(display, wyśrodkowany)*
> Zacznij od jednej trasy.

**Podtytuł**
> Za darmo do 3 busów. Bez umowy. Bez dzwonienia do handlowca.

**Przyciski:** `Załóż konto` (niebieski) i `Zobacz demo` (obrysowany)

---

## 23 · Stopka — C

Cztery kolumny wg `03`, pasek dolny z danymi firmy.
