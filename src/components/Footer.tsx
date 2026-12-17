import Image from "next/image";
import { SITE } from "@/data";

const LINKS = [
  ["Wapa di Ume Ubud", "https://wapadiumeubud.com/"],
  ["The Wapa Lux Tent", "https://thewapaluxtent.com/"],
  ["Gallery", `${SITE}/gallery/`],
  ["Articles", `${SITE}/articles/`],
  ["News", `${SITE}/news/`],
  ["FAQ", `${SITE}/faq/`],
  ["Instagram", "https://www.instagram.com/wapadiumesidemen/"],
  ["Facebook", "https://www.facebook.com/wapadiumesidemen/"],
  ["X", "https://x.com/wapadiumeresort"],
];

export default function Footer() {
  return (
    <footer className="foot">
      <a href="#top" className="logo">
        <Image src="/img/logo.png" alt="Wapa di Ume, back to top" width={367} height={84} loading="lazy" />
      </a>
      <nav aria-label="More from Wapa di Ume">
        {LINKS.map(([l, h]) => (
          <a key={l} href={h} target="_blank" rel="noopener noreferrer">{l}</a>
        ))}
      </nav>
      <p>© 2026 Wapa di Ume Sidemen</p>
    </footer>
  );
}
