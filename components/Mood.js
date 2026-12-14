import { moods } from "../lib/model.mjs";
export function Face({ m }) {
  const i = moods.indexOf(m);
  const eyes = [
    "M12 19Q15 12 18 19M26 19Q29 12 32 19",
    "M12 16L17 18M32 16L27 18M14 21v1M30 21v1",
    "M11 18q3 4 7 0M26 18q3 4 7 0",
    "M11 15l7 4M33 15l-7 4M15 21v1M29 21v1",
    "M13 20v2M31 20v2M11 15l5 -2M33 15l-5 -2",
    "M13 17v3M31 17v3",
  ];
  const mouth = [
    "M16 24Q22 36 28 24Z",
    "M18 29q4 -5 8 0",
    "M19 25q3 4 6 0",
    "M17 30q5 -6 10 0",
    "M20 28h4",
    "M17 25Q22 36 27 25Z",
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 44 44" width="44">
      <circle cx="22" cy="22" r="21" fill={m.color} />
      <g stroke="#302439" strokeWidth="2.3" strokeLinecap="round" fill="none">
        <path d={eyes[i]} />
        <path d={mouth[i]} fill="#302439" />
      </g>
      {i === 1 ? (
        <path fill="white" d="M12 24q-6 9 0 9t0-9" />
      ) : (
        <g fill="#da4e60" opacity=".38">
          <ellipse cx="10" cy="25" rx="3.5" ry="2" />
          <ellipse cx="34" cy="25" rx="3.5" ry="2" />
        </g>
      )}
    </svg>
  );
}
export function Selector({ active, onSelect }) {
  return (
    <div className="selector">
      {moods.map((m) => (
        <button
          key={m.id}
          style={{ "--face": m.color, "--soft": m.bg }}
          aria-pressed={active === m.id}
          onClick={() => onSelect(m.id)}
        >
          <Face m={m} />
          {m.name}
        </button>
      ))}
    </div>
  );
}
export function HeroArt() {
  return (
    <svg className="heroArt" viewBox="0 0 520 250" aria-hidden="true">
      <g fill="#fff" opacity=".55">
        <ellipse cx="306" cy="212" rx="174" ry="16" />
        <ellipse
          cx="288"
          cy="123"
          rx="225"
          ry="56"
          fill="none"
          stroke="white"
          strokeWidth="2"
          transform="rotate(-15 288 123)"
        />
      </g>
      <g transform="translate(370 134) rotate(13)">
        <circle r="83" fill="#2c253e" />
        {[78, 72, 66, 60, 54, 49, 44, 39].map((r) => (
          <circle key={r} r={r} fill="none" stroke="#504962" />
        ))}
        <path d="M-26 -78L0 0 12 -82M26 78L0 0 -12 82" fill="#ffffff21" />
        <circle r="32" fill="#fe967c" />
        <circle r="23" fill="#ffe5b1" />
        <circle r="6" fill="#312939" />
      </g>
      <g className="bob">
        <g
          transform="translate(244 134) rotate(-10)"
          stroke="#30273e"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <path d="M-91 5C-94 -136 92 -136 91 5" fill="none" strokeWidth="20" />
          <path
            d="M-91 5C-94 -136 92 -136 91 5"
            fill="none"
            stroke="#8462e6"
            strokeWidth="11"
          />
          <path
            fill="#fff9e8"
            d="M-82 0Q-65 -83 0 -80Q67 -80 83 9C116 115 -117 110 -82 0Z"
          />
          <path
            d="M-44 -2q8 13 17 0M21 -2q8 13 17 0M-12 15q10 12 19 0"
            fill="none"
          />
          <g fill="#ffa898" stroke="none">
            <ellipse cx="-43" cy="14" rx="12" ry="7" />
            <ellipse cx="37" cy="14" rx="12" ry="7" />
          </g>
          {[-1, 1].map((x) => (
            <g key={x} transform={"scale(" + x + " 1)"}>
              <rect
                x="77"
                y="-21"
                width="29"
                height="61"
                rx="14"
                fill="#50378a"
              />
              <rect
                x="68"
                y="-26"
                width="25"
                height="72"
                rx="12"
                fill="#a790fa"
              />
            </g>
          ))}
        </g>
      </g>
      <g fill="#6342b8" fontSize="45" fontWeight="bold">
        <text x="56" y="130" transform="rotate(-18 56 130)">
          ♫
        </text>
        <text x="445" y="64" transform="rotate(14 445 64)">
          ♪
        </text>
      </g>
      {[
        [115, 49],
        [92, 193],
        [367, 27],
        [475, 163],
        [293, 214],
      ].map(([x, y], i) => (
        <path
          key={x}
          transform={
            "translate(" + x + " " + y + ") scale(" + (i % 2 ? 0.7 : 1) + ")"
          }
          d="M0 -17Q2 -2 14 0Q2 2 0 17Q-2 2 -14 0Q-2 -2 0 -17"
          fill={i % 2 ? "#7650df" : "white"}
        />
      ))}
    </svg>
  );
}
