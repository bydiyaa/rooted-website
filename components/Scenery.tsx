/** Animated pixel backgrounds, one per frame. Pure SVG + CSS, no image files. */
import { Kid } from "./World";

export type Mood = "dead" | "city" | "hope" | "saved" | "moves" | "proof" | "final";

export const THEME: Record<Mood, { sky: string; ink: string }> = {
  dead: { sky: "#cdbbee", ink: "#22153a" },
  city: { sky: "#a7aab0", ink: "#15171b" },
  hope: { sky: "#e8d5b5", ink: "#33220f" },
  saved: { sky: "#bfeaff", ink: "#0d2f1b" },
  moves: { sky: "#d5f2e3", ink: "#0d2f1b" },
  proof: { sky: "#8fd3ff", ink: "#0b2740" },
  final: { sky: "#2c7a4b", ink: "#ffffff" },
};

type R = [number, number, number, number, string];
const Rects = ({ list }: { list: R[] }) => (
  <>{list.map(([x, y, w, h, fill], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />)}</>
);

const GROUND = 270;

function House({ grey }: { grey?: boolean }) {
  return (
    <g>
      <Rects
        list={[
          [470, 190, 110, 80, grey ? "#b9b4ad" : "#f1d3a2"],
          [460, 178, 130, 14, grey ? "#6d5a58" : "#b4523c"],
          [472, 164, 106, 14, grey ? "#7a6664" : "#c8604a"],
          [488, 150, 74, 14, grey ? "#6d5a58" : "#b4523c"],
          [508, 228, 28, 42, "#6b432b"],
          [528, 248, 4, 4, "#ffd84d"],
          [480, 206, 20, 20, "#5b7fa8"],
          [548, 206, 20, 20, "#5b7fa8"],
          [489, 206, 2, 20, "#f4eee0"],
          [557, 206, 2, 20, "#f4eee0"],
        ]}
      />
    </g>
  );
}

function BareTree({ hope }: { hope?: boolean }) {
  const bark = "#5a4030";
  return (
    <g>
      <Rects
        list={[
          [656, 170, 18, 100, bark], [630, 186, 30, 8, bark], [624, 166, 8, 26, bark], [610, 160, 16, 8, bark],
          [672, 196, 34, 8, bark], [700, 172, 8, 28, bark], [708, 170, 14, 7, bark], [660, 130, 8, 42, bark],
          [646, 140, 16, 7, bark], [642, 126, 7, 18, bark], [668, 148, 22, 7, bark], [686, 134, 7, 18, bark],
        ]}
      />
      {[[606, 152], [720, 164], [640, 118], [690, 128]].map(([x, y]) => (
        <rect key={x} className="sway" x={x} y={y} width="9" height="9" fill="#b07a2a" />
      ))}
      {hope &&
        [[612, 168], [658, 122], [712, 180], [682, 148], [638, 178]].map(([x, y]) => (
          <rect key={x} className="pulse" x={x} y={y} width="11" height="11" fill="#5ccf4f" />
        ))}
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
      <g className="grow">
        <Rects
          list={[
            [-9, -90, 18, 90, "#7a4e2c"],
            [-42, -128, 84, 46, "#2f9e55"],
            [-30, -154, 60, 30, "#38b562"],
            [-16, -172, 32, 20, "#47c46e"],
            [-30, -118, 14, 14, "#47c46e"],
            [12, -142, 12, 12, "#6ad98a"],
            [18, -102, 16, 12, "#268a48"],
          ]}
        />
      </g>
    </g>
  );
}

function Plant({ x, pink }: { x: number; pink?: boolean }) {
  return (
    <g transform={`translate(${x} ${GROUND})`}>
      <g className="sway">
        <Rects list={[[-3, -22, 6, 22, "#2f7d42"], [-14, -20, 12, 8, "#47c46e"], [2, -14, 12, 8, "#47c46e"], [-7, -32, 14, 12, pink ? "#ff7bb0" : "#38b562"]]} />
        {pink && <rect x="-3" y="-28" width="6" height="4" fill="#ffe27a" />}
      </g>
    </g>
  );
}

function Buildings() {
  const towers = [
    [0, 90], [86, 150], [172, 110], [258, 190], [344, 130], [404, 215], [586, 230], [652, 175], [724, 245],
    [800, 140], [886, 200], [972, 120], [1058, 170], [1140, 100],
  ];
  return (
    <g>
      {towers.map(([x, h], i) => (
        <g key={x}>
          <rect x={x} y={GROUND - h} width="62" height={h} fill={i % 2 ? "#4d5159" : "#666b74"} />
          {Array.from({ length: Math.floor((h - 20) / 24) }, (_, r) =>
            [10, 36].map((dx) => (
              <rect key={`${r}-${dx}`} x={x + dx} y={GROUND - h + 12 + r * 24} width="14" height="12" fill={(r + i + dx) % 3 ? "#c9ccd1" : "#f1dc8c"} />
            )),
          )}
        </g>
      ))}
    </g>
  );
}

function Ground({ mood }: { mood: Mood }) {
  const dry = mood === "dead" || mood === "hope";
  const top = mood === "city" ? "#8a8d92" : dry ? "#c19a63" : "#4fbf5a";
  const cracks = [40, 180, 330, 445, 600, 705, 850, 990, 1130];
  return (
    <g>
      <rect x="0" y={GROUND} width="1200" height="16" fill={top} />
      {cracks.map((x) => <rect key={x} x={x} y={GROUND + 4} width={dry ? 22 : 10} height="4" fill={dry ? "#8c6a40" : "rgb(0 0 0 / 0.15)"} />)}
      {/* cement road */}
      <rect x="0" y={GROUND + 16} width="1200" height="34" fill="#8d8f93" />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={i * 62 + 12} y={GROUND + 31} width="30" height="4" fill="#e4e4e4" />)}
    </g>
  );
}

