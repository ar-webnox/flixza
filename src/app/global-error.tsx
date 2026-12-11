"use client";

/**
 * Last-resort boundary for errors in the root layout itself. It replaces the whole document,
 * so it cannot rely on the app's CSS and styles itself inline in the Matinee palette.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
          textAlign: "center",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          color: "#eef3ef",
          background: "radial-gradient(40rem 30rem at 10% 0, rgba(139,92,255,.3), transparent 60%), radial-gradient(36rem 26rem at 100% 100%, rgba(217,70,192,.2), transparent 60%), #0b1719",
        }}
      >
        <main role="alert">
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", margin: "0 0 .6rem", letterSpacing: "-.02em" }}>Something went wrong</h1>
          <p style={{ margin: "0 auto 1.8rem", maxWidth: "26rem", color: "#bdb8d6", lineHeight: 1.6 }}>FLIXZA hit an unexpected problem. Trying again usually fixes it.</p>
          <button
            type="button"
            onClick={reset}
            style={{ font: "inherit", fontWeight: 700, color: "#fff", border: 0, borderRadius: 999, padding: ".95rem 1.8rem", cursor: "pointer", background: "linear-gradient(110deg,#e3a02c,#f0b64a 45%,#8fcfc0)" }}
          >
            Try again
          </button>
          {error.digest && <p style={{ marginTop: "1.5rem", fontSize: ".75rem", color: "#8a85a6" }}>Reference: {error.digest}</p>}
        </main>
      </body>
    </html>
  );
}
