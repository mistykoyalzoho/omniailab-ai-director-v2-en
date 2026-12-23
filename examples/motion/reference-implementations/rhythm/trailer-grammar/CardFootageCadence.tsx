// ---
// name: omniailab-motion-demo-card-footage-cadence
// description: card-footage-cadence|Intercutting Title Cards Cadence
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// card-footage-cadence|Intercutting Title Cards Cadence
// UI shot & Black-background title card like call-and-response beats: 0-14f UI A slow zoom-in -> hard cut 8f title card SHIP ->
// hard cut 12f UI B 1.6x crop slow pan -> 8f title card FASTER -> 10f UI A 2x crop ->
// 10f title card TODAY (underline) -> 62f hard cut outro full shot freeze.
// All UI segments feature subtle motion (zoom/pan), title cards are static except for settling micro-scale (1.05->1, out-cubic),
// Motion vs. Static contrast is the core technique. All cuts have zero transitions (conditional mounting, no crossfade).
// Outro 62-105f gentle zoom-in completion, 105-150f true static 45f >= 40f. Deterministic frames, zero randomness.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard } from '../../_fixtures/Fixtures';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Black background white text title card: settling micro-scale 1.05->1 (out-cubic, completed in first 5f of segment), everything else static
const TitleCard: React.FC<{ text: string; local: number; underline?: boolean }> = ({
  text,
  local,
  underline = false,
}) => {
  const scale = interpolate(local, [0, 5], [1.05, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill
      style={{ background: '#0d0d0d', alignItems: 'center', justifyContent: 'center' }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 26,
        }}
      >
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: 170,
            color: '#ffffff',
            letterSpacing: 2,
            lineHeight: 1,
          }}
        >
          {text}
        </div>
        {underline && (
          <div style={{ width: 560, height: 14, background: '#ffffff', borderRadius: 7 }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

// UI Shot: wrapped in transform for slow zoom/pan, hard cuts ensured by outer conditional mounting
const UiShot: React.FC<{
  variant: 'A' | 'B';
  transform: string;
  origin?: string;
}> = ({ variant, transform, origin = '50% 50%' }) => (
  <AbsoluteFill style={{ overflow: 'hidden', background: '#ececea' }}>
    <div style={{ width: 1920, height: 1080, transform, transformOrigin: origin }}>
      <FakeDashboard variant={variant} />
    </div>
  </AbsoluteFill>
);

export const CardFootageCadence: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Segments: Cut points 14 / 22 / 34 / 42 / 52 / 62, total duration 150 ----

  // Segment 1 0-14f: UI A full shot slow zoom-in 1.0->1.08
  if (frame < 14) {
    const s = interpolate(frame, [0, 14], [1, 1.08], CLAMP);
    return <UiShot variant="A" transform={`scale(${s})`} />;
  }

  // Segment 2 14-22f: Title card SHIP
  if (frame < 22) {
    return <TitleCard text="SHIP" local={frame - 14} />;
  }

  // Segment 3 22-34f: UI B 1.6x crop + horizontal slow pan (120px content shift, ~192px on screen).
  // Origin biased left to bring list row icons into frame, reading clearly as UI (post-QA adjustment: 50%->35%)
  if (frame < 34) {
    const tx = interpolate(frame - 22, [0, 12], [60, -60], CLAMP);
    return (
      <UiShot variant="B" transform={`scale(1.6) translateX(${tx}px)`} origin="35% 50%" />
    );
  }

  // Segment 4 34-42f: Title card FASTER
  if (frame < 42) {
    return <TitleCard text="FASTER" local={frame - 34} />;
  }

  // Segment 5 42-52f: UI A another 2x crop (top-left card area) + continued slow zoom-in 2.0->2.14
  if (frame < 52) {
    const s = interpolate(frame - 42, [0, 10], [2, 2.14], CLAMP);
    return <UiShot variant="A" transform={`scale(${s})`} origin="32% 30%" />;
  }

  // Segment 6 52-62f: Title card TODAY + underline
  if (frame < 62) {
    return <TitleCard text="TODAY" local={frame - 52} underline />;
  }

  // Segment 7 62-150f: Outro full shot UI freeze. 62-105f ultra-slow zoom-in completion (out-cubic),
  // After 105f transform value holds constant at 1.02, 105-150f true static for 45f.
  const s = interpolate(frame, [62, 105], [1, 1.02], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  return <UiShot variant="B" transform={`scale(${s})`} />;
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
