"use client";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useContactModal } from "@/lib/contact-modal-context";
import { useLang } from "@/lib/language-context";
import { useModalFocus } from "@/lib/use-modal-focus";
import { t } from "@/lib/translations";

export type SoonProduct = "albertai" | "wisehunt";

const NAMES: Record<SoonProduct, string> = { albertai: "AlbertAI", wisehunt: "WiseHunt" };

// "Coming soon" popup for a product that isn't offered from the site yet:
// what it is, what it will do, and a button that opens the contact form.
export function SoonModal({ product, onClose }: { product: SoonProduct | null; onClose: () => void }) {
  const { lang } = useLang();
  const tr = t[lang].soonModal;
  const { openModal } = useContactModal();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const titleId = `${useId()}-title`;
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalFocus(product !== null, dialogRef);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [product, onClose]);

  if (!mounted) return null;

  // Portaled to <body> so the fixed overlay is relative to the viewport, not
  // the header (whose backdrop-blur + transform would trap and clip it).
  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          key="soon-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="soon-modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="relative w-full max-w-md max-h-[85dvh] overflow-y-auto overscroll-contain break-words bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900"
              aria-label={t[lang].modal.closeLabel}
            >
              <X size={20} />
            </button>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#7A5C00] bg-[#7A5C00]/10 rounded-full px-3 py-1 mb-4">
              {tr.badge}
            </span>
            <h3 id={titleId} translate="no" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{NAMES[product]}</h3>
            <div className="text-left space-y-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">{tr.whatLabel}</p>
                <p className="text-sm text-gray-700 leading-relaxed">{tr[product].what}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">{tr.willLabel}</p>
                <p className="text-sm text-gray-700 leading-relaxed">{tr[product].will}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-4">{tr.ask}</p>
            <button
              onClick={() => { onClose(); openModal(`${tr.topic} ${NAMES[product]}: `); }}
              className="w-full py-3 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors"
            >
              {tr.cta}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
