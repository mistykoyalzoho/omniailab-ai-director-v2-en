// ---
// name: omniailab-motion-demo-slow-push-in
// description: Slow push-in for oppression - StudioBinder camera movements.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Slow push-in for oppression - StudioBinder camera movements.
// Shot A (Frames 0–120): Dark background + large white number "10x", scale using Easing.in(Easing.quad).
// Uniformly accelerates in from 1.00 to 1.14 — nearly imperceptible in the first 2 seconds, noticeably building in the latter half;
// simultaneously, the four-corner radial vignette opacity deepens from 0 to 0.5 in sync, creating a secondary source of psychological pressure.
// Frame 120 hard cuts to Shot B without any transition: Full-screen bright FakeDashboard(A) completely static for 30f —
// The heavy contrast between dark and bright makes the "cut" itself land with impact.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';

const CUT = 120; // Hard cut frame

export const SlowPushIn: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Shot B: From frame 120 onwards, full-screen bright dashboard, completely static ----
  if (frame >= CUT) {
    return <FakeDashboard variant="A" />;
  }

  // ---- Shot A: 0–120f slow push-in ----
  // Accelerating push-in: Easing.in(quad) — nearly imperceptible in the early phase, perceptible in the later phase
  const scale = interpolate(frame, [0, CUT], [1.0, 1.14], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Synchronized vignette deepening: secondary source of oppressive tension
  const vignette = interpolate(frame, [0, CUT], [0, 0.5], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.side,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Helvetica, Arial, sans-serif',
      }}
    >
      {/* Pushed-in content layer: overall scale */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
        }}
      >
        <div
          style={{
            fontSize: 300,
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: -6,
            lineHeight: 1,
          }}
        >
          10x
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 40,
            fontWeight: 500,
            color: '#b8b8b6',
            letterSpacing: 6,
          }}
        >
          FASTER THAN BASELINE
        </div>
      </div>

      {/* Vignette layer: four-corner radial gradient, deepening synchronously with the push-in */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: vignette,
          background:
            'radial-gradient(ellipse 62% 55% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
