// ---
// name: omniailab-motion-demo-cube-rotate
// description: Cube spatial rotation (cube-rotate) - custom cube transition implementation.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Cube spatial rotation (cube-rotate) - custom cube transition implementation.
// FakeDashboard A / B are each scaled by 0.82 and centered. For two adjacent sides of the cube: perspective 1400px,
// face width W=1920*0.82, each side has rotateY(face angle) translateZ(W/2), the entire scene first
// translates Z(-W/2) then rotates Y(θ) (pulling the front face back to z=0 to ensure an exact 0.82 scale during hold).
// Old face A pans out with brightness dimming 1→0.55, new face B rotates in from +90° side, brightening 0.55→1;
// Each side of the seam features a vertical gradient shadow that deepens and then fades based on angle sin(pπ); motion midpoint applies blur(1.5px),
// which is removed upon settling (conditional filter mounting ensures frame-perfect consistency at the tail).
// Keyframes: 0–30 static display of A → 30–68 θ 0→-90° (inOut cubic) rotation → 68–140 B true static for 72f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard, TitleBlock } from '../../_fixtures/Fixtures';

const S = 0.82;
const W = 1920 * S; // Face width = cube edge length
const H = 1080 * S;

// Single cube face: a full dashboard scaled by 0.82 placed within a WxH viewport
const Face: React.FC<{
  variant: 'A' | 'B';
  rot: number; // Face's own rotateY (A=0, B=90)
  brightness: number;
  seam: number; // Seam shadow opacity 0–1
  seamSide: 'right' | 'left'; // Which vertical edge the shadow is attached to (i.e., the shared edge side)
}> = ({ variant, rot, brightness, seam, seamSide }) => (
  <div
    style={{
      position: 'absolute',
      width: W,
      height: H,
      overflow: 'hidden',
      backfaceVisibility: 'hidden',
      transform: `rotateY(${rot}deg) translateZ(${W / 2}px)`,
      filter: `brightness(${brightness})`,
      background: G.bg,
    }}
  >
    <div style={{ transform: `scale(${S})`, transformOrigin: '0 0' }}>
      <FakeDashboard variant={variant} />
    </div>
    {seam > 0.01 && (
      <div
        style={{
          position: 'absolute',
          top: 0,
          [seamSide]: 0,
          width: 150,
          height: H,
          opacity: seam,
          background:
            seamSide === 'right'
              ? 'linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0.55))'
              : 'linear-gradient(to left, rgba(0,0,0,0), rgba(0,0,0,0.55))',
        }}
      />
    )}
  </div>
);

export const CubeRotate: React.FC = () => {
  const frame = useCurrentFrame();
  // Transition progress: 30–68f, inOut cubic; clamped at both ends to keep hold segments constant per frame
  const p = interpolate(frame, [30, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const theta = -90 * p;
  const brightA = 1 - 0.45 * p; // Old face rotates out and dims 1→0.55
  const brightB = 0.55 + 0.45 * p; // New face rotates in and brightens 0.55→1
  const mid = Math.sin(p * Math.PI); // 0→1→0, deepest at 45°
  const seam = mid * 0.9;
  const blur = mid * 1.5;

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      {/* Blur wrapper: filter is mounted only when >0.02, ensuring ending frames are completely identical once settled */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: blur > 0.02 ? `blur(${blur}px)` : undefined,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: (1920 - W) / 2,
            top: (1080 - H) / 2,
            width: W,
            height: H,
            perspective: 1400,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transformStyle: 'preserve-3d',
              transform: `translateZ(${-W / 2}px) rotateY(${theta}deg)`,
            }}
          >
            {/* Face A: starts from front, pans away to the left; seam edge is on its right */}
            <Face variant="A" rot={0} brightness={brightA} seam={seam} seamSide="right" />
            {/* Face B: rotates in from the +90° side; seam edge is on its left */}
            <Face variant="B" rot={90} brightness={brightB} seam={seam} seamSide="left" />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 60 }}>
        <TitleBlock text="CUBE ROTATE" size={54} />
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary distribution is prohibited.
