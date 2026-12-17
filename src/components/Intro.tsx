"use client";
import { useEffect, useRef, useState } from "react";

/*
 * Opening scene: warp threads drop, a songket cloth weaves itself row by row with the logo in it,
 * then the finished cloth rolls up and leaves the page in view. Any scroll, tap or key hurries it along.
 * A small script in the layout sets <html data-intro> before first paint, so nothing flashes underneath.
 */
const ROW = 5, LOOSE = 34;
const WARP = 0.45, WEAVE_AT = 0.22, WEAVE = 1.15, HOLD = 0.2, ROLL = 0.9;
const PATIENCE = 900, LIMIT = 4200;
const ROLL_AT = WEAVE_AT + WEAVE + HOLD, END = ROLL_AT + ROLL;
const unit = (n: number) => Math.min(1, Math.max(0, n));
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 3);
const rand = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

function sheet(w: number, h: number, s: number) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * s); c.height = Math.ceil(h * s);
  const g = c.getContext("2d")!;
  g.scale(s, s);
  return { c, g };
}

/* a diamond built from weft floats, the way songket carries its gold */
function diamond(g: CanvasRenderingContext2D, x: number, y: number, rows: number, step: number, rings: number) {
  for (let r = -rows; r <= rows; r++) {
    const half = (rows - Math.abs(r)) * step * 0.62 + step * 0.5;
    const top = y + r * step - step * 0.4;
    for (let k = 0; k < rings; k++) {
      const edge = half - k * step * 3;
      if (edge <= 0) break;
      const t = Math.min(step * 1.5, edge);
      g.fillRect(x - edge, top, t, step * 0.8);
      g.fillRect(x + edge - t, top, t, step * 0.8);
    }
  }
}

function weaveTexture(w: number, h: number, s: number, logo: HTMLImageElement) {
  const { c, g } = sheet(w, h, s);
  g.fillStyle = "#eee5d6"; g.fillRect(0, 0, w, h);

  const lw = Math.min(380, w * 0.64), lh = (lw * logo.naturalHeight) / logo.naturalWidth;
  g.fillStyle = "rgba(176,136,62,.5)";
  const gap = w < 700 ? 74 : 104;
  for (let j = 0, y = h / 2 - Math.ceil(h / gap) * gap; y < h + gap; y += gap / 2, j++) {
    for (let x = w / 2 - Math.ceil(w / gap) * gap + (j % 2 ? gap / 2 : 0); x < w + gap; x += gap) {
      const dx = (x - w / 2) / (lw * 0.5 + gap * 0.75), dy = (y - h / 2) / (lh * 0.5 + gap * 0.85);
      if (dx * dx + dy * dy > 1) diamond(g, x, y, 4, 2, 1);
    }
  }

  const band = Math.min(124, Math.max(70, h * 0.13));
  for (const top of [0, h - band]) {
    const inner = top ? top : band, dir = top ? -1 : 1;
    g.fillStyle = "#174a2f"; g.fillRect(0, top, w, band);
    g.fillRect(0, inner + dir * 10 - 3, w, 6);
    g.fillStyle = "#bd974b";
    g.fillRect(0, inner - dir * 7 - 1.5, w, 3);
    g.fillRect(0, inner + dir * 19 - 1, w, 2);
    const step = band / 36, rows = 13, pitch = rows * step * 1.24 + step * 3;
    for (let x = w / 2 - Math.ceil(w / 2 / pitch) * pitch; x < w + pitch; x += pitch) diamond(g, x, top + band / 2, rows, step, 3);
  }

  g.drawImage(logo, (w - lw) / 2, (h - lh) / 2, lw, lh);

  /* thread relief, uneven rows and soft folds keep it reading as cloth */
  const t = document.createElement("canvas"), px = Math.max(1, Math.round(1.4 * s));
  t.width = t.height = px * 2;
  const tg = t.getContext("2d")!;
  tg.fillStyle = "rgba(255,255,255,.13)"; tg.fillRect(0, 0, px, px); tg.fillRect(px, px, px, px);
  tg.fillStyle = "rgba(46,32,14,.13)"; tg.fillRect(px, 0, px, px); tg.fillRect(0, px, px, px);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = g.createPattern(t, "repeat")!; g.fillRect(0, 0, c.width, c.height);
  g.restore();
  for (let y = 0, i = 0; y < h; y += 2.5, i++) {
    g.fillStyle = rand(i) > 0.5 ? `rgba(255,255,255,${rand(i + 9) * 0.07})` : `rgba(60,40,16,${rand(i + 9) * 0.06})`;
    g.fillRect(0, y, w, 2.5);
  }
  const f = g.createLinearGradient(0, 0, w, 0), n = 14;
  for (let i = 0; i <= n; i++) f.addColorStop(i / n, i % 2 ? `rgba(255,255,255,${0.05 + rand(i) * 0.06})` : `rgba(40,26,8,${0.04 + rand(i) * 0.06})`);
  g.fillStyle = f; g.fillRect(0, 0, w, h);
  return c;
}

function warpTexture(w: number, h: number, s: number) {
  const { c, g } = sheet(w, h, s);
  for (let x = 0, i = 0; x < w; x += 4, i++) {
    g.fillStyle = rand(i) > 0.5 ? "#cdbb99" : "#dccdb1"; g.fillRect(x, 0, 1.5, h);
    g.fillStyle = "rgba(70,48,20,.16)"; g.fillRect(x + 1.5, 0, 0.7, h);
  }
  return c;
}

