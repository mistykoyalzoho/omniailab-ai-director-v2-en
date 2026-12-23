// ---
// name: omniailab-motion-demo-stroke-segment-build
// description: Broken Stroke Assembly — Broken Stroke Assembly (Alien style)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
// operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Broken Stroke Assembly — Broken Stroke Assembly (Alien style)
// "SHIP" is split into 16 disconnected thick line segments, lit up sequentially in random order.
// The first 70% (11 segments) remain illegible; readability is suddenly achieved the moment the final 3 segments land;
// The final segment landing frame features a slight scale pulse of the entire word (1 → 1.06 → 1).
// Entrance for each segment: opacity 0 → 1 + 12px slide-in along the stroke direction (out easing), 6f.
// f0–14 static empty field; final segment lands at f104, pulses to f112, absolute static >= 38f (150f total duration).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

// "SHIP" manual stroke segments. Coordinate system: 200 width per character, 320 height, 60 character spacing.
// Segment = {x1,y1,x2,y2}, stroke width 44, square linecap (stronger feeling of discontinuity).
type Seg = { x1: number; y1: number; x2: number; y2: number };

const K = 200; // Character width
const H = 320; // Character height
const ADV = K + 60;

// S: 4 segments (top horizontal, upper-left vertical, middle horizontal, lower-right vertical + bottom horizontal -> can be split into 5, using 4)
// H: 3 segments (left vertical, right vertical, middle horizontal)
// I: 3 segments (top horizontal, center vertical, bottom horizontal)
// P: 4 segments (left vertical, top horizontal, short right vertical, middle horizontal) — 14 segments total; S split into 2 more segments making 16
const SEGS: Seg[] = [
  // S (x offset 0) — 6 segments
  { x1: 30, y1: 22, x2: 185, y2: 22 },     // 0 Top horizontal
  { x1: 22, y1: 44, x2: 22, y2: 130 },     // 1 Upper-left vertical
  { x1: 30, y1: 152, x2: 175, y2: 152 },   // 2 Middle horizontal
  { x1: 178, y1: 174, x2: 178, y2: 276 },  // 3 Lower-right vertical
  { x1: 15, y1: 298, x2: 170, y2: 298 },   // 4 Bottom horizontal
  { x1: 22, y1: 240, x2: 22, y2: 276 },    // 5 Lower-left short vertical (S tail hook)
  // H (x offset ADV) — 3 segments
  { x1: ADV + 22, y1: 22, x2: ADV + 22, y2: 298 },   // 6 Left vertical
  { x1: ADV + 178, y1: 22, x2: ADV + 178, y2: 298 }, // 7 Right vertical
  { x1: ADV + 44, y1: 160, x2: ADV + 156, y2: 160 }, // 8 Middle horizontal
  // I (x offset ADV*2) — 3 segments
  { x1: ADV * 2 + 40, y1: 22, x2: ADV * 2 + 160, y2: 22 },   // 9 Top horizontal
  { x1: ADV * 2 + 100, y1: 44, x2: ADV * 2 + 100, y2: 276 }, // 10 Center vertical
  { x1: ADV * 2 + 40, y1: 298, x2: ADV * 2 + 160, y2: 298 }, // 11 Bottom horizontal
  // P (x offset ADV*3) — 4 segments
  { x1: ADV * 3 + 22, y1: 22, x2: ADV * 3 + 22, y2: 298 },   // 12 Left vertical
  { x1: ADV * 3 + 44, y1: 22, x2: ADV * 3 + 165, y2: 22 },   // 13 Top horizontal
  { x1: ADV * 3 + 178, y1: 44, x2: ADV * 3 + 178, y2: 140 }, // 14 Short right vertical
  { x1: ADV * 3 + 44, y1: 162, x2: ADV * 3 + 165, y2: 162 }, // 15 Middle horizontal
];

// Random lighting sequence: deliberately scattered — the first 13 segments jump across characters randomly (illegible),
// while the final 3 segments (8 middle horizontal / 10 I vertical / 12 P left vertical) complete the readability upon landing.
const ORDER = [3, 9, 6, 15, 1, 11, 14, 4, 0, 7, 13, 2, 5, 8, 10, 12];

const FIRST = 14; // Start frame of the first segment
const STEP = 6; // Segment interval
const SEG_IN = 6; // Single segment entrance duration
const LAST_LAND = FIRST + 15 * STEP + SEG_IN; // = 110, final segment landing
const PULSE_END = LAST_LAND + 8;

const WORD_W = ADV * 3 + K; // 980
const OX = (1920 - WORD_W) / 2;
const OY = (1080 - H) / 2 + 20;

export const StrokeSegmentBuild: React.FC = () => {
  const frame = useCurrentFrame();

  // Final segment landing: full word pulse 1 → 1.06 → 1 (8f)
  const pulse = interpolate(
    frame,
    [LAST_LAND, LAST_LAND + 3, PULSE_END],
    [1, 1.06, 1],
    { easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <div style={{ width: 1920, height: 1080, background: G.ink, overflow: 'hidden', position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: 110,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 800,
          fontSize: 44,
          color: G.mid,
          letterSpacing: 2,
        }}
      >
        STROKE SEGMENT BUILD
      </div>
      <svg
        width={1920}
        height={1080}
        style={{ position: 'absolute', left: 0, top: 0, transform: `scale(${pulse})`, transformOrigin: '50% 55%' }}
      >
        {SEGS.map((seg, i) => {
          const rank = ORDER.indexOf(i);
          const start = FIRST + rank * STEP;
          if (frame < start) return null; // Do not render segments that haven't started yet
          const t = interpolate(frame, [start, start + SEG_IN], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          // Slide in 12px along stroke direction
          const dx = seg.x2 - seg.x1;
          const dy = seg.y2 - seg.y1;
          const len = Math.hypot(dx, dy) || 1;
          const slide = 12 * (1 - t);
          const ox = (-dx / len) * slide;
          const oy = (-dy / len) * slide;
          return (
            <line
              key={i}
              x1={OX + seg.x1 + ox}
              y1={OY + seg.y1 + oy}
              x2={OX + seg.x2 + ox}
              y2={OY + seg.y2 + oy}
              stroke={G.panel}
              strokeWidth={44}
              strokeLinecap="butt"
              opacity={t}
            />
          );
        })}
      </svg>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
