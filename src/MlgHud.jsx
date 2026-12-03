import React, { useEffect, useRef } from "react";

const stickers = ["MLG!", "HEADSHOT!", "WOW!", "COMBO!", "360°", "NO SCOPE!"];

export default function MlgHud({ game, shot, onExit }) {
  const gunRef = useRef(null);
  useEffect(() => {
    if (!shot || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const recoil = gunRef.current?.animate(
      [
        { transform: "translate(-50%, 15px) rotate(-5deg)" },
        { transform: "translate(-50%, 0) rotate(0)" },
      ],
      { duration: 250, easing: "ease-out" },
    );
    return () => recoil?.cancel();
  }, [shot?.id]);

  return (
    <div className="mlg-hud">
      <div className="mlg-score">
        <strong>MLG {game.score.toLocaleString("ru-RU")}</strong>
        <span>КОМБО ×{game.combo || 1}</span>
        <button type="button" className="mlg-exit" onClick={onExit}>
          Завершить
        </button>
      </div>
      {game.combo > 10 && (
        <div className="mlg-frenzy" aria-hidden="true">
          <div className="mlg-frenzy__rays" />
          {Array.from({ length: 28 }, (_, i) => (
            <span
              className="mlg-frenzy__spark"
              key={i}
              style={{
                "--x": `${i % 2 ? 80 + ((i * 13) % 18) : 2 + ((i * 11) % 18)}%`,
                "--y": `${8 + ((i * 23) % 82)}%`,
                "--delay": `${-((i * 17) % 20) / 10}s`,
                "--hue": `${(i * 71) % 360}`,
              }}
            >
              {i % 3 === 0 ? "✦" : i % 3 === 1 ? "★" : "✚"}
            </span>
          ))}
          {stickers.map((text, i) => (
            <span
              className="mlg-frenzy__sticker"
              key={text}
              style={{
                "--sticker": i,
                "--delay": `${-i * 0.3}s`,
                left: i % 2 ? "auto" : "4%",
                right: i % 2 ? "4%" : "auto",
              }}
            >
              {text}
            </span>
          ))}
        </div>
      )}
      <svg
        ref={gunRef}
        aria-hidden="true"
        className="mlg-gun"
        viewBox="0 0 160 160"
        shapeRendering="crispEdges"
      >
        {shot && (
          <path
            key={shot.id}
            className="mlg-flash"
            fill="#d9ff38"
            d="M72 12h8V2h8v10h8v8h14v8H96v8h-8v10h-8V36h-8v-8H58v-8h14z"
          />
        )}
        <path
          fill="#151515"
          d="M58 31h44v8h8v53h-8v9h-5v12h-4v47H67v-47h-4v-12h-5v-9h-8V39h8z"
        />
        <path fill="#777" d="M62 43h36v42H62z" />
        <path fill="#bdbdb7" d="M68 43h24v30H68z" />
        <path fill="#282828" d="M70 46h20v18H70zM65 90h30v12H65z" />
        <path fill="#56564f" d="M71 105h18v55H71z" />
        <path fill="#d9ff38" d="M75 115h10v4H75zm0 9h10v4H75zm0 9h10v4H75z" />
      </svg>
      {shot && (
        <div
          key={shot.id}
          aria-hidden="true"
          className="mlg-impact"
          style={{ left: shot.x, top: shot.y }}
        >
          <span>+{shot.points}</span>
        </div>
      )}
    </div>
  );
}
