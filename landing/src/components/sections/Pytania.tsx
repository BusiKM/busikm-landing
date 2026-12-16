import { Akordeon } from '@/components/ui/Akordeon';
import { LIMITY } from '@/content/cennik';
import type { Tlumaczenia } from '@/i18n/jezyki';
import { biezacyJezyk } from '@/i18n/serwer';

const TEKSTY: Tlumaczenia<{ naglowek: string; qa: readonly (readonly [string, string])[] }> = {
  pl: {
    naglowek: 'Pytania',
    qa: [
      [
        'Mój kierowca tego nie ruszy.',
        'Kierowca ma jeden przycisk na każdy etap dnia: „Zacznij dzień”, „Jestem na załadunku”, „Jestem na rozładunku”. Część statusów zmienia się sama, gdy dojedzie na miejsce. Dostaje kod mailem, ustawia hasło i jest w środku.',
      ],
      [
        'Czy moja księgowa będzie musiała się przestawiać?',
        'Nie. W darmowym planie raz w miesiącu pobiera rejestry w Excelu i PDF. Z modułem Paczka dla księgowej dostaje też dekrety i JPK_V7M w formacie programu, którego już używa.',
      ],
      [
        'Mam już lokalizator w busach.',
        'BusiKM pokazuje pozycję z telefonu kierowcy i łączy ją z tym, czego lokalizator nie umie: ze zleceniem, kosztami i rozliczeniem.',
      ],
      [
        'Mam tachograf. Po co mi jeszcze to?',
        'Tachograf zapisuje, bo musi. BusiKM pokazuje - kierowca widzi na ekranie, ile jeszcze może jechać i kiedy musi stanąć, a Ty widzisz to samo z biura. To nie to samo urządzenie i nie ta sama robota.',
      ],
      [
        'Co, gdy kierowca nie ma zasięgu?',
        'Aplikacja pracuje dalej. Paragony, zdjęcia i przerwy czekają w kolejce „Do wysłania” i dojeżdżają same, gdy wróci sygnał.',
      ],
      [
        'Ile trwa uruchomienie?',
        'Dodajesz pojazd, zapraszasz kierowcę, kierowca instaluje aplikację. Pierwsza trasa pojawia się u Ciebie tego samego dnia. Klientów wczytasz z pliku CSV - nie przepisujesz kartoteki.',
      ],
      [
        'Czy dyspozytor widzi, ile zarabiam?',
        'Nie musi. Pieniądze widzi właściciel i osoba od rozliczeń.',
      ],
      [
        'Czy naprawdę jest za darmo?',
        `Tak. Do ${LIMITY.pojazdy} busów nic nie płacisz, bez limitu czasu i bez karty. Płacisz dopiero, gdy sam dokupisz moduł, np. gdy masz większą flotę albo więcej niż ${LIMITY.faktury} faktur miesięcznie.`,
      ],
      [
        'Czy przyczepa liczy się jako pojazd?',
        'Nie. Do limitu pojazdów liczą się tylko pojazdy napędzane.',
      ],
      [
        'Gdzie są moje dane i kto je widzi?',
        'Na serwerach w Europie (Amsterdam). Kopia powstaje codziennie, zaszyfrowana, u drugiego dostawcy. W aplikacji widać, kto co zmienił i kiedy. Wyjątki, czyli odczyt dokumentów przez AI i powiadomienia w telefonie, opisujemy w rejestrze podprocesorów w dokumentach usługi.',
      ],
      ['Co z danymi, gdy zrezygnuję?', 'Zostają Twoje. Gdy wyłączysz moduły, wracają darmowe limity, a faktury, ewidencje i eksporty dalej otworzysz i pobierzesz.'],
    ],
  },
  en: {
    naglowek: 'Questions',
    qa: [
      [
        'My driver won’t touch it.',
        'The driver has one button for each stage of the day: start the day, arrived for loading, arrived for unloading. Some statuses change by themselves when they arrive. They get a code by email, set a password and they’re in.',
      ],
      [
        'Will my accountant have to change how they work?',
        'No. On the Free plan they download the registers in Excel and PDF once a month. With the Accountant’s pack module they also get journal entries and JPK_V7M in the format of the software they already use.',
      ],
      [
        'I already have trackers in my vans.',
        'BusiKM shows the position from the driver’s phone and links it to what a tracker can’t: the order, the costs and the settlement.',
      ],
      [
        'I have a tachograph. Why do I need this as well?',
        'The tachograph records because it has to. BusiKM shows - the driver sees on screen how much longer they can drive and when they have to stop, and you see the same from the office. It’s not the same device and not the same job.',
      ],
      [
        'What if the driver has no signal?',
        'The app keeps working. Receipts, photos and breaks wait in the “To send” queue and go through by themselves once there’s signal again.',
      ],
      [
        'How long does it take to get started?',
        'You add a van, invite a driver, the driver installs the app. The first route shows up at your end the same day. You load your clients from a CSV file - no retyping the client list.',
      ],
      [
        'Can the dispatcher see how much I earn?',
        'They don’t need to. The money is visible to the owner and whoever handles the accounts.',
      ],
      [
        'Is it really free?',
        `Yes. Up to ${LIMITY.pojazdy} vans you pay nothing, with no time limit and no card. You pay only when you add a module yourself, for example for a bigger fleet or more than ${LIMITY.faktury} invoices a month.`,
      ],
      ['Does a trailer count as a vehicle?', 'No. Only powered vehicles count towards the vehicle limit.'],
      [
        'Where is my data and who can see it?',
        'On servers in Europe (Amsterdam). A backup is made every day, encrypted, with a second provider. In the app you can see who changed what, and when. The exceptions, AI reading of documents and phone notifications, are described in the list of subprocessors in the service documents.',
      ],
      ['What happens to my data if I cancel?', 'It stays yours. When you turn modules off, the free limits return, and you can still open and download invoices, logs and exports.'],
    ],
  },
};

/** 6.20 – pytania. Prawdziwe obiekcje, w kolejności, w jakiej padają. */
export function Pytania() {
  const t = TEKSTY[biezacyJezyk()];
  return <Akordeon id="pomoc" heading={t.naglowek} items={t.qa} />;
}
