import { absoluteUrl, alternatePath, languageAlternates, type Lang } from "@/lib/routes";

export const OG_IMAGES = [{ url: "/og.png", width: 1200, height: 630, alt: "Solvexa Group - Albert Kohut" }];

// Metadata with canonical + hreflang for a page that exists in both languages.
// `plPath` is always the Polish URL of the page; the English URL is derived.
export function pageMetadata(opts: {
  lang: Lang;
  plPath: string;
  title: string;
  description: string;
  type?: "website" | "article";
}) {
  const { lang, plPath, description, type = "website" } = opts;
  // Long titles get cut in search results, so they drop the brand suffix.
  const title = opts.title.length > 65 ? opts.title.replace(/ - SOLVEXA GROUP$/, "") : opts.title;
  const selfPath = lang === "EN" ? (alternatePath(plPath, "EN") ?? plPath) : plPath;
  return {
    title,
    description,
    alternates: { canonical: selfPath, languages: languageAlternates(plPath) },
    openGraph: {
      title,
      description,
      type,
      url: absoluteUrl(selfPath),
      siteName: "Solvexa Group",
      locale: lang === "EN" ? "en_GB" : "pl_PL",
      images: OG_IMAGES,
    },
  };
}
