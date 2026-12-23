// ---
// name: omniailab-motion-demo-tracking-expand-reveal
// description: Tracking Expand Reveal - A classic letter-spacing entrance for cinematic title sequences.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Tracking Expand Reveal - A classic letter-spacing entrance for cinematic title sequences.
// Title "BREATHE" (150px) appears with characters tightly clustered (equivalent to letter-spacing -0.42em),
// expanding to 0.14em over 50 frames, synchronized with blur 10px→0, opacity 0.6→1, and scaleX 0.92→1.
// Avoid modifying letter-spacing directly (frame-by-frame reflow causes jitter): container uses a constant letterSpacing of 0.14em for the final position,
// and each character span is manually interpolated using translateX — initial offset of the i-th character = (i - center) × gap difference of 84px.
// All characters crowd toward the word center; the offset depends only on the gap, not character width, ensuring natural centering.
// Keyframes: 0–50 expansion (Easing.out(poly(5))) + unblur & brightening → 35–58 subtitle fade-in (~70% of main word expansion)
// → 58–130 complete static state (≥72f, filters completely removed).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

const WORD = 'BREATHE';
const FS = 150; // Main word font size
// Start-to-end difference per gap: (-0.42em) - (0.14em) = -0.56em = -84px @150px
const GAP_DELTA = -0.56 * FS;

export const TrackingExpandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  // Expansion progress 0→1 (0–50f, out poly(5))
  const p = interpolate(frame, [0, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.poly(5)),
  });
  const blur = 10 * (1 - p);
  const op = interpolate(p, [0, 1], [0.6, 1]);
  const sx = interpolate(p, [0, 1], [0.92, 1]);
  // Subtitle: fades in when the main word timeline reaches 70% (frame 35)
  const subOp = interpolate(frame, [35, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const N = WORD.length;
  const center = (N - 1) / 2;
  const settled = frame >= 50; // Remove all filters/transforms after expansion completes to ensure frame-by-frame consistency

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="TRACKING EXPAND REVEAL" size={54} />
      </div>

      {/* Main word: container letterSpacing is constantly 0.14em (final state), characters only apply translateX */}
      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 0,
          width: 1920,
          display: 'flex',
          justifyContent: 'center',
          transform: settled ? undefined : `scaleX(${sx})`,
          filter: settled ? undefined : `blur(${blur}px)`,
          opacity: settled ? 1 : op,
        }}
      >
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: FS,
            color: G.ink,
            letterSpacing: '0.14em',
            whiteSpace: 'pre',
            // letter-spacing is only applied after characters, shift the whole block left by half a gap width to recover visual centering
            marginLeft: 0.14 * FS * 0.5,
          }}
        >
          {WORD.split('').map((ch, i) => {
            const tx = (1 - p) * (i - center) * GAP_DELTA;
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  transform: settled ? undefined : `translateX(${tx}px)`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      </div>

      {/* Subtitle: fades in at 70% of main word expansion */}
      <div
        style={{
          position: 'absolute',
          top: 630,
          left: 0,
          width: 1920,
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 500,
          fontSize: 34,
          color: G.mid,
          letterSpacing: '0.32em',
          opacity: frame >= 58 ? 1 : subOp,
        }}
      >
        A CINEMATIC TITLE ENTRANCE
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
