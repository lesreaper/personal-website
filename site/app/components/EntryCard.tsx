import type { Entry } from "../../lib/content";
import Arrow from "./Arrow";
import EntryResources from "./EntryResources";

export type CardEntry = Pick<
  Entry,
  | "category"
  | "slug"
  | "title"
  | "summary"
  | "kind"
  | "dateLabel"
  | "status"
  | "topics"
  | "resources"
>;

export function toCardEntry({
  category,
  slug,
  title,
  summary,
  kind,
  dateLabel,
  status,
  topics,
  resources,
}: Entry): CardEntry {
  return {
    category,
    slug,
    title,
    summary,
    kind,
    dateLabel,
    status,
    topics,
    resources,
  };
}

export default function EntryCard({
  entry,
  number,
  showResources = false,
}: {
  entry: CardEntry;
  number?: number;
  showResources?: boolean;
}) {
  const href = `/${entry.category}/${entry.slug}`;
  return (
    <article className={`entry-card ${entry.category}`}>
      <div className="entry-card-meta">
        <span>
          {number === undefined
            ? entry.kind
            : String(number).padStart(2, "0") + " / " + entry.kind}
        </span>
        <span>{entry.dateLabel}</span>
      </div>
      <h3>
        <a href={href}>{entry.title}</a>
      </h3>
      <p>{entry.summary}</p>
      {showResources && entry.resources?.length ? (
        <EntryResources resources={entry.resources} compact />
      ) : null}
      <div className="entry-card-bottom">
        <span className="tag">{entry.status}</span>
        <a
          className="circle-link"
          href={href}
          aria-label={`Read ${entry.title}`}
        >
          <Arrow />
        </a>
      </div>
    </article>
  );
}
