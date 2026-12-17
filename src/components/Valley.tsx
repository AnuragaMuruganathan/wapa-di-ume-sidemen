import Image from "next/image";
import Songket from "./Songket";
import { SITE } from "@/data";

const STRIPS = 9;

export default function Valley() {
  return (
    <section className="sec valley" id="valley" data-stop aria-labelledby="valley-title">
      <div className="strips" role="img" aria-label="The Unda river running past the resort towards Mount Agung">
        {Array.from({ length: STRIPS }, (_, i) => (
          <div className="strip" key={i} style={{ left: `${(i * 100) / STRIPS}%`, width: `calc(${100 / STRIPS}% + 1px)` }}>
            <div className="strip-in" style={{ width: `calc((100% - 1px) * ${STRIPS})`, left: `calc((100% - 1px) * ${-i})` }}>
              <Image src="/img/valley-aerial.webp" alt="" fill sizes="60vw" />
            </div>
          </div>
        ))}
      </div>
      <Songket rows={12} className="v-band" />
      <div className="valley-copy">
        <h2 id="valley-title" className="rv">Between the Unda River and Mount Agung</h2>
        <p className="fill">
          Rice fields sit at the centre of the resort, and the hills run all the way round it. City life is a long way off, while Klungkung’s traditional market is 35 minutes by road.
        </p>
        <div className="award">
          <Image src="/img/valley-river.webp" alt="Guests beside the river below the resort" width={900} height={600} loading="lazy" />
          <div>
            <p>
              <strong>No. 6 in Asia, No. 9 in the world</strong>
              Small and boutique hotels, Tripadvisor Travelers’ Choice Best of the Best 2025.
            </p>
            <a className="link" href={`${SITE}/from-asia-to-the-world/`} target="_blank" rel="noopener noreferrer">Read the Award Story</a>
          </div>
        </div>
      </div>
    </section>
  );
}
