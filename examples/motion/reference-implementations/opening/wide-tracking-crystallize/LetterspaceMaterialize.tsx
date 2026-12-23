// ---
// name: omniailab-motion-demo-letterspace-materialize
// description: Wide Letterspacing Crystallization v3 -- Revised based on batch 11 user feedback (Superhuman screenshots, 4 frames):
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Wide Letterspacing Crystallization v3 -- Revised based on batch 11 user feedback (Superhuman screenshots, 4 frames):
// ① Adjusted glyph proportions to be wider: v2 was tall and narrow (60x100), compared to the final state screenshot where glyph height ≈ 50 / glyph width ≈ 58 (aspect ratio ≈ 1.15).
//    v3 redraws all skeletal glyphs to a 78x64 viewport (glyph face 58x54), slightly wider and more square + thinner strokes + wide letterspacing;
// ② All letters start and finish simultaneously: removed the staggered timing per character (PER/jitter) from v2. All characters begin drawing on the same frame, and
//    pathLength normalization ensures letters with different stroke lengths finish precisely on the same frame (referencing the full-line parallel half-drawn state in screenshots 2/3).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

// Slightly wider, thin skeletal glyphs within the 78x64 viewport (sub-stroke order = drawing order)
const GLYPHS: Record<string, string> = {
  S: 'M 62 13 C 51 4, 18 3, 15 15 C 12 26, 29 29, 39 31 C 50 33, 66 37, 63 48 C 60 59, 21 61, 11 50',
  U: 'M 12 5 L 12 40 C 12 59, 66 59, 66 40 L 66 5',
  P: 'M 12 59 L 12 5 L 44 5 C 64 5, 64 32, 44 32 L 12 32',
  E: 'M 62 5 L 12 5 L 12 59 L 62 59 M 12 31 L 56 31',
  R: 'M 12 59 L 12 5 L 44 5 C 64 5, 64 31, 44 31 L 12 31 M 42 31 L 64 59',
  H: 'M 12 5 L 12 59 M 66 5 L 66 59 M 12 31 L 66 31',
  M: 'M 8 59 L 8 6 L 39 38 L 70 6 L 70 59',
  A: 'M 7 59 L 39 5 L 71 59 M 17 41 L 61 41',
  N: 'M 12 59 L 12 5 L 66 59 L 66 5',
};

const WORD = 'SUPERHUMAN';
const START = 16;   // Frame for unified start of all characters (no staggering)
const DUR = 52;     // Duration frames for unified completion of all characters (pathLength normalized -> simultaneous finish)

export const LetterspaceMaterialize: React.FC = () => {
  const frame = useCurrentFrame();

  // All characters share the same progress: simultaneous start and finish
  const p = interpolate(frame, [START, START + DUR], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  // easeInOut: slow start -> constant speed in middle -> slow finish (handwritten feel)
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  // Slight brightening and fallback the moment drawing completes (crystallization resolve) -- occurs on the same frame for all characters
  const doneGlow = interpolate(frame, [START + DUR, START + DUR + 8], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const glowAmt = p >= 1 ? doneGlow : p > 0.7 ? (p - 0.7) / 0.3 : 0;

  const letters = WORD.split('').map((ch, li) => (
    <svg key={li} width={78} height={64} viewBox="0 0 78 64"
      style={{ overflow: 'visible', display: 'block' }}>
      {p > 0 && (
        <path
          d={GLYPHS[ch]}
          fill="none"
          stroke="#f4f2f8"
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - e}
          style={{
            filter: `drop-shadow(0 0 ${6 + glowAmt * 10}px rgba(240,235,255,${0.35 + glowAmt * 0.35}))`,
          }}
        />
      )}
    </svg>
  ));

  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(178deg, #2c2a55 0%, #3d3465 30%, #241f40 58%, #0e0c1e 100%)',
      alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Twilight horizon light band (approximating mountain silhouettes/sunset glow) */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: 470, height: 170,
        background: 'linear-gradient(180deg, rgba(232,150,170,0) 0%, rgba(226,140,165,0.20) 45%, rgba(120,100,170,0.12) 75%, rgba(0,0,0,0) 100%)',
        filter: 'blur(20px)',
      }} />
      <div style={{
        position: 'absolute', right: 130, top: 330, width: 560, height: 200,
        background: 'radial-gradient(ellipse at center, rgba(216,120,160,0.16) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(26px)',
      }} />
      {/* Wide letterspacing logo: parallel continuous tracing across all characters */}
      <div style={{ display: 'flex', gap: 34, alignItems: 'center' }}>
        {letters}
      </div>
    </AbsoluteFill>
  );
};
// ---
// (c) OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
