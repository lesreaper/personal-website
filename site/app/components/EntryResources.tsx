import type { ResearchResource } from "../../lib/content";
import ReadingLink from "./ReadingLink";
import Video, { type RecordingSource } from "./Video";

export function recordingSource(
  resource: ResearchResource,
): RecordingSource | null {
  if (resource.type !== "video") return null;
  if (/\.mp4(?:[?#].*)?$/i.test(resource.url)) return { mp4: resource.url };
  if (!resource.url.startsWith("https://")) return null;
  const url = new URL(resource.url);
  const id =
    url.hostname === "youtu.be"
      ? url.pathname.slice(1)
      : ["www.youtube.com", "youtube.com"].includes(url.hostname) &&
        url.searchParams.get("v");
  return id && /^[\w-]{11}$/.test(id) ? { youtubeId: id } : null;
}

export default function EntryResources({
  resources,
  compact = false,
}: {
  resources: ResearchResource[];
  compact?: boolean;
}) {
  return (
    <div className={compact ? "entry-resources compact" : "entry-resources"}>
      {resources.map((resource) => {
        if (resource.type !== "video") {
          return (
            <ReadingLink href={resource.url} key={resource.url}>
              {resource.label}
            </ReadingLink>
          );
        }
        const source = recordingSource(resource);
        const watchLabel =
          source &&
          ("mp4" in source ? "Open the MP4 file" : "Watch on YouTube");
        return (
          <div className="research-recording" key={resource.url}>
            {source && (
              <Video
                source={source}
                title={resource.label}
                label={resource.label}
                compact={compact}
              />
            )}
            <ReadingLink href={resource.url}>
              {watchLabel || resource.label}
            </ReadingLink>
          </div>
        );
      })}
    </div>
  );
}
