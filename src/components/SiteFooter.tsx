export default function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line)",
        padding: "22px 0 calc(22px + env(safe-area-inset-bottom))",
        color: "var(--muted)",
        fontSize: 14,
        textAlign: "center",
      }}
    >
      <div className="wrap">My Kilikoode · Prices in Indian rupees, inclusive of taxes</div>
    </footer>
  );
}
