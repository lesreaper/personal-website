import type { Metadata } from "next";
import { publisher, site } from "../../lib/profile";
import {
  NarrativeProse,
  pageMetadata,
  parseSections,
  readPage,
} from "../components/NarrativePage";
import ReadingLink from "../components/ReadingLink";
import narrative from "../components/NarrativePage.module.css";
import styles from "./world-models.module.css";

const page = readPage("world-models");
const base = pageMetadata("world-models", page);
const url = site.url + "/world-models";
export const metadata: Metadata = {
  ...base,
  authors: [{ name: site.name, url: publisher.url }],
  openGraph: {
    ...base.openGraph,
    type: "article",
    siteName: site.name,
    authors: [publisher.url],
    publishedTime: page.date,
    images: ["/social.png"],
  },
};

function anchor(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
}

function ResearchChronology({ body }: { body: string }) {
  return (
    <ol className={styles.timeline} role="list">
      {parseSections(body, /^### /m).map(({ heading, body }) => {
        const [date, title] = heading.split(" — ");
        if (!title)
          throw new Error(`Expected a date and title in "${heading}"`);
        return (
          <li key={heading} id={anchor(title)}>
            <span className="arc-year">{date}</span>
            <div>
              <h3>{title}</h3>
              <NarrativeProse body={body} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function WorldModels() {
  const { title, description, eyebrow, date, sections } = page;
  const [opening, emphasis] = title.split(" to ");
  return (
    <article className={narrative.page}>
      <header className={styles.hero}>
        <div>
          <p className="arc-kicker">
            {eyebrow}
            {date && (
              <>
                {" "}
                ·{" "}
                <time dateTime={date}>
                  {new Date(date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </>
            )}
          </p>
          <h1>
            {opening} to <em>{emphasis}</em>
          </h1>
          <p className={narrative.deck}>{description}</p>
        </div>
        <img
          src="/images/identity/time-slices.svg"
          alt=""
          width="480"
          height="460"
        />
      </header>
      <nav className={styles.contents} aria-label="In this article">
        <ReadingLink href="#research-chronology">
          Research chronology
        </ReadingLink>
        <ReadingLink href="#holographic-functional-intelligence">
          Holographic Functional Intelligence
        </ReadingLink>
        <ReadingLink href="#scientific-convergence">
          Scientific Convergence
        </ReadingLink>
        <ReadingLink href="#follow-the-work">Follow the work</ReadingLink>
      </nav>
      {sections.map(({ heading, body }) => {
        const id = anchor(heading);
        const chronology = id === "research-chronology";
        return (
          <section
            key={id}
            id={id}
            className={chronology ? styles.history : narrative.section}
          >
            <h2>{heading}</h2>
            {chronology ? (
              <ResearchChronology body={body} />
            ) : (
              <NarrativeProse body={body} />
            )}
          </section>
        );
      })}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": url + "#article",
            url,
            mainEntityOfPage: url,
            author: publisher,
            headline: title,
            description,
            dateCreated: date,
            datePublished: date,
            image: site.url + "/social.png",
            articleSection: sections.map(({ heading }) => heading),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}
