import type { EventSummary } from "@/lib/api";
import { parts, rand, timeRange } from "@/lib/format";
import Swatches from "./Swatches";

export default function PastEvents({ events }: { events: EventSummary[] }) {
  return (
    <div>
      {events.map((e) => {
        const p = parts(e.date);
        const price = Number(e.price_regular) > 0;
        return (
          <article className="ev" key={e.slug}>
            <div className="d">
              <b>{p.day}</b>
              <span>
                {p.month} {p.year}
              </span>
            </div>
            <div>
              <h3>
                {e.title}
                <span className="done">Hosted</span>
              </h3>
              <div className="meta">
                <span>{timeRange(e.start_time, e.end_time)}</span>
                <span>{e.address || e.venue}</span>
              </div>
              {e.includes.length > 0 && (
                <div className="chips">
                  {e.includes.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              )}
              <Swatches colours={e.dress_colours} label={e.dress_code} />
            </div>
            <div className="price pr">
              {price && rand(e.price_regular)}
              {price && e.price_early_bird && <small>Early bird {rand(e.price_early_bird)}</small>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
