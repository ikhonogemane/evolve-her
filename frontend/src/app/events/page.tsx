import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import PastEvents from "@/components/PastEvents";
import { getPastEvents, getUpcomingEvents } from "@/lib/api";

export const revalidate = 60;
export const metadata: Metadata = { title: "Events" };

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <section className="band upcoming">
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="script">Coming up</span>
              <h1 style={{ fontSize: "clamp(38px, 5vw, 60px)" }}>Book your seat</h1>
            </div>
            <p>A 50% deposit secures your seat. The balance is due the day before the event.</p>
          </div>
          {upcoming === null ? (
            <p className="notice">Our events calendar is taking a break. Please try again in a moment.</p>
          ) : upcoming.length === 0 ? (
            <p className="notice">The next experiences are being planned. Check back soon.</p>
          ) : (
            <div className="evcards">
              {upcoming.map((e) => (
                <EventCard key={e.slug} event={e} headingLevel="h2" />
              ))}
            </div>
          )}
        </div>
      </section>
      {past && past.length > 0 && (
        <section className="band events">
          <div className="wrap">
            <div className="shead">
              <div>
                <span className="script">Where we&apos;ve been</span>
                <h2>Past experiences</h2>
              </div>
            </div>
            <PastEvents events={past} />
          </div>
        </section>
      )}
    </>
  );
}
