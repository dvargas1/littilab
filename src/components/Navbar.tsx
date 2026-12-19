import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { LittiSignature } from "./BrandMark";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Materiais e técnicas", href: "#mesa-atelie" },
    { label: "O laboratório", href: "#laboratorio" },
    { label: "O que criamos", href: "#universo" },
    { label: "Criar pedido", href: "#criar-ideia" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Navegação principal"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-[#48105B]/14 bg-[#FFF8F2]/92 shadow-paper backdrop-blur-md"
            : "border-[#48105B]/10 bg-[#FFF8F2]/80 backdrop-blur-sm"
        }`}
      >
        <a
          href="#topo"
          className="group flex items-center gap-2 rounded-full py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#48105B]"
          aria-label="Litti Lab — Voltar ao início"
        >
          <LittiSignature
            symbolSize={32}
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[15px] font-semibold text-[#48105B]/85 transition-colors hover:bg-[#FFE1E9]/70 hover:text-[#48105B]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full bg-[#FFE1E9] px-3 py-1.5 text-xs font-bold text-[#48105B] lg:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#FF6B0A]" />
            Rio de Janeiro • RJ
          </span>

          <a
            href="#criar-ideia"
            className="hidden items-center gap-2 rounded-full bg-[#48105B] px-4 py-2 text-sm font-bold text-[#FFF8F2] shadow-tactile-btn sm:inline-flex"
          >
            <span>O que podemos criar?</span>
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B0A]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#48105B]/15 bg-[#FFE1E9]/60 text-[#48105B] transition-colors hover:bg-[#FFE1E9] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-[#48105B]/15 bg-[#FFF8F2] p-5 shadow-paper-lifted md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-2xl px-4 py-3 text-base font-bold text-[#48105B] transition-colors hover:bg-[#FFE1E9]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-3 border-t border-[#48105B]/10 pt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#48105B]/75">
                <span>Laboratório criativo • @litti.lab</span>
                <span>Rio de Janeiro</span>
              </div>
              <a
                href="#criar-ideia"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#48105B] px-5 py-3 text-sm font-bold text-[#FFF8F2] shadow-tactile-btn"
              >
                <span>O que podemos criar hoje?</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
