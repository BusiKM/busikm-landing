import { LIMITY, VAT_PROCENT } from '@/content/cennik';
import type { Artykul } from '@/content/pomoc/typy';

/** Konto, zespół, uprawnienia, bezpieczeństwo i płatności – wersja angielska. */
export const artykulyKontoEn: Artykul[] = [
  {
    slug: 'zespol-i-role',
    kategoria: 'konto',
    tytul: 'Team and permissions',
    lead: 'Who sees what and how people get into the system - you invite office staff from settings and add drivers in the Drivers module.',
    role: ['wlasciciel'],
    gdzie: 'Settings → Team and access (Ustawienia → Zespół i dostęp)',
    rozdzialy: [
      {
        tytul: 'Roles',
        bloki: [
          {
            typ: 'tabela',
            naglowki: ['Role', 'What they do'],
            wiersze: [
              ['Owner', 'Everything, including bank accounts, the team, the plan and KSeF'],
              ['Accountant', 'Invoices, costs, settlements and company details; can only view accounts, the plan and the fleet'],
              ['Dispatcher', 'Orders, dispatch, vehicles and drivers, without amounts or invoices'],
              ['Driver', 'Only the phone app; you add them in the Drivers module'],
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Each person has one role. In a small company the owner is usually the dispatcher too - the owner’s account has access to everything, so there’s no need for a second one.',
          },
          {
            typ: 'uwaga',
            tresc: 'Only the owner sees Team and access.',
          },
        ],
      },
      {
        tytul: 'Inviting someone to the team',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Go to Settings → Team and access (Ustawienia → Zespół i dostęp)' },
              { tytul: 'Click Invite a person (Zaproś osobę)' },
              {
                tytul: 'Enter the email address and pick a role',
                opis: 'Accountant, Dispatcher or Owner. We send an email with a link to set a password. The link works for 7 days.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Invitations nobody has accepted yet are listed on the same page, under Invitations waiting to be accepted. Drivers aren’t here - you add them in the Drivers module, and the app invitation goes out at the end of the wizard.',
          },
        ],
      },
      {
        tytul: 'Changing a role and removing access',
        bloki: [
          {
            typ: 'lista',
            punkty: [
              'You change a role next to the person on the list. It takes effect immediately, without signing in again, and is recorded in the change history.',
              'When the collaboration ends, click Remove access (Odbierz dostęp). The person can no longer sign in to the company, and you can restore access in one click.',
              'Drivers are managed in the Drivers module.',
            ],
          },
          {
            typ: 'uwaga',
            tresc:
              'Removing access doesn’t delete history. Changes made by that person stay - as they should, because they concern company documents.',
          },
        ],
      },
    ],
    powiazane: ['zapraszamy-kierowce', 'bezpieczenstwo-konta'],
  },

  {
    slug: 'bezpieczenstwo-konta',
    kategoria: 'konto',
    tytul: 'Password, phone code and signed-in devices',
    lead: 'Three things to do once, after which nobody gets into your account from someone else’s laptop.',
    role: ['wlasciciel', 'ksiegowa', 'dyspozytor'],
    gdzie: 'Settings → Sign-in and security (Ustawienia → Logowanie i bezpieczeństwo)',
    czas: 'Five minutes',
    rozdzialy: [
      {
        tytul: 'Changing your password',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Go to Settings → Sign-in and security (Ustawienia → Logowanie i bezpieczeństwo)' },
              { tytul: 'In the Password section, click Change password (Zmień hasło)' },
              { tytul: 'Enter your current and new password' },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'After the change we sign you out on your other devices. That’s deliberate - if you’re changing your password because something worried you, a phone in someone else’s pocket should lose access straight away.',
          },
        ],
      },
      {
        tytul: 'Phone code at sign-in',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'In the Phone code at sign-in section (Kod z telefonu przy logowaniu), click Turn on code (Włącz kod)' },
              {
                tytul: 'Connect your account to an authenticator app',
                opis: 'Google Authenticator, 1Password, Authy - any app that generates six-digit codes.',
              },
              {
                tytul: 'Type in the code from the app to confirm',
                opis: 'From then on, after your password you enter the 6 digits from the app on your phone.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'After any security change (turning the code on or off, switching phones, new backup codes) we sign you out on all devices, this one included. You sign in again, and an email about the change goes to your address.',
          },
          {
            typ: 'uwaga',
            tresc:
              'The owner’s account has access to invoices, clients and driver data. The phone code takes five minutes, once - and it’s the difference between a stolen password and a stolen company.',
          },
        ],
      },
      {
        tytul: 'Signed-in devices',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'The list shows the devices you’re signed in on. Sign out other devices (Wyloguj inne urządzenia) closes all the others at once.',
          },
          {
            typ: 'akapit',
            tresc:
              'Check it after losing your phone or working on someone else’s computer. One click sorts it.',
          },
        ],
      },
    ],
    powiazane: ['zespol-i-role'],
  },

  {
    slug: 'plan-i-rezygnacja',
    kategoria: 'konto',
    tytul: 'Modules, payment and BusiKM invoices',
    lead: 'You handle modules, the card and invoices yourself, in settings - no need to write to us.',
    role: ['wlasciciel'],
    gdzie: 'Settings → Modules (Ustawienia → Moduły)',
    rozdzialy: [
      {
        tytul: 'The Free plan',
        bloki: [
          {
            typ: 'akapit',
            tresc:
              'Every company starts on the Free plan. It has no end date and needs no card. Orders, routes, the mileage log and costs have no limit, and you can invite as many drivers as you like.',
          },
          {
            typ: 'lista',
            punkty: [
              `${LIMITY.pojazdy} vehicles and ${LIMITY.biuro} office users. Trailers and semi-trailers don’t count.`,
              `Every month: ${LIMITY.faktury} invoices, ${LIMITY.zdjeciaKierowcowAi} driver photos and ${LIMITY.dokumentyAi} office documents read by AI, live arrival time for ${LIMITY.zleceniaNaZywo} orders, ${LIMITY.raportyWPliku} report files, ${LIMITY.paczki} office pack, per diem documents for ${LIMITY.dietyKierowcy} driver and tachograph files for ${LIMITY.tachografPojazdy} vehicle.`,
              `To try: ${LIMITY.proformy} pro formas, ${LIMITY.noty} debit notes, ${LIMITY.przypomnienia} payment reminders, ${LIMITY.kosztyKsef} costs from KSeF, ${LIMITY.raportyZaOkres} reports for a longer period and the full pack with JPK_V7M for one month.`,
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Monthly limits renew on the 1st of the month. When you reach a limit, BusiKM shows when it renews and which module removes it. Your work is saved, for example the next invoice as a draft.',
          },
        ],
      },
      {
        tytul: 'Turning a module on',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Go to Settings → Modules' },
              {
                tytul:
                  'In the card Add what you need (Dołóż, czego potrzebujesz), choose Monthly (Miesięcznie) or Yearly (Rocznie)',
                opis: 'A year costs the same as 10 months. You can turn on a single module or the Everything in one bundle (Wszystko w jednym).',
              },
              {
                tytul: 'Click Turn on (Włącz) next to the module',
                opis: 'Before you pay you see the net amount, VAT and the date of the next payment.',
              },
              {
                tytul: 'Enter your card on the Stripe payment page',
                opis: 'You enter card details with the payment provider, not in BusiKM. The module works right after the payment.',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'Another module joins the same payment. You then pay only for the days until the end of the period.',
          },
          {
            typ: 'uwaga',
            tresc:
              'Only the company owner turns modules on and off. Everyone else just sees which ones are on.',
          },
        ],
      },
      {
        tytul: 'Yearly payment, card and invoices',
        bloki: [
          {
            typ: 'lista',
            punkty: [
              'Switch to yearly payment with Switch to yearly billing (Przejdź na rozliczenie roczne). You can go back to monthly once the paid year is over.',
              'Change your card with Change card (Zmień kartę). The Stripe page opens.',
              `You get an invoice by email for every payment, and you’ll find it on the same page. Prices on the pricing page are net, and the invoice adds ${VAT_PROCENT}% VAT.`,
              'If a payment fails, we try again and your modules keep working in the meantime. If the next attempts fail too, the company goes back to the Free plan.',
            ],
          },
        ],
      },
      {
        tytul: 'Turning a module off and your data',
        bloki: [
          {
            typ: 'kroki',
            kroki: [
              { tytul: 'Go to Settings → Modules' },
              {
                tytul: 'In the card Your modules (Twoje moduły), click Turn off (Wyłącz)',
                opis: 'The module works until the end of the period you’ve paid for, with no refund for the unused part. Until then you can undo it with Restore (Przywróć).',
              },
            ],
          },
          {
            typ: 'akapit',
            tresc:
              'After that the free limits return. Everything you made stays: you can still open and download invoices, mileage logs, reports and exports.',
          },
          {
            typ: 'akapit',
            tresc:
              'You can download your personal data in Settings → Your personal data (Twoje dane osobowe). It’s your data, and it leaves us as easily as it came in.',
          },
        ],
      },
    ],
    powiazane: ['zespol-i-role', 'eksport-dla-ksiegowej'],
  },
];
