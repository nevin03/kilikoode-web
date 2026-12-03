"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import styles from "./DishSheet.module.css";

type Props = {
  photos: string[];
  name: string;
};

// Swipeable photos (native scroll-snap), with arrow buttons and dots
export default function PhotoSlider({ photos, name }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const list = photos.filter(Boolean);

  const go = (dir: number) => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: track.scrollLeft + dir * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div className={styles.gallery}>
      <div
        ref={trackRef}
        className={styles.track}
        onScroll={(e) => {
          const t = e.currentTarget;
          setIndex(Math.round(t.scrollLeft / Math.max(1, t.clientWidth)));
        }}
      >
        {list.map((src, i) => (
          <div key={src + i} className={styles.slide}>
            <Image
              src={src}
              alt={`${name}, photo ${i + 1} of ${list.length}`}
              fill
              sizes="(min-width: 720px) 640px, 100vw"
              className={styles.slideImg}
              priority={i === 0}
            />
          </div>
        ))}
      </div>

      {list.length > 1 && (
        <>
          <button className={`${styles.round} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous photo">
            <Chevron dir="left" />
          </button>
          <button className={`${styles.round} ${styles.next}`} onClick={() => go(1)} aria-label="Next photo">
            <Chevron dir="right" />
          </button>
          <div className={styles.dots} aria-hidden="true">
            {list.map((_, i) => (
              <i key={i} className={i === index ? styles.dotOn : undefined} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d={dir === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}
