export default function Home() {
  return (
    <div style={{ padding: "4rem 2rem", maxWidth: "72rem", margin: "0 auto" }}>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--color-muted)",
        }}
      >
        Phase 1 — foundation
      </p>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(3rem, 9vw, 6rem)",
          lineHeight: 1,
          letterSpacing: "-0.03em",
          marginTop: "1rem",
        }}
      >
        Muhammad Faza
      </h1>
    </div>
  );
}
