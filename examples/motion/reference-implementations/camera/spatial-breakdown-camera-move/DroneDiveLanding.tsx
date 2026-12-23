// ---
// name: omniailab-motion-demo-drone-dive-landing
// description: Reference implementation -- reference-implementations/camera/spatial-breakdown-camera-move/DroneDiveLanding.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

// drone-dive-landing: God's-eye view looking down at the entire flat-lying dashboard (near-vertical pitch angle, scaled down and centered),
// camera plunges in aggressively -- pitch levels out, page scales up to an upright position, followed by a cushion-like long-tail deceleration,
// coming to a stable stop in a close-up right in front of the hero card. Cinematic translation of an FPV drone dive landing.
//
// hero card = FakeDashboard Grid A top-left cell:
// Sidebar 220 + padding 36 = x starts at 256, column width (1628-56)/3 = 524;
// Topbar 72 + padding 36 = y starts at 108, row height (936-28)/2 = 454.
// Card center (256+262, 108+227) = (518, 335), transform-origin pinned here throughout.
const HERO = { cx: 518, cy: 335 };
const DIVE_START = 20; // Initial 20f hold: establish God's-eye view
const DIVE_END = 45;   // Main dive segment 25f, ease-in(cubic) accelerating as it plunges
const LAND_END = 65;   // Cushion segment 20f, ease-out(quint) long-tail deceleration, static thereafter
const DIVE_SHARE = 0.82; // Dive segment consumes 82% of travel, leaving 18% for the cushion

const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  // Combining two velocity curves into a single travel distance p ∈ [0, 1]: sharp acceleration downwards first, sudden velocity drop at switch frame = physical sensation of air cushion bracing
  const pDive = interpolate(frame, [DIVE_START, DIVE_END], [0, DIVE_SHARE], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const pLand = interpolate(frame, [DIVE_END, LAND_END], [0, 1 - DIVE_SHARE], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.poly(5)),
  });
  const p = frame < DIVE_END ? pDive : DIVE_SHARE + pLand;

  // Three-axis linkage, all driven by the same p (a single continuous maneuver by the same "camera")
  const rotX = interpolate(p, [0, 1], [72, 0]);      // Pitch angle levels out
  const scale = interpolate(p, [0, 1], [0.42, 1.35]); // Zoom out panorama -> hero close-up
  // Translation: start position lays the whole page flat slightly above center of frame; end position centers the hero card precisely on screen
  const tx = interpolate(p, [0, 1], [256, 960 - HERO.cx]);
  const ty = interpolate(p, [0, 1], [150, 540 - HERO.cy]);

  // Ground projection: page hovers in mid-air when viewed from above, casting a soft elliptical shadow below; shadow dries up/fades after landing upright
  const shadowOp = interpolate(p, [0, 0.8], [0.32, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shadowW = 1300 * (0.6 + scale * 0.4);

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* Ground soft shadow (height cue) */}
      <div
        style={{
          position: 'absolute',
          left: 960 - shadowW / 2,
          top: 620,
          width: shadowW,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 68%)',
          opacity: shadowOp,
          filter: 'blur(18px)',
        }}
      />
      {/* Camera = perspective container; page rotates around hero card center with rotateX + scale + translate */}
      <AbsoluteFill style={{ perspective: 1400 }}>
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            transformOrigin: `${HERO.cx}px ${HERO.cy}px`,
            transform: `translate(${tx}px, ${ty}px) rotateX(${rotX}deg) scale(${scale})`,
            boxShadow: `0 ${6 + (1 - p) * 30}px ${20 + (1 - p) * 60}px rgba(0,0,0,${0.1 + (1 - p) * 0.14})`,
            borderRadius: 6,
            overflow: 'hidden',
          }}
        >
          <FakeDashboard variant="A" />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DroneDiveLanding: React.FC = () => (
  <CameraMotionBlur shutterAngle={220} samples={9}>
    <Scene />
  </CameraMotionBlur>
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
