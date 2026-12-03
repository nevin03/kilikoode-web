import styles from "./MenuBrowser.module.css";

// Shown while the menu loads: grey shimmering cards in the same layout as the real ones
export default function MenuSkeleton() {
  return (
    <main className={`wrap ${styles.main}`} aria-busy="true" aria-label="Loading menu">
      <div className={styles.meta}>
        <h2>Our menu</h2>
      </div>
      <div className={styles.grid}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className={styles.card} style={{ opacity: 1, translate: "none", animation: "none" }}>
            <div className={`${styles.photo} skeleton`} />
            <div className={styles.body}>
              <div className="skeleton skeleton-line" style={{ width: "80%" }} />
              <div className="skeleton skeleton-line" style={{ width: "95%" }} />
              <div className="skeleton skeleton-line" style={{ width: "40%" }} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
