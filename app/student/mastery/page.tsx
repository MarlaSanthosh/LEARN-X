import { concepts } from "@/lib/data";

export default function Mastery() {
  return (
    <main className="container">
      <div className="head">
        <div>
          <h1>Mastery Engine</h1>
          <p className="muted">
            Continuous assessment of concept understanding and mastery.
          </p>
        </div>
      </div>

      <div className="grid g4">
        {concepts.map((concept, index) => {
          const name = String(concept[0]);
          const mastery = Number(concept[1]);
          const status = String(concept[2]);

          return (
            <div className="card" key={index}>
              <span className="badge">{status}</span>

              <h2>{name}</h2>

              <p className="muted">
                Mastery score: {mastery}%
              </p>

              <div className="progress" style={{ marginTop: 12 }}>
                <span style={{ width: `${mastery}%` }} />
              </div>

              <div className="model" style={{ marginTop: 16 }}>
                <h3>Evidence Model</h3>

                <div className="row">
                  <span>Diagnostic</span>
                  <b>{Math.min(mastery + 5, 100)}%</b>
                </div>

                <div className="row">
                  <span>Practice</span>
                  <b>{Math.min(mastery + 12, 100)}%</b>
                </div>

                <div className="row">
                  <span>Delayed Assessment</span>
                  <b>{mastery}%</b>
                </div>

                <div className="row">
                  <span>Confidence</span>
                  <b>{Math.min(mastery + 8, 100)}%</b>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                {mastery >= 80 ? (
                  <span className="success">✓ Mastered</span>
                ) : (
                  <span className="warning">
                    Continue Learning
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}