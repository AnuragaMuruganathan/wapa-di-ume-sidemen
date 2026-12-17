"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HOURS, SITE } from "@/data";

const A = 6, B = 24;
const pct = (h: number) => ((h - A) / (B - A)) * 100;
const ZONE = "Asia/Makassar";

export default function Wellness() {
  const [now, setNow] = useState<{ h: number; label: string } | null>(null);

  useEffect(() => {
    const read = () => {
      const d = new Date();
      const p = new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d);
      const get = (k: string) => +(p.find((x) => x.type === k)?.value ?? 0);
      setNow({
        h: get("hour") + get("minute") / 60,
        label: new Intl.DateTimeFormat("en-US", { timeZone: ZONE, hour: "numeric", minute: "2-digit" }).format(d),
      });
    };
    read();
    const t = setInterval(read, 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="sec wellness" id="wellness" data-stop aria-labelledby="wellness-title">
      <div className="bath">
        <Image src="/img/spa-bath.webp" alt="Couple in a stone bath covered in flower petals, facing the forest" width={1400} height={933} loading="lazy" />
      </div>
      <div className="well-copy">
        <h2 id="wellness-title" className="rv">Warm Stone, Petals, River Air</h2>
        <p>Kapha Spa has three treatment rooms and a private salon, all facing the valley. The yoga pavilion stands in the garden, close enough to hear the water.</p>
        <div className="hours">
          <ul aria-label="Opening hours">
            {HOURS.map((r) => {
              const open = now ? now.h >= r.from && now.h < r.to : false;
              return (
                <li key={r.name} className="hour">
                  <span className="hour-name">{r.name}</span>
                  <span className="track" aria-hidden="true">
                    <i className={`thread ${open ? "lit" : ""}`} style={{ left: `${pct(r.from)}%`, width: `${pct(r.to) - pct(r.from)}%` }} />
                    {now && now.h >= A ? <b className="now" style={{ left: `${pct(now.h)}%` }} /> : null}
                  </span>
                  <span className="hour-note">{r.note}</span>
                </li>
              );
            })}
          </ul>
          <p className="clock">{now ? `It is ${now.label} in Sidemen. Green threads are open now.` : "\u00a0"}</p>
        </div>
        <div className="well-pair">
          <Image src="/img/yoga.webp" alt="Yoga class in the bamboo pavilion" width={1100} height={620} loading="lazy" />
          <Image src="/img/pool-top.webp" alt="Two-tier infinity pool from above" width={1100} height={619} loading="lazy" />
        </div>
        <a className="link" href={`${SITE}/wellness/`} target="_blank" rel="noopener noreferrer">Plan a Treatment</a>
      </div>
    </section>
  );
}
