// ---
// name: omniailab-motion-demo-blinds-slice
// description: blinds-slice | Staggered vertical blinds wipe transition
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// blinds-slice | Staggered vertical blinds wipe transition
// FakeDashboard A → B. 12 vertical strips of 160px width, staggered from left to right with delay = column_index × 2f.
// Each strip completes the flip-swap within 10f: strip-internal A scaleX 1→0 (origin left edge) and B scaleX 0→1
// (origin right edge) share the same progress p (Easing.in(cubic)), with the seam constantly equal to
// x+160(1-p), mathematically preventing any background bleed. A bright seam line (soft light + dark stroke + white core) sweeps across with the wave.
// Wave runs from 20–52f; mask is removed starting at 52f (full-page B direct output, strip structures and bright lines are completely unmounted),
// true static hold for 98f from 52–150f ≥ 40f. Fully deterministic frames, zero random sources.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard } from '../../_fixtures/Fixtures';

const STRIPS = 12;
const W = 160; // Width per strip: 12 × 160 = 1920
const WAVE_START = 20;
const STAGGER = 2; // Column index × 2f
const FLIP = 10; // Each strip completes flip in 10f
const WAVE_END = WAVE_START + (STRIPS - 1) * STAGGER + FLIP; // 52

// Slice of a specific page within a strip: outer 160 width crop, inner full-page 1920 negative margin alignment
const Slice: React.FC<{ x: number; variant: 'A' | 'B' }> = ({ x, variant }) => (
  <div style={{ width: 1920, height: 1080, marginLeft: -x }}>
    <FakeDashboard variant={variant} />
  </div>
);

export const BlindsSlice: React.FC = () => {
  const frame = useCurrentFrame();

  // Mask removal: strip structures are fully unmounted once the wave completes, outputting full-page B directly
  if (frame >= WAVE_END) {
    return (
      <AbsoluteFill style={{ background: '#ececea' }}>
        <FakeDashboard variant="B" />
      </AbsoluteFill>
    );
  }

  const seams: { x: number; opacity: number }[] = [];

  const strips = Array.from({ length: STRIPS }).map((_, i) => {
    const x = i * W;
    const start = WAVE_START + i * STAGGER;
    const end = start + FLIP;

    // Before start: pure A slice; after completion: pure B slice
    if (frame < start) {
      return (
        <div key={i} style={{ position: 'absolute', left: x, top: 0, width: W, height: 1080, overflow: 'hidden' }}>
          <Slice x={x} variant="A" />
        </div>
      );
    }
    if (frame >= end) {
      return (
        <div key={i} style={{ position: 'absolute', left: x, top: 0, width: W, height: 1080, overflow: 'hidden' }}>
          <Slice x={x} variant="B" />
        </div>
      );
    }

    // During flip-swap: A and B share the same progress p — A width 160(1-p) aligned left, B width 160p aligned right,
    // intersection point is constantly x+160(1-p), preventing background bleed
    const p = interpolate(frame, [start, end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    });

    // Seam bright line: 2f linear fade-in and fade-out at start and end respectively
    const seamOpacity = Math.min(
      interpolate(frame, [start, start + 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
      interpolate(frame, [end - 2, end], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    );
    seams.push({ x: x + W * (1 - p), opacity: seamOpacity });

    return (
      <div key={i} style={{ position: 'absolute', left: x, top: 0, width: W, height: 1080, overflow: 'hidden' }}>
        {/* A: Scale down toward left edge */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: `scaleX(${1 - p})`, transformOrigin: '0% 50%' }}>
          <Slice x={x} variant="A" />
        </div>
        {/* B: Expand from right edge */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: `scaleX(${p})`, transformOrigin: '100% 50%' }}>
          <Slice x={x} variant="B" />
        </div>
      </div>
    );
  });

  return (
    <AbsoluteFill style={{ background: '#ececea' }}>
      {strips}
      {/* Seam bright line: White background test case — pure brightening is invisible; uses three layers: soft light + dark stroke + white core */}
      {seams.length > 0 && (
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {seams.map((s, i) => (
            <g key={i} opacity={s.opacity}>
              <line x1={s.x} y1={0} x2={s.x} y2={1080} stroke="rgba(255,255,255,0.45)" strokeWidth={16} />
              <line x1={s.x} y1={0} x2={s.x} y2={1080} stroke="rgba(0,0,0,0.55)" strokeWidth={6} />
              <line x1={s.x} y1={0} x2={s.x} y2={1080} stroke="rgba(255,255,255,0.95)" strokeWidth={3} />
            </g>
          ))}
        </svg>
      )}
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
