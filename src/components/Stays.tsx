"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WeftImage from "./WeftImage";
import { BOOKING, ROOMS } from "@/data";

const MAIN = ROOMS.map((r) => ({ src: r.main, alt: r.mainAlt }));
const SIDE = ROOMS.map((r) => ({ src: r.side, alt: r.sideAlt }));
const headHeight = () => document.querySelector<HTMLElement>(".head")?.offsetHeight ?? 76;

function Count({ to }: { to: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = { v: to * 0.6 };
    const t = gsap.to(o, {
      v: to, duration: 0.8, ease: "power3.out",
      onUpdate: () => { if (el.current) el.current.textContent = String(Math.round(o.v)); },
    });
    return () => { t.kill(); };
  }, [to]);
  return <span ref={el}>{to}</span>;
}

export default function Stays() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: () => `top ${headHeight()}px`,
      end: "bottom bottom",
      onUpdate: (s) => setI(Math.round(s.progress * (ROOMS.length - 1))),
    });
    trigger.current = st;
    return () => st.kill();
  }, []);

  const go = (n: number) => {
    const st = trigger.current;
    if (!st) { setI(n); return; }
    const y = st.start + ((st.end - st.start) * n) / (ROOMS.length - 1);
    window.dispatchEvent(new CustomEvent("wapa:scroll", { detail: y }));
  };
  const r = ROOMS[i];

  return (
    <section className="stays" id="stays" ref={root} data-stop="3" aria-labelledby="stays-title">
      <div className="stays-pin">
        <WeftImage images={MAIN} index={i} className="stay-main" />
        <div className="stay-side">
          <h2 id="stays-title" className="vh">Stays</h2>
          <div className="room-tabs" role="group" aria-label="Choose a room">
            {ROOMS.map((x, n) => (
              <button key={x.name} type="button" aria-pressed={n === i} onClick={() => go(n)}>{x.name}</button>
            ))}
          </div>
          <div className="stay-info">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={r.name}
                initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="stay-size"><Count to={r.size} /> <span>sqm</span></p>
                <p className="stay-meta">{r.count}, {r.bed.toLowerCase()} bed</p>
                <p>{r.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="row">
            <a className="btn gold" href={BOOKING} target="_blank" rel="noopener noreferrer">Reserve a Room</a>
            <a className="link" href={r.href} target="_blank" rel="noopener noreferrer">See Amenities</a>
          </div>
          <WeftImage images={SIDE} index={i} bands={8} className="stay-detail" />
        </div>
      </div>
    </section>
  );
}
