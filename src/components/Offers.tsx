import Image from "next/image";
import { OFFERS } from "@/data";

export default function Offers() {
  return (
    <section className="sec offers" id="offers" data-stop aria-labelledby="offers-title">
      <div className="offers-top">
        <h2 id="offers-title" className="rv">Longer Stays, Better Terms</h2>
        <p>Each package shows its nett starting price and minimum stay. Choose one to see everything it includes.</p>
      </div>
      <div className="loom">
        <div className="rod" aria-hidden="true" />
        <div className="swatches">
          {OFFERS.map((o) => (
            <a key={o.name} className="swatch" href={o.href} target="_blank" rel="noopener noreferrer">
              <span className="swatch-img"><Image src={o.img} alt={o.alt} fill sizes="25vw" /></span>
              <span className="swatch-body">
                <strong>{o.name}</strong>
                <span className="price">From IDR&nbsp;{o.price}</span>
                <span className="nights">{o.nights} nights</span>
                <span className="what">{o.text}</span>
              </span>
              <span className="fringe" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
