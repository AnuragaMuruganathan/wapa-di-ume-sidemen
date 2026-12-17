"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BOOKING, CLOTHS } from "@/data";
import { useStay } from "./useStay";

const loadCloth = () => import("./Cloth");
const Cloth = dynamic(loadCloth, { ssr: false });

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [boot, setBoot] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [still, setStill] = useState(false);
  const { inRef, outRef, err, clear, submit } = useStay();
  const onReady = useCallback(() => { setReady(true); dispatchEvent(new Event("wapa:cloth")); }, []);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    if (stage.current) io.observe(stage.current);
    const start = () => setBoot(!!document.createElement("canvas").getContext("webgl2"));
    let t: ReturnType<typeof setTimeout> | undefined;
    /* with the opening weave on screen, compile only once it stands still */
    if (document.documentElement.dataset.intro === "on") { loadCloth(); addEventListener("wapa:woven", start, { once: true }); }
    else t = setTimeout(start, 120);
    return () => { clearTimeout(t); removeEventListener("wapa:woven", start); io.disconnect(); mq.removeEventListener("change", sync); };
  }, []);

  return (
    <section className="sec hero" id="top" data-stop aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" translate="no">
          <span className="h1-line"><span className="h1-in">Wapa di Ume</span></span>{" "}
          <span className="h1-line h1-place"><span className="h1-in">Sidemen</span></span>
        </h1>
        <p className="lead">
          A five-star boutique resort on an East Bali hillside, with rice fields on every side and Mount Agung beyond them.
        </p>
        <form className="hero-book" onSubmit={submit} noValidate aria-label="Check availability">
          <label>Check in<input ref={inRef} type="date" name="checkin" autoComplete="off" aria-describedby="hero-err" onChange={clear} /></label>
          <label>Check out<input ref={outRef} type="date" name="checkout" autoComplete="off" aria-describedby="hero-err" onChange={clear} /></label>
          <button className="btn" type="submit">Check Availability</button>
          <p id="hero-err" className="err" role="alert">{err}</p>
        </form>
        <a className="btn hero-go" href={BOOKING} target="_blank" rel="noopener noreferrer">Check Availability</a>
      </div>
      <div className="hero-stage" ref={stage}>
        <div className={`hero-poster ${ready ? "gone" : ""}`}>
          <Image src={CLOTHS[index].src} alt={CLOTHS[index].alt} width={1500} height={1000} loading="eager" fetchPriority="high" />
        </div>
        {boot ? (
          <div className={`hero-gl ${ready ? "on" : ""}`} role="img" aria-label={CLOTHS[index].alt}>
            <Cloth index={index} active={active} still={still} onReady={onReady} />
          </div>
        ) : null}
      </div>
      <div className="weaves" role="group" aria-label="Choose the view woven into the cloth">
        {CLOTHS.map((c, i) => (
          <button
            key={c.label}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setIndex(i); }}
          >
            <span className="weave-img" aria-hidden="true"><Image src={c.src} alt="" width={1500} height={1000} loading="lazy" /></span>
            <span className="weave-name">{c.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
