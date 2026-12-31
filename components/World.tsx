/** Original block-style art: the world, Sprout (player) and Nia (from 2070). */

function Tree({ x, h }: { x: number; h: number }) {
  return (
    <g className="tree">
      <rect x={x + 12} y={150 - h} width="12" height={h} fill="#8a5a32" />
      <rect x={x} y={150 - h - 24} width="36" height="28" fill="#2f9e55" />
      <rect x={x + 6} y={150 - h - 40} width="24" height="18" fill="#47c46e" />
      <rect x={x + 6} y={150 - h - 18} width="8" height="8" fill="#47c46e" />
    </g>
  );
}

export function Kid({ x, who }: { x: number; who: "sprout" | "nia" }) {
  const nia = who === "nia";
  return (
    <g transform={`translate(${x} 96)`}>
      {!nia && <rect x="-6" y="22" width="8" height="18" fill="#e4572e" />}
      <rect x="2" y="0" width="24" height="7" fill={nia ? "#7b5cd6" : "#2b1d16"} />
      <rect x="2" y="6" width="24" height="16" fill="#d99a6c" />
      <rect x="7" y="12" width="4" height="4" fill="#14110f" />
      <rect x="18" y="12" width="4" height="4" fill="#14110f" />
      <rect x="2" y="22" width="24" height="20" fill={nia ? "#9aa0a6" : "#f4b942"} />
      <rect x="4" y="42" width="8" height="12" fill="#2d3a55" />
      <rect x="16" y="42" width="8" height="12" fill="#2d3a55" />
      {!nia && (
        <>
          <rect x="30" y="30" width="10" height="8" fill="#a4532f" />
          <rect x="33" y="22" width="4" height="8" fill="#8a5a32" />
          <rect x="29" y="18" width="12" height="7" fill="#47c46e" />
        </>
      )}
    </g>
  );
}

export default function World({ green, kids = ["sprout"] }: { green: boolean; kids?: ("sprout" | "nia")[] }) {
  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full rounded-2xl border-4 border-black/40"
      role="img"
      aria-label={green ? "A green block world full of trees" : "A grey block world with only tree stumps"}
    >
      <rect width="320" height="180" fill={green ? "#8fd8ff" : "#6b6660"} />
      <rect x="264" y="20" width="28" height="28" fill={green ? "#ffd84d" : "#c2633f"} />
      {green ? (
        <>
          <Tree x={14} h={34} />
          <Tree x={66} h={52} />
          <Tree x={222} h={46} />
          <Tree x={274} h={30} />
        </>
      ) : (
        [24, 80, 232, 280].map((x) => <rect key={x} x={x} y="140" width="16" height="10" fill="#4a3b2f" />)
      )}
      {kids.map((k, i) => (
        <Kid key={k} who={k} x={kids.length === 1 ? 146 : 112 + i * 70} />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <rect x={i * 20} y="150" width="20" height="8" fill={green ? (i % 2 ? "#4caf50" : "#5cc45f") : i % 2 ? "#77706a" : "#827a72"} />
          <rect x={i * 20} y="158" width="20" height="22" fill={i % 2 ? "#6f4a2f" : "#7c5436"} />
        </g>
      ))}
    </svg>
  );
}
