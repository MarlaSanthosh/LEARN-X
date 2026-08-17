"use client";

type DataPoint = {
  name: string;
  value: number;
};

type AnalyticsChartProps = {
  data: DataPoint[];
};

export default function AnalyticsChart({
  data,
}: AnalyticsChartProps) {
  const max = Math.max(...data.map((item) => item.value), 100);
  const min = Math.min(...data.map((item) => item.value), 0);
  const range = max - min || 1;

  const points = data
    .map((item, index) => {
      const x =
        data.length === 1
          ? 50
          : (index / (data.length - 1)) * 100;

      const y =
        90 - ((item.value - min) / range) * 75;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div style={{ width: "100%", marginTop: 24 }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 320,
          border: "1px solid rgba(128,128,128,.2)",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        {[0, 1, 2, 3, 4].map((line) => (
          <div
            key={line}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${line * 25}%`,
              borderTop: "1px dashed rgba(128,128,128,.25)",
            }}
          />
        ))}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {data.map((item, index) => {
          const left =
            data.length === 1
              ? 50
              : (index / (data.length - 1)) * 100;

          const bottom =
            10 +
            ((item.value - min) / range) * 75;

          return (
            <div
              key={item.name}
              title={`${item.name}: ${item.value}%`}
              style={{
                position: "absolute",
                left: `${left}%`,
                bottom: `${bottom}%`,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "currentColor",
                transform: "translate(-50%, 50%)",
              }}
            />
          );
        })}

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 8,
            display: "flex",
            justifyContent: "space-around",
            fontSize: 12,
          }}
        >
          {data.map((item) => (
            <span key={item.name} className="muted">
              {item.name}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 10,
          fontSize: 13,
        }}
      >
        <span className="muted">
          Starting: {data[0]?.value ?? 0}%
        </span>

        <span className="muted">
          Current: {data[data.length - 1]?.value ?? 0}%
        </span>
      </div>
    </div>
  );
}
