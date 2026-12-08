"use client";
import { useState } from "react";

export type RecordingSource = { youtubeId: string } | { mp4: string };

function focusPlayer(frame: HTMLIFrameElement | HTMLVideoElement | null) {
  frame?.focus();
}
export default function Video({
  source,
  title,
  compact = false,
  label = "Watch the recording",
}: {
  source: RecordingSource;
  title: string;
  compact?: boolean;
  label?: string;
}) {
  const [play, setPlay] = useState(false);
  return (
    <div className={compact && !play ? "compact-video-action" : "video-player"}>
      {play ? (
        "mp4" in source ? (
          <video
            src={source.mp4}
            controls
            autoPlay
            playsInline
            aria-label={title}
            ref={focusPlayer}
          />
        ) : (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${source.youtubeId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ref={focusPlayer}
          />
        )
      ) : (
        <button
          type="button"
          aria-label={label === title ? label : `${label}: ${title}`}
          onClick={() => setPlay(true)}
        >
          <span className="play-icon" aria-hidden="true">
            ▶
          </span>
          <span>
            {label}
            {!compact && label !== title && <small>{title}</small>}
          </span>
        </button>
      )}
    </div>
  );
}
