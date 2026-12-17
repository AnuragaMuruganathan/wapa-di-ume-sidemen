import Image from "next/image";
import Songket from "./Songket";
import { EMAIL } from "@/data";

export default function Weddings() {
  return (
    <section className="sec wed" id="weddings" data-stop aria-labelledby="wed-title">
      <div className="wed-copy">
        <h2 id="wed-title" className="rv">Married Under Bamboo</h2>
        <p>A semi-open chapel looks over the hillside, the rice fields and the Unda river. It holds a romantic ceremony for up to 40 guests.</p>
        <a className="btn" href={`mailto:${EMAIL}?subject=Wedding%20Inquiry`}>Ask About a Date</a>
        <div className="wed-small">
          <Image src="/img/wedding-2.webp" alt="Candlelit deck set for two with petals on the floor" width={1000} height={488} loading="lazy" />
        </div>
      </div>
      <Songket rows={12} className="w-band" />
      <div className="chapel" role="img" aria-label="Bamboo chapel set for a wedding, open to the valley">
        {["l", "r"].map((s) => (
          <div key={s} className={`leaf ${s}`}>
            <div className="leaf-in"><Image src="/img/wedding.webp" alt="" fill sizes="60vw" /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
