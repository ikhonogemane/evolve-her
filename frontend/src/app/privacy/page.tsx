import type { Metadata } from "next";
import { PRIVACY_POLICY_VERSION } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy notice" };

// POPIA privacy notice. DRAFT: Evolve Her must review and approve this wording before launch.
// When the wording changes, update PRIVACY_POLICY_VERSION in src/lib/site.ts and in the backend settings.

export default function PrivacyPage() {
  return (
    <section className="band">
      <article className="wrap legal">
        <span className="script">Your information</span>
        <h1>Privacy notice</h1>
        <p>
          <span className="tag">Draft for Evolve Her to review · version {PRIVACY_POLICY_VERSION}</span>
        </p>

        <p>
          Evolve Her respects your privacy. This notice explains what personal information we collect when you book an
          experience, why we need it and how we protect it, as required by the Protection of Personal Information Act
          (POPIA).
        </p>

        <h2>Who is responsible</h2>
        <p>
          Evolve Her, Kimberley, Northern Cape, is responsible for your information. Contact us at{" "}
          <a href="mailto:evolve.her.kby@gmail.com">evolve.her.kby@gmail.com</a> or on WhatsApp at +27 81 567 3815.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>Your name, WhatsApp number and, if you give it, your email address</li>
          <li>The name and WhatsApp number of each guest you book for</li>
          <li>Your proof of payment and your booking and payment history</li>
          <li>When you arrive at an event, the time your ticket was checked in</li>
        </ul>
        <p>We do not collect card or banking passwords. Payments happen in your own banking app.</p>

        <h2>Why we use it</h2>
        <ul>
          <li>To reserve your seat, confirm your payment and send your ticket</li>
          <li>To send reminders about your balance and the event programme</li>
          <li>To check you in at the door</li>
          <li>To keep financial records, as the law requires</li>
        </ul>
        <p>We never sell your information. We only send you event news if you ask to receive it.</p>

        <h2>When you book for someone else</h2>
        <p>
          If you add other guests, please make sure they are happy for you to share their name and WhatsApp number with
          us, so we can send them their own ticket.
        </p>

        <h2>Who can see it</h2>
        <ul>
          <li>The Evolve Her team, to manage bookings and payments</li>
          <li>Door coordinators, who see only your name, ticket and whether it is paid</li>
          <li>
            Lulafy Systems, which builds and maintains this website, and the services it runs on (website hosting, email
            delivery and secure file storage), only as far as needed to run the site
          </li>
        </ul>

        <h2>How long we keep it</h2>
        <p>
          We keep booking information for as long as we need it for the event and our records, then delete it. Evolve
          Her will confirm the exact period before launch.
        </p>

        <h2>How we protect it</h2>
        <p>
          The site uses an encrypted connection (HTTPS). Only logged-in team members can see bookings, and door
          coordinators see only what they need at the entrance.
        </p>

        <h2>Your rights</h2>
        <p>
          You may ask to see the information we hold about you, ask us to correct or delete it, or object to how we use
          it. Contact us using the details above. If you are unhappy with our response, you may complain to the{" "}
          <a href="https://inforegulator.org.za">Information Regulator (South Africa)</a>.
        </p>
      </article>
    </section>
  );
}
