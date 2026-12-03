"use client"; // Error boundaries must be Client Components

import SiteHeader from "@/components/SiteHeader";

// Shown if the menu can't be loaded (for example, the API is down)
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <>
      <SiteHeader />
      <main className="wrap" style={{ textAlign: "center", padding: "56px 16px", display: "grid", justifyItems: "center", gap: 10 }}>
        <h2 style={{ font: "700 24px/1.2 var(--display)", margin: 0 }}>Couldn&apos;t load the menu</h2>
        <p style={{ margin: 0, color: "var(--muted)", maxWidth: "36ch" }}>
          Please check your connection and try again. If it keeps happening, ask our staff for a printed menu.
        </p>
        <button
          onClick={() => retry()}
          style={{
            marginTop: 8,
            height: 46,
            padding: "0 22px",
            borderRadius: 999,
            border: 0,
            background: "var(--red)",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </main>
    </>
  );
}
