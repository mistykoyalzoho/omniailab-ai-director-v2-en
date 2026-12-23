// ---
// name: omniailab-motion-demo-light-leak-burn
// description: Reference implementation -- reference-implementations/transition/hidden-cut-transition/LightLeakBurn.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, TitleBlock, G } from '../../_fixtures/Fixtures';

// light-leak-burn [Transition]: An amber-orange soft light sweeps diagonally from the top-right corner.
// At peak brightness, it consumes about 70% of the old frame (highlights clipping, contrast diluted).
// The cut to the new page is hidden right at the peak frame.
// When the light fades, the new page is already in place beneath it -- softer, directional, and warmer than a flash cut.
// Beat: 0-25 hold old page; 25-52 light sweeps in, climbing to peak; 52 peak frame page cut;
// 52-95 light retreats along the diagonal, intensity decays; 95-130 new page static hold.

const PEAK = 52; // Peak light frame = hidden cut point

export const LightLeakBurn: React.FC = () => {
  const frame = useCurrentFrame();

  // Displacement progress of the light cluster along the diagonal: top-right outside -> bottom-left outside, spanning 25-95
  const sweep = interpolate(frame, [25, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.3, 1),
  });

  // Light intensity envelope: 25-PEAK climb (ease-in for build-up), PEAK-95 convergence (ease-out for lingering warmth)
  const rise = interpolate(frame, [25, PEAK], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const fall = interpolate(frame, [PEAK, 95], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const intensity = frame <= PEAK ? rise : fall;

  // Light cluster center: sweeps diagonally from top-right outside to bottom-left outside of the frame (directional light leak)
  const cx = interpolate(sweep, [0, 1], [2350, -650]);
  const cy = interpolate(sweep, [0, 1], [-500, 1500]);

  // Offset and diameter of three amber light blobs (sine hash for slight variance, avoiding perfect concentricity)
  const blobs = [0, 1, 2].map((i) => {
    const j1 = (Math.sin(i * 127.3) * 43758) % 1; // -1..1 decimal
    const j2 = (Math.sin(i * 311.7) * 27183) % 1;
    return {
      dx: i * 260 - 260 + j1 * 90, // Trailed arrangement along the sweep direction
      dy: i * 200 - 200 + j2 * 70,
      d: 1500 + i * 450, // Diameters 1500 / 1950 / 2400
      color: ['#f6c878', '#e8a44a', '#d98a2b'][i],
      alpha: [0.95, 0.8, 0.55][i],
    };
  });

  // Page washed out by light at peak: contrast drops, brightness raises (feeling of the old page being "burned through")
  const pageFilter = `contrast(${1 - intensity * 0.45}) brightness(${1 + intensity * 0.35})`;

  // Full-screen warm wash: approx 8% at peak
  const warmWash = intensity * 0.08;

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* Page layer: Before peak frame is old page (grid), after is new page (list + title) -- cut point hidden at the brightest spot */}
      <AbsoluteFill style={{ filter: pageFilter }}>
        {frame <= PEAK ? (
          <FakeDashboard variant="A" />
        ) : (
          <>
            <FakeDashboard variant="B" />
            <div style={{ position: 'absolute', left: 288, top: 132 }}>
              <TitleBlock text="Next Page" size={64} />
            </div>
          </>
        )}
      </AbsoluteFill>

      {/* Full-screen warm wash: 8% at peak, giving highlights a warm overflow */}
      <AbsoluteFill
        style={{
          background: '#e8a44a',
          opacity: warmWash,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
        }}
      />

      {/* Amber light leak layer: 3 large-diameter radial gradients, blur 90px, screen blending, sweeping along the diagonal */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        {blobs.map((b, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: cx + b.dx - b.d / 2,
              top: cy + b.dy - b.d / 2,
              width: b.d,
              height: b.d,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${b.color} 0%, ${b.color}cc 30%, transparent 68%)`,
              filter: 'blur(90px)',
              mixBlendMode: 'screen',
              opacity: b.alpha * intensity,
            }}
          />
        ))}
        {/* Peak core overexposure: a small near-white thermal core at the light center, consuming about 70% of the frame at peak frame */}
        <div
          style={{
            position: 'absolute',
            left: cx - 550,
            top: cy - 550,
            width: 1100,
            height: 1100,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fff3dd 0%, #f6c878aa 45%, transparent 70%)',
            filter: 'blur(80px)',
            mixBlendMode: 'screen',
            opacity: intensity * intensity, // Burns up only when approaching the peak
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, distribution, or secondary distribution is prohibited.
