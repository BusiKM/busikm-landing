import { LIMITY, VAT_PROCENT } from '@/content/cennik';
import type { Artykul } from '@/content/pomoc/typy';

/** Konto, zespół, uprawnienia, bezpieczeństwo i płatności. */
export const artykulyKonto: Artykul[] = [
  {
    slug: 'zespol-i-role',
    kategoria: 'konto',
    tytul: 'Zespół i uprawnienia',
    lead: 'Kto co widzi i skąd się bierze w systemie - osoby z biura zapraszasz z ustawień, kierowcę dodajesz w module Kierowcy.',
    role: ['wlasciciel'],
    gdzie: 'Ustawienia → Zespół i dostęp',
    rozdzialy: [
      {
        tytul: 'Role',
        bloki: [
          {
            typ: 'tabela',
            naglowki: ['Rola', 'Co robi'],
            wiersze: [
              ['Właściciel', 'Wszystko, także konta bankowe, zespół, plan i KSeF'],
              ['Księgowa', 'Faktury, koszty, rozliczenia i dane firmy; konta, plan i flotę tylko ogląda'],
              ['Dyspozytor', 'Zlecenia, dyspozytornia, auta i kierowcy, bez kwot i faktur'],
              ['Kierowca', 'Tylko aplikacja na telefonie; dodajesz go w module Kierowcy'],
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Każda osoba ma jedną rolę. W małej firmie właściciel jest zwykle też dyspozytorem - jego konto ma dostęp do wszystkiego, więc nie potrzebuje drugiego.',
          },
          {
            typ: 'uwaga',
            tresc: 'Zespół i dostęp widzi tylko właściciel.',
          },
        ],
      },
      {
        tytul: 'Zaproszenie do zespołu',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Wejdź w Ustawienia → Zespół i dostęp' },
              { tytul: 'Kliknij Zaproś osobę' },
              {
                tytul: 'Podaj adres e-mail i wybierz rolę',
                opis: 'Księgowa, Dyspozytor albo Właściciel. Wyślemy e-mail z linkiem do ustawienia hasła. Link działa 7 dni.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Zaproszenia, których nikt jeszcze nie przyjął, widzisz na tej samej stronie, w sekcji Zaproszenia czekające na przyjęcie. Kierowców tu nie ma - dodajesz ich w module Kierowcy, a zaproszenie do aplikacji wychodzi na końcu kreatora.',
          },
        ],
      },
      {
        tytul: 'Zmiana roli i odbieranie dostępu',
        bloki: [
          {
            typ: 'lista',
            punkty: [
              'Rolę zmieniasz przy osobie na liście. Zmiana działa od razu, bez ponownego logowania, i zapisuje się w Historii zmian.',
              'Gdy współpraca się kończy, kliknij Odbierz dostęp. Osoba nie zaloguje się do firmy, a dostęp przywrócisz jednym kliknięciem.',
              'Kierowcami zarządzasz w module Kierowcy.',
            ],
          },
          {
            typ: 'uwaga',
            tresc:
              'Odebranie dostępu nie kasuje historii. Zmiany zrobione przez tę osobę zostają - tak jak powinny, bo dotyczą dokumentów firmy.',
          },
        ],
      },
    ],
    powiazane: ['zapraszamy-kierowce', 'bezpieczenstwo-konta'],
  },

  {
    slug: 'bezpieczenstwo-konta',
    kategoria: 'konto',
    tytul: 'Hasło, kod z telefonu i zalogowane urządzenia',
    lead: 'Trzy rzeczy do zrobienia raz, po których nikt nie wejdzie na Twoje konto z cudzego laptopa.',
    role: ['wlasciciel', 'ksiegowa', 'dyspozytor'],
    gdzie: 'Ustawienia → Logowanie i bezpieczeństwo',
    czas: 'Pięć minut',
    rozdzialy: [
      {
        tytul: 'Zmiana hasła',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Wejdź w Ustawienia → Logowanie i bezpieczeństwo' },
              { tytul: 'W sekcji Hasło kliknij Zmień hasło' },
              { tytul: 'Podaj obecne i nowe hasło' },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Po zmianie wylogujemy Cię na innych urządzeniach. To zamierzone - jeśli zmieniasz hasło dlatego, że coś Cię zaniepokoiło, telefon w cudzej kieszeni ma stracić dostęp od razu.',
          },
        ],
      },
      {
        tytul: 'Kod z telefonu przy logowaniu',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'W sekcji Kod z telefonu przy logowaniu kliknij Włącz kod' },
              {
                tytul: 'Połącz konto z aplikacją uwierzytelniającą',
                opis: 'Google Authenticator, 1Password, Authy - dowolna, która generuje sześciocyfrowe kody.',
              },
              {
                tytul: 'Przepisz kod z aplikacji, żeby potwierdzić',
                opis: 'Od tej chwili przy logowaniu po haśle wpisujesz 6 cyfr z aplikacji na telefonie.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Po każdej zmianie zabezpieczeń (włączenie lub wyłączenie kodu, wymiana telefonu, nowe kody zapasowe) wylogujemy Cię na wszystkich urządzeniach, także na tym. Zalogujesz się od nowa, a na Twój adres przyjdzie mail o zmianie.',
          },
          {
            typ: 'uwaga',
            tresc:
              'Konto właściciela ma dostęp do faktur, kontrahentów i danych kierowców. Kod z telefonu kosztuje pięć minut raz - a jest różnicą między wykradzionym hasłem a wykradzioną firmą.',
          },
        ],
      },
      {
        tytul: 'Urządzenia z aktywnym logowaniem',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'Lista pokazuje, na jakich urządzeniach jesteś zalogowany. Przyciskiem Wyloguj inne urządzenia zamykasz wszystkie pozostałe naraz.',
          },
          {
            typ: 'akapit',
            tresc:
              'Zajrzyj tu po zgubieniu telefonu albo po pracy na cudzym komputerze. Jedno kliknięcie zamyka sprawę.',
          },
        ],
      },
    ],
    powiazane: ['zespol-i-role'],
  },

  {
    slug: 'plan-i-rezygnacja',
    kategoria: 'konto',
    tytul: 'Moduły, płatność i faktury za BusiKM',
    lead: 'Moduły, kartę i faktury załatwiasz sam, w ustawieniach - bez pisania do nas.',
    role: ['wlasciciel'],
    gdzie: 'Ustawienia → Moduły',
    rozdzialy: [
      {
        tytul: 'Darmowy plan',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'Każda firma zaczyna na darmowym planie. Nie ma daty końca i nie wymaga karty. Zlecenia, trasy, ewidencja przebiegu i koszty są bez limitu, kierowców też zaprosisz ilu chcesz.',
          },
          {
            typ: 'lista',
            punkty: [
              `${LIMITY.pojazdy} pojazdy i ${LIMITY.biuro} osoby w biurze. Przyczepy i naczepy się nie liczą.`,
              `Co miesiąc: ${LIMITY.faktury} faktur, ${LIMITY.zdjeciaKierowcowAi} zdjęć od kierowców i ${LIMITY.dokumentyAi} dokumentów z biura odczytanych przez AI, godzina przyjazdu na żywo dla ${LIMITY.zleceniaNaZywo} zleceń, ${LIMITY.raportyWPliku} raporty w pliku, ${LIMITY.paczki} paczka dla biura, dokumenty diet ${LIMITY.dietyKierowcy} kierowcy i pliki z tachografu ${LIMITY.tachografPojazdy} pojazdu.`,
              `Na próbę: ${LIMITY.proformy} proformy, ${LIMITY.noty} noty, ${LIMITY.przypomnienia} przypomnienia o płatności, ${LIMITY.kosztyKsef} kosztów z KSeF, ${LIMITY.raportyZaOkres} raporty za dłuższy okres i pełna paczka z JPK_V7M za jeden miesiąc.`,
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Limity miesięczne odnawiają się 1. dnia miesiąca. Gdy dojdziesz do limitu, BusiKM pokaże, kiedy się odnowi i który moduł go znosi. Praca zostaje zapisana, np. kolejna faktura jako szkic.',
          },
        ],
      },
      {
        tytul: 'Włączenie modułu',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Wejdź w Ustawienia → Moduły' },
              {
                tytul: 'W karcie Dołóż, czego potrzebujesz wybierz Miesięcznie albo Rocznie',
                opis: 'Rok kosztuje tyle co 10 miesięcy. Możesz włączyć pojedynczy moduł albo pakiet Wszystko w jednym.',
              },
              {
                tytul: 'Kliknij Włącz przy module',
                opis: 'Przed zapłatą zobaczysz kwotę netto, VAT i datę kolejnej płatności.',
              },
              {
                tytul: 'Podaj kartę na stronie płatności Stripe',
                opis: 'Dane karty wpisujesz u operatora płatności, nie w BusiKM. Moduł działa zaraz po płatności.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Kolejny moduł dołącza do tej samej płatności. Płacisz wtedy tylko za dni do końca okresu.',
          },
          {
            typ: 'uwaga',
            tresc:
              'Moduły włącza i wyłącza właściciel firmy. Pozostali widzą tylko, które są włączone.',
          },
        ],
      },
      {
        tytul: 'Płatność roczna, karta i faktury',
        bloki: [
          {
            typ: 'lista',
            punkty: [
              'Na płatność roczną przejdziesz przyciskiem Przejdź na rozliczenie roczne. Z rocznej na miesięczną wrócisz po opłaconym roku.',
              'Kartę zmienisz przyciskiem Zmień kartę. Otworzy się strona Stripe.',
              `Fakturę za każdą opłatę dostajesz mailem i znajdziesz ją na tej samej stronie. Ceny w cenniku są netto, na fakturze doliczamy ${VAT_PROCENT}% VAT.`,
              'Gdy płatność się nie uda, spróbujemy ponownie, a moduły w tym czasie działają. Jeśli kolejne próby też się nie udadzą, firma wraca na darmowy plan.',
            ],
          },
        ],
      },
      {
        tytul: 'Wyłączenie modułu i dane',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Wejdź w Ustawienia → Moduły' },
              {
                tytul: 'W karcie Twoje moduły kliknij Wyłącz',
                opis: 'Moduł działa do końca opłaconego okresu, bez zwrotu za jego niewykorzystaną część. Do tego dnia cofniesz to przyciskiem Przywróć.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Potem wracają darmowe limity. Wszystko, co powstało, zostaje: faktury, ewidencje przebiegu, zestawienia i eksporty dalej otworzysz i pobierzesz.',
          },
          {
            typ: 'akapit',
            tresc:
              'Swoje dane osobowe pobierzesz w Ustawienia → Twoje dane osobowe. To Twoje dane i wychodzą z nami tak samo łatwo, jak weszły.',
          },
        ],
      },
    ],
    powiazane: ['zespol-i-role', 'eksport-dla-ksiegowej'],
  },
];
