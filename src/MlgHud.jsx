import React from "react";

export default function MlgHud({ game, shot, onExit }) {
  return (
    <div className="mlg-hud">
      <div className="mlg-score">
        <strong>MLG {game.score.toLocaleString("ru-RU")}</strong>
        <span>КОМБО ×{game.combo || 1}</span>
        <button type="button" className="mlg-exit" onClick={onExit}>
          Завершить
        </button>
      </div>
      <svg
        aria-hidden="true"
        className="mlg-gun"
        key={shot?.id ?? "idle"}
        viewBox="0 0 160 160"
        shapeRendering="crispEdges"
      >
        {shot && (
          <path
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
