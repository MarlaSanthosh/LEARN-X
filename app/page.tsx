"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container">
      <section
        className="card"
        style={{
          padding: 40,
          marginBottom: 24,
          textAlign: "center",
        }}
      >
        <p className="muted">LEARN-X</p>

        <h1 style={{ fontSize: 42, marginBottom: 12 }}>
          Learn Smarter. Master Faster.
        </h1>

        <p
          className="muted"
          style={{
            maxWidth: 700,
            margin: "0 auto 24px",
            fontSize: 18,
          }}
        >
          A learning platform designed to identify learning gaps,
          understand mastery and help students build stronger
          foundations.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/teacher"
            style={{
              padding: "12px 20px",
              borderRadius: 10,
              textDecoration: "none",
              border: "1px solid currentColor",
            }}
          >
            Teacher Dashboard
          </Link>

          <Link
            href="/teacher/analytics"
            style={{
              padding: "12px 20px",
              borderRadius: 10,
              textDecoration: "none",
              border: "1px solid currentColor",
            }}
          >
            View Analytics
          </Link>
        </div>
      </section>

      <section className="grid g3">
        <div className="card">
          <h2>Learning Gap Detection</h2>
          <p className="muted">
            Detect concepts where students need additional support
            instead of only looking at final scores.
          </p>
        </div>

        <div className="card">
          <h2>Prerequisite Tracing</h2>
          <p className="muted">
            Understand which prerequisite concepts may be responsible
            for a student's difficulty.
          </p>
        </div>

        <div className="card">
          <h2>Mastery Tracking</h2>
          <p className="muted">
            Track student mastery and learning progress over time.
          </p>
        </div>

        <div className="card">
          <h2>Retention Analysis</h2>
          <p className="muted">
            Monitor whether students retain concepts after learning
            and assessment.
          </p>
        </div>

        <div className="card">
          <h2>Teacher Analytics</h2>
          <p className="muted">
            Give teachers a clear dashboard for class performance,
            learning gaps and interventions.
          </p>
        </div>

        <div className="card">
          <h2>Concept-Level Insights</h2>
          <p className="muted">
            Move beyond marks and understand what students actually
            know.
          </p>
        </div>
      </section>
    </main>
  );
}