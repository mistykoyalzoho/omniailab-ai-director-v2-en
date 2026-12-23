// ---
// name: omniailab-motion-demo-portal-wipe-v2
// description: Reference implementation -- reference-implementations/transition/shot-handoff/PortalWipeV2.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, Card, TitleBlock, G } from '../../_fixtures/Fixtures';

// Portal wipe scene transition (Revision [Batch 1 Redo])
// Batch 1 weakness: 3 layers, 7 cards with large scatter amplitude (0.85) + blur; after wiping through the window, the image is fragmented and hard to read.
// This version: Window scaling bezier(0.7,0,0.3,1) 40f slow-in fast-out; only 2 layers inside the window
// (distant view full-page dashboard thumbnail + close-up view 2 cards), scatter coefficient close 0.3 / distant 0.08,
// no blur; after window wipe completes (f65), all layers smoothly stop within 8f (f73), then hold static for 77f for clear reading of the new scene.
//
// Timing (150f @30fps):
//   0–25   Hold: Old dashboard established, target card visible in original position
//   25–65  Window scale 40f: Card scales up into a full-screen window, revealing the new scene inside
//   65–73  Smooth stop 8f: Close/distant dual-layer parallax momentum subsides (Easing.out naturally zeros out)
//   73–150 Static hold: New scene fully readable
export const PortalWipeV2: React.FC = () => {
  const frame = useCurrentFrame();

  // ── Window scale: 40f, slow-in fast-out with smooth deceleration ──
  const t = interpolate(frame, [25, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.7, 0, 0.3, 1),
  });
  const c0 = { x: 1180, y: 620, w: 480, h: 320, r: 14 };
  const x = interpolate(t, [0, 1], [c0.x, 0]);
  const y = interpolate(t, [0, 1], [c0.y, 0]);
  const w = interpolate(t, [0, 1], [c0.w, 1920]);
  const h = interpolate(t, [0, 1], [c0.h, 1080]);
  const r = interpolate(t, [0, 1], [c0.r, 0]);

  // ── In-window parallax scatter: 40→73f, Easing.out ensures speed zeros out within 8f after window wipe completes at f65 ──
  const spread = interpolate(frame, [40, 73], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Overall scale inside window from thumbnail to full frame
  const innerScale = interpolate(t, [0, 1], [0.42, 1]);

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* Old scene: Dashboard A */}
      <FakeDashboard variant="A" />

      {/* Window (scaled card) -- concealing the new scene */}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          borderRadius: r,
          overflow: 'hidden',
          boxShadow: t < 1 ? '0 12px 48px rgba(0,0,0,0.22)' : 'none',
        }}
      >
        {/* In-window 1920×1080 stage, pushed from 0.42 to 1 as window wipes through */}
        <div
          style={{
            position: 'absolute',
            width: 1920,
            height: 1080,
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${innerScale})`,
            background: '#e4e4e2',
          }}
        >
          {/* Distant layer (coefficient 0.08, no blur): New scene full-page dashboard thumbnail */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${1 + spread * 0.08})`,
              transformOrigin: '960px 540px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 1920,
                height: 1080,
                transform: 'translate(-50%, -50%) scale(0.82)',
                transformOrigin: 'center',
                borderRadius: 20,
                overflow: 'hidden',
                border: `2px solid ${G.border}`,
                boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
              }}
            >
              <FakeDashboard variant="B" />
            </div>
            <div style={{ position: 'absolute', left: 250, top: 100 }}>
              <TitleBlock text="Scene B" size={64} />
            </div>
          </div>

          {/* Close-up layer (coefficient 0.3, no blur): Only 2 cards, yielding to the edges */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${1 + spread * 0.3})`,
              transformOrigin: '960px 540px',
            }}
          >
            <div style={{ position: 'absolute', left: 150, top: 660 }}>
              <Card w={380} h={250} seed={71} />
            </div>
            <div style={{ position: 'absolute', left: 1420, top: 160 }}>
              <Card w={340} h={220} seed={72} />
            </div>
          </div>
        </div>

        {/* Card front: Fades out in early scaling stage, revealing the new scene inside the window */}
        <div style={{ position: 'absolute', inset: 0, opacity: Math.max(0, 1 - t * 2.4) }}>
          <Card w={c0.w} h={c0.h} seed={5} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary dissemination is strictly prohibited.
