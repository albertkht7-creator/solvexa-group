import { pageMetadata } from "@/lib/seo";
import type { Lang } from "@/lib/routes";

export function termsMetadata(lang: Lang) {
  const en = lang === "EN";
  return pageMetadata({
    lang,
    plPath: "/regulamin",
    title: en ? "Terms of paid consultations - SOLVEXA GROUP" : "Regulamin płatnych konsultacji - SOLVEXA GROUP",
    description: en
      ? "Terms of booking and paying for 30 and 60-minute sales consultations with Solvexa Group: price, payment, cancellation, invoices and complaints."
      : "Zasady rezerwacji i płatności za konsultacje sprzedażowe 30 i 60 minut w Solvexa Group: cena, płatność, odwołanie, faktury i reklamacje.",
  });
}

const email = <a href="mailto:hello@solvexagroup.co">hello@solvexagroup.co</a>;

function Polish() {
  return (
    <>
      <h1>Regulamin płatnych konsultacji</h1>
      <p>Obowiązuje od 21 grudnia 2026 r.</p>

      <h2>1. Usługodawca</h2>
      <p>Solvexa Group Albert Kohut, NIP 5482489998, REGON 243178528, adres: Istebna 777, 43-470 Istebna, e-mail: {email}.</p>

      <h2>2. Czego dotyczy regulamin</h2>
      <p>Płatnych konsultacji sprzedażowych 1:1 trwających 30 albo 60 minut, rezerwowanych online na stronie www.solvexagroup.co/rezerwacja i prowadzonych przez Google Meet. Bezpłatna rozmowa wstępna (15 minut) nie wiąże się z żadną opłatą ani obowiązkiem zakupu.</p>

      <h2>3. Dla kogo</h2>
      <p>Konsultacje są przeznaczone dla firm i osób prowadzących działalność gospodarczą. Rezerwując, potwierdzasz, że zamawiasz je w związku z prowadzoną działalnością. Jeśli zgodnie z przepisami przysługują Ci prawa konsumenta, regulamin ich nie ogranicza.</p>

      <h2>4. Cena i płatność</h2>
      <ul>
        <li>30 minut: 450 zł brutto (zawiera VAT),</li>
        <li>60 minut: 750 zł brutto (zawiera VAT).</li>
      </ul>
      <p>Płatność z góry, przy rezerwacji, przez Stripe. Umowa zostaje zawarta w chwili opłacenia rezerwacji. Potwierdzenie terminu i link do spotkania otrzymasz e-mailem.</p>

      <h2>5. Faktura</h2>
      <p>Fakturę wystawiamy na dane podane przy rezerwacji (nazwa firmy i NIP lub zagraniczny numer podatkowy) i wysyłamy e-mailem w terminach wynikających z przepisów.</p>

      <h2>6. Odwołanie i zmiana terminu</h2>
      <ul>
        <li>Jeśli odwołasz spotkanie co najmniej 1 dzień roboczy przed terminem, zwracamy całą kwotę.</li>
        <li>Przy późniejszym odwołaniu albo nieobecności na spotkaniu opłata nie jest zwracana.</li>
        <li>Jeśli to my musimy odwołać spotkanie, wybierasz: nowy termin albo zwrot całej kwoty.</li>
      </ul>
      <p>Spotkanie odwołasz lub przełożysz linkiem z e-maila potwierdzającego albo pisząc na {email}. Zwrot trafia tą samą metodą, którą zapłaciłeś.</p>

      <h2>7. Przebieg konsultacji</h2>
      <p>Potrzebujesz urządzenia z dostępem do internetu, przeglądarki, mikrofonu i adresu e-mail. Konsultacja to doradztwo oparte na doświadczeniu: nie gwarantujemy określonych wyników sprzedażowych, a decyzje biznesowe podejmujesz samodzielnie. Spotkania nie nagrywamy bez Twojej zgody. Informacje o Twojej firmie przekazane na spotkaniu zachowujemy w poufności. Zabronione jest przekazywanie treści bezprawnych.</p>

      <h2>8. Reklamacje</h2>
      <p>Reklamację wyślij na {email} z datą spotkania i opisem problemu. Odpowiadamy w ciągu 14 dni.</p>

      <h2>9. Postanowienia końcowe</h2>
      <p>Obowiązuje prawo polskie. Zasady przetwarzania danych opisuje <a href="/polityka-prywatnosci">polityka prywatności</a>. Regulamin można zapisać lub wydrukować z tej strony. Zmiana regulaminu nie dotyczy rezerwacji opłaconych przed zmianą.</p>
    </>
  );
}

function English() {
  return (
    <>
      <h1>Terms of paid consultations</h1>
      <p>Effective from 21 December 2026.</p>

      <h2>1. Provider</h2>
      <p>Solvexa Group Albert Kohut, NIP (tax ID) 5482489998, REGON 243178528, address: Istebna 777, 43-470 Istebna, Poland, email: {email}.</p>

      <h2>2. What these terms cover</h2>
      <p>Paid 1:1 sales consultations of 30 or 60 minutes, booked online at www.solvexagroup.co/en/booking and held on Google Meet. The free 15-minute intro call involves no fee and no obligation to buy.</p>

      <h2>3. Who can book</h2>
      <p>The consultations are for companies and sole traders. By booking you confirm that you order the service for your business. If the law gives you consumer rights, these terms do not limit them.</p>

      <h2>4. Price and payment</h2>
      <ul>
        <li>30 minutes: PLN 450 gross (VAT included),</li>
        <li>60 minutes: PLN 750 gross (VAT included).</li>
      </ul>
      <p>You pay in advance, when booking, through Stripe. The contract is concluded once the booking is paid. You receive the confirmation and the meeting link by email.</p>

      <h2>5. Invoice</h2>
      <p>We issue the invoice to the details given when booking (company name and tax ID) and send it by email within the statutory time limits.</p>

      <h2>6. Cancelling and rescheduling</h2>
      <ul>
        <li>If you cancel at least 1 business day before the meeting, we refund the full amount.</li>
        <li>If you cancel later or do not attend, the fee is not refunded.</li>
        <li>If we have to cancel, you choose a new time or a full refund.</li>
      </ul>
      <p>Cancel or reschedule with the link in your confirmation email or write to {email}. Refunds go back to the payment method you used.</p>

      <h2>7. The consultation</h2>
      <p>You need a device with internet access, a browser, a microphone and an email address. A consultation is advice based on experience: we do not guarantee particular sales results and business decisions remain yours. We do not record meetings without your consent. We keep information about your company confidential. Sharing unlawful content is not allowed.</p>

      <h2>8. Complaints</h2>
      <p>Send a complaint to {email} with the meeting date and a description of the problem. We reply within 14 days.</p>

      <h2>9. Final provisions</h2>
      <p>Polish law applies. The <a href="/en/privacy-policy">privacy policy</a> explains how we process data. You can save or print these terms from this page. Changes do not affect bookings paid before the change.</p>
    </>
  );
}

export default function TermsPage({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="min-h-screen bg-[#0a0a0a] pt-32 pb-24 px-6">
      <article className="prose prose-invert max-w-2xl mx-auto break-words">
        {lang === "EN" ? <English /> : <Polish />}
      </article>
    </main>
  );
}
