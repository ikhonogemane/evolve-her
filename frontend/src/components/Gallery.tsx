"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const PHOTOS: [file: string, caption: string, tab: string][] = [
  ["pj-group", "Movie night in PJs", "movie"],
  ["pj-feathers", "Silks & feathers", "movie"],
  ["pool", "Poolside after the film", "movie"],
  ["pj-sit", "Popcorn & pillows", "movie"],
  ["wine-group", "Chic pop of colour", "wine"],
  ["wine-toast", "Cheers, sisters", "wine"],
  ["wine-four", "Wine tasting & pasta", "wine"],
  ["sign", "Where vision meets womenhood", "wine"],
  ["padel-group", "Game on, ladies", "active"],
  ["pilates", "Morning coffee after class", "active"],
  ["horse", "Horse riding day", "active"],
  ["vision-group", "Vision board day", "vision"],
  ["vision-table", "Dreams on paper", "vision"],
  ["book", "Rewire your mind", "vision"],
  ["vision-drink", "Welcome drinks", "vision"],
  ["checker-group", "Sisterhood in red", "sister"],
  ["mirror", "Smile in the mirror", "sister"],
];

const TABS = [
  ["all", "All"],
  ["movie", "Movie night"],
  ["wine", "Wine tasting"],
  ["active", "Active days"],
  ["vision", "Vision boards"],
  ["sister", "Sisterhood"],
];

export default function Gallery() {
  const [tab, setTab] = useState("all");
  const reel = useRef<HTMLDivElement>(null);
  const shown = PHOTOS.filter((p) => tab === "all" || p[2] === tab);

  function step(dir: number) {
    const el = reel.current;
    const card = el?.querySelector("figure");
    el?.scrollBy({ left: dir * ((card?.clientWidth ?? 260) + 18), behavior: "smooth" });
  }

  function pick(t: string) {
    setTab(t);
    reel.current?.scrollTo({ left: 0 });
  }

  return (
    <section className="band gallery" id="gallery">
      <div className="wrap">
        <div className="shead">
          <div>
            <span className="script">Moments</span>
            <h2>Sisterhood, in pictures</h2>
          </div>
          <div className="arrows">
            <button type="button" aria-label="Previous photos" onClick={() => step(-1)}>
              &larr;
            </button>
            <button type="button" aria-label="Next photos" onClick={() => step(1)}>
              &rarr;
            </button>
          </div>
        </div>
        <div className="tabs" role="group" aria-label="Filter photos">
          {TABS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => pick(key)}>
              {label}
            </button>
          ))}
        </div>
        <div
          className="reel"
          ref={reel}
          tabIndex={0}
          aria-label="Photo gallery"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          }}
        >
          {shown.map(([file, caption]) => (
            <figure key={file}>
              <Image src={`/img/${file}.jpg`} alt={caption} width={290} height={387} sizes="290px" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
