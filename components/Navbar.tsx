"use client";
import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useContactModal } from "@/lib/contact-modal-context";
import { useLang } from "@/lib/language-context";
import { t } from "@/lib/translations";
import { lp } from "@/lib/routes";
import { SoonModal, type SoonProduct } from "@/components/ui/soon-modal";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { openModal } = useContactModal();
  const { lang, setLang } = useLang();
  const tr = t[lang].nav;
  const [soon, setSoon] = useState<SoonProduct | null>(null);
  const closeSoon = useCallback(() => setSoon(null), []);
  const openSoon = (product: SoonProduct) => { setIsOpen(false); setSoon(product); };

  const links = [
    { label: tr.about,    href: lp(lang, "/#o-mnie") },
    { label: "AlbertAI", href: "#", soon: "albertai" as const },
    { label: "WiseHunt", href: "#", soon: "wisehunt" as const },
    { label: tr.speaking, href: lp(lang, "/#wystapienia") },
    { label: tr.services, href: lp(lang, "/#uslugi") },
    { label: tr.courses,  href: lp(lang, "/#kursy") },
    { label: tr.blog,     href: lp(lang, "/blog") },
    { label: tr.booking,  href: lp(lang, "/rezerwacja") },
    { label: tr.contact,  href: lp(lang, "/#kontakt") },
  ];

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-[border-radius] duration-300 w-[calc(100%-2rem)] max-w-7xl min-[1440px]:max-w-[1384px] ${
        isOpen ? "rounded-2xl" : "rounded-full"
      } border border-gray-200 bg-white/80 backdrop-blur-md px-6 py-1.5`}
    >
      <div className="flex items-center justify-between gap-6">
        <Link href={lp(lang, "/")} aria-label="Solvexa Group" className="shrink-0" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="flex items-center gap-3 flex-shrink-0 cursor-pointer">
            <div className="overflow-hidden rounded-xl transition-transform duration-300 hover:scale-[2] origin-bottom">
              <Image
                src="/images/solvexa-logo.png"
                width={48}
                height={48}
                alt=""
                priority
              />
            </div>
            <span translate="no" className="font-bold text-sm tracking-widest uppercase text-gray-900 whitespace-nowrap min-[1280px]:max-[1439px]:hidden">
              Solvexa Group
            </span>
          </div>
        </Link>

        <nav className="hidden min-[1280px]:flex items-center gap-4">
          {links.map((l) =>
            l.soon ? (
              <button
                key={l.label}
                type="button"
                onClick={() => openSoon(l.soon)}
                aria-haspopup="dialog"
                translate="no"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {l.label}
                <span translate="yes" className="text-[9px] font-semibold uppercase tracking-wide text-[#7A5C00] bg-[#7A5C00]/10 rounded-full px-1.5 py-0.5">
                  {tr.soon}
                </span>
              </button>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors whitespace-nowrap"
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden min-[1280px]:flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm">
            <button
              onClick={() => setLang("PL")}
              aria-pressed={lang === "PL"}
              className={`px-1 transition-colors cursor-pointer ${lang === "PL" ? "font-bold text-gray-900" : "text-gray-400 hover:text-gray-700"}`}
            >
              PL
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => setLang("EN")}
              aria-pressed={lang === "EN"}
              className={`px-1 transition-colors cursor-pointer ${lang === "EN" ? "font-bold text-gray-900" : "text-gray-400 hover:text-gray-700"}`}
            >
              EN
            </button>
          </div>
          <button
            onClick={() => openModal()}
            className="text-sm px-4 py-2 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-700 transition-colors whitespace-nowrap"
          >
            {tr.cta}
          </button>
        </div>

        <button className="min-[1280px]:hidden text-gray-500 hover:text-gray-900" onClick={() => setIsOpen(!isOpen)} aria-label={tr.menuLabel} aria-expanded={isOpen}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="min-[1280px]:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4 pt-4 pb-2">
              {links.map((l) =>
                l.soon ? (
                  <button
                    key={l.label}
                    type="button"
                    onClick={() => openSoon(l.soon)}
                    aria-haspopup="dialog"
                    translate="no"
                    className="text-gray-700 hover:text-gray-900 transition-colors text-center cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    {l.label}
                    <span translate="yes" className="text-[9px] font-semibold uppercase tracking-wide text-[#7A5C00] bg-[#7A5C00]/10 rounded-full px-1.5 py-0.5">
                      {tr.soon}
                    </span>
                  </button>
                ) : (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 hover:text-gray-900 transition-colors text-center"
                  >
                    {l.label}
                  </Link>
                )
              )}
              <button onClick={() => { setIsOpen(false); openModal(); }} className="text-sm px-4 py-2 rounded-full bg-gray-900 text-white font-medium text-center">
                {tr.cta}
              </button>
              <div className="flex items-center justify-center gap-2 text-sm pt-1">
                <button onClick={() => { setLang("PL"); setIsOpen(false); }} aria-pressed={lang === "PL"} className={lang === "PL" ? "font-bold text-gray-900" : "text-gray-400 hover:text-gray-700 transition-colors"}>PL</button>
                <span className="text-gray-300">|</span>
                <button onClick={() => { setLang("EN"); setIsOpen(false); }} aria-pressed={lang === "EN"} className={lang === "EN" ? "font-bold text-gray-900" : "text-gray-400 hover:text-gray-700 transition-colors"}>EN</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <SoonModal product={soon} onClose={closeSoon} />
    </header>
  );
}
