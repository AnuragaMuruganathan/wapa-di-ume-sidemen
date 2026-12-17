"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/* Changes a photograph the way a shuttle does: bands cross from alternating sides. */
export default function WeftImage({ images, index, bands = 14, className = "" }: {
  images: { src: string; alt: string }[]; index: number; bands?: number; className?: string;
}) {
  const [shown, setShown] = useState(index);
  const wrap = useRef<HTMLDivElement>(null);
  const prev = useRef(index);

  useEffect(() => {
    if (prev.current === index) return;
    const from = prev.current;
    prev.current = index;
    const els = wrap.current!.children;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(index); return; }
    setShown(from);
    const step = 100 / bands;
    const box = (i: number, hide: number) => {
      const t = i * step - 0.1, b = 100 - (i + 1) * step - 0.1;
      return i % 2 ? `inset(${t}% 0% ${b}% ${hide}%)` : `inset(${t}% ${hide}% ${b}% 0%)`;
    };
    gsap.set(els, { backgroundImage: `url(${images[index].src})`, autoAlpha: 1 });
    const tw = gsap.fromTo(els, { clipPath: (i: number) => box(i, 100) }, {
      clipPath: (i: number) => box(i, 0),
      duration: 0.75,
      ease: "power3.inOut",
      stagger: { each: 0.028, from: "center" },
      onComplete: () => { setShown(index); setTimeout(() => { if (prev.current === index) gsap.set(els, { autoAlpha: 0 }); }, 60); },
    });
    return () => { tw.kill(); };
  }, [index, images, bands]);

  return (
    <div className={`weft-img ${className}`}>
      {images.map((im, i) => (
        <Image key={im.src} src={im.src} alt={i === index ? im.alt : ""} aria-hidden={i !== index} fill sizes="60vw" style={{ opacity: i === shown ? 1 : 0 }} />
      ))}
      <div ref={wrap} aria-hidden="true">
        {Array.from({ length: bands }, (_, i) => <div key={i} className="band" />)}
      </div>
    </div>
  );
}
