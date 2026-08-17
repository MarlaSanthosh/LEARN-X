"use client";

import AnalyticsChart from "@/components/AnalyticsChart";

const weeklyData = [
  { name: "Mon", value: 62 },
  { name: "Tue", value: 68 },
  { name: "Wed", value: 71 },
  { name: "Thu", value: 76 },
  { name: "Fri", value: 81 },
  { name: "Sat", value: 84 },
  { name: "Sun", value: 87 },
];

const concepts = [
  {
    name: "Dynamic Programming",
    mastery: 31,
    status: "Critical",
  },
  {
    name: "Recursion",
    mastery: 54,
    status: "Needs Attention",
  },
  {
    name: "Arrays",
    mastery: 82,
    status: "Good",
  },
  {
    name: "Graph Algorithms",
    mastery: 67,
    status: "Improving",
  },
];

export default function TeacherPage() {
  const average = Math.round(
    concepts.reduce((sum, item) => sum + item.mastery, 0) /
      concepts.length
  );

  return (
    <main className="container">
      <div className="head">
        <div>
          <h1>Teacher Dashboard</h1>
          <p className="muted">
            Monitor student progress, learning gaps and mastery.
          </p>
        </div>
      </div>

      <section className="grid g4" style={{ marginBottom: 24 }}>
        <div className="card">
          <p className="muted">Total Students</p>
          <h2>120</h2>
          <p className="success">Active learners</p>
        </div>

        <div className="card">
          <p className="muted">Average Mastery</p>
          <h2>{average}%</h2>
          <p className="success">Improving</p>
        </div>

        <div className="card">
          <p className="muted">Learning Gaps</p>
          <h2>18</h2>
          <p className="warning">Needs intervention</p>
        </div>

        <div className="card">
          <p className="muted">Attendance</p>
          <h2>92%</h2>
          <p className="success">This month</p>
        </div>
      </section>

      <section className="card" style={{ marginBottom: 24 }}>
        <h2>Class Performance</h2>
        <p className="muted">
          Average learning performance during the week.
        </p>

        <AnalyticsChart data={weeklyData} />
      </section>

      <section className="card" style={{ marginBottom: 24 }}>
        <h2>Learning Gaps</h2>
        <p className="muted">
          Concepts requiring additional teaching support.
        </p>

        <div style={{ overflowX: "auto", marginTop: 20 }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: 12 }}>
                  Concept
                </th>
                <th style={{ textAlign: "left", padding: 12 }}>
                  Mastery
                </th>
                <th style={{ textAlign: "left", padding: 12 }}>
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {concepts.map((concept) => (
                <tr key={concept.name}>
                  <td style={{ padding: 12 }}>
                    <strong>{concept.name}</strong>
                  </td>

                  <td style={{ padding: 12 }}>
                    {concept.mastery}%
                  </td>

                  <td style={{ padding: 12 }}>
                    {concept.mastery < 40 ? (
                      <span className="warning">
                        ⚠ {concept.status}
                      </span>
                    ) : concept.mastery >= 80 ? (
                      <span className="success">
                        ✓ {concept.status}
                      </span>
                    ) : (
                      <span>{concept.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid g3">
        <div className="card">
          <h3>Exact Learning Gap Detection</h3>
          <p className="muted">
            Identify concepts where students are struggling.
          </p>
          <strong>Dynamic Programming — 31%</strong>
        </div>

        <div className="card">
          <h3>Prerequisite Tracing</h3>
          <p className="muted">
            Find the underlying prerequisite behind a learning gap.
          </p>
          <strong>Recursion → Dynamic Programming</strong>
        </div>

        <div className="card">
          <h3>Mastery & Retention</h3>
          <p className="muted">
            Track whether students retain what they learn.
          </p>
          <strong>87% retention</strong>
        </div>
      </section>
    </main>
  );
}