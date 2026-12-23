// ---
// name: omniailab-motion-demo-shared-element-morph
// description: Reference implementation — reference-implementations/transition/fly-through-transition/SharedElementMorph.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, Card, G } from '../../_fixtures/Fixtures';

// Shared-element-morph [Transition]: Full-screen close-up panel shrinks, translates, and grows rounded corners,
// flying seamlessly into its designated card slot within the dashboard grid, settling with a 3% overshoot.
// The audience perceives the exact same object being returned to its original position by the camera (FLIP shared element transition).
//
// Target slot = Second row, middle column in FakeDashboard A (seed 5), precisely calculated based on fixtures layout:
//   Sidebar 220 + Grid padding 36 → Column width (1920-220-72-56)/3 = 524
//   Header 72 + padding 36        → Row height (1008-72-28)/2   = 454
//   Middle column x = 220+36+524+28 = 808; Second row y = 72+36+454+28 = 590
const SLOT = { x: 808, y: 590, w: 524, h: 454, r: 14, seed: 5 };
const FULL = { x: 0, y: 0, w: 1920, h: 1080, r: 0 };

// Beats: 0-35 Full-screen close-up hold | 35-60 Morph 25f (bezier 0.4,0,0.2,1 -> 1.03)
//        60-70 Overshoot and spring back to settle | 70-130 Static conclusion
const MORPH_START = 35;
const MORPH_END = 60;
const SETTLE_END = 70;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const SharedElementMorph: React.FC = () => {
  const frame = useCurrentFrame();

  // Position/size/radius share the same progress curve: 25f push to 1.03, then 10f spring back to 1
  const drive = interpolate(frame, [MORPH_START, MORPH_END], [0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const settle = interpolate(frame, [MORPH_END, SETTLE_END], [1.03, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const p = frame <= MORPH_END ? drive : settle;

  const x = lerp(FULL.x, SLOT.x, p);
  const y = lerp(FULL.y, SLOT.y, p);
  const w = lerp(FULL.w, SLOT.w, p);
  const h = lerp(FULL.h, SLOT.h, p);
  const r = lerp(FULL.r, SLOT.r, p);

  // Content is the same card: rendered at target dimensions, scaled up proportionally to fill the screen (full screen = close-up of this card).
  // As it shrinks, the content scales down with the container, reinforcing the perception of "the same object".
  const contentScale = w / SLOT.w;

  // Drop shadow scales down with dimensions: large and deep when airborne, converging to the native fixture card shadow level upon settling.
  const ps = Math.min(Math.max(p, 0), 1);
  const shadowY = lerp(36, 2, ps);
  const shadowBlur = lerp(110, 8, ps);
  const shadowAlpha = lerp(0.32, 0.06, ps);

  // Background dashboard stands by at 0.9 opacity, snapping to 1 the exact moment of landing.
  const bgOpacity = interpolate(frame, [MORPH_END - 2, MORPH_END + 3], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      <div style={{ opacity: bgOpacity }}>
        <FakeDashboard variant="A" />
      </div>
      {/* Shared Element: Full-screen close-up -> precise flight into slot */}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          borderRadius: r,
          overflow: 'hidden',
          background: G.card,
          boxShadow: `0 ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `scale(${contentScale})`,
            transformOrigin: 'top left',
          }}
        >
          <Card
            w={SLOT.w}
            h={SLOT.h}
            seed={SLOT.seed}
            style={{ boxShadow: 'none', borderRadius: r / Math.max(contentScale, 0.0001) }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
