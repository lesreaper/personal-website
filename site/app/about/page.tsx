import type { Metadata } from "next";
import { bios, credentials, person, site } from "../../lib/profile";
import ReadingLink from "../components/ReadingLink";

export const metadata: Metadata = {
  title: { absolute: "Richard Everts (Rich Everts) — Biography and AI Research" },
  description: bios.short,
  alternates: { canonical: "/about", types: { "text/markdown": "/about.md" } },
};

export default function About() {
  return (
    <>
      <section className="page-intro about-intro">
        <div>
          <p className="arc-kicker">Biography</p>
          <h1>
            Richard
            <br />
            <em>Everts</em>
          </h1>
          <p>{site.descriptor}</p>
          <ReadingLink href="/timeline">Follow the timeline</ReadingLink>
        </div>
        <figure className="portrait">
          <img
            src="/images/portrait.webp"
            alt="Richard Everts"
            width="460"
            height="460"
          />
        </figure>
      </section>
      <section className="section about-story arc-bio">
        <p className="arc-kicker">Liberty, life, intelligence, continuity</p>
        <div className="prose">
          <h2>
            A life in <em>questions.</em>
          </h2>
          <p>
            Richard Everts, also known as Rich Everts, founded{" "}
            <a href="/work/lancaster-ai">Lancaster AI</a> in Pennsylvania and{" "}
            <a href="/research">Deep SIML Labs</a>, where he studies how machines
            learn from their surroundings.
          </p>
          <p>{bios.extended}</p>
          <ReadingLink href="/writing/declaration-of-terran-liberty">
            Read the 2012 declaration
          </ReadingLink>
          <h3>The Tommy Foundation</h3>
          <p>{bios.foundation}</p>
          <ReadingLink href="/work/the-tommy-foundation">
            The foundation’s work in Central Pennsylvania
          </ReadingLink>
          <p>
            Richard and Sugey produced{" "}
            <a href="/film">
              <em>The United States of Autism</em>
            </a>{" "}
            through the foundation. Richard directed and edited the film,
            bringing families across the country into the conversation.
          </p>
          <h3>Bestie Bot</h3>
          <p>{bios.bestieBot}</p>
          <ReadingLink href="/work/bestie-bot">
            Dementia care research and engineering at Bestie Bot
          </ReadingLink>
          <h3>Teaching and building AI</h3>
          <p>{bios.engineering}</p>
          <ReadingLink href="/work/lancaster-ai">
            Teaching at Lancaster AI
          </ReadingLink>
          <p>
            Explore the design and engineering behind{" "}
            <a href="/work/psychic-unicorn">Psychic Unicorn</a>.
          </p>
          <h3 id="engineering-judgment">{bios.engineeringJudgment.heading}</h3>
          {bios.engineeringJudgment.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3>Deep SIML Labs</h3>
          <p>{bios.research}</p>
          <ReadingLink href="/world-models">
            From World Models to Functional Intelligence
          </ReadingLink>
          <p>
            Follow the <a href="/research">published research</a> or explore the{" "}
            <a href="/archive">Codex archive</a>, including the original essays
            and the Myth Audit.
          </p>
          <p>
            Richard Everts, Rich Everts, Richard C. Everts, and The Operator are
            the names used in his public work.
          </p>
        </div>
      </section>
      <section className="section credentials">
        <div>
          <p className="arc-kicker">Education and professional record</p>
          <h2>Foundations</h2>
        </div>
        <div>
          {credentials.education.map((item) => (
            <article key={item.institution}>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <p>{item.detail}</p>
            </article>
          ))}
          <article>
            <h3>Research, invention, and recognition</h3>
            <ul>
              {credentials.recognition.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <ReadingLink href="/work">Explore the projects</ReadingLink>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": site.url + "/about",
            url: site.url + "/about",
            mainEntity: person,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
