import Image from "next/image";
import Link from "next/link";
import { WHATSAPP } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="band footer">
      <div className="wrap">
        <div className="fgrid">
          <Image className="flogo" src="/img/logo-bow.png" alt="Evolve Her logo" width={130} height={139} />
          <div>
            <h2 className="fh">Where vision meets sisterhood</h2>
            <p className="soft" style={{ margin: 0 }}>
              Proudly based in Kimberley, Northern Cape, serving women in our local community while building a
              connected network online.
            </p>
          </div>
          <div className="soc">
            <a href="https://www.instagram.com/evolve_her_/">Instagram</a>
            <a href="https://www.tiktok.com/@evolve_her__">TikTok</a>
            <a href="https://www.facebook.com/p/Evolve-Her-61584789984205/">Facebook</a>
            <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp</a>
          </div>
        </div>
        <div className="fine">
          <span>&copy; {new Date().getFullYear()} Evolve Her, Kimberley</span>
          <span>evolve.her.kby@gmail.com · WhatsApp +27 81 567 3815 · <Link href="/privacy">Privacy notice</Link></span>
        </div>
      </div>
    </footer>
  );
}
