import type { Artykul } from '@/content/pomoc/typy';
import { iosDoPobrania } from '@/content/sklepy';

/**
 * Instrukcje dotyczące kierowców – wersja angielska.
 *
 * Nazwy przycisków po angielsku, a przy pierwszym wystąpieniu w artykule
 * w nawiasie polska etykieta z aplikacji – bez niej czytelnik nie znajdzie
 * przycisku w polskim interfejsie.
 */
export const artykulyKierowcyEn: Artykul[] = [
  {
    slug: 'zapraszamy-kierowce',
    kategoria: 'kierowcy',
    tytul: 'How to add a driver',
    lead: 'You send an invitation by email. The driver gets a code and sets their own password - you don’t know it and don’t need to.',
    role: ['wlasciciel', 'dyspozytor'],
    gdzie: 'Drivers → Invite driver (Kierowcy → Zaproś kierowcę)',
    czas: 'Two minutes for you, the rest is on their side',
    zanim: ['The driver’s email address - the invitation goes there'],
    rozdzialy: [
      {
        tytul: 'Sending the invitation',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              {
                tytul: 'Go to Drivers (Kierowcy) in the menu on the left',
                opis: 'You’ll see the list of people already in your company.',
              },
              { tytul: 'Click Invite driver (Zaproś kierowcę)' },
              {
                tytul: 'Enter the Email address (Adres e-mail)',
                opis: 'It’s the only required field. The rest fills in once the driver accepts the invitation.',
              },
              {
                tytul: 'Add a Message (Wiadomość) if you like',
                opis: 'The driver sees it in the email. Useful when you’re inviting someone who isn’t expecting a message from an unknown sender.',
              },
              { tytul: 'Send invitation (Wyślij zaproszenie)' },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'The driver gets an email with an 8-character invitation code, such as K7QM-4RTZ. In the BusiKM Driver app they choose I have an invitation (Mam zaproszenie), enter their email and the code, then set their own password (and their first and last name, only if you haven’t entered them). Until then they show on your list as invited.',
          },
          {
            typ: 'uwaga',
            tresc:
              'You don’t know the driver’s password and can’t look it up. If they lose it, they use “Forgotten your password?” (Nie pamiętasz hasła?) on the sign-in screen - you don’t need to do anything.',
          },
        ],
      },
      {
        tytul: 'When the invitation doesn’t arrive',
        bloki: [
          {
            typ: 'lista',
            wstep: 'Before you send a second one, check in this order:',
            punkty: [
              'Is the address typed without a mistake - the most common cause.',
              'The driver’s spam folder. The invitation comes from BusiKM, not from you.',
              'Does the driver already have an account with another company on this address.',
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'If none of that helps, write to us - on our side we can see whether the message went out and what happened to it.',
          },
        ],
      },
    ],
    powiazane: ['kierowca-pierwsze-logowanie', 'zespol-i-role'],
  },

  {
    slug: 'kierowca-pierwsze-logowanie',
    kategoria: 'kierowcy',
    tytul: 'The driver’s first sign-in',
    lead: 'What the driver does on their own phone to get into the app.',
    opisSeo:
      'First sign-in to the BusiKM Kierowca app: install it, enter the invitation code from the email, set your own password and allow location. About five minutes.',
    role: ['kierowca'],
    gdzie: 'The BusiKM Driver app (BusiKM Kierowca)',
    czas: 'Five minutes',
    zanim: ['The email with the invitation code from your employer', iosDoPobrania ? 'An iPhone, or an Android phone with Android 7.0 or later' : 'An Android phone with Android 7.0 or later (the iPhone version is coming soon)'],
    rozdzialy: [
      {
        tytul: 'Getting into the app',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: iosDoPobrania ? 'Install the BusiKM Driver app (BusiKM Kierowca). You will find it on the App Store and Google Play or behind the link in your invitation' : 'Install the BusiKM Driver app (BusiKM Kierowca). You will find it on Google Play or behind the link in your invitation' },
              { tytul: 'Open the app and choose I have an invitation (Mam zaproszenie)' },
              {
                tytul: 'Enter your email and the invitation code (Kod zaproszenia)',
                opis: 'The address the invitation came to and the 8-character code from the email, such as K7QM-4RTZ. Choose Next (Dalej), check the company name and choose I’m joining (Dołączam).',
              },
              {
                tytul: 'Set your own password',
                opis: 'Make the password up yourself - nobody in the company will see it. You only enter your first and last name if your boss hasn’t. Finish with Create account and sign in (Załóż konto i wejdź).',
              },
              {
                tytul: 'Allow access to location and notifications',
                opis: 'Without location the route won’t record itself and you’ll have to enter kilometres by hand. Notifications are how you get new orders and break reminders.',
              },
            ],
          },
          {
            typ: 'uwaga',
            tresc:
              'Allow location while using the app. On an iPhone, after your first job, also choose “Always” - the route then records even when the system closes the app.',
          },
          {
            typ: 'akapit',
            tresc:
              'You only enter the code once. After that you sign in with your email and password: Continue with email (Kontynuuj z e-mailem) on the start screen.',
          },
        ],
      },
      {
        tytul: 'What you see in the app',
        bloki: [
          {
            typ: 'lista',
            wstep: 'At the bottom of the screen there are five tabs:',
            punkty: [
              'Today (Dziś) - the current job with Navigate (Nawiguj), Call (Zadzwoń) and Chat (Czat) buttons, one button for the next stage of the day and how long until your break. New orders are accepted here too.',
              'Orders (Zlecenia) - Active, Pending and Finished (Aktywne, Oczekujące, Zakończone).',
              'Add (Dodaj) - the camera: a photo of a receipt or of an order document (CMR, delivery note).',
              'Chat (Czat) - conversations with the office on each order.',
              'Me (Ja) - My costs and refunds, Documents, Working time, Leave and To send (Moje koszty i zwroty, Dokumenty, Czas pracy, Urlopy, Do wysłania), plus settings.',
            ],
          },
        ],
      },
      {
        tytul: 'If you forget your password',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              {
                tytul: 'On the sign-in screen choose Forgotten your password? (Nie pamiętasz hasła?)',
              },
              { tytul: 'Enter your email address' },
              { tytul: 'Enter the code from the email and set a new password' },
            ],
          },
          {
            typ: 'akapit',
            tresc: 'You don’t need to ask the owner or the dispatcher - you do it yourself.',
          },
        ],
      },
    ],
    powiazane: ['trasa-kierowcy', 'paragony-kierowcy'],
  },

  {
    slug: 'trasa-kierowcy',
    kategoria: 'kierowcy',
    tytul: 'How the driver runs a route',
    lead: 'From accepting the order to a confirmed delivery - one button for each stage of the day.',
    role: ['kierowca'],
    gdzie: 'BusiKM Driver app → Today (BusiKM Kierowca → Dziś)',
    czas: 'A few taps during the day',
    rozdzialy: [
      {
        tytul: 'Accepting the order',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              {
                tytul: 'Open the new order on the Today screen or under Orders → Pending (Zlecenia → Oczekujące)',
                opis: 'You’ll see the route, the times and the goods. The notification arrives even when the app is closed.',
              },
              {
                tytul: 'Choose Accept (Przyjmij)',
                opis: 'The dispatcher sees that you’ve taken it and stops ringing to ask.',
              },
            ],
          },
        ],
      },
      {
        tytul: 'Starting the day and loading',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              {
                tytul: 'Choose Start the day (Zacznij dzień) and take a photo of the odometer',
                opis: 'The Odometer at start (Licznik na start) screen opens. The reading fills itself in from the photo - check it and choose Confirm and start (Potwierdź i rozpocznij). From then on the route records in the background and the kilometres count themselves.',
              },
              {
                tytul: 'Choose Navigate (Nawiguj)',
                opis: 'The route from the order opens in your navigation app. You pick it once and can change it in the settings. The route shows on the in-cab screen too.',
              },
              {
                tytul: 'When you arrive, choose At loading (Jestem na załadunku)',
                opis: 'Some statuses change by themselves once you get there.',
              },
              { tytul: 'Choose Start loading (Zacznij załadunek)' },
              { tytul: 'Enter the loaded weight and choose Save weight (Zapisz wagę)' },
              {
                tytul: 'Collect the sender’s signature on the e-CMR',
                opis: 'The signature is always required. The sender draws it with a finger on the screen.',
              },
              {
                tytul: 'Add a seal and photos of the goods if needed',
                opis: 'This is optional. Photos - up to two - upload in the background. You don’t have to wait for them or have signal right then.',
              },
              { tytul: 'Choose Finish loading (Zakończ załadunek) and confirm with Yes, finish (Tak, zakończ)' },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'The order status changes to “On the road” (W trasie). You open navigation to the unloading point with the same Navigate button, and BusiKM logs the trip in the background.',
          },
          {
            typ: 'akapit',
            tresc:
              'Stopping for a private break? On the Today screen choose Pause (Wstrzymaj) - route recording stops until you choose Resume (Wznów).',
          },
        ],
      },
      {
        tytul: 'Unloading',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'When you arrive, choose At unloading (Jestem na rozładunku), then Start unloading (Zacznij rozładunek). Enter the recipient’s name, collect their signature on the e-CMR and choose Finish unloading (Zakończ rozładunek). The Odometer at end (Licznik na koniec) screen opens: take a photo of the odometer and choose Confirm and finish (Potwierdź i zakończ). The dispatcher sees it straight away. Then choose Start return to base (Rozpocznij powrót do bazy), and once you’re there, At base (Jestem w bazie).',
          },
          {
            typ: 'uwaga',
            tresc:
              'No signal doesn’t block anything. Photos, signatures and confirmations wait in the queue (Me → To send, Ja → Do wysłania) and send themselves when the signal comes back. You can keep driving.',
          },
        ],
      },
      {
        tytul: 'When something goes wrong',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'On the Today screen, below the job, there’s “Report a problem” (Zgłoś problem). The same button is in the order details. First you answer whether you can carry on. “No, I have to stop”: you pick a reason (Vehicle breakdown, Accident, Illness, Recipient closed or Other reason), the job is put on hold, and the office gets a message in the order chat and calls you. “Yes, I’m carrying on”: you pick Delay or traffic jam, Long wait, Damaged cargo, Roadside check or Other problem, the office gets a note in the chat and the job continues.',
          },
        ],
      },
    ],
    powiazane: ['czas-pracy-kierowcy', 'paragony-kierowcy'],
  },

  {
    slug: 'paragony-kierowcy',
    kategoria: 'kierowcy',
    tytul: 'Receipts from a photo',
    lead: 'The driver takes a photo and picks the cost type, and BusiKM reads the amount, date and seller itself. The carrier bag under the seat is no longer needed.',
    role: ['kierowca', 'ksiegowa'],
    gdzie: 'BusiKM Driver app → Add (BusiKM Kierowca → Dodaj)',
    czas: 'A few seconds per receipt',
    rozdzialy: [
      {
        tytul: 'Adding a receipt',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              {
                tytul: 'Tap Add (Dodaj) on the bottom bar',
                opis: 'The camera opens. You’ll find the same path under Me → My costs and refunds → Add receipt (Ja → Moje koszty i zwroty → Dodaj paragon).',
              },
              {
                tytul: 'Take a photo of the receipt',
                opis: 'Lay it flat so it fits entirely in the frame.',
              },
              {
                tytul: 'Choose the cost type (Rodzaj kosztu)',
                opis: 'Out of the box it has fuel, parking, tolls, vehicle wash, driver hotel, ferry, servicing and repairs, loading or unloading fees and other. Your company can change the list.',
              },
              {
                tytul: 'Choose how it was paid (Czym zapłacono?)',
                opis: 'Company card, fuel card, company cash or my own money. If you paid out of your own pocket, the office pays you back - you’ll see it in My costs.',
              },
              {
                tytul: 'Choose the order (Zlecenie)',
                opis: 'Or No order (Bez zlecenia) if the cost isn’t tied to a job.',
              },
              { tytul: 'Choose Send receipt (Wyślij paragon)' },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'BusiKM reads the amount, date, seller and the seller’s NIP (tax ID) itself after you send it - nothing to type in and nothing to wait for. With no signal, the receipt waits in the To send (Do wysłania) queue and goes out once the network is back.',
          },
        ],
      },
      {
        tytul: 'What happens next',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'In My costs the driver sees every receipt with its status: To complete, Ready or Booked (Do uzupełnienia, Gotowe, Zaksięgowane). When the office has a question, the receipt gets the Office asks (Biuro pyta) status - the driver replies and corrects it in the app. If the photo came out unreadable, they just take it again.',
          },
          {
            typ: 'uwaga',
            tresc:
              'Costs in foreign currencies are converted at the rate from the day before the document was issued. The driver doesn’t have to convert anything or remember the rate.',
          },
        ],
      },
    ],
    powiazane: ['koszty-w-biurze', 'eksport-dla-ksiegowej'],
  },

  {
    slug: 'czas-pracy-kierowcy',
    kategoria: 'kierowcy',
    tytul: 'Working time, breaks and rest',
    lead: 'Driving and other work log themselves, and you switch on a break or rest with one button. On international jobs the phone reminds you 15 minutes before a break is due.',
    opisSeo:
      'Driving and other work log themselves, and you switch on a break or rest with one button. On international jobs the phone reminds you 15 minutes ahead.',
    role: ['kierowca', 'wlasciciel'],
    gdzie: 'BusiKM Driver app → Me → Working time (BusiKM Kierowca → Ja → Czas pracy)',
    rozdzialy: [
      {
        tytul: 'What counts itself',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'Driving and other work switch by themselves with each stage of the order. Breaks and rest you log yourself with the Break (Przerwa) and Rest (Odpoczynek) buttons.',
          },
          {
            typ: 'lista',
            wstep: 'On international jobs the Working time (Czas pracy) screen shows:',
            punkty: [
              'Three gauges: continuous driving, daily and weekly - each with the limit you’re getting close to.',
              'A Two weeks (Dwa tygodnie) bar.',
              'A day bar split into driving, work, break and rest.',
              'Your current state and the time it started.',
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'On domestic jobs the screen is called My working time (Mój czas pracy) and shows a summary of the month: working time against the norm, driving, working days, overtime, night time and absences. Below it is the rule: up to 8 h of work a day and at least 11 h of rest.',
          },
          {
            typ: 'uwaga',
            tresc:
              'The server does the counting. With no network you see the last known state on the Today screen, in the break bar - the Working time screen itself loads its data from the server and refreshes once the network is back. Breaks and rest logged with no signal wait in a queue and go through once it’s back.',
          },
        ],
      },
      {
        tytul: 'Recording by hand',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'You log breaks and rest in the Record manually (Zarejestruj ręcznie) section - it has just two buttons: Break (Przerwa) and Rest (Odpoczynek). Driving and other work the app logs by itself with each stage of the order.',
          },
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Open Me → Working time (Ja → Czas pracy)' },
              { tytul: 'Scroll down to the Record manually section' },
              { tytul: 'Choose Break or Rest' },
            ],
          },
        ],
      },
      {
        tytul: 'What BusiKM doesn’t do',
        bloki: [
          {
            typ: 'uwaga',
            tresc:
              'BusiKM doesn’t replace the tachograph. The tachograph records and is a device required by law; BusiKM shows the same thing on your phone and reminds you earlier. They’re two separate obligations, and one doesn’t release you from the other.',
          },
        ],
      },
    ],
    powiazane: ['trasa-kierowcy', 'raporty-i-ewidencje'],
  },
];
