"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { SITE, TABLES } from "@/data";

const SPRING = { type: "spring" as const, stiffness: 190, damping: 27 };

export default function Dining() {
  const [id, setId] = useState(TABLES[0].id);
  const t = TABLES.find((x) => x.id === id)!;
  const rest = TABLES.filter((x) => x.id !== id);

  return (
    <MotionConfig reducedMotion="user">
      <section className="sec dining" id="dining" data-stop data-tone={id} aria-labelledby="dining-title">
        <div className="dine-copy">
          <h2 id="dining-title" className="rv">A Table for Every Hour</h2>
          <div className="dine-text" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.24 }}>
                <h3>{t.name}</h3>
                <p className="dine-meta">{t.meta}</p>
                <p>{t.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <a className="btn" href={`${SITE}/dining/`} target="_blank" rel="noopener noreferrer">Reserve Your Table</a>
        </div>
        <div className="dine-stage">
          <motion.div key={t.id} layoutId={`dine-${t.id}`} className="dine-big" transition={SPRING} style={{ borderRadius: 6 }}>
            <Image src={t.img} alt={t.alt} fill sizes="55vw" />
          </motion.div>
          <div className="dine-rest">
            {rest.map((x) => (
              <div key={x.id} className="dine-item">
                <motion.button
                  type="button" layoutId={`dine-${x.id}`} className="dine-thumb" transition={SPRING} style={{ borderRadius: 6 }}
                  onClick={() => setId(x.id)} aria-label={`Show ${x.name}`}
                >
                  <Image src={x.img} alt="" fill sizes="18vw" />
                </motion.button>
                <span aria-hidden="true">{x.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
