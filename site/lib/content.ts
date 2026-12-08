import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { unlistedPaths } from "./visibility.mjs";

export const categories = ["research", "work", "writing", "speaking"] as const;
export type Category = (typeof categories)[number];
export type Source = { label: string; url: string };
export type ResearchResource = Source & {
  type:
    | "paper"
    | "code"
    | "release"
    | "data"
    | "demo"
    | "video"
    | "methods"
    | "text";
};
export type Entry = {
  title: string;
  slug: string;
  category: Category;
  kind: string;
  date: string;
  dateLabel: string;
  status: string;
  summary: string;
  topics: string[];
  role: string;
  authors: string[];
  sources: Source[];
  resources?: ResearchResource[];
  collectionVideo?: Source;
  resourcesFrom?: string;
  paperCredit?: { author: string; date: string; dateLabel: string };
  includeEntry?: string;
  unlisted?: boolean;
  featured?: boolean;
  videoId?: string;
  related?: string[];
  externalUrl?: string;
  cover?: string;
  socialImage?: {
    url: string;
    alt: string;
    width: number;
    height: number;
    type: string;
  };
  originalPublication?: {
    siteName: string;
    url: string;
  };
  bookEdition?: { isbn: string; publisher: string; pages: number };
  body: string;
  html: string;
};

const contentRoot = path.join(process.cwd(), "content");

function loadCategory(category: Category): Entry[] {
  const entries = readdirSync(path.join(contentRoot, category))
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const parsed = matter(
        readFileSync(path.join(contentRoot, category, file), "utf8"),
      );
      const data = parsed.data as Omit<Entry, "body" | "html">;
      if (
        data.category !== category ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)
      ) {
        throw new Error(`Invalid category or slug in ${category}/${file}`);
      }
      return {
        ...data,
        unlisted: unlistedPaths.has(toHref(data)),
        body: parsed.content.trim(),
        html: marked.parse(parsed.content, { async: false }),
      };
    });
  for (const entry of entries) {
    if (!entry.resourcesFrom) continue;
    const source = entries.find(
      (record) => record.slug === entry.resourcesFrom,
    );
    if (!source?.resources?.length || source.resourcesFrom || source.unlisted)
      throw new Error(
        `Invalid resource reference in ${entry.slug}: ${entry.resourcesFrom}`,
      );
    const combined = [...(entry.resources ?? []), ...source.resources];
    entry.resources = [
      ...new Map(combined.map((resource) => [resource.url, resource])).values(),
    ];
  }
  return entries;
}

export function getAllEntries(category?: Category): Entry[] {
  const entries = category
    ? loadCategory(category)
    : categories.flatMap(loadCategory);
  return entries.sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
}

export function getEntries(category?: Category): Entry[] {
  return getAllEntries(category).filter((entry) => !entry.unlisted);
}

export function getEntry(category: Category, slug: string): Entry | undefined {
  return getAllEntries(category).find((entry) => entry.slug === slug);
}

export function toHref(entry: Pick<Entry, "category" | "slug">): string {
  return `/${entry.category}/${entry.slug}`;
}

export function isEngineeringFieldNote(entry: Entry): boolean {
  return (
    entry.category === "research" &&
    entry.kind === "Engineering field notes / Applied AI engineering"
  );
}

/** Display full publication dates in US order, retaining year-only precision. */
export function formatNumericDate(date: string): string {
  return date.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$2-$3-$1");
}

export function collectionFeatureResources(entry: Entry): ResearchResource[] {
  const resources = entry.resources ?? [];
  if (!entry.collectionVideo) return resources;
  return [
    { type: "video", ...entry.collectionVideo },
    ...resources.filter((resource) => resource.type !== "video"),
  ];
}

export function resourceMarkdown(resources: ResearchResource[]): string[] {
  return resources.map(({ label, url }) => `- [${label}](${url})`);
}

export function getMarkdown(entry: Entry): string {
  const companion =
    entry.includeEntry && getEntry(entry.category, entry.includeEntry);
  if (
    entry.includeEntry &&
    (!companion || companion.unlisted || companion.includeEntry)
  )
    throw new Error(
      `Invalid companion in ${entry.slug}: ${entry.includeEntry}`,
    );
  return (
    [
      `# ${entry.title}`,
      `\n${entry.summary}`,
      `\nDate: ${entry.dateLabel}\nType: ${entry.kind}\nStatus: ${entry.status}\nCredit: ${entry.role}\nAuthors: ${entry.authors.join(", ")}`,
      ...(entry.paperCredit
        ? [
            `Paper by ${entry.paperCredit.author} · ${entry.paperCredit.dateLabel}`,
          ]
        : []),
      ...(entry.resources?.length
        ? ["\n## Materials\n", ...resourceMarkdown(entry.resources)]
        : []),
      ...(entry.originalPublication
        ? [
            `\nPublicly released ${entry.dateLabel}, at ${entry.originalPublication.siteName}`,
            `Current archival location: https://richeverts.com${toHref(entry)}`,
            `Associated work: [On Terran Liberty: Volume 1](https://richeverts.com/writing/on-terran-liberty)`,
          ]
        : []),
      `\n${entry.body}`,
      ...(companion
        ? [
            `\n## ${companion.title}\n`,
            `${companion.authors.join(", ")} · ${companion.dateLabel} · [Standalone edition](${toHref(companion)}.md)\n`,
            companion.body.replace(/^(#{2,5}) /gm, "#$1 "),
          ]
        : []),
      ...(entry.externalUrl
        ? [`\nOriginal site: [${entry.title}](${entry.externalUrl})`]
        : []),
      "\n## Sources",
      ...entry.sources.map((source) => `- [${source.label}](${source.url})`),
    ].join("\n") + "\n"
  );
}
