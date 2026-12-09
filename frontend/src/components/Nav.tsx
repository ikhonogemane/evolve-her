import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="inner">
        <Link className="brand" href="/" aria-label="Evolve Her home">
          <Image src="/img/logo-word.png" alt="Evolve Her" width={57} height={50} priority />
        </Link>
        <div className="links">
          <Link href="/#about">About us</Link>
          <Link href="/events">Events</Link>
          <Link href="/#values">Values</Link>
          <Link href="/#gallery">Gallery</Link>
          <Link href="/#partners">Partners</Link>
        </div>
        <ThemeToggle />
        <Link className="btn solid" href="/events">
          Book your seat
        </Link>
      </div>
    </nav>
  );
}
