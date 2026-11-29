import type { SkillChartVariant } from "@/lib/skill-presenters";

export function ScientificPlotSvg({
  variant,
  compact = false,
}: {
  variant: SkillChartVariant;
  compact?: boolean;
}) {
  const svgClass = `${
    compact ? "h-[56px]" : "h-[78px]"
  } w-full text-[var(--color-text-primary)]`;

  if (variant === "event-study") {
    const prePoints = [
      { x: 32, y: 52, top: 45, bot: 59, label: "-3" },
      { x: 62, y: 55, top: 48, bot: 62, label: "-2" },
      { x: 92, y: 53, top: 53, bot: 53, label: "-1" },
    ];
    const postPoints = [
      { x: 132, y: 40, top: 32, bot: 48, label: "0" },
      { x: 164, y: 29, top: 21, bot: 37, label: "+1" },
      { x: 196, y: 22, top: 14, bot: 30, label: "+2" },
      { x: 228, y: 17, top: 9, bot: 25, label: "+3" },
    ];
    const ciPolygon = [
      ...postPoints.map((p) => `${p.x},${p.top}`),
      ...[...postPoints].reverse().map((p) => `${p.x},${p.bot}`),
    ].join(" ");

    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="18"
          y1="53"
          x2="246"
          y2="53"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="112"
          y1="6"
          x2="112"
          y2="66"
          stroke="#1f3a5f"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />
        <polygon points={ciPolygon} fill="#1f3a5f" fillOpacity="0.12" />
        {prePoints.map((p) => (
          <g key={p.label}>
            <line
              x1={p.x}
              y1={p.top}
              x2={p.x}
              y2={p.bot}
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="2.7"
              fill="var(--skill-sheet-bg)"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <text
              x={p.x}
              y="76"
              textAnchor="middle"
              fontSize="8"
              fill="currentColor"
              fillOpacity="0.45"
              className="font-mono"
            >
              {p.label}
            </text>
          </g>
        ))}
        <polyline
          fill="none"
          stroke="#1f3a5f"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          points={postPoints.map((p) => `${p.x},${p.y}`).join(" ")}
        />
        {postPoints.map((p) => (
          <g key={p.label}>
            <line
              x1={p.x}
              y1={p.top}
              x2={p.x}
              y2={p.bot}
              stroke="#1f3a5f"
              strokeOpacity="0.75"
              strokeWidth="1.3"
            />
            <circle cx={p.x} cy={p.y} r="3.1" fill="#1f3a5f" />
            <text
              x={p.x}
              y="76"
              textAnchor="middle"
              fontSize="8"
              fill="currentColor"
              fillOpacity="0.55"
              className="font-mono"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (variant === "rdd") {
    const leftBins = [
      { x: 24, y: 63 },
      { x: 44, y: 60 },
      { x: 64, y: 58 },
      { x: 84, y: 54 },
      { x: 104, y: 52 },
      { x: 121, y: 49 },
    ];
    const rightBins = [
      { x: 139, y: 28 },
      { x: 158, y: 25 },
      { x: 178, y: 23 },
      { x: 198, y: 19 },
      { x: 218, y: 18 },
      { x: 238, y: 15 },
    ];

    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="18"
          y1="68"
          x2="246"
          y2="68"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <path
          d="M 22 59 Q 76 52, 128 43 L 128 53 Q 76 62, 22 68 Z"
          fill="currentColor"
          fillOpacity="0.07"
        />
        <path
          d="M 132 23 Q 184 16, 242 10 L 242 20 Q 184 26, 132 34 Z"
          fill="#1f3a5f"
          fillOpacity="0.13"
        />
        <line
          x1="130"
          y1="6"
          x2="130"
          y2="68"
          stroke="#a86a12"
          strokeOpacity="0.75"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <path
          d="M 22 64 Q 76 57, 128 48"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
        <path
          d="M 132 29 Q 184 21, 242 15"
          fill="none"
          stroke="#1f3a5f"
          strokeWidth="2"
        />
        <line
          x1="130"
          y1="30"
          x2="130"
          y2="47"
          stroke="#a86a12"
          strokeWidth="2.2"
        />
        {leftBins.map((b, idx) => (
          <circle
            key={idx}
            cx={b.x}
            cy={b.y}
            r="2.4"
            fill="var(--skill-sheet-bg)"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        ))}
        {rightBins.map((b, idx) => (
          <circle key={idx} cx={b.x} cy={b.y} r="2.6" fill="#1f3a5f" />
        ))}
        <text
          x="130"
          y="77"
          textAnchor="middle"
          fontSize="8"
          fill="#1f3a5f"
          className="font-mono font-medium"
        >
          Cutoff c = 0
        </text>
      </svg>
    );
  }

  if (variant === "spec-curve") {
    const specs = [
      { y: 36, ci: 9, sig: false, dots: [1, 0, 0] },
      { y: 31, ci: 8, sig: true, dots: [1, 0, 1] },
      { y: 29, ci: 7, sig: true, dots: [0, 1, 0] },
      { y: 28, ci: 7, sig: true, dots: [1, 1, 0] },
      { y: 26, ci: 6, sig: true, dots: [1, 0, 1] },
      { y: 25, ci: 6, sig: true, dots: [0, 1, 1] },
      { y: 23, ci: 6, sig: true, dots: [1, 1, 1] },
      { y: 22, ci: 6, sig: true, dots: [1, 1, 0] },
      { y: 20, ci: 5, sig: true, dots: [1, 0, 1] },
      { y: 19, ci: 6, sig: true, dots: [0, 1, 1] },
      { y: 17, ci: 6, sig: true, dots: [1, 1, 1] },
      { y: 15, ci: 6, sig: true, dots: [1, 1, 1] },
    ];

    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="36"
          y1="43"
          x2="246"
          y2="43"
          stroke="#a86a12"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <text
          x="10"
          y="25"
          fontSize="7.5"
          fill="currentColor"
          fillOpacity="0.5"
          className="font-mono"
        >
          β̂
        </text>
        {["FE", "Ctrl", "Win"].map((lbl, rIdx) => (
          <text
            key={lbl}
            x="10"
            y={56 + rIdx * 9}
            fontSize="7"
            fill="currentColor"
            fillOpacity="0.48"
            className="font-mono"
          >
            {lbl}
          </text>
        ))}
        {specs.map((s, idx) => {
          const cx = 46 + idx * 17.5;
          const color = s.sig ? "#1f3a5f" : "#a86a12";
          return (
            <g key={idx}>
              <line
                x1={cx}
                y1={s.y - s.ci}
                x2={cx}
                y2={s.y + s.ci}
                stroke={color}
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              <circle cx={cx} cy={s.y} r="2.3" fill={color} />
              {s.dots.map((on, dIdx) => (
                <circle
                  key={dIdx}
                  cx={cx}
                  cy={53.5 + dIdx * 9}
                  r="1.9"
                  fill={on ? "currentColor" : "none"}
                  fillOpacity={on ? "0.68" : "0"}
                  stroke="currentColor"
                  strokeOpacity="0.25"
                  strokeWidth="0.9"
                />
              ))}
            </g>
          );
        })}
      </svg>
    );
  }

  if (variant === "power-curves") {
    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="20"
          y1="66"
          x2="244"
          y2="66"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <path
          d="M 24 64 C 68 62, 102 46, 138 22 C 166 10, 204 8, 240 7 L 240 66 L 24 66 Z"
          fill="#1f3a5f"
          fillOpacity="0.09"
        />
        <path
          d="M 24 64 C 82 63, 128 52, 178 28 C 204 17, 224 13, 240 11"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.34"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <path
          d="M 24 64 C 68 62, 102 46, 138 22 C 166 10, 204 8, 240 7"
          fill="none"
          stroke="#1f3a5f"
          strokeWidth="2"
        />
        <line
          x1="20"
          y1="22"
          x2="244"
          y2="22"
          stroke="#a86a12"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="138"
          y1="22"
          x2="138"
          y2="66"
          stroke="#a86a12"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <circle cx="138" cy="22" r="5.5" fill="#1f3a5f" fillOpacity="0.16" />
        <circle cx="138" cy="22" r="3.2" fill="#1f3a5f" />
        <text x="24" y="18" fontSize="8" fill="#a86a12" className="font-mono">
          0.80
        </text>
        <text
          x="198"
          y="36"
          fontSize="7.5"
          fill="currentColor"
          fillOpacity="0.45"
          className="font-mono"
        >
          N=800
        </text>
        <text
          x="138"
          y="76"
          textAnchor="middle"
          fontSize="8"
          fill="currentColor"
          fillOpacity="0.58"
          className="font-mono"
        >
          δ = 0.14σ
        </text>
      </svg>
    );
  }

  if (variant === "matplot-grid") {
    const heatColors = [
      ["#1f3a5f", "#4a6b94", "#d8e0eb", "#f3efe6"],
      ["#4a6b94", "#1f3a5f", "#d7a968", "#d8e0eb"],
      ["#d8e0eb", "#d7a968", "#a86a12", "#d7a968"],
      ["#f3efe6", "#d8e0eb", "#d7a968", "#1f3a5f"],
    ];
    const bars = [
      { x: 28, h: 30, fill: "#8c877d", lbl: "Base" },
      { x: 58, h: 42, fill: "#2f7a5b", lbl: "Abl." },
      { x: 88, h: 53, fill: "#1f3a5f", lbl: "Ours" },
    ];

    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="18"
          y1="64"
          x2="122"
          y2="64"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <line
          x1="18"
          y1="10"
          x2="18"
          y2="64"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {bars.map((b) => (
          <g key={b.lbl}>
            <rect
              x={b.x}
              y={64 - b.h}
              width="18"
              height={b.h}
              rx="2.5"
              fill={b.fill}
              fillOpacity="0.88"
            />
            <line
              x1={b.x + 9}
              y1={64 - b.h - 4}
              x2={b.x + 9}
              y2={64 - b.h + 4}
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <line
              x1={b.x + 5}
              y1={64 - b.h - 4}
              x2={b.x + 13}
              y2={64 - b.h - 4}
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <text
              x={b.x + 9}
              y="75"
              textAnchor="middle"
              fontSize="7.5"
              fill="currentColor"
              fillOpacity="0.55"
              className="font-mono"
            >
              {b.lbl}
            </text>
          </g>
        ))}
        {heatColors.map((row, rIdx) =>
          row.map((col, cIdx) => (
            <rect
              key={`${rIdx}-${cIdx}`}
              x={148 + cIdx * 19}
              y={8 + rIdx * 14}
              width="17"
              height="12"
              rx="2"
              fill={col}
            />
          )),
        )}
        <rect
          x="230"
          y="8"
          width="5"
          height="54"
          rx="2"
          fill="#1f3a5f"
          fillOpacity="0.45"
        />
        <text
          x="185"
          y="75"
          textAnchor="middle"
          fontSize="7.5"
          fill="currentColor"
          fillOpacity="0.55"
          className="font-mono"
        >
          Layer × Head
        </text>
      </svg>
    );
  }

  if (variant === "epoch-sync") {
    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="20"
          y1="66"
          x2="244"
          y2="66"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <polyline
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          points="24,58 46,50 68,45 90,41 112,37 136,34 162,31 190,29 218,28 240,27"
        />
        <polyline
          fill="none"
          stroke="#1f3a5f"
          strokeWidth="2.1"
          points="24,60 46,48 68,39 90,32 112,26 136,21"
        />
        <line
          x1="136"
          y1="8"
          x2="136"
          y2="66"
          stroke="#a86a12"
          strokeWidth="1.3"
          strokeDasharray="3 2"
        />
        <circle
          cx="136"
          cy="34"
          r="2.8"
          fill="var(--skill-sheet-bg)"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeWidth="1.3"
        />
        <circle cx="136" cy="21" r="3.4" fill="#1f3a5f" />
        <text
          x="142"
          y="16"
          fontSize="8"
          fill="#1f3a5f"
          className="font-mono font-medium"
        >
          ep = 11 sync
        </text>
        <text
          x="196"
          y="23"
          fontSize="7.5"
          fill="currentColor"
          fillOpacity="0.42"
          className="font-mono"
        >
          Base (ep 20)
        </text>
      </svg>
    );
  }

  if (variant === "symbolic-fit") {
    const samples = [
      { x: 26, y: 18 },
      { x: 44, y: 31 },
      { x: 62, y: 50 },
      { x: 80, y: 60 },
      { x: 98, y: 53 },
      { x: 116, y: 36 },
      { x: 134, y: 24 },
      { x: 152, y: 29 },
      { x: 170, y: 44 },
      { x: 188, y: 50 },
      { x: 206, y: 43 },
      { x: 226, y: 34 },
    ];

    return (
      <svg
        viewBox="0 0 260 80"
        className={svgClass}
        aria-hidden="true"
      >
        <line
          x1="20"
          y1="39"
          x2="244"
          y2="39"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <path
          d="M 24 17 C 46 28, 62 63, 82 60 C 104 57, 118 21, 138 24 C 158 27, 172 53, 192 50 C 210 47, 222 33, 240 35"
          fill="none"
          stroke="#1f3a5f"
          strokeWidth="2"
        />
        {samples.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="2.5"
            fill="var(--skill-sheet-bg)"
            stroke="#a86a12"
            strokeWidth="1.3"
          />
        ))}
        <text
          x="24"
          y="75"
          fontSize="7.5"
          fill="currentColor"
          fillOpacity="0.5"
          className="font-mono"
        >
          ○ Observed data   ─ Symbolic ODE fit
        </text>
      </svg>
    );
  }

  // dist-leakage
  const heights = [52, 43, 35, 27, 21, 16, 12, 9, 7, 5];
  return (
    <svg
      viewBox="0 0 260 80"
      className={svgClass}
      aria-hidden="true"
    >
      <line
        x1="18"
        y1="64"
        x2="164"
        y2="64"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {heights.map((h, idx) => (
        <rect
          key={idx}
          x={22 + idx * 13.5}
          y={64 - h}
          width="10"
          height={h}
          rx="1.8"
          fill={idx < 6 ? "#1f3a5f" : "#a86a12"}
          fillOpacity={idx < 6 ? "0.82" : "0.72"}
        />
      ))}
      <rect
        x="176"
        y="16"
        width="68"
        height="48"
        rx="6"
        fill="currentColor"
        fillOpacity="0.04"
        stroke="currentColor"
        strokeOpacity="0.14"
      />
      <text
        x="210"
        y="33"
        textAnchor="middle"
        fontSize="8"
        fill="#2f7a5b"
        className="font-mono font-semibold"
      >
        0 Leakage
      </text>
      <text
        x="210"
        y="46"
        textAnchor="middle"
        fontSize="7.5"
        fill="currentColor"
        fillOpacity="0.55"
        className="font-mono"
      >
        80 / 10 / 10
      </text>
      <text
        x="210"
        y="57"
        textAnchor="middle"
        fontSize="7"
        fill="currentColor"
        fillOpacity="0.42"
        className="font-mono"
      >
        SHA-dedup ✓
      </text>
      <text
        x="90"
        y="75"
        textAnchor="middle"
        fontSize="7.5"
        fill="currentColor"
        fillOpacity="0.48"
        className="font-mono"
      >
        Head → Tail Classes
      </text>
    </svg>
  );
}
