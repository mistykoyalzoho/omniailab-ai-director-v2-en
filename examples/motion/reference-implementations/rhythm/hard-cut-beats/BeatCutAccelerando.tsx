// ---
// name: omniailab-motion-demo-beat-cut-accelerando
// description: Reference implementation——reference-implementations/rhythm/hard-cut-beats/BeatCutAccelerando.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

// beat-cut-accelerando: Six different compositions are cut in full screen at 16→12→8→6→4 frame decreasing intervals.
// Accelerate the approach, and finally everything suddenly freezes back to the main screen and 1→1.06 slow push to stop.
// Really hard cut: Whichever range the frame falls in will render whichever view without any transition.

// A view = FakeDashboard variant + zoom + focus point (the point on the screen to be pushed to the center of the screen)
type View = { variant: 'A' | 'B'; scale: number; cx: number; cy: number };

const VIEWS: View[] = [
  { variant: 'A', scale: 1, cx: 960, cy: 540 },    // v0 Panorama(Create)
  { variant: 'A', scale: 1.8, cx: 1070, cy: 576 }, // v1 card area
  { variant: 'A', scale: 2.6, cx: 600, cy: 340 },  // v2 Single card close-up
  { variant: 'B', scale: 1, cx: 960, cy: 540 },    // v3 List page panorama
  { variant: 'B', scale: 1.9, cx: 1070, cy: 500 }, // v4 List row area
  { variant: 'B', scale: 2.8, cx: 1070, cy: 290 }, // v5 Single line close-up
];

// The starting frame of each segment: establish 49f, then the interval is 16→12→8→6→4, and the last segment (return to the main screen) hold 35f
// 0–48 v0 | 49–64 v1 | 65–76 v2 | 77–84 v3 | 85–90 v4 | 91–94 v5 | 95–129 freeze
const CUTS = [0, 49, 65, 77, 85, 91, 95];
const FINAL = 95; // everything in the end: Suddenly freezes and returns to the main screen

const ViewShot: React.FC<{ view: View; extraScale?: number }> = ({ view, extraScale = 1 }) => {
  const s = view.scale * extraScale;
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        transformOrigin: `${view.cx}px ${view.cy}px`,
        transform: `translate(${960 - view.cx}px, ${540 - view.cy}px) scale(${s})`,
      }}
    >
      <FakeDashboard variant={view.variant} />
    </div>
  );
};

export const BeatCutAccelerando: React.FC = () => {
  const frame = useCurrentFrame();

  // Which interval it currently falls in (last segment = main screen v0)
  let seg = 0;
  for (let i = 0; i < CUTS.length; i++) {
    if (frame >= CUTS[i]) seg = i;
  }
  const isFinal = seg === CUTS.length - 1;
  const view = isFinal ? VIEWS[0] : VIEWS[seg];

  // Slow push at the end: scale 1 → 1.06, ease-out, push for 22f and then stop (stop at the end ≥15f)
  const push = isFinal
    ? interpolate(frame, [FINAL, FINAL + 20], [1, 1.06], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 1;

  // 1f brightness jump (about +5%) per hard cut to simulate shutter
  const isCutFrame = CUTS.some((c, i) => i > 0 && frame === c);
  const flash = isCutFrame ? 1.05 : 1;

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, filter: `brightness(${flash})` }}>
        <ViewShot view={view} extraScale={push} />
      </div>
      {/* Cut the frame and then layer a very thin layer of white glitter to ensure it is visible to the naked eye */}
      {isCutFrame && (
        <AbsoluteFill style={{ background: '#ffffff', opacity: 0.06 }} />
      )}
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

