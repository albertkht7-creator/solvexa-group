import { pageMetadata } from "@/lib/seo";
import type { Lang } from "@/lib/routes";

export function privacyMetadata(lang: Lang) {
  const en = lang === "EN";
  return pageMetadata({
    lang,
    plPath: "/polityka-prywatnosci",
    title: en ? "Privacy policy - SOLVEXA GROUP" : "Polityka prywatności - SOLVEXA GROUP",
    description: en
      ? "How Solvexa Group processes personal data on solvexagroup.co: contact form, cookies, recipients, retention and your rights."
      : "Jak Solvexa Group przetwarza dane osobowe na solvexagroup.co: formularz kontaktowy, cookies, odbiorcy, okresy przechowywania i Twoje prawa.",
  });
}

const email = (
  <a href="mailto:hello@solvexagroup.co">hello@solvexagroup.co</a>
);

function Polish() {
  return (
    <>
      <h1>Polityka prywatności</h1>
      <p>Obowiązuje od 21 grudnia 2026 r. Dotyczy strony www.solvexagroup.co oraz kontaktu z Solvexa Group.</p>

      <h2>1. Administrator danych</h2>
      <p>Administratorem Twoich danych osobowych jest Solvexa Group Albert Kohut - jednoosobowa działalność gospodarcza Alberta Kohuta, NIP 5482489998, REGON 243178528, adres do korespondencji: Istebna 777, 43-470 Istebna. W sprawach dotyczących danych osobowych napisz na {email}.</p>

      <h2>2. Jakie dane przetwarzamy</h2>
      <ul>
        <li>dane z formularza kontaktowego (rozmowa, konsultacja, zapytanie, lista oczekujących na kurs): imię i nazwisko, numer telefonu, nazwa firmy, adres e-mail, wybrany język, treść wiadomości,</li>
        <li>dane z rezerwacji spotkania online: imię i nazwisko, adres e-mail, wybrany termin i informacje wpisane w formularzu rezerwacji, a przy płatnym spotkaniu także nazwa firmy, NIP i dane o płatności (pełnych danych karty nie otrzymujemy),</li>
        <li>dane z korespondencji, jeśli piszesz lub dzwonisz do nas bezpośrednio (np. e-mailem, telefonicznie lub przez LinkedIn),</li>
        <li>dane potrzebne do zawarcia i rozliczenia umowy, w tym dane do faktury, jeśli zostajesz naszym klientem,</li>
        <li>dane techniczne zapisywane automatycznie przez serwer podczas odwiedzin strony: adres IP, rodzaj przeglądarki i urządzenia, data i godzina, odwiedzany adres.</li>
      </ul>

      <h2>3. Cele i podstawy prawne</h2>
      <ul>
        <li>odpowiedź na zapytanie, umówienie rozmowy i przygotowanie oferty - art. 6 ust. 1 lit. b RODO (działania na Twoje żądanie przed zawarciem umowy), a gdy kontaktujesz się w imieniu firmy - art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes w obsłudze zapytania),</li>
        <li>powiadomienie o uruchomieniu kursu, jeśli zapisujesz się na listę oczekujących - art. 6 ust. 1 lit. a RODO (Twoja zgoda, którą możesz w każdej chwili wycofać),</li>
        <li>realizacja szkoleń, mentoringu, rekrutacji i kursów - art. 6 ust. 1 lit. b RODO, a wobec osób wskazanych przez klienta (np. uczestników szkolenia) - art. 6 ust. 1 lit. f RODO (interes w realizacji umowy),</li>
        <li>faktury i rachunkowość - art. 6 ust. 1 lit. c RODO (obowiązek prawny),</li>
        <li>działanie i bezpieczeństwo strony - art. 6 ust. 1 lit. f RODO,</li>
        <li>ustalenie, dochodzenie roszczeń i obrona przed nimi - art. 6 ust. 1 lit. f RODO.</li>
      </ul>

      <h2>4. Czy musisz podać dane</h2>
      <p>Podanie danych jest dobrowolne. Pola oznaczone w formularzu jako wymagane są jednak potrzebne, aby wysłać zgłoszenie i abyśmy mogli na nie odpowiedzieć.</p>

      <h2>5. Odbiorcy danych</h2>
      <ul>
        <li>Vercel Inc. - hosting strony,</li>
        <li>Formspree, Inc. - obsługa i przekazywanie zgłoszeń z formularza kontaktowego,</li>
        <li>Cal.com, Inc. - rezerwacja terminów spotkań,</li>
        <li>Stripe - obsługa płatności online,</li>
        <li>Google - poczta e-mail (Google Workspace) oraz spotkania online (Google Meet),</li>
        <li>podmioty świadczące dla nas usługi księgowe i prawne - w niezbędnym zakresie,</li>
        <li>organy publiczne - tylko wtedy, gdy wymagają tego przepisy.</li>
      </ul>
      <p>Nie sprzedajemy Twoich danych.</p>

      <h2>6. Przekazywanie danych poza Europejski Obszar Gospodarczy</h2>
      <p>Część dostawców (m.in. Vercel, Formspree, Cal.com, Stripe i Google) może przetwarzać dane poza EOG, w szczególności w Stanach Zjednoczonych. Odbywa się to na podstawie mechanizmów przewidzianych w RODO, takich jak decyzja stwierdzająca odpowiedni stopień ochrony (EU-US Data Privacy Framework) lub standardowe klauzule umowne. Informacje o zabezpieczeniach otrzymasz, pisząc na podany wyżej adres.</p>

      <h2>7. Jak długo przechowujemy dane</h2>
      <ul>
        <li>zapytania i korespondencja - 12 miesięcy od ostatniego kontaktu, chyba że dojdzie do zawarcia umowy,</li>
        <li>lista oczekujących - do czasu powiadomienia o uruchomieniu kursu lub wycofania zgody,</li>
        <li>dane klientów - przez czas trwania umowy, a potem przez okres przedawnienia roszczeń (co do zasady 3 lata),</li>
        <li>faktury i dokumenty księgowe - 5 lat od końca roku podatkowego,</li>
        <li>dane techniczne w logach serwera - przez krótki okres potrzebny do zapewnienia działania i bezpieczeństwa strony, zgodnie z zasadami dostawcy hostingu.</li>
      </ul>

      <h2>8. Pliki cookie i dane w przeglądarce</h2>
      <p>Używamy tylko elementów potrzebnych do działania strony:</p>
      <ul>
        <li>ciasteczko „lang” - zapamiętuje wybrany język (PL lub EN) przez 12 miesięcy,</li>
        <li>wpis w pamięci sesji przeglądarki - zapamiętuje, że wyskakujące okno z cytatem zostało zamknięte; znika po zamknięciu karty.</li>
      </ul>
      <p>Nie stosujemy cookies analitycznych, reklamowych ani śledzących. Możesz usunąć lub zablokować te dane w ustawieniach przeglądarki.</p>
      <p>Strona zawiera linki do zewnętrznych serwisów (np. LinkedIn i WiseHunt). Po przejściu do nich obowiązują ich własne zasady prywatności.</p>

      <h2>9. Twoje prawa</h2>
      <p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili, bez wpływu na zgodność z prawem wcześniejszego przetwarzania. Aby skorzystać ze swoich praw, napisz na {email}. Odpowiemy w ciągu miesiąca.</p>

      <h2>10. Skarga</h2>
      <p>Masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa) lub do organu nadzorczego w kraju, w którym mieszkasz.</p>

      <h2>11. Profilowanie</h2>
      <p>Nie podejmujemy wobec Ciebie zautomatyzowanych decyzji i nie profilujemy Cię.</p>
    </>
  );
}

