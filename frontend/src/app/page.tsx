import Image from "next/image";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import Gallery from "@/components/Gallery";
import JoinForm from "@/components/JoinForm";
import PastEvents from "@/components/PastEvents";
import { getPastEvents, getUpcomingEvents } from "@/lib/api";

export const revalidate = 60;

const POLAROIDS = [
  ["pj-group", "Women in pink pyjamas holding balloons at movie night", "Movie night"],
  ["padel-group", "Ladies lined up at the padel net in tennis whites", "Game on, ladies"],
  ["vision-group", "Nine women blowing kisses at the vision board workshop", "Vision boards"],
  ["wine-group", "Women in bright colourful dresses at the wine tasting", "Pop of colour"],
  ["horse", "A woman in a riding helmet laughing beside a black horse", "Horse riding"],
];

const VALUES = [
  ["Authenticity", "Be real, be yourself."],
  ["Growth", "Always learning, evolving and expanding."],
  ["Connection", "Supporting each other intentionally."],
  ["Empowerment", "Encouraging women to show up fully."],
  ["Respect", "Honouring ourselves, our time and each other."],
];

const PARTNERS = [
  "Hydrabelle", "The Heights Restaurant & Bistro", "Manzi Water", "Sip",
  "Annique Rooibos", "Events by Nash", "Print Non Stop", "Morgan Group",
];

export default async function Home() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <header className="band hero" id="top">
        <div className="wrap hgrid">
          <div>
            <span className="script">Evolve Her, Kimberley</span>
            <h1>
              Where vision meets <em>sisterhood</em>
            </h1>
          </div>
          <div>
            <p className="lede">
              A women-centred community for growth, connection and becoming. Monthly experiences in Kimberley for women
              who want to evolve emotionally, mentally, spiritually and professionally, in their own time and their own
              season.
            </p>
            <div className="cta">
              <Link className="btn solid" href="/events">Book your seat</Link>
              <Link className="btn ghost" href="#experiences">See our experiences</Link>
            </div>
            <p className="early">
              We&apos;re in our foundation phase. <b>If you&apos;re reading this now, you&apos;re early, and that matters.</b>
            </p>
          </div>
        </div>
        <div className="string">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 14 Q500 58 1000 14" fill="none" stroke="#7a3a42" strokeWidth="2" />
          </svg>
          <div className="pols wrap">
            {POLAROIDS.map(([file, alt, caption], i) => (
              <figure className="pol" key={file}>
                <Image src={`/img/${file}.jpg`} alt={alt} width={228} height={285} sizes="(max-width: 600px) 31vw, 228px" priority={i < 3} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </header>

      <section className="band about" id="about">
        <div className="wrap agrid">
          <div className="photo">
            <Image src="/img/vision-table.jpg" alt="Women working on vision boards around a candlelit table" width={720} height={540} sizes="(max-width: 860px) 100vw, 560px" />
            <div className="note">
              <p>
                Evolve Her is a women-centred community created for <b>growth</b>, <b>connection</b> and{" "}
                <b>becoming</b>. We exist for women who are intentional about evolving, and this is a safe space for
                women who are ready to grow with intention and support.
              </p>
            </div>
          </div>
          <div>
            <span className="script">What we&apos;re about</span>
            <h2>Meaningful spaces for real growth, not perfection</h2>
            <p className="soft">
              We bring this to life through curated conversations, workshops and monthly in-person experiences, all in
              alignment with God&apos;s will.
            </p>
            <div className="focus">
              <div>Personal development<small>and self-awareness</small></div>
              <div>Healing<small>and emotional wellness</small></div>
              <div>Sisterhood<small>and platonic connection</small></div>
              <div>Confidence<small>alignment and purpose-driven living</small></div>
            </div>
            <p className="notice" style={{ margin: 0, fontSize: 15 }}>
              We build community without the pressure of alcohol culture, a space where connection and growth come
              first.
            </p>
          </div>
        </div>
      </section>

      <section className="band upcoming" id="book">
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="script">Coming up</span>
              <h2>Book your seat</h2>
            </div>
            <p>A 50% deposit secures your seat. Your ticket arrives once our team has confirmed your payment.</p>
          </div>
          {upcoming === null ? (
            <p className="notice">Our events calendar is taking a break. Please try again in a moment.</p>
          ) : upcoming.length === 0 ? (
            <p className="notice">
              The next experiences are being planned.{" "}
              <a href="#join" style={{ color: "var(--pink)" }}>Get notified on WhatsApp</a>.
            </p>
          ) : (
            <div className="evcards">
              {upcoming.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          )}
        </div>
      </section>

      {past && past.length > 0 && (
        <section className="band events" id="experiences">
          <div className="wrap">
            <div className="shead">
              <div>
                <span className="script">Event calendar</span>
                <h2>One experience every month</h2>
              </div>
              <p>Every Evolve Her experience has its own theme and dress code.</p>
            </div>
            <PastEvents events={past} />
          </div>
        </section>
      )}

      <section className="band" id="values">
        <div className="wrap vgrid">
          <div>
            <span className="script">Our values</span>
            <h2>How we show up for each other</h2>
            <ul className="ways">
              <li>Monthly meet-ups in Kimberley</li>
              <li>Community conversations and sessions</li>
              <li>Online spaces that keep the network growing between events</li>
              <li>Room to collaborate as a facilitator, partner or brand</li>
            </ul>
          </div>
          <div className="book">
            {VALUES.map(([name, line]) => (
              <div className="val" key={name}>
                <b>{name}</b>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section className="band partners" id="partners">
        <div className="wrap pgrid">
          <div>
            <span className="script">Thank you</span>
            <h2>The brands who believed early</h2>
            <p className="soft">Our experiences are made possible by local businesses who share our vision for the women of Kimberley.</p>
            <div className="plist">
              {PARTNERS.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
            <a className="btn solid" href="#join">Partner with us</a>
          </div>
          <Image className="pimg" src="/img/partners.jpg" alt="Partner logos: Hydrabelle, The Heights, Manzi, Sip, Annique Rooibos, Events by Nash, Print Non Stop and Morgan Group" width={600} height={600} sizes="(max-width: 820px) 100vw, 600px" />
        </div>
      </section>

      <section className="band join" id="join">
        <div className="wrap jgrid">
          <div>
            <span className="script">How you can be part of Evolve</span>
            <h2>Come as you are. Grow with us.</h2>
            <ol className="steps">
              <li><div><b>Book your seat online</b><span>Choose an experience and get your booking reference.</span></div></li>
              <li><div><b>Pay your 50% deposit</b><span>Use Scan to Pay or EFT with your reference. Deposits are non-refundable.</span></div></li>
              <li><div><b>Receive your ticket</b><span>Once our team confirms your payment, your ticket with its QR code is ready.</span></div></li>
            </ol>
            <p style={{ marginTop: 22, fontSize: 15 }}>
              WhatsApp or call <b style={{ whiteSpace: "nowrap" }}>+27 81 567 3815</b>
              <br />
              Email <b>evolve.her.kby@gmail.com</b>
            </p>
          </div>
          <JoinForm />
        </div>
      </section>
    </>
  );
}
