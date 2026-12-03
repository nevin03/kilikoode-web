"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { MenuItem } from "@/lib/menu";
import { hasOffer } from "@/lib/menu";
import MenuCard from "./MenuCard";
import DishSheet from "./DishSheet";
import styles from "./MenuBrowser.module.css";

type Filter = "all" | "offers";

// The interactive part of the page: search, filter chips, the grid of dishes and the dish sheet.
// The menu itself was fetched on the server and arrives here as a prop.
export default function MenuBrowser({ items }: { items: MenuItem[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [stuck, setStuck] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  // Show a thin line under the search bar once it sticks to the top
  useEffect(() => {
    const onScroll = () => {
      const top = barRef.current?.getBoundingClientRect().top ?? 1;
      setStuck(top <= 0 && window.scrollY > 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const q = query.trim().toLowerCase();
  const visible = items.filter(
    (d) =>
      (filter === "all" || hasOffer(d)) &&
      (!q || d.name.toLowerCase().includes(q) || (d.shortDescription ?? "").toLowerCase().includes(q))
  );

  return (
    <>
      <div ref={barRef} className={`${styles.bar} ${stuck ? styles.stuck : ""}`}>
        <div className={`wrap ${styles.barInner}`}>
          <label className={styles.search} htmlFor="q">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="q"
              type="search"
              placeholder="Search dishes"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className={styles.chips} role="group" aria-label="Filter dishes">
            <button className={styles.chip} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              All
            </button>
            <button className={styles.chip} aria-pressed={filter === "offers"} onClick={() => setFilter("offers")}>
              Offers
            </button>
          </div>
        </div>
      </div>

      <main className={`wrap ${styles.main}`}>
        <div className={styles.meta}>
          <h2>{filter === "offers" ? "Today's offers" : "Our menu"}</h2>
          <span>
            {visible.length} {visible.length === 1 ? "dish" : "dishes"}
          </span>
        </div>

        {visible.length > 0 ? (
          <div className={styles.grid}>
            {visible.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <div className={styles.state}>
            <h3>No dishes found</h3>
            <p>{items.length ? "Try another search, or show all dishes." : "The menu is being updated. Please check back soon."}</p>
          </div>
        )}
      </main>

      {/* The sheet reads ?dish= from the URL, so it gets its own Suspense boundary.
          That keeps the menu grid above fully rendered on the server. */}
      <Suspense fallback={null}>
        <DishSheet items={items} />
      </Suspense>
    </>
  );
}
