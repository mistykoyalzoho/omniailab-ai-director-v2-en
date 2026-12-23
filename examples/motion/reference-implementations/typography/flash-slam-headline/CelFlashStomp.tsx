// ---
// name: omniailab-motion-demo-cel-flash-stomp
// description: Solid Background Flash Stomp (Flashy Large Text) - stomp-typography word-by-word beat stamping ×
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Solid Background Flash Stomp (Flashy Large Text) - stomp-typography word-by-word beat stamping ×
// background-cel-flash: A composite variation of solid background flashing. Three large words hard-cut beat-by-beat to fill the screen.
// Each word slams down tilted like a stamp (scale 1.18 → 0.98 → 1 bounce landing + alternating ±2.5° rotation).
// Starting from the settled frame of each word, the background layer flash-cuts between G.bg and deepened gray every 2f.
// The text layer remains completely motionless on top independently; flashing only the background is the core mechanic of this composition (giving it an anime finishing-move title-card feel).
// The third word features a doubled flash duration and increased contrast.
// Keyframes: 0 "SHIP" hard cut in (rot +2.5°) → 0–6 bounce landing → 6–11 background flash (#cfcfca, 2f alternating × 6f)
// → 30 "FASTER" hard cut (rot -2.5°) → 30–36 bounce landing → 36–41 background flash
// → 60 "TODAY" hard cut (rot 0°) → 60–66 bounce landing → 66–73 double background flash (8f, #c4c4c0)
// + 66–80 bottom label bar fade in → 80–144 static hold (≥45f, no per-frame noise layer).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

type Word = {
  text: string;
  start: number; // Hard cut-in frame
  end: number; // Displayed until just before this frame (next word hard cut)
  rot: number; // Stamp tilt angle
  flashLen: number; // Total background flash frames after landing
  flashDark: string; // Deepened gray for flash-cut
};

const LAND = 6; // Entrance bounce landing duration: lands at start+6, flashes starting on the same frame
const WORDS: Word[] = [
  { text: 'SHIP', start: 0, end: 30, rot: 2.5, flashLen: 6, flashDark: '#cfcfca' },
  { text: 'FASTER', start: 30, end: 60, rot: -2.5, flashLen: 6, flashDark: '#cfcfca' },
  { text: 'TODAY', start: 60, end: 9999, rot: 0, flashLen: 8, flashDark: '#c4c4c0' },
];

export const CelFlashStomp: React.FC = () => {
  const frame = useCurrentFrame();
  const word = WORDS.find((w) => frame >= w.start && frame < w.end)!;
  const t = frame - word.start;

  // Bounce landing: scale 1.18 → 0.98 (2% overshoot) → 1, completed within 6f, poly(5) ease-out
  const scale =
    t < 4
      ? interpolate(t, [0, 4], [1.18, 0.98], {
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.poly(5)),
        })
      : interpolate(t, [4, LAND], [0.98, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.quad),
        });

  // Background flash: starts at settled frame (start+LAND), alternating between deepened gray and G.bg every 2f, lasting flashLen frames total
  const ft = t - LAND;
  const flashing = ft >= 0 && ft < word.flashLen;
  const bg = flashing && Math.floor(ft / 2) % 2 === 0 ? word.flashDark : G.bg;

  // Bottom label bar fades in on the exact same frame the third word lands (66–80)
  const labelOp = interpolate(frame, [66, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <div style={{ width: 1920, height: 1080, background: bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="CEL FLASH STOMP" size={54} />
      </div>
      {/* Text layer independent above the background: remains completely still during background flash-cuts */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: 210,
            color: G.ink,
            letterSpacing: -4,
            transform: `scale(${scale}) rotate(${word.rot}deg)`,
          }}
        >
          {word.text}
        </div>
      </div>
      {/* Bottom label bar: Fades in on the exact frame the third word settles */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 96,
          background: G.ink,
          opacity: labelOp,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          padding: '0 120px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: 40, height: 40, borderRadius: 10, background: G.sideBar }} />
        <div style={{ height: 16, width: 320, background: G.mid, borderRadius: 8 }} />
        <div style={{ marginLeft: 'auto', height: 16, width: 180, background: G.sideBar, borderRadius: 8 }} />
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
