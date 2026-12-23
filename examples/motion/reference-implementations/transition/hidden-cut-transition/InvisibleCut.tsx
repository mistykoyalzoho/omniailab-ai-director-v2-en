// ---
// name: omniailab-motion-demo-invisible-cut
// description: Reference implementation——reference-implementations/transition/hidden-cut-transition/InvisibleCut.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { FakeDashboard, Card, G } from '../../_fixtures/Fixtures';

// invisible-cut: Foreground occlusion invisible cut - a card that is enlarged beyond the frame with heavy motion blur
// Swipe face-to-face from the left side, the background that fills the screen changes from A to B seamlessly, and the card flies out to the right
// The audience thinks it's still the same shot. (invisible-cut + foreground-occlusion-swipe)
const SW_START = 40; // card admission
const SW_END = 54; // card appearance(14f sweep across)
const CUT = 47; // hard cut point: sweep midpoint, The frame where the card completely fills the screen

// Horizontal position on the sweep curve in the card (container left, unscaled coordinates)
const xAt = (f: number) =>
  // The second half width of the card scale(1.6) is 1280: the right edge of the starting point is -120 / the left edge of the end point is 2120, both are completely drawn;
  // Midpoint f47 covers -280..2280, covering the entire 1920 frame
  interpolate(f, [SW_START, SW_END], [-2200, 2600], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.3, 0, 0.7, 1),
  });

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const x = xAt(frame);
  // Instantaneous speed (px/frame), driving bevel and afterimage intensity
  const v = xAt(frame + 0.5) - xAt(frame - 0.5);
  const sweeping = frame > SW_START - 2 && frame < SW_END + 3;
  // The background is nudged by the "wind": A is dragged to the left, cut into B and then stabilized from the right side - selling the same mirror illusion
  const shove =
    frame < CUT
      ? interpolate(frame, [SW_START, CUT], [0, -40], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.quad),
        })
      : interpolate(frame, [CUT, CUT + 13], [40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* Background layer: hard cut hidden within the occlusion frame */}
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${shove}px)` }}>
        {frame < CUT ? <FakeDashboard variant="A" /> : <FakeDashboard variant="B" />}
      </div>
      {/* Manual afterimage: 4 layers of trailing (behind the main card) to ensure that the blocked window fills the entire screen */}
      {sweeping &&
        [4, 3, 2, 1].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: xAt(frame - i * 0.55),
              top: 40,
              width: 1600,
              height: 1000,
              transform: 'scale(1.6)',
              opacity: [0, 0.35, 0.22, 0.13, 0.07][i],
              filter: 'blur(14px)',
            }}
          >
            <Card w={1600} h={1000} seed={9} style={{ width: '100%', height: '100%' }} />
          </div>
        ))}
      {/* Main card: 1600x1000 magnification 1.6 times (2560x1600 beyond the frame), built-in blur to enhance the blur */}
      {sweeping && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: 40,
            width: 1600,
            height: 1000,
            transform: `scale(1.6) skewX(${-v * 0.018}deg)`,
            filter: 'blur(8px)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.3)',
            borderRadius: 20,
          }}
        >
          <Card w={1600} h={1000} seed={9} style={{ width: '100%', height: '100%' }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

export const InvisibleCut: React.FC = () => (
  <CameraMotionBlur shutterAngle={300} samples={12}>
    <Scene />
  </CameraMotionBlur>
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

