"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  /** Skip the gradient title header entirely — content owns the whole panel. */
  bare?: boolean;
  /** Hide the panel scrollbar while keeping scroll (bare modals). */
  hideScrollbar?: boolean;
};

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  className,
  bare,
  hideScrollbar,
}: ModalProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-[#0a0a12]/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] bg-white shadow-2xl",
              hideScrollbar && "modal-scroll",
              className,
            )}
            role="dialog"
            aria-modal="true"
            aria-labelledby={bare ? undefined : "modal-title"}
          >
            {bare ? (
              children
            ) : (
              <>
                <div className="relative overflow-hidden rounded-t-[28px] bg-gradient-to-br from-brand to-brand-dark px-7 pb-9 pt-7">
                  <div className="pointer-events-none absolute -right-8 -top-16 h-40 w-40 rounded-full bg-white/10" />
                  <div className="pointer-events-none absolute -bottom-16 left-8 h-32 w-32 rounded-full bg-white/10" />
                  <button
                    onClick={onClose}
                    className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <h2
                    id="modal-title"
                    className="relative max-w-[85%] text-[22px] font-extrabold leading-tight text-white sm:text-[26px]"
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="relative mt-2 max-w-sm text-[13px] leading-relaxed text-white/70">
                      {subtitle}
                    </p>
                  )}
                </div>
                <div className="p-6 sm:p-7">{children}</div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