/** Dry leaves and litter lying on the ground. */
function Litter() {
  return (
    <g>
      {[612, 628, 642, 652, 676, 690, 704, 722, 596, 668].map((x, i) => (
        <rect key={x} x={x} y={GROUND - 4 + (i % 3) * 3} width="9" height="5" fill={i % 2 ? "#a8651f" : "#c98a2e"} />
      ))}
      <Rects list={[[452, 292, 14, 10, "#f2f2f2"], [592, 300, 10, 14, "#d9483b"], [720, 294, 18, 8, "#3b74c9"], [540, 306, 12, 8, "#e8e0c8"], [760, 268, 14, 14, "#3d3d42"]]} />
    </g>
  );
}

type Kind = "dry" | "green" | "pink" | "trash" | "wind";

function Particles({ kind, count }: { kind: Kind; count: number }) {
  const blow = kind === "trash" || kind === "wind" || kind === "dry";
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const spot = (i * 37 + 11) % 100;
        const dur = (blow ? 5 : 8) + (i % 5) * 0.9;
        const style: React.CSSProperties = {
          animationDuration: `${dur}s`,
          animationDelay: `-${(i * 1.7) % dur}s`,
          ...(blow ? { top: `${kind === "wind" ? 20 + spot * 0.7 : 58 + (spot % 38)}%` } : { left: `${spot}%` }),
        };
        return <span key={i} className={`bit ${blow ? "blow" : "fall"} bit-${kind}`} style={style} />;
      })}
    </>
  );
}

export default function Scenery({ mood, motion }: { mood: Mood; motion: boolean }) {
  const green = mood === "saved" || mood === "moves" || mood === "final";
  return (
    <div aria-hidden="true" data-motion={motion ? "on" : "off"} className="pointer-events-none fixed inset-0 overflow-hidden" style={{ background: THEME[mood].sky }}>
      <svg
        key={mood}
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 h-[clamp(230px,40vh,420px)] w-full"
        shapeRendering="crispEdges"
      >
        {mood === "city" && <Buildings />}
        {green && [40, 170, 300, 410, 790, 900, 1030, 1150].map((x, i) => <Tree key={x} x={x} s={0.7 + (i % 3) * 0.2} />)}
        {green && <Tree x={742} s={0.8} />}
        {mood === "proof" && [130, 1060].map((x) => <Tree key={x} x={x} s={0.7} />)}
        <Ground mood={mood} />
        <House grey={mood === "city" || mood === "dead"} />
        {mood === "dead" && <BareTree />}
        {mood === "hope" && <BareTree hope />}
        {(green || mood === "proof") && <Tree x={665} s={1.1} />}
        {(mood === "proof" || green) &&
          [30, 110, 230, 360, 440, 605, 725, 840, 960, 1090, 1170].map((x, i) => <Plant key={x} x={x} pink={i % 2 === 0} />)}
        {(mood === "dead" || mood === "hope") && <g transform="translate(590 120)"><Kid who="sprout" x={0} /></g>}
        {mood === "dead" && <Litter />}
        {(mood === "city" || mood === "final") && (
          <g transform="translate(0 120)">
            <Kid who="sprout" x={595} />
            <Kid who="nia" x={mood === "city" ? 640 : 705} />
          </g>
        )}
      </svg>
      {mood === "dead" && <><Particles kind="wind" count={8} /><Particles kind="dry" count={14} /><Particles kind="trash" count={7} /></>}
      {mood === "saved" && <Particles kind="green" count={18} />}
      {(mood === "moves" || mood === "proof" || mood === "final") && <><Particles kind="green" count={11} /><Particles kind="pink" count={13} /></>}
    </div>
  );
}
