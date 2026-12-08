"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useContactModal } from "@/lib/contact-modal-context";
import { useLang } from "@/lib/language-context";
import { t } from "@/lib/translations";
import { lp } from "@/lib/routes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { openModal } = useContactModal();
  const { lang, setLang } = useLang();
  const tr = t[lang].nav;

  const links = [
    { label: tr.about,    href: lp(lang, "/#o-mnie") },
    { label: "AlbertAI", href: "https://albert-ai-pi.vercel.app", external: true },
    { label: "WiseHunt", href: "https://wisehunt.vercel.app", external: true },
    { label: tr.speaking, href: lp(lang, "/#wystapienia") },
    { label: tr.services, href: lp(lang, "/#uslugi") },
    { label: tr.courses,  href: lp(lang, "/#kursy") },
    { label: tr.blog,     href: lp(lang, "/blog") },
    { label: tr.contact,  href: lp(lang, "/#kontakt") },
  ];

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-[border-radius] duration-300 w-[calc(100%-2rem)] max-w-7xl ${
        isOpen ? "rounded-2xl" : "rounded-full"
      } border border-gray-200 bg-white/80 backdrop-blur-md px-6 py-1.5`}
    >
      <div className="flex items-center justify-between gap-6">
        <Link href={lp(lang, "/")} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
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
            <span translate="no" className="font-bold text-sm tracking-widest uppercase text-gray-900 whitespace-nowrap">
              Solvexa Group
            </span>
          </div>
        </Link>

        <nav className="hidden min-[1280px]:flex items-center gap-6">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener"
                translate="no"
                className="text-sm text-gray-700 hover:text-gray-900 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {l.label}
                <span translate="yes" className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-emerald-800 bg-emerald-100 ring-1 ring-emerald-600/20 rounded-full px-1.5 py-0.5">
                  <span aria-hidden="true" className="size-1 rounded-full bg-emerald-600" />
                  {tr.new}
                </span>
              </a>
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
                l.external ? (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener"
                    translate="no"
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 hover:text-gray-900 transition-colors text-center inline-flex items-center justify-center gap-1.5"
                  >
                    {l.label}
                    <span translate="yes" className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-emerald-800 bg-emerald-100 ring-1 ring-emerald-600/20 rounded-full px-1.5 py-0.5">
                      <span aria-hidden="true" className="size-1 rounded-full bg-emerald-600" />
                      {tr.new}
                    </span>
                  </a>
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
    </header>
  );
}
