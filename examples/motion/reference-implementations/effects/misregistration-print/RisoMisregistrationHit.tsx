// ---
// name: omniailab-motion-demo-riso-misregistration-hit
// description: Riso misregistration impact frame - Title splits into two monochromatic "printing plates" the instant it slams to a halt
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Riso misregistration impact frame - Title splits into two monochromatic "printing plates" the instant it slams to a halt
// (light gray-amber plate G.mid + dark ink plate G.ink, mix-blend-mode: multiply), resembling a misregistered riso print;
// the two plates offset in opposite directions (mainly x, minor y) with decaying oscillation offset = A*cos(ωt)*exp(-t/τ),
// shaking twice before snapping hard back to a single solid form (registration locked) at frame 72, with a 4f scale 1.03→1 pulse convergence.
// Structure: 0–19f empty hold (only bottom accent line); 20–28f title sweeps in from off-screen right via Easing.in(cubic)
// to slam into screen center (hit at frame 28); 28–71f dual-plate offset oscillation; 76–119f true static for 44f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

const HIT = 28; // Impact hit frame
const SNAP = 72; // Registration lock frame
const AX = 16; // Single plate x offset amplitude (opposite plates → total separation ~32px, clearly visible to the naked eye)
const AY = 7; // Single plate y offset amplitude (minor, more like an unregistered plate)
const OMEGA = (2 * Math.PI) / 18; // Oscillation period 18f, shakes two and a half times within 44f
const TAU = 60; // Slow decay: ~14px total separation still remains before frame 72, snapped hard to zero

// Adjustable-color title with the same glyph as TitleBlock (misregistered plates require a monochromatic duplicate)
const Plate: React.FC<{ color: string; dx: number; dy: number }> = ({ color, dx, dy }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `translate(${dx}px, ${dy}px)`,
      mixBlendMode: 'multiply',
    }}
  >
    <div
      style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontWeight: 800,
        fontSize: 200,
        color,
        letterSpacing: -1,
        whiteSpace: 'nowrap',
      }}
    >
      IMPACT
    </div>
  </div>
);

export const RisoMisregistrationHit: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase determination
  const entering = frame >= 20 && frame < HIT; // Slamming in
  const split = frame >= HIT && frame < SNAP; // Dual-plate offset oscillation
  const showSingle = frame < HIT || frame >= SNAP; // Solid form (off-screen / slamming in / post-registration)

  // Slam-in displacement: off-screen right 1400px → 0, 8f Easing.in(cubic) (accelerating to a slam stop)
  const slideX = interpolate(frame, [20, HIT], [1400, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Offset oscillation envelope: t starts from hit, decaying cosine (visible residue remains before frame 72, snapping hard to zero)
  const t = frame - HIT;
  const m = split ? Math.cos(OMEGA * t) * Math.exp(-t / TAU) : 0;
  const dx = AX * m;
  const dy = AY * m;

  // Registration lock pulse: 4f scale 1.03 → 1 starting from frame 72, exactly 1 thereafter (ensuring true static at the end)
  const pulse =
    frame >= SNAP && frame < SNAP + 4 ? 1 + 0.03 * (1 - (frame - SNAP) / 4) : 1;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Bottom accent line: permanently static set anchor */}
      <div
        style={{
          position: 'absolute',
          left: 510,
          top: 740,
          width: 900,
          height: 6,
          borderRadius: 3,
          background: G.bar,
        }}
      />

      {/* Solid form: waiting off-screen / slamming in / post-registration (off-screen when frame < 20 before slam-in, visually equivalent to empty field) */}
      {showSingle && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateX(${entering || frame < 20 ? slideX : 0}px) scale(${pulse})`,
            transformOrigin: 'center center',
          }}
        >
          <TitleBlock text="IMPACT" size={200} />
        </div>
      )}

      {/* Dual-plate offset: light gray plate and dark ink plate offset in opposite directions, blended with multiply for a "ghosting riso print" effect */}
      {split && (
        <>
          <Plate color={G.mid} dx={-dx} dy={dy} />
          <Plate color={G.ink} dx={dx} dy={-dy} />
        </>
      )}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, broadcasting, or redistribution prohibited.
