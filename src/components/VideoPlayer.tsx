"use client";

import { useRef, useState } from "react";

export function VideoPlayer({ src, poster, title, color }: { src: string; poster: string; title: string; color: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    void v.play();
    setPlaying(true);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink shadow-2xl ring-1 ring-black/10">
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        controls={playing}
        onEnded={() => setPlaying(false)}
        className="h-full w-full object-cover"
        aria-label={`${title} explainer video`}
      />
      {!playing && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-black/55 via-black/10 to-transparent"
          aria-label={`Play the ${title} video`}
        >
          <span
            className="grid h-16 w-16 place-items-center rounded-full text-white shadow-xl transition group-hover:scale-105"
            style={{ background: color }}
          >
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute bottom-4 left-5 text-sm font-medium text-white/90">Watch: {title} in 30 seconds</span>
        </button>
      )}
    </div>
  );
}
