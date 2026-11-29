"use client";

import { useRef, useState } from "react";
import type { Feature } from "./home-content";

/** Grid card: still image that swaps to a looping video preview on hover (desktop only). */
export function FeatureCard({ feature }: { feature: Feature }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const onEnter = () => {
    const v = video.current;
    if (!v || window.innerWidth <= 767) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };
  const onLeave = () => {
    const v = video.current;
    if (!v) return;
    setPlaying(false);
    v.pause();
    v.currentTime = 0;
  };

  return (
    <li className="sp-card" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <a href={feature.href} className="sp-card__link">
        <div className="sp-card__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={feature.poster} alt="" loading="lazy" />
          {feature.video && (
            <video
              ref={video}
              src={feature.video}
              poster={feature.poster}
              muted
              loop
              playsInline
              preload="none"
              style={{ opacity: playing ? 1 : 0 }}
            />
          )}
        </div>
        <h2 className="sp-card__title">{feature.title}</h2>
        <p className="sp-card__desc">{feature.description}</p>
      </a>
    </li>
  );
}
