import React from "react";

// The points between published specifications are illustrative, not measured.
const curves = {
  Specter: { force: 40, actuation: 1.2 / 2.8 },
  Pulse: { force: 40, actuation: 1.6 / 2.8 },
  Surfer: { force: 40, actuation: 1.3 / 2.8 },
  Void: { force: 40, actuation: 1.3 / 2.8 },
  Echo: { force: 45, actuation: 1.2 / 2.8 },
  Edge: { force: 50, actuation: 1.3 / 2.4 },
  Retro: { force: 45 },
  Lipstick: { force: 40 },
  Starlight: { force: 33, initial: true, bottom: 47 },
  Nightfall: { force: 36, initial: true },
  Shadow: { force: 36, initial: true },
};

export default function ForceChart({ switchId, name }) {
  const info = curves[switchId];
  if (!info) return null;
  const { force, initial, bottom } = info;
  const point = initial ? 0 : (info.actuation ?? 0.5);
  const start = initial ? force : force * 0.75;
  const end = initial
    ? (bottom ?? force * 1.35)
    : start + (force - start) / point;
  const px = (x) => 46 + x * 280;
  const py = (value) => 177 - value * 1.65;
  const path = `M${px(0)},${py(start)} L${px(1)},${py(end)}`;
  return (
    <svg
      className="force-chart"
      viewBox="0 0 350 230"
      role="img"
      aria-label={`Приблизительная схема нажатия ${name}: зависимость усилия в грамм-силах от процента полного хода.`}
    >
      <text x="46" y="15" className="force-chart-label">
        Усилие, гс
      </text>
      {[0, 20, 40, 60, 80].map((y) => (
        <g key={y}>
          <line
            x1="46"
            y1={py(y)}
            x2="326"
            y2={py(y)}
            className="force-chart-grid"
          />
          <text
            x="38"
            y={py(y) + 4}
            textAnchor="end"
            className="force-chart-tick"
          >
            {y}
          </text>
        </g>
      ))}
      {[0, 25, 50, 75, 100].map((x) => (
        <g key={x}>
          <line
            x1={px(x / 100)}
            y1="45"
            x2={px(x / 100)}
            y2="177"
            className="force-chart-grid"
          />
          <text
            x={px(x / 100)}
            y="195"
            textAnchor="middle"
            className="force-chart-tick"
          >
            {x}
          </text>
        </g>
      ))}
      <line x1="46" y1="177" x2="326" y2="177" className="force-chart-axis" />
      <path d={path} className="force-chart-line" />
      <circle
        cx={px(point)}
        cy={py(force)}
        r="5"
        className="force-chart-point"
      />
      <text x="326" y="219" textAnchor="end" className="force-chart-label">
        Ход, %
      </text>
    </svg>
  );
}
