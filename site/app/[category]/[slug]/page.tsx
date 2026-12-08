import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllEntries,
  getEntries,
  getEntry,
  isEngineeringFieldNote,
  toHref,
  type Category,
  type Entry,
} from "../../../lib/content";
import { site } from "../../../lib/profile";
import Arrow from "../../components/Arrow";
import ProjectVisual from "../../components/ProjectVisual";
import Video from "../../components/Video";
import EntryCard from "../../components/EntryCard";
import Declaration from "../../components/Declaration";
import EntryResources, {
  recordingSource,
} from "../../components/EntryResources";
import ArticleProse from "../../components/ArticleProse";
export function generateStaticParams() {
  return getAllEntries().map(({ category, slug }) => ({ category, slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const entry = getEntry(category as Category, slug);
  if (!entry) return {};
  const defaultShareImage = entry.originalPublication
    ? "/declaration-social.png"
    : entry.kind === "Book"
      ? `/images/${entry.slug}.webp`
      : entry.slug === "the-united-states-of-autism"
        ? "/images/united-states-of-autism.webp"
        : "/social.png";
  const shareImage = entry.socialImage ?? defaultShareImage;
  return {
    title: entry.title,
    description: entry.summary,
    ...(entry.unlisted ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: toHref(entry) },
    openGraph: {
      title: entry.title,
      description: entry.summary,
      url: toHref(entry),
      type: "article",
      images: [shareImage],
      ...(entry.originalPublication || isEngineeringFieldNote(entry)
        ? {
            publishedTime: entry.date,
            authors: entry.authors.map((name) =>
              name === site.name ? `${site.url}/about` : name,
            ),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.summary,
      images: [shareImage],
    },
  };
}
function structured(entry: Entry) {
  const resources = entry.resources ?? [];
  const materialUrls = resources
    .filter((resource) => resource.type !== "video")
    .map((resource) => new URL(resource.url, site.url).href);
  const paper =
    entry.paperCredit &&
    resources.find((resource) => resource.type === "paper");
  const videos = entry.resources?.filter(
    (resource) => resource.type === "video",
  );
  const types: Record<string, string> = {
    research:
      entry.kind.toLowerCase().includes("paper") ||
      entry.status.toLowerCase().includes("preprint")
        ? "ScholarlyArticle"
        : "CreativeWork",
    work:
      entry.slug === "the-united-states-of-autism" ? "Movie" : "CreativeWork",
    writing: entry.kind === "Book" ? "Book" : "CreativeWork",
    speaking: entry.videoId ? "VideoObject" : "CreativeWork",
  };
  const author = entry.authors.map((name) =>
    [
      "Richard Everts",
      "Rich Everts",
      "Richard C. Everts",
      "The Operator",
    ].includes(name)
      ? { "@type": "Person", "@id": `${site.url}/#person`, name }
      : name === "Deep SIML Labs"
        ? { "@type": "Organization", name, url: "https://www.siml.life" }
        : { "@type": "Person", name },
  );
  return {
    "@context": "https://schema.org",
    "@type": entry.paperCredit ? "CreativeWork" : types[entry.category],
    "@id": `${site.url}${toHref(entry)}#work`,
    name: entry.title,
    description: entry.summary,
    url: `${site.url}${toHref(entry)}`,
    author,
    datePublished: entry.date,
    keywords: entry.topics.join(", "),
    citation: entry.sources.map((source) => source.url),
    ...(materialUrls.length > 0
      ? {
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${site.url}${toHref(entry)}`,
            relatedLink: materialUrls,
          },
        }
      : {}),
    ...(entry.paperCredit && paper
      ? {
          about: {
            "@type": "ScholarlyArticle",
            name: entry.title,
            author: {
              "@type": "Person",
              name: entry.paperCredit.author,
              ...(entry.paperCredit.author === site.name
                ? { "@id": `${site.url}/#person` }
                : {}),
            },
            datePublished: entry.paperCredit.date,
            url: new URL(paper.url, site.url).href,
          },
        }
      : {}),
    ...(videos?.length
      ? {
          video: videos.map((resource) => {
            const source = recordingSource(resource);
            return {
              "@type": "VideoObject",
              name: resource.label,
              url: resource.url,
              ...(source && "youtubeId" in source
                ? {
                    embedUrl: `https://www.youtube-nocookie.com/embed/${source.youtubeId}`,
                    thumbnailUrl: `https://i.ytimg.com/vi/${source.youtubeId}/hqdefault.jpg`,
                  }
                : {}),
              ...(source && "mp4" in source
                ? {
                    contentUrl: new URL(source.mp4, site.url).href,
                    encodingFormat: "video/mp4",
                  }
                : {}),
            };
          }),
        }
      : {}),
    ...(entry.includeEntry
      ? {
          hasPart: {
            "@id": `${site.url}/${entry.category}/${entry.includeEntry}#work`,
          },
        }
      : {}),
    ...(entry.videoId
      ? {
          embedUrl: `https://www.youtube-nocookie.com/embed/${entry.videoId}`,
          thumbnailUrl: `https://i.ytimg.com/vi/${entry.videoId}/hqdefault.jpg`,
        }
      : {}),
    ...(entry.slug === "the-united-states-of-autism"
      ? { director: { "@id": `${site.url}/#person` }, datePublished: "2013" }
      : {}),
    ...(entry.kind === "Book"
      ? { image: `${site.url}/images/${entry.slug}.webp` }
      : {}),
    ...(entry.socialImage
      ? { image: new URL(entry.socialImage.url, site.url).href }
      : {}),
    ...(entry.bookEdition
      ? {
          isbn: entry.bookEdition.isbn,
          numberOfPages: entry.bookEdition.pages,
          publisher: {
            "@type": "Organization",
            name: entry.bookEdition.publisher,
          },
          bookFormat: "https://schema.org/Paperback",
        }
      : {}),
    ...(entry.slug === "on-terran-liberty"
      ? {
          isBasedOn: {
            "@id": `${site.url}/writing/declaration-of-terran-liberty#work`,
          },
        }
      : {}),
    ...(entry.originalPublication
      ? {
          inLanguage: "en",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${site.url}${toHref(entry)}`,
          },
          publication: {
            "@type": "PublicationEvent",
            name: `Public release at ${entry.originalPublication.siteName}`,
            startDate: entry.date,
            location: {
              "@type": "VirtualLocation",
              url: entry.originalPublication.url,
            },
          },
          isPartOf: {
            "@type": "WebSite",
            name: entry.originalPublication.siteName,
            url: entry.originalPublication.url,
          },
          subjectOf: {
            "@type": "Book",
            "@id": `${site.url}/writing/on-terran-liberty#work`,
            name: "On Terran Liberty: Volume 1",
          },
        }
      : {}),
  };
}
export default async function DetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const entry = getEntry(category as Category, slug);
  if (!entry) notFound();
  const included = entry.includeEntry
    ? getEntry(entry.category, entry.includeEntry)
    : undefined;
  const resources = entry.resources ?? [];
  const displayResources = entry.paperCredit
    ? [
        ...resources.filter((resource) => resource.type === "paper"),
        ...resources.filter((resource) => resource.type !== "paper"),
      ]
    : resources;
  const titleBreak = entry.paperCredit ? entry.title.indexOf(": ") : -1;
  const related = getEntries().filter((other) =>
    entry.related?.includes(other.slug),
  );
  return (
    <>
      <link rel="alternate" type="text/markdown" href={`${toHref(entry)}.md`} />
      {entry.originalPublication ? (
        <Declaration entry={entry} />
      ) : (
        <article className={`detail-page detail-${entry.category}`}>
          <header className="detail-intro">
            <a href={`/${entry.category}`} className="back-link">
              ←{" "}
              {entry.category === "speaking"
                ? "Talks & conversations"
                : `${entry.category.charAt(0).toUpperCase()}${entry.category.slice(1)} collection`}
            </a>
            <div className="detail-meta">
              <span className="eyebrow">{entry.kind}</span>
              {!entry.paperCredit && <span>{entry.dateLabel}</span>}
              <span className="tag">{entry.status}</span>
            </div>
            <h1 className={titleBreak >= 0 ? "paper-title" : undefined}>
              {titleBreak >= 0 ? (
                <>
                  {entry.title.slice(0, titleBreak + 1)}{" "}
                  <span>{entry.title.slice(titleBreak + 2)}</span>
                </>
              ) : (
                entry.title
              )}
            </h1>
            <p className="detail-summary">{entry.summary}</p>
            {entry.paperCredit ? (
              <div className="detail-byline paper-credits">
                <p>
                  Paper by {entry.paperCredit.author} ·{" "}
                  <time dateTime={entry.paperCredit.date}>
                    {entry.paperCredit.dateLabel}
                  </time>
                </p>
                <p>
                  Website article by {entry.authors.join(" · ")} ·{" "}
                  <time dateTime={entry.date}>{entry.dateLabel}</time>
                </p>
              </div>
            ) : (
              <div className="detail-byline">
                <span>{entry.role}</span>
                <span>{entry.authors.join(" · ")}</span>
              </div>
            )}
          </header>
          {resources.length > 0 && (
            <div
              className="detail-resources"
              id={
                resources.some((resource) => resource.type === "video")
                  ? "recording"
                  : undefined
              }
            >
              <EntryResources resources={displayResources} />
            </div>
          )}
          {entry.category === "work" ? (
            <div className="detail-visual">
              <ProjectVisual slug={entry.slug} large />
            </div>
          ) : entry.kind === "Book" ? (
            <div
              className={`detail-book book-image ${entry.slug === "on-terran-liberty" ? "terran" : "grind"}`}
            >
              <img
                src={`/images/${entry.slug}.webp`}
                alt={`${entry.title} book cover`}
              />
            </div>
          ) : null}
          {entry.videoId &&
          !resources.some((resource) => resource.type === "video") ? (
            <div className="detail-video">
              <Video
                source={{ youtubeId: entry.videoId }}
                title={entry.title}
              />
              <a
                className="text-link"
                href={`https://www.youtube.com/watch?v=${entry.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on YouTube <Arrow diagonal />
              </a>
            </div>
          ) : null}
          {entry.externalUrl &&
          !resources.some((resource) => resource.url === entry.externalUrl) ? (
            <a
              className="text-link detail-external-link"
              href={entry.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {entry.category === "work"
                ? "Visit project website"
                : "Open original source"}
              <Arrow diagonal />
            </a>
          ) : null}
          <div className="detail-body">
            <aside className="detail-sidebar">
              <p className="eyebrow">IN THIS RECORD</p>
              <div className="sidebar-topics">
                {entry.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
              <a className="text-link" href={`${toHref(entry)}.md`}>
                Read as Markdown <Arrow diagonal />
              </a>
              {entry.category === "speaking" ? (
                <a className="text-link" href="/speaking#speaker-kit">
                  Speaking invitations <Arrow diagonal />
                </a>
              ) : null}
            </aside>
            <div className="detail-reading">
              <ArticleProse html={entry.html} />
              {included && (
                <section
                  className="included-reading"
                  aria-labelledby="included-title"
                >
                  <header>
                    <p className="eyebrow">
                      {included.kind} · {included.status}
                    </p>
                    <h2 id="included-title">
                      <a href={toHref(included)}>{included.title}</a>
                    </h2>
                    <p>
                      {included.authors.join(" · ")} ·{" "}
                      <time dateTime={included.date}>{included.dateLabel}</time>
                    </p>
                  </header>
                  <ArticleProse html={included.html} nested />
                </section>
              )}
            </div>
          </div>
          <section className="sources-block">
            <p className="eyebrow">SOURCES & FURTHER EXPLORATION</p>
            <h2>
              Go to <em>the source.</em>
            </h2>
            <ul>
              {entry.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.label}
                    <Arrow diagonal />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      )}
      {related.length > 0 && !entry.originalPublication ? (
        <section className="section related-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CONTINUE THE THREAD</p>
              <h2>
                Connected <em>work.</em>
              </h2>
            </div>
          </div>
          <div className="archive-grid">
            {related.slice(0, 3).map((other) => (
              <EntryCard key={other.slug} entry={other} />
            ))}
          </div>
        </section>
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured(entry)).replace(/</g, "\u003c"),
        }}
      />
    </>
  );
}
