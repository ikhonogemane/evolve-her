import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 640 }}>
        <span className="script">Oops</span>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>We couldn&apos;t find that page</h1>
        <p className="soft">It may have moved, or the event is no longer listed.</p>
        <Link className="btn solid" href="/events">See upcoming events</Link>
      </div>
    </section>
  );
}
