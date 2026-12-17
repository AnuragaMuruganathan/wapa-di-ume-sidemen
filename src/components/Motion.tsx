"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* Page-level choreography in one place: smooth scroll, anchor links, section settling and scroll scenes. */
export default function Motion() {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
    const head = () => document.querySelector<HTMLElement>(".head")!.offsetHeight;
    const lenis = still ? null : new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let guided = false;
    const to = (y: number, duration = 1.15) => {
      if (!lenis) { window.scrollTo(0, y); return; }
      guided = true;
      lenis.scrollTo(y, { duration, easing: (t) => 1 - Math.pow(1 - t, 4), force: true, onComplete: () => { guided = false; } });
    };
    const topOf = (el: HTMLElement) => Math.round(el.getBoundingClientRect().top + window.scrollY - head());

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const el = document.getElementById(a.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      lenis?.start();
      to(el.id === "top" || el.id === "main" ? 0 : topOf(el));
      history.pushState(null, "", a.hash);
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };
    const onScrollTo = (e: Event) => to((e as CustomEvent<number>).detail, 0.9);
    const onMenu = (e: Event) => { if ((e as CustomEvent<boolean>).detail) lenis?.stop(); else lenis?.start(); };
    const onPop = () => {
      const el = document.getElementById(location.hash.slice(1) || "top");
      if (el) to(el.id === "top" ? 0 : topOf(el));
    };
    document.addEventListener("click", onClick);
    addEventListener("wapa:scroll", onScrollTo);
    addEventListener("wapa:menu", onMenu);
    addEventListener("popstate", onPop);

    /* When the wheel rests close to a section edge, finish the move so that section fills the screen. */
    let rest: ReturnType<typeof setTimeout> | undefined;
    const roomy = matchMedia("(min-width: 1080px) and (min-height: 620px) and (pointer: fine)");
    const settle = () => {
      if (guided || !lenis || !roomy.matches) return;
      const fit = innerHeight - head();
      let best = Infinity, goal = 0;
      for (const s of q("[data-stop]")) {
        const n = parseInt(s.dataset.stop ?? "", 10) || 1, y = topOf(s), run = s.offsetHeight - fit;
        for (let i = 0; i < n; i++) {
          const p = y + (n > 1 ? (run * i) / (n - 1) : 0), d = Math.abs(p - window.scrollY);
          if (d < best) { best = d; goal = p; }
        }
      }
      if (best > 3 && best < fit * 0.3) to(goal, 0.8);
    };
    const onScroll = () => { clearTimeout(rest); rest = setTimeout(settle, 170); };
    const onWheel = () => { guided = false; clearTimeout(rest); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("wheel", onWheel, { passive: true });

    const mm = gsap.matchMedia();
    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];
        /* finishes just before the section locks under the header, whatever the screen size */
        const scrub = (section: string) => ({ trigger: section, start: "top 88%", end: () => `top ${head() + 60}px`, scrub: 0.4, invalidateOnRefresh: true });

        /* the hero waits for the opening cloth to roll out of the way */
        const hero = gsap.timeline({ paused: true });
        hero.from(".h1-in", { yPercent: 105, duration: 1.1, stagger: 0.1, ease: "power4.out" }, 0);
        /* the four samples drop from the loom one after another (phones show names only) */
        hero.from(".weave-img", { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, stagger: 0.09, ease: "power3.out", clearProps: "clipPath" }, 0.25);
        if (document.documentElement.dataset.intro === "on") addEventListener("wapa:intro", () => hero.play(), { once: true });
        else hero.play();
        /* headings are woven in: words cross from alternating sides */
        q("h2.rv").forEach((h) => splits.push(SplitText.create(h, {
          type: "words", mask: "words", wordsClass: "wd", autoSplit: true,
          onSplit: (s) => gsap.from(s.words, {
            xPercent: (i: number) => (i % 2 ? 105 : -105), duration: 0.95, stagger: 0.05, ease: "power4.out",
            scrollTrigger: { trigger: h, start: "top 86%", once: true },
          }),
        })));
        q("p.fill").forEach((p) => splits.push(SplitText.create(p, {
          type: "words", tag: "span", aria: "none", autoSplit: true,
          onSplit: (s) => gsap.from(s.words, {
            color: "#74675a", y: 7, stagger: 0.04, ease: "none",
            scrollTrigger: scrub(".valley"),
          }),
        })));

        gsap.fromTo(".strip",
          { yPercent: (i: number) => (i % 2 ? 1 : -1) * (34 + (i % 3) * 16) },
          { yPercent: 0, ease: "power2.out", stagger: 0.04, scrollTrigger: scrub(".valley") });
        q<SVGSVGElement>(".songket").forEach((s) => gsap.from(s.querySelectorAll(".weft"), {
          scaleX: 0, transformOrigin: (i: number) => (i % 2 ? "0% 50%" : "100% 50%"), duration: 0.5, ease: "power2.out",
          stagger: 0.009, scrollTrigger: { trigger: s, start: "top 75%", once: true },
        }));

        gsap.fromTo(".bath", { clipPath: "ellipse(34% 26% at 50% 60%)" },
          { clipPath: "ellipse(76% 76% at 50% 50%)", ease: "none", scrollTrigger: scrub(".wellness") });
        gsap.fromTo(".bath img", { scale: 1.22 },
          { scale: 1.02, ease: "none", scrollTrigger: { trigger: ".bath", start: "top bottom", end: "bottom top", scrub: 0.6 } });
        gsap.from(".thread", { scaleX: 0, duration: 1.3, ease: "power3.inOut", stagger: 0.12, scrollTrigger: { trigger: ".hours", start: "top 86%", once: true } });

        gsap.from(".leaf.l", { xPercent: -18, yPercent: 10, ease: "none", scrollTrigger: scrub(".wed") });
        gsap.from(".leaf.r", { xPercent: 18, yPercent: -10, ease: "none", scrollTrigger: scrub(".wed") });

        /* swatches drop from the rod, then keep swinging with scroll speed */
        gsap.from(".rod", { scaleX: 0, duration: 1, ease: "power3.inOut", scrollTrigger: { trigger: ".loom", start: "top 80%", once: true } });
        gsap.fromTo(".swatch", { clipPath: "inset(0% -5% 100% -5%)" }, {
          clipPath: "inset(0% -5% -5% -5%)", duration: 1.15, ease: "power3.inOut", stagger: 0.1, clearProps: "clipPath",
          scrollTrigger: { trigger: ".loom", start: "top 78%", once: true },
        });
        const sway = q(".swatch").map((s, i) => gsap.quickTo(s, "rotation", { duration: 0.9 + i * 0.12, ease: "elastic.out(1,0.45)" }));
        ScrollTrigger.create({
          trigger: ".offers", start: "top bottom", end: "bottom top",
          onUpdate: (s) => {
            const v = gsap.utils.clamp(-2.2, 2.2, s.getVelocity() / 700);
            sway.forEach((f, i) => f(v * (i % 2 ? 0.7 : 1)));
          },
        });
        const calm = () => sway.forEach((f) => f(0));
        ScrollTrigger.addEventListener("scrollEnd", calm);

        const route = document.querySelector<SVGPathElement>(".route");
        const car = document.querySelector<SVGCircleElement>(".car");
        if (route && car) {
          const len = route.getTotalLength(), o = { p: 0 };
          const draw = () => {
            const pt = route.getPointAtLength(len * o.p);
            car.setAttribute("cx", String(pt.x));
            car.setAttribute("cy", String(pt.y));
            route.style.strokeDashoffset = String(len * (1 - o.p));
          };
          route.style.strokeDasharray = String(len);
          draw();
          gsap.to(o, { p: 1, duration: 3.2, ease: "power2.inOut", onUpdate: draw, scrollTrigger: { trigger: ".map", start: "top 55%", once: true } });
        }
        return () => {
          splits.forEach((s) => s.revert());
          ScrollTrigger.removeEventListener("scrollEnd", calm);
        };
      });
      ScrollTrigger.refresh();
      const target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
      if (target && target.id !== "top") {
        const y = topOf(target);
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
      }
    });

    /* buttons lean toward the pointer */
    const fine = matchMedia("(pointer: fine)").matches && !still;
    const pull = (e: PointerEvent) => {
      const b = (e.target as Element).closest?.<HTMLElement>(".btn");
      if (!b) return;
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.1, y: (e.clientY - r.top - r.height / 2) * 0.16, duration: 0.35, overwrite: "auto" });
    };
    const letGo = (e: PointerEvent) => {
      const b = (e.target as Element).closest?.<HTMLElement>(".btn");
      if (b && !b.contains(e.relatedTarget as Node | null)) gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)", overwrite: "auto" });
    };
    if (fine) {
      document.addEventListener("pointermove", pull, { passive: true });
      document.addEventListener("pointerout", letGo, { passive: true });
    }

    return () => {
      alive = false;
      clearTimeout(rest);
      mm.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      document.removeEventListener("click", onClick);
      removeEventListener("wapa:scroll", onScrollTo);
      removeEventListener("wapa:menu", onMenu);
      removeEventListener("popstate", onPop);
      removeEventListener("scroll", onScroll);
      removeEventListener("wheel", onWheel);
      document.removeEventListener("pointermove", pull);
      document.removeEventListener("pointerout", letGo);
    };
  }, []);
  return null;
}
