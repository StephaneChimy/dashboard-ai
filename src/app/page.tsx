import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>dashboardAI</h1>
      <p>AI dashboard (demo mode).</p>

      <p style={{ marginTop: 12 }}>
        <Link href="/experiments">Go to experiments →</Link>
      </p>
      <p style={{ marginTop: 12 }}>Build: demo</p>
    </main>
  );
}
