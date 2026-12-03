import styles from "./SiteHeader.module.css";

// The red header band with the restaurant name and the swinging parrot-cage sign
export default function SiteHeader() {
  return (
    <header className={styles.band}>
      <div className={`wrap ${styles.hero}`}>
        <div>
          <h1 className={styles.title}>My Kilikoode</h1>
          <p className={styles.lede}>Today&apos;s menu, fresh from our kitchen. Tap any dish to see it up close.</p>
        </div>
        <ParrotSign />
      </div>
    </header>
  );
}

function ParrotSign() {
  return (
    <svg className={styles.sign} viewBox="0 0 220 240" role="img" aria-label="Parrot in a cage, the My Kilikoode sign">
      <g className={styles.sway} fill="none" stroke="#fff6f2" strokeLinecap="round">
        <line x1="110" y1="0" x2="110" y2="22" strokeWidth="5" />
        <circle cx="110" cy="28" r="7" strokeWidth="5" />
        <path d="M44 224V112a66 66 0 0 1 132 0v112" strokeWidth="6" />
        <path d="M77 224V92M110 224V60M143 224V92" strokeWidth="2.5" opacity=".45" />
        <line x1="30" y1="226" x2="190" y2="226" strokeWidth="8" />
        <line x1="70" y1="186" x2="150" y2="186" strokeWidth="5" />
        <g fill="#fff6f2" stroke="none">
          <path d="M100 168c-6 18-12 34-18 50 9-12 18-26 26-44z" />
          <path d="M106 170c-1 18-3 34-7 50 8-11 13-27 17-44z" />
          <path d="M118 96c-22 3-32 23-28 45 2 17 12 29 24 35 15-8 24-26 22-47-1-15-7-27-18-33z" />
          <circle cx="123" cy="99" r="20" />
          <path d="M138 90c14-2 24 7 23 19 0 7-4 12-9 14 2-6 1-11-3-14-3-2-7-2-9 0z" />
        </g>
        <path d="M110 132c-10 10-12 30-3 47" stroke="#c8202f" strokeWidth="3" opacity=".55" />
        <circle cx="129" cy="95" r="4" fill="#c8202f" stroke="none" />
        <path d="M112 182l-2 10M122 181l2 10" strokeWidth="4" />
      </g>
    </svg>
  );
}
