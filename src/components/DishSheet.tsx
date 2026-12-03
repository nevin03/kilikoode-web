"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { API_URL, hasOffer, rupee, type MenuItem, type MenuItemDetail } from "@/lib/menu";
import { consumeOpenedFromList } from "@/lib/sheet-nav";
import { Price } from "./MenuCard";
import PhotoSlider from "./PhotoSlider";
import styles from "./DishSheet.module.css";

// The dish details: a bottom sheet on phones, a centred dialog on bigger screens.
// It opens when the URL has ?dish=<id>, so a dish can be shared as a link,
// and the phone's back button closes it.
export default function DishSheet({ items }: { items: MenuItem[] }) {
  const router = useRouter();
  const dishId = useSearchParams().get("dish");
  const base = items.find((d) => String(d.id) === dishId);
  const open = Boolean(base);

  // Keep showing the last dish while the sheet slides closed
  const [shown, setShown] = useState<MenuItem | undefined>(base);
  if (base && base !== shown) setShown(base);

  // Long description + both photos come from GET /api/menu/:id (cached per dish)
  const [details, setDetails] = useState<Record<string, MenuItemDetail | "error">>({});
  const detail = shown ? details[String(shown.id)] : undefined;

  useEffect(() => {
    if (!dishId || !base || details[dishId]) return;
    const controller = new AbortController();
    fetch(`${API_URL}/api/menu/${encodeURIComponent(dishId)}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: MenuItemDetail) => setDetails((d) => ({ ...d, [dishId]: data })))
      .catch((err) => {
        if (err.name !== "AbortError") setDetails((d) => ({ ...d, [dishId]: "error" }));
      });
    return () => controller.abort();
  }, [dishId, base, details]);

  const closeRef = useRef<HTMLButtonElement>(null);

  function close() {
    if (consumeOpenedFromList()) router.back();
    else router.replace("/", { scroll: false });
  }

  // While open: lock page scroll, focus the close button, Esc closes
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current?.click();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const photos = detail && detail !== "error" ? detail.images : shown ? [shown.image] : [];
  const description =
    detail === "error" ? shown?.shortDescription : detail ? detail.longDescription || shown?.shortDescription : null;

  return (
    <>
      <div className={`${styles.scrim} ${open ? styles.open : ""}`} onClick={close} aria-hidden="true" />
      <section
        className={`${styles.sheet} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-name"
        aria-hidden={!open}
        inert={!open}
      >
        <div className={styles.grab} />
        <button ref={closeRef} className={`${styles.round} ${styles.close}`} onClick={close} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {shown && (
          <>
            <PhotoSlider key={`${shown.id}-${photos.length}`} photos={photos} name={shown.name} />
            <div className={styles.info}>
              <h2 id="dish-name">{shown.name}</h2>
              <div className={styles.priceRow}>
                <Price item={shown} large />
                {hasOffer(shown) && <span className={styles.save}>You save {rupee(shown.price - shown.offerPrice)}</span>}
              </div>
              <h4>About this dish</h4>
              {description == null ? (
                <div>
                  <div className="skeleton skeleton-line" style={{ width: "95%" }} />
                  <div className="skeleton skeleton-line" style={{ width: "88%" }} />
                  <div className="skeleton skeleton-line" style={{ width: "60%" }} />
                </div>
              ) : (
                <p className={styles.desc}>{description}</p>
              )}
            </div>
          </>
        )}
      </section>
    </>
  );
}
