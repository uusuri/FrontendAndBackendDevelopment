import React, { useLayoutEffect, useState } from "react";

export default function Disco() {
  const [headerHeight, setHeaderHeight] = useState(86);
  useLayoutEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const update = () => setHeaderHeight(header.getBoundingClientRect().height);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="disco-stage"
      aria-hidden="true"
      style={{ "--disco-header-height": `${headerHeight}px` }}
    >
      <div className="disco-hanger">
        <div className="disco-cord" />
        <div className="disco-ball-anchor">
          <div className="disco-rays" />
          <svg className="disco-ball" viewBox="0 0 100 100" focusable="false">
            <defs>
              <pattern
                id="disco-tiles"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <rect width="20" height="20" fill="#8d969d" />
                <path d="M0 0h10v10H0zm10 10h10v10H10z" fill="#f5f7f6" />
                <path d="M10 0h10v10H10zM0 10h10v10H0z" fill="#bcc6cc" />
                <path
                  d="M0 0h20v20H0zM10 0v20M0 10h20"
                  fill="none"
                  stroke="#69747a"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="url(#disco-tiles)"
              stroke="#171717"
              strokeWidth="3"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="25"
              ry="46"
              fill="none"
              stroke="#6e777c"
              strokeWidth="1.5"
              opacity=".8"
            />
            <path
              d="M8 32q42 14 84 0M5 50q45 14 90 0M8 68q42 14 84 0"
              fill="none"
              stroke="#6e777c"
              strokeWidth="1.5"
              opacity=".8"
            />
            <circle cx="31" cy="25" r="5" fill="#fff" opacity=".9" />
          </svg>
        </div>
      </div>
      <Sparks />
      <FallingConfetti />
      <Popper side="left" />
      <Popper side="right" />
    </div>
  );
}

function Popper({ side }) {
  const pieces = [
    { x: 43, y: 51, dx: -25, dy: -45, color: "#e95365", delay: "0s" },
    { x: 48, y: 49, dx: -6, dy: -68, color: "#d9ff38", delay: ".1s" },
    { x: 52, y: 50, dx: 21, dy: -57, color: "#8e7af2", delay: ".16s" },
    { x: 56, y: 52, dx: 43, dy: -30, color: "#ec8a48", delay: ".06s" },
    { x: 50, y: 54, dx: -38, dy: -20, color: "#60b7a3", delay: ".2s" },
    { x: 58, y: 49, dx: 33, dy: -72, color: "#e95365", delay: ".24s" },
  ];
  return (
    <div className={`disco-popper disco-popper--${side}`}>
      <svg viewBox="0 0 120 150" focusable="false">
        {pieces.map((piece, index) => (
          <rect
            key={index}
            className="disco-confetti"
            x={piece.x}
            y={piece.y}
            width="7"
            height="10"
            rx="1"
            fill={piece.color}
            style={{
              "--dx": `${piece.dx}px`,
              "--dy": `${piece.dy}px`,
              "--delay": piece.delay,
            }}
          />
        ))}
        <path
          d="M20 130 48 53 78 83Z"
          fill="#d9ff38"
          stroke="#191817"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M28 109 40 122M35 88l17 18M43 69l19 20"
          fill="none"
          stroke="#191817"
          strokeWidth="3"
        />
        <path
          d="M46 54q15-9 32 29"
          fill="none"
          stroke="#191817"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}

function Sparks() {
  const colors = ["#ffe783", "#ffffff", "#d9ff38", "#f6a0be", "#c2b5ff"];
  return (
    <div className="disco-sparks">
      {Array.from({ length: 32 }, (_, index) => (
        <svg
          key={index}
          className="disco-spark"
          viewBox="0 0 20 20"
          focusable="false"
          style={{
            left: `${2 + ((index * 37 + 7) % 96)}%`,
            top: `${6 + ((index * 47 + 11) % 88)}%`,
            "--spark-x": `${((index * 19) % 81) - 40}px`,
            "--spark-y": `${-30 - ((index * 11) % 55)}px`,
            "--spark-size": `${9 + ((index * 7) % 10)}px`,
            "--spark-delay": `${-((index * 13) % 35) / 10}s`,
            "--spark-duration": `${2.8 + ((index * 7) % 16) / 10}s`,
          }}
        >
          <path
            d="M10 1.5 12.2 7.8 18.5 10 12.2 12.2 10 18.5 7.8 12.2 1.5 10 7.8 7.8Z"
            fill={colors[index % colors.length]}
            stroke="#191817"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

function FallingConfetti() {
  const colors = ["#d9ff38", "#f48775", "#c2b5ff", "#6dc8b4", "#ffd36a"];
  return (
    <div className="disco-confetti-rain">
      {Array.from({ length: 28 }, (_, index) => {
        const distance = 1.5 + ((index * 7) % 12);
        const side = index % 2 === 0 ? distance : 100 - distance;
        return (
          <span
            key={index}
            className="disco-falling-piece"
            style={{
              left: `${side}%`,
              backgroundColor: colors[index % colors.length],
              "--fall-drift": `${((index * 13) % 37) - 18}px`,
              "--fall-width": `${6 + ((index * 3) % 5)}px`,
              "--fall-height": `${9 + ((index * 5) % 7)}px`,
              "--fall-delay": `${-((index * 17) % 75) / 10}s`,
              "--fall-duration": `${5.5 + ((index * 7) % 30) / 10}s`,
            }}
          />
        );
      })}
    </div>
  );
}
