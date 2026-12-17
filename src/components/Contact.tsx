"use client";
import Image from "next/image";
import { EMAIL, MAPS, PHONE } from "@/data";
import { useStay } from "./useStay";

const ROUTE =
  "M334 994 L420 994 Q478 1000 505 980 Q530 960 530 930 L529 880 Q530 862 545 852 L657 722 Q700 696 715 670 Q733 641 765 640 L847 638 L980 600 Q1020 588 1065 586 Q1083 540 1083 515 L1087 390 Q1118 335 1125 302 Q1106 293 1092 297";
export default function Contact() {
  const { inRef, outRef, err, clear, submit } = useStay();

  return (
    <section className="sec contact" id="contact" data-stop aria-labelledby="contact-title">
      <div className="map">
        <Image src="/img/map.webp" alt="Map of the route from Ngurah Rai Airport through Sanur and Padang Bai to the resort" width={1400} height={1251} loading="lazy" />
        <svg viewBox="0 0 1536 1372" aria-hidden="true">
          <path className="route" d={ROUTE} />
          <circle className="car" r="17" cx="334" cy="994" />
        </svg>
      </div>
      <div className="contact-copy">
        <h2 id="contact-title" className="rv">Two Hours from the Airport</h2>
        <p>The resort is about 58 kilometres from Ngurah Rai International. Tell us your flight and we will arrange the car.</p>
        <form className="book" onSubmit={submit} noValidate>
          <label>Check in<input ref={inRef} type="date" name="checkin" autoComplete="off" aria-describedby="book-err" onChange={clear} /></label>
          <label>Check out<input ref={outRef} type="date" name="checkout" autoComplete="off" aria-describedby="book-err" onChange={clear} /></label>
          <label>Adults<select name="adults" defaultValue="2"><option>1</option><option>2</option><option>3</option></select></label>
          <button className="btn" type="submit">Check Availability</button>
          <p id="book-err" className="err" role="alert">{err}</p>
        </form>
        <dl className="near">
          <div><dt>Klungkung market</dt><dd>35&nbsp;min</dd></div>
          <div><dt>Candidasa coast</dt><dd>45&nbsp;min</dd></div>
          <div><dt>Amed</dt><dd>1&nbsp;hour</dd></div>
        </dl>
        <address>
          Banjar Dinas Tebola, Telaga Tawang, Sidemen, Karangasem 80864, Bali, Indonesia
          <span className="row">
            <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="link" href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
            <a className="link" href={MAPS} target="_blank" rel="noopener noreferrer">Get Directions</a>
          </span>
        </address>
      </div>
    </section>
  );
}