export default function Intro() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.intro) { setGone(true); return; }
    const cv = ref.current!, g = cv.getContext("2d")!, box = cv.parentElement!;
    const w = box.clientWidth, h = box.clientHeight, s = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.ceil(w * s); cv.height = Math.ceil(h * s);

    let raf = 0, last = 0, born = 0, t = 0, hurry = false, open = false, alive = true, woven = 0, ready = false;
    const onCloth = () => { ready = true; };
    addEventListener("wapa:cloth", onCloth, { once: true });
    const finish = () => {
      if (!alive) return;
      reveal();
      delete root.dataset.intro;
      setGone(true);
    };
    const reveal = () => {
      if (open) return;
      open = true;
      root.dataset.intro = "open";
      dispatchEvent(new Event("wapa:woven"));
      dispatchEvent(new Event("wapa:intro"));
    };
    const skip = () => { hurry = true; };
    const ways = ["wheel", "pointerdown", "touchstart", "keydown"] as const;
    ways.forEach((e) => addEventListener(e, skip, { passive: true }));

    const logo = new Image();
    logo.src = "/img/logo.png";
    logo.decode().then(() => {
      if (!alive) return;
      const cloth = weaveTexture(w, h, s, logo), warp = warpTexture(w, h, s);
      const rows = Math.ceil(h / ROW), W = cv.width;
      const cols = Math.ceil(w / 8), cw = W / cols;

      const draw = () => {
        g.clearRect(0, 0, W, cv.height);
        if (t < ROLL_AT) {
          if (t < WARP) {
            for (let i = 0; i < cols; i++) {
              const len = out(unit((t / WARP) * 1.5 - rand(i + 3) * 0.5)) * cv.height;
              if (len > 1) g.drawImage(warp, i * cw, 0, cw, len, i * cw, 0, cw, len);
            }
          } else g.drawImage(warp, 0, 0);
          const p = unit((t - WEAVE_AT) / WEAVE), front = (p * p * (3 - 2 * p)) * (rows + LOOSE);
          const done = Math.max(0, Math.min(rows, Math.floor(front - LOOSE)));
          const dh = Math.min(cv.height, done * ROW * s);
          if (dh > 0) g.drawImage(cloth, 0, 0, W, dh, 0, 0, W, dh);
          for (let i = done; i < Math.min(rows, front); i++) {
            const a = out(unit((front - i) / LOOSE)), len = a * W, y = i * ROW * s, rh = Math.min(ROW * s, cv.height - y);
            if (len < 1 || rh <= 0) continue;
            const x = i % 2 ? W - len : 0;
            g.drawImage(cloth, x, y, len, rh, x, y, len, rh);
            if (a < 0.99) {
              g.fillStyle = i % 3 ? "#b58d40" : "#1b5a38";
              g.fillRect(i % 2 ? x - 30 * s : len, y + rh * 0.3, 30 * s, rh * 0.45);
            }
          }
          return;
        }
        const p = inOut(unit((t - ROLL_AT) / ROLL));
        const R = (13 + 20 * p) * s, y = cv.height + R - p * (cv.height + R * 2 + 40 * s);
        if (y > 0) g.drawImage(cloth, 0, 0, W, Math.min(cv.height, y), 0, 0, W, Math.min(cv.height, y));
        const under = g.createLinearGradient(0, y + R * 0.6, 0, y + R + 46 * s);
        under.addColorStop(0, "rgba(38,24,8,.34)"); under.addColorStop(1, "rgba(38,24,8,0)");
        g.fillStyle = under; g.fillRect(0, y + R * 0.6, W, R + 46 * s);
        const above = g.createLinearGradient(0, y - R - 20 * s, 0, y - R);
        above.addColorStop(0, "rgba(38,24,8,0)"); above.addColorStop(1, "rgba(38,24,8,.26)");
        g.fillStyle = above; g.fillRect(0, y - R - 20 * s, W, 20 * s);
        const turn = cv.height - y, N = 12;
        for (let i = 0; i < N; i++) {
          const a = (i / N) * Math.PI, b = ((i + 1) / N) * Math.PI;
          const y0 = y - R * Math.cos(a), y1 = y - R * Math.cos(b), sh = ((b - a) * R);
          const sy = ((((y - turn + a * R) % cv.height) + cv.height) % cv.height);
          g.drawImage(cloth, 0, Math.min(sy, cv.height - sh), W, sh, 0, y0, W, y1 - y0 + 1);
        }
        const round = g.createLinearGradient(0, y - R, 0, y + R);
        round.addColorStop(0, "rgba(30,18,6,.34)"); round.addColorStop(0.3, "rgba(255,250,238,.34)");
        round.addColorStop(0.55, "rgba(30,18,6,.08)"); round.addColorStop(1, "rgba(30,18,6,.62)");
        g.fillStyle = round; g.fillRect(0, y - R, W, R * 2);
      };

      const loop = (now: number) => {
        /* a slow frame (the 3D cloth compiles behind this) holds the weave instead of skipping it */
        born ||= now;
        const late = now - born > LIMIT;
        const dt = last ? Math.min(late ? 1 : 0.034, (now - last) / 1000) : 0;
        last = now;
        t += dt * (hurry ? (t < ROLL_AT ? 7 : 1.7) : 1);
        if (t >= WEAVE_AT + WEAVE && !woven) { woven = now; dispatchEvent(new Event("wapa:woven")); }
        /* the finished cloth stays still while the 3D one behind it gets ready */
        if (woven && !ready && !hurry && !late && now - woven < PATIENCE) t = Math.min(t, ROLL_AT - 0.001);
        draw();
        if (t >= ROLL_AT) box.classList.add("open");
        if (t >= ROLL_AT + ROLL * 0.42) reveal();
        if (t >= END) finish(); else raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }).catch(finish);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      removeEventListener("wapa:cloth", onCloth);
      ways.forEach((e) => removeEventListener(e, skip));
    };
  }, []);

  return gone ? null : <div className="intro" aria-hidden="true"><canvas ref={ref} /></div>;
}
