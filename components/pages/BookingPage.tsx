import { pageMetadata } from "@/lib/seo";
import type { Lang } from "@/lib/routes";

const CAL_URL = "https://cal.com/solvexagroup?embed=true&theme=dark&layout=month_view";

export function bookingMetadata(lang: Lang) {
  const en = lang === "EN";
  return pageMetadata({
    lang,
    plPath: "/rezerwacja",
    title: en ? "Book a call - SOLVEXA GROUP" : "Umów rozmowę - SOLVEXA GROUP",
    description: en
      ? "Pick a time for a free 15-minute intro call or a paid 30 or 60-minute sales consultation with Albert Kohut."
      : "Wybierz termin bezpłatnej rozmowy wstępnej (15 min) albo płatnej konsultacji sprzedażowej (30 lub 60 min) z Albertem Kohutem.",
  });
}

const copy = {
  PL: {
    h1: "Umów rozmowę",
    lead: "Wybierz termin w kalendarzu. Spotkania odbywają się online w Google Meet.",
    items: [
      { name: "Rozmowa wstępna", time: "15 min", price: "bezpłatnie", desc: "Krótka rozmowa o tym, czy i jak mogę pomóc Twojej firmie w sprzedaży." },
      { name: "Konsultacja", time: "30 min", price: "450 zł brutto (zawiera VAT)", desc: "Konsultacja sprzedażowa 1:1 dla firm." },
      { name: "Konsultacja", time: "60 min", price: "750 zł brutto (zawiera VAT)", desc: "Dłuższa konsultacja sprzedażowa 1:1 dla firm." },
    ],
    note: "Płatne spotkania opłacasz online przy rezerwacji. Przy odwołaniu co najmniej 1 dzień roboczy wcześniej zwracamy pieniądze. Płatne konsultacje są dla firm; przy rezerwacji podajesz nazwę firmy i NIP.",
    terms: "Regulamin płatnych konsultacji",
    loading: "Ładuję kalendarz…",
    privacy: "Szczegóły o danych w",
    privacyLink: "polityce prywatności",
    iframeTitle: "Kalendarz rezerwacji spotkań",
    fallback: "Kalendarz się nie wyświetla? Otwórz go w nowej karcie",
  },
  EN: {
    h1: "Book a call",
    lead: "Pick a time in the calendar. Meetings take place online on Google Meet.",
    items: [
      { name: "Intro call", time: "15 min", price: "free", desc: "A short call to see whether and how I can help your sales." },
      { name: "Consultation", time: "30 min", price: "PLN 450 gross (VAT included)", desc: "1:1 sales consultation for businesses." },
      { name: "Consultation", time: "60 min", price: "PLN 750 gross (VAT included)", desc: "A longer 1:1 sales consultation for businesses." },
    ],
    note: "Paid meetings are paid online when you book. If you cancel at least 1 business day ahead, we refund you. Paid consultations are for businesses; you give your company name and tax ID when booking.",
    terms: "Terms of paid consultations",
    loading: "Loading the calendar…",
    privacy: "Details about your data in the",
    privacyLink: "privacy policy",
    iframeTitle: "Meeting booking calendar",
    fallback: "Calendar not showing? Open it in a new tab",
  },
} as const;

export default function BookingPage({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const privacyHref = lang === "EN" ? "/en/privacy-policy" : "/polityka-prywatnosci";
  const termsHref = lang === "EN" ? "/en/terms" : "/regulamin";
  return (
    <main id="main" className="min-h-screen bg-[#0a0a0a] pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">{c.h1}</h1>
        <p className="text-gray-400 mb-8">{c.lead}</p>

        <ul className="grid gap-3 sm:grid-cols-3 mb-6">
          {c.items.map((i) => (
            <li key={i.time} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-gray-400">{i.time}</p>
              <p className="font-semibold text-white">{i.name}</p>
              <p className="text-amber-300 text-sm mb-2">{i.price}</p>
              <p className="text-sm text-gray-400">{i.desc}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-400 mb-8">
          {c.note} <a className="underline" href={termsHref}>{c.terms}</a>.
        </p>

        <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#111]">
          <p className="absolute inset-x-0 top-24 text-center text-sm text-gray-500">{c.loading}</p>
          <iframe
            src={CAL_URL}
            title={c.iframeTitle}
            loading="lazy"
            className="relative w-full h-[900px] sm:h-[760px] border-0"
          />
        </div>
        <p className="text-sm text-gray-500 mt-4">
          <a className="underline" href="https://cal.com/solvexagroup" target="_blank" rel="noopener noreferrer">
            {c.fallback}
          </a>
          {" · "}
          {c.privacy} <a className="underline" href={privacyHref}>{c.privacyLink}</a>.
        </p>
      </div>
    </main>
  );
}