function English() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p>Effective from 21 December 2026. It covers the website www.solvexagroup.co and contact with Solvexa Group.</p>

      <h2>1. Data controller</h2>
      <p>The controller of your personal data is Solvexa Group Albert Kohut - a sole proprietorship of Albert Kohut, NIP (tax ID) 5482489998, REGON 243178528, correspondence address: Istebna 777, 43-470 Istebna, Poland. For any matter concerning personal data, write to {email}.</p>

      <h2>2. What data we process</h2>
      <ul>
        <li>contact form data (call, consultation, enquiry, course waitlist): full name, phone number, company name, email address, chosen language, message,</li>
        <li>online meeting booking data: full name, email address, chosen time and anything you enter in the booking form, and for a paid meeting also your company name, tax ID and payment details (we do not receive your full card data),</li>
        <li>correspondence data, if you write to or call us directly (e.g. by email, phone or LinkedIn),</li>
        <li>data needed to enter into and bill a contract, including invoice details, if you become our client,</li>
        <li>technical data recorded automatically by the server when you visit the site: IP address, browser and device type, date and time, page address.</li>
      </ul>

      <h2>3. Purposes and legal bases</h2>
      <ul>
        <li>replying to your enquiry, arranging a call and preparing an offer - Article 6(1)(b) GDPR (steps taken at your request before entering into a contract), and where you contact us on behalf of a company - Article 6(1)(f) GDPR (legitimate interest in handling the enquiry),</li>
        <li>telling you when a course launches, if you join the waitlist - Article 6(1)(a) GDPR (your consent, which you may withdraw at any time),</li>
        <li>delivering training, mentoring, recruitment services and courses - Article 6(1)(b) GDPR, and for people named by a client (e.g. training participants) - Article 6(1)(f) GDPR (interest in performing the contract),</li>
        <li>invoicing and accounting - Article 6(1)(c) GDPR (legal obligation),</li>
        <li>running the website and keeping it secure - Article 6(1)(f) GDPR,</li>
        <li>establishing, pursuing and defending legal claims - Article 6(1)(f) GDPR.</li>
      </ul>

      <h2>4. Do you have to provide data</h2>
      <p>Providing data is voluntary. However, the fields marked as required in the form are needed to send your enquiry and for us to reply to it.</p>

      <h2>5. Recipients of the data</h2>
      <ul>
        <li>Vercel Inc. - website hosting,</li>
        <li>Formspree, Inc. - handling and forwarding contact form submissions,</li>
        <li>Cal.com, Inc. - meeting bookings,</li>
        <li>Stripe - online payments,</li>
        <li>Google - email (Google Workspace) and online meetings (Google Meet),</li>
        <li>accounting and legal service providers - to the extent necessary,</li>
        <li>public authorities - only where the law requires it.</li>
      </ul>
      <p>We do not sell your data.</p>

      <h2>6. Transfers outside the European Economic Area</h2>
      <p>Some providers (including Vercel, Formspree, Cal.com, Stripe and Google) may process data outside the EEA, in particular in the United States. Such transfers rely on mechanisms provided for in the GDPR, such as an adequacy decision (EU-US Data Privacy Framework) or standard contractual clauses. Write to the address above for information about these safeguards.</p>

      <h2>7. How long we keep data</h2>
      <ul>
        <li>enquiries and correspondence - 12 months from the last contact, unless we enter into a contract,</li>
        <li>waitlist - until we tell you the course has launched or you withdraw your consent,</li>
        <li>client data - for the duration of the contract and then for the limitation period for claims (generally 3 years),</li>
        <li>invoices and accounting records - 5 years from the end of the tax year,</li>
        <li>technical data in server logs - for the short period needed to run and secure the website, in line with the hosting provider’s rules.</li>
      </ul>

      <h2>8. Cookies and data in your browser</h2>
      <p>We only use what the website needs to work:</p>
      <ul>
        <li>the “lang” cookie - remembers your chosen language (PL or EN) for 12 months,</li>
        <li>an entry in the browser’s session storage - remembers that the quote pop-up was closed; it disappears when you close the tab.</li>
      </ul>
      <p>We do not use analytics, advertising or tracking cookies. You can delete or block this data in your browser settings.</p>
      <p>The website links to external services (e.g. LinkedIn and WiseHunt). Once you follow such a link, their own privacy rules apply.</p>

      <h2>9. Your rights</h2>
      <p>You have the right of access to your data, rectification, erasure, restriction of processing, data portability and objection to processing based on legitimate interest. You may withdraw consent at any time, without affecting the lawfulness of earlier processing. To exercise your rights, write to {email}. We will reply within one month.</p>

      <h2>10. Complaint</h2>
      <p>You have the right to lodge a complaint with the President of the Personal Data Protection Office (UODO), ul. Stawki 2, 00-193 Warsaw, Poland, or with the supervisory authority in the country where you live.</p>

      <h2>11. Profiling</h2>
      <p>We do not make automated decisions about you and we do not profile you.</p>
    </>
  );
}

export default function PrivacyPage({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="min-h-screen bg-[#0a0a0a] pt-32 pb-24 px-6">
      <article className="prose prose-invert max-w-2xl mx-auto break-words">
        {lang === "EN" ? <English /> : <Polish />}
      </article>
    </main>
  );
}
