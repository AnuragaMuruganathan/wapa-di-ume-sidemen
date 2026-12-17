"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING, NAV, PHONE } from "@/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("top");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const secs = document.querySelectorAll<HTMLElement>("main > section[id]");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: "-50% 0px -49% 0px" }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("wapa:menu", { detail: open }));
    document.querySelectorAll("main, footer").forEach((n) => n.toggleAttribute("inert", open));
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const mq = matchMedia("(min-width: 1080px)");
    const wide = () => { if (mq.matches) setOpen(false); };
    addEventListener("keydown", key);
    mq.addEventListener("change", wide);
    return () => { removeEventListener("keydown", key); mq.removeEventListener("change", wide); };
  }, [open]);

  return (
    <header className="head">
      <a href="#top" className="logo" onClick={() => setOpen(false)}>
        <Image src="/img/logo.png" alt="Wapa di Ume, back to top" width={367} height={84} loading="eager" />
      </a>
      <nav className="nav" aria-label="Main">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-current={current === n.id ? "true" : undefined}>
            {current === n.id ? (
              <motion.span layoutId="nav-chip" className="chip" transition={{ type: "spring", stiffness: 320, damping: 32 }} />
            ) : null}
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
      <a className="btn small" href={BOOKING} target="_blank" rel="noopener noreferrer">Reserve</a>
      <button ref={toggle} className="menu-btn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Menu"}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="menu" className="menu" aria-label="Mobile"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {NAV.map((n, i) => (
              <motion.a
                key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                initial={{ x: i % 2 ? 60 : -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.08 + i * 0.04, duration: 0.5, ease: EASE }}
              >
                {n.label}
              </motion.a>
            ))}
            <a className="menu-tel" href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
