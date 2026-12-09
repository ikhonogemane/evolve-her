import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Swatches from "@/components/Swatches";
import { getEvent } from "@/lib/api";
import { parts, rand, timeRange, whatsappLink } from "@/lib/format";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug).catch(() => null);
  return { title: event?.title ?? "Event" };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const p = parts(event.date);
  const due = parts(event.balance_due_date);

  return (
    <section className="band">
      <div className="wrap">
        <Link className="back" href="/events">&larr; All events</Link>
        <div className="edetail">
          <div>
            <span className="script">{event.is_bookable ? "Book your seat" : "Hosted experience"}</span>
            <h1>{event.title}</h1>
            {event.description && <p className="soft" style={{ fontSize: 18, margin: 0 }}>{event.description}</p>}

            <div className="facts">
              <div><span>Date</span><b>{p.long}</b></div>
              <div><span>Time</span><b>{timeRange(event.start_time, event.end_time)}</b></div>
              <div><span>Venue</span><b>{event.venue}</b>{event.address && <div className="soft" style={{ fontSize: 14 }}>{event.address}</div>}</div>
              <div><span>Seats</span><b>{event.capacity}</b></div>
            </div>

            {event.includes.length > 0 && (
              <>
                <h2 className="subhead" style={{ marginTop: 8 }}>Your ticket includes</h2>
                <div className="chips" style={{ marginTop: 12 }}>
                  {event.includes.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </>
            )}

            {event.dress_code && (
              <div style={{ marginTop: 18 }}>
                <Swatches colours={event.dress_colours} label={event.dress_code} />
              </div>
            )}

            <h2 className="subhead" style={{ marginTop: 32 }}>Programme</h2>
            {event.programme.length > 0 ? (
              <ol className="prog">
                {event.programme.map((item, i) => (
                  <li key={i}>
                    <time>{item.time}</time>
                    <div>
                      <b>{item.activity}</b>
                      {item.note && <small>{item.note}</small>}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="soft">The full programme will be shared closer to the day.</p>
            )}
          </div>

          <aside className="side" aria-label="Price and booking">
            <div className="pr" style={{ fontSize: 32 }}>
              {rand(event.current_price)}
              {event.early_bird_active && event.early_bird_ends && (
                <small>Early bird until {parts(event.early_bird_ends).long}, then {rand(event.price_regular)}</small>
              )}
            </div>
            <div className="sum">
              <div><span>Deposit to secure your seat (50%)</span><b>{rand(event.deposit)}</b></div>
              <div><span>Balance due by</span><b>{due.day} {due.month}</b></div>
            </div>
            <p className="soft" style={{ fontSize: 14, margin: 0 }}>
              Pay with Capitec Scan to Pay or EFT. Deposits are non-refundable. Your ticket arrives once our team confirms
              your payment.
            </p>
            {event.is_bookable ? (
              <>
                {/* Online checkout arrives in Phase 2. Until then, booking runs through WhatsApp. */}
                <a className="btn solid" href={whatsappLink(`Hi Evolve Her! I'd like to book a seat for ${event.title} on ${p.long}.`)}>
                  Book on WhatsApp
                </a>
                <span className="tag" style={{ justifySelf: "start" }}>Online booking coming soon</span>
              </>
            ) : (
              <span className="btn ghost" aria-disabled="true">Bookings closed</span>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
