import { useMemo } from "react";

export function DonutChart({ data, size = 180, strokeWidth = 24, centerLabel }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = useMemo(() => data.reduce((s, d) => s + (d.value || 0), 0), [data]);
  let offset = 0;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#eee"
          strokeWidth={strokeWidth}
        />
        {data.map((d, i) => {
          const fraction = total ? d.value / total : 0;
          const dash = fraction * circumference;
          const circle = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              strokeLinecap="butt"
            />
          );
          offset += dash;
          return circle;
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        {centerLabel ?? total}
      </div>
      <div style={{ marginTop: 8 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
            <span style={{ width: 10, height: 10, background: d.color, display: "inline-block" }} />
            <span>{d.label}</span>
            <span style={{ marginLeft: "auto", fontWeight: 600 }}>{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BarChart({ items, max = undefined, width = 420 }) {
  const computedMax = useMemo(() => {
    if (max !== undefined) return max;
    return items.reduce((m, it) => Math.max(m, it.value || 0), 0) || 1;
  }, [items, max]);

  return (
    <div style={{ width }}>
      {items.map((it, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
            <span>{it.label}</span>
            <span style={{ fontWeight: 600 }}>{it.value}</span>
          </div>
          <div style={{ background: "#eee", height: 10, borderRadius: 6 }}>
            <div
              style={{
                width: `${Math.round(((it.value || 0) / computedMax) * 100)}%`,
                background: it.color,
                height: 10,
                borderRadius: 6,
                transition: "width 300ms ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function StackedBar({ groups, categories, width = 420, colors = [] }) {
  // groups: [{ label, values: [n1, n2, ...] }]
  const totals = groups.map((g) => g.values.reduce((a, b) => a + b, 0));
  const max = totals.reduce((m, t) => Math.max(m, t), 1);
  return (
    <div style={{ width }}>
      {groups.map((g, gi) => (
        <div key={gi} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
            <span>{g.label}</span>
            <span style={{ fontWeight: 600 }}>{totals[gi]}</span>
          </div>
          <div style={{ background: "#eee", height: 12, borderRadius: 6, display: "flex", overflow: "hidden" }}>
            {g.values.map((v, ci) => (
              <div
                key={ci}
                style={{
                  width: `${Math.round((v / max) * 100)}%`,
                  background: colors[ci] || "#64748b",
                  height: 12,
                }}
                title={`${categories[ci]}: ${v}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default { DonutChart, BarChart };


