"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";

/**
 * Botão fixo no canto. No topo da página (hero) ele é um indicativo escuro, com a seta para baixo
 * pulando, para se destacar sobre a foto azul; no desktop, clicar nele leva aos trabalhos.
 * Ao rolar, o fundo faz uma transição em degradê para o azul e a seta gira para cima,
 * virando o "voltar ao topo". No celular ele só aparece depois de rolar.
 */
export function BackToTop() {
  const { locale } = useLocale();
  const a11y = content[locale].a11y;
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    if (!scrolled) {
      document.getElementById("projects")?.scrollIntoView({ behavior });
      return;
    }
    window.scrollTo({ top: 0, behavior });
    // Leva o foco junto para o topo (logo do header), em vez de deixá-lo num botão que some.
    document.querySelector<HTMLElement>('header a[href="#home"]')?.focus({ preventScroll: true });
  };

  return (
    <button
      onClick={handleClick}
      aria-label={scrolled ? a11y.backToTop : a11y.scrollDown}
      style={{
        // Degradê largo deslizando: escuro → azul
        backgroundImage: "linear-gradient(135deg, #07071a 0%, #07071a 38%, var(--primary) 62%, var(--primary) 100%)",
        backgroundSize: "300% 300%",
        backgroundPosition: scrolled ? "100% 100%" : "0% 0%",
      }}
      className={`group fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center overflow-hidden rounded-[3px] text-white transition-[background-position,opacity,transform,translate,scale,box-shadow,filter,visibility] duration-500 hover:-translate-y-1 hover:shadow-[0_12px_28px_-8px_var(--primary)] hover:duration-300 focus-visible:-translate-y-1 focus-visible:shadow-[0_12px_28px_-8px_var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft active:scale-95 active:brightness-125 active:duration-100 ${
        scrolled ? "" : "max-lg:invisible max-lg:translate-y-3 max-lg:opacity-0"
      }`}
    >
      <motion.span
        className="flex"
        animate={reduceMotion || scrolled ? { y: 0 } : { y: [-2, 3, -2] }}
        transition={scrolled ? { duration: 0.3 } : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* A seta aponta para baixo no topo e gira para cima ao rolar. No hover/foco ela "decola":
            sai pela ponta e volta pelo outro lado (o giro faz a animação seguir a direção da seta). */}
        <ArrowUp
          className={`h-4 w-4 transition-transform duration-500 group-hover:animate-[arrow-launch_0.6s_ease-in-out] group-focus-visible:animate-[arrow-launch_0.6s_ease-in-out] motion-reduce:animate-none! ${
            scrolled ? "rotate-0" : "rotate-180"
          }`}
        />
      </motion.span>
    </button>
  );
}
