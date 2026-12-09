import Link from "next/link";
import type { EventSummary } from "@/lib/api";
import { parts, rand, timeRange } from "@/lib/format";
import Swatches from "./Swatches";

type Props = { event: EventSummary; headingLevel?: "h2" | "h3" };

export default function EventCard({ event, headingLevel = "h3" }: Props) {
  const p = parts(event.date);
  const Heading = headingLevel;
  return (
    <article className="ecard">
      <div className="when">
        <span className="day">{p.day}</span>
        <span className="mon">
          {p.month} {p.year}
        </span>
      </div>
      <Heading>{event.title}</Heading>
      <div className="meta">
        <span>{timeRange(event.start_time, event.end_time)}</span>
        <span>{event.venue}</span>
      </div>
      {event.includes.length > 0 && (
        <div className="chips">
          {event.includes.map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      )}
      <Swatches colours={event.dress_colours} label={event.dress_code} />
      <div className="row">
        <span className="pr">
          {rand(event.current_price)}
          {event.early_bird_active && <small>Early bird, then {rand(event.price_regular)}</small>}
        </span>
        <Link className="btn solid" href={`/events/${event.slug}`}>
          View and book
        </Link>
      </div>
    </article>
  );
}
