"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/format";

const LINES: Record<string, string> = {
  join: "I would love to join the Evolve Her community and hear about the next experience.",
  partner: "I am interested in partnering with Evolve Her as a brand.",
  facilitate: "I would love to facilitate a session or workshop with Evolve Her.",
  question: "I have a question about an Evolve Her experience.",
};

export default function JoinForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("join");
  const [note, setNote] = useState("");
  const message = `Hi Evolve Her! ${name.trim() ? `My name is ${name.trim()}. ` : ""}${LINES[topic]}${
    note.trim() ? `\n\n${note.trim()}` : ""
  }`;

  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="fname">
        Your name
        <input id="fname" autoComplete="name" placeholder="First and last name" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label htmlFor="ftopic">
        I&apos;d like to
        <select id="ftopic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="join">Join the community and hear about the next experience</option>
          <option value="partner">Partner with Evolve Her as a brand</option>
          <option value="facilitate">Facilitate a session or workshop</option>
          <option value="question">Ask a question</option>
        </select>
      </label>
      <label htmlFor="fnote">
        Anything else? (optional)
        <textarea id="fnote" placeholder="Tell us a little about you" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <div>
        <small className="soft">Your message</small>
        <div className="preview">{message}</div>
      </div>
      <a className="btn solid" href={whatsappLink(message)}>
        Send on WhatsApp
      </a>
    </form>
  );
}
