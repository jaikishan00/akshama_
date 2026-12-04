const LAYERS = [
  [
    [70, 110],
    [70, 190],
    [70, 270],
    [70, 330],
  ],
  [
    [160, 80],
    [160, 160],
    [160, 240],
    [160, 320],
  ],
  [
    [250, 110],
    [250, 200],
    [250, 290],
  ],
  [
    [330, 160],
    [330, 240],
  ],
];

const CONNECTIONS = LAYERS.flatMap((layer, i) => {
  if (i >= LAYERS.length - 1) return [];
  return layer.flatMap((from) =>
    LAYERS[i + 1].map((to) => ({
      x1: from[0],
      y1: from[1],
      x2: to[0],
      y2: to[1],
    }))
  );
});

const NODES = LAYERS.flat();

export default function NeuralNetworkSvg() {
  return (
    <svg
      className="brain"
      viewBox="0 0 400 400"
      aria-label="Neural network illustration"
      role="img"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity=".45" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#glow)" />
      <circle
        cx="200"
        cy="200"
        r="150"
        fill="none"
        stroke="url(#g)"
        strokeWidth="1"
        strokeDasharray="4 8"
        className="spin"
      />
      <g id="net" stroke="url(#g)" strokeWidth="1.2" opacity=".55">
        {CONNECTIONS.map((line, idx) => (
          <line
            key={idx}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
          />
        ))}
      </g>
      <g id="nodes">
        {NODES.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="7"
            fill={idx % 2 ? '#3b82f6' : '#8b5cf6'}
          >
            <animate
              attributeName="opacity"
              values="1;.35;1"
              dur={`${2 + (idx % 4) * 0.6}s`}
              begin={`${idx * 0.2}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>
      <rect
        x="160"
        y="160"
        width="80"
        height="80"
        rx="22"
        fill="url(#g)"
        className="pulse"
      />
      <text
        x="200"
        y="212"
        textAnchor="middle"
        fontSize="34"
        fontWeight="700"
        fill="#fff"
        fontFamily="Space Grotesk, sans-serif"
      >
        AI
      </text>
    </svg>
  );
}
