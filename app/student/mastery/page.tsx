import { concepts } from "@/lib/data";

export default function Mastery() {
  return (
    <main className="container">
      <div className="head">
        <div>
          <h1>Mastery Engine</h1>
          <p className="muted">
            Multiple evidence points and delayed checks determine whether a
            concept is actually mastered.
          </p>
        </div>
      </div>

      <div className="grid g4">
        {concepts.map((concept, index) => (
          <div className="card" key={index}>
            <span className="badge">
              {concept.status}
            </span>

            <h2>{concept.name}</h2>

            <p className="muted">
              Mastery score: {concept.mastery}%
            </p>

            <div
              className="progress"
              style={{ marginTop: 12 }}
            >
              <span
                style={{
                  width: `${concept.mastery}%`,
                }}
              />
            </div>

            <div className="model" style={{ marginTop: 16 }}>
              <h3>Evidence model</h3>

              <div className="row">
                <span>Diagnostic</span>
                <b>62%</b>
              </div>

              <div className="row">
                <span>Practice</span>
                <b>81%</b>
              </div>

              <div className="row">
                <span>Delayed assessment</span>
                <b>79%</b>
              </div>

              <div className="row">
                <span>Confidence</span>
                <b>84%</b>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              {concept.mastery >= 80 ? (
                <span className="success">
                  ✓ Mastered
                </span>
              ) : (
                <span className="warning">
                  Continue learning
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}