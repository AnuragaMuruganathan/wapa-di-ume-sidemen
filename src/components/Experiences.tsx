"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ACTS, SITE } from "@/data";

const N = ACTS.length, STEP = 360 / N;
const mod = (n: number) => ((n % N) + N) % N;
const stillMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* The visitor stands inside a drum of photographs and turns it by dragging. */
export default function Experiences() {
  const ring = useRef<HTMLDivElement>(null);
  const rot = useRef({ a: 0 });
  const moved = useRef(false);
  const [front, setFront] = useState(0);

  const paint = () => {
    const cards = ring.current?.children as HTMLCollectionOf<HTMLElement> | undefined;
    if (!cards) return;
    for (let i = 0; i < N; i++) {
      let d = (i * STEP + rot.current.a) % 360;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      const k = Math.abs(d);
      const st = cards[i].style;
      st.transform = `translate(-50%,-50%) translateZ(var(--r)) rotateY(${-d}deg) translateZ(calc(var(--r) * -1))`;
      st.visibility = k > 92 ? "hidden" : "visible";
      st.opacity = String(k > 70 ? Math.max(0, 1 - (k - 70) / 22) : 1);
    }
    setFront(mod(Math.round(-rot.current.a / STEP)));
  };
  const turn = (a: number, duration = 0.9) => {
    gsap.to(rot.current, { a, duration: stillMotion() ? 0 : duration, ease: "power3.out", onUpdate: paint, overwrite: true });
  };
  const bring = (i: number) => {
    const cur = Math.round(-rot.current.a / STEP);
    let d = i - mod(cur);
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    turn(-(cur + d) * STEP);
  };

  useEffect(() => {
    paint();
    const state = rot.current;
    const el = ring.current!.parentElement!;
    let id = -1, x0 = 0, a0 = 0, v = 0, lx = 0;
    const down = (e: PointerEvent) => {
      if (e.button) return;
      id = e.pointerId; x0 = lx = e.clientX; a0 = state.a; v = 0; moved.current = false;
      gsap.killTweensOf(state);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      if (!moved.current && Math.abs(dx) > 6) { moved.current = true; el.setPointerCapture(id); el.classList.add("drag"); }
      if (!moved.current) return;
      v = e.clientX - lx; lx = e.clientX;
      state.a = a0 + dx * 0.09;
      paint();
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1; el.classList.remove("drag");
      turn(Math.round((state.a + v * 1.6) / STEP) * STEP);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (!stillMotion()) { state.a = 120; paint(); turn(0, 2); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      gsap.killTweensOf(state);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const a = ACTS[front];
  return (
    <section className="sec exp" id="experiences" data-stop aria-labelledby="exp-title">
      <div className="exp-top">
        <h2 id="exp-title" className="rv">Days Out in the Village</h2>
        <p>Drag to turn the room, or choose a photograph.</p>
      </div>
      <div className="drum">
        <div className="ring" ref={ring}>
          {ACTS.map((x, i) => (
            <button
              key={x.name} type="button" className="face" aria-label={x.name} aria-pressed={i === front}
              onClick={(e) => { if (!moved.current || e.detail === 0) bring(i); }}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const n = mod(i + (e.key === "ArrowRight" ? 1 : -1));
                bring(n);
                const b = ring.current!.children[n] as HTMLElement;
                b.style.visibility = "visible";
                b.focus({ preventScroll: true });
              }}
            >
              <Image src={x.img} alt="" fill sizes="40vw" draggable={false} />
            </button>
          ))}
        </div>
      </div>
      <div className="exp-cap" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={a.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <h3>{a.name}</h3>
            <p>{a.text}</p>
            <p className="exp-price">{a.price}</p>
            <a className="link" href={SITE + a.href} target="_blank" rel="noopener noreferrer">Activity Details</a>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
