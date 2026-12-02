import React from "react";

export function GlassesIntro() {
  return (
    <div className="glasses-intro" aria-hidden="true">
      <svg
        className="glasses-intro__glasses"
        viewBox="0 0 320 100"
        focusable="false"
        shapeRendering="crispEdges"
      >
        <path
          d="M4 20H145V30H175V20H316V38H306V68H296V78H280V86H202V78H190V68H182V52H174V44H146V52H138V68H130V78H118V86H40V78H24V68H14V38H4Z"
          fill="#111"
          stroke="#f8f6ec"
          strokeWidth="3"
        />
        <path
          d="M26 30h18v10H26zm18 10h18v10H44zm18 10h18v10H62zm18 10h18v10H80zm102-30h18v10h-18zm18 10h18v10h-18zm18 10h18v10h-18zm18 10h18v10h-18z"
          fill="#fff"
        />
      </svg>
    </div>
  );
}

export function MatrixBackground() {
  return (
    <div className="matrix-background" aria-hidden="true">
      {Array.from({ length: 28 }, (_, column) => (
        <span
          className="matrix-column"
          key={column}
          style={{
            left: `${(column + 0.5) * (100 / 28)}%`,
            "--matrix-delay": `${-(((column * 37) % 100) / 100) * (4 + ((column * 7) % 30) / 10)}s`,
            "--matrix-duration": `${4 + ((column * 7) % 30) / 10}s`,
          }}
        >
          {Array.from({ length: 18 }, (_, row) =>
            (column * 7 + row * 3 + row * column) % 5 < 2 ? "0" : "1",
          ).join("\n")}
        </span>
      ))}
    </div>
  );
}
