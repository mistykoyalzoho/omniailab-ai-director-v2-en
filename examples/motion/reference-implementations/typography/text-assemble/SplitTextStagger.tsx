// ---
// name: omniailab-motion-demo-split-text-stagger
// description: Split Text Stagger - Standard GSAP SplitText entrance animation.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Split Text Stagger - Standard GSAP SplitText entrance animation.
// The title "MOTION SYSTEM" is split into character spans, each wrapped in an overflow:hidden line-height box.
// The inner layer rises from translateY(115%) to 0, 14f each with Easing.out(cubic), featuring a 10% overshoot
// followed by a 6f settle (original plan had 6% overshoot, bumped up to 10% based on perceptual red lines). delay = character index * 2f.
// The bottom baseline thin line (G.bar 2px) grows from left to right on the exact same frame as the first character's launch, implying the existence of a crop line.
// Keyframes: 0-12 blank hold -> 12 first character launches + baseline starts growing -> each character launches at 12+i*2,
// rises to -10% overshoot in 14f -> then settles back to 0 in 6f -> last character (index 12) settles at 56f ->
// 56-130 fully static (74f >= 40f, no per-frame noise layer).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

const TEXT = 'MOTION SYSTEM';
const START = 12; // First character launch frame
const RISE = 14; // Rise duration
const SETTLE = 6; // Overshoot settle duration
const OVERSHOOT = -10; // Overshoot to -10% (original plan 6%, bumped up)
const FONT = 120;

// Single character vertical displacement (%): 115 -> -10 (out cubic) -> 0 (out quad), frame-determined
const charY = (f: number, idx: number): number => {
  const t0 = START + idx * 2;
  if (f < t0 + RISE) {
    return interpolate(f, [t0, t0 + RISE], [115, OVERSHOOT], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  }
  return interpolate(f, [t0 + RISE, t0 + RISE + SETTLE], [OVERSHOOT, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
};

export const SplitTextStagger: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = TEXT.split('');
  // Baseline: starts on the same frame as the first character launch, growing from left to right to 100%
  const lineW = interpolate(frame, [START, START + 26], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="SPLIT TEXT STAGGER" size={54} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex' }}>
          {chars.map((c, i) => (
            <div
              key={i}
              style={{
                // Mask box: leave 0.3em top headroom to accommodate overshoot, bottom edge serves as the crop line
                overflow: 'hidden',
                height: FONT * 1.35,
                display: 'flex',
                alignItems: 'flex-end',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  fontFamily: 'Helvetica, Arial, sans-serif',
                  fontWeight: 800,
                  fontSize: FONT,
                  lineHeight: 1.05,
                  color: G.ink,
                  letterSpacing: 2,
                  transform: `translateY(${charY(frame, i)}%)`,
                }}
              >
                {c === ' ' ? ' ' : c}
              </span>
            </div>
          ))}
        </div>
        {/* Baseline thin line: width grows from 0 to the full text width */}
        <div style={{ width: 920, marginTop: 10, display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{ height: 2, width: `${lineW}%`, background: G.bar }} />
        </div>
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
