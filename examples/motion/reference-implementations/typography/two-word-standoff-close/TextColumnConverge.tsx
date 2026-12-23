// ---
// name: omniailab-motion-demo-text-column-converge
// description: Two words opposing and converging — raycast-teams (measured footage 28–36s segment) remade version:
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Two words opposing and converging — raycast-teams (measured footage 28–36s segment) remade version:
// Original film measurement (1280 width): NEW left edge pinned at x=412, feature word right edge pinned at x=867,
// Margins from both words to left and right screen edges are equal (412 vs 413), spacing does not shrink at all during cycling;
// The only convergence happens after the word changes to RAYCAST — about 1.2s ease-in-out continuous slide
// (left edge 412→554 / right edge 867→725), "NEW RAYCAST" freezes centered on the screen midline;
// About 0.6s after freezing, italic "COMING 2026" fades in below via a near hard cut.
import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

// Word rotation table: uneven dwell frames (machine cadence), pinned to right edge throughout, no spacing shrinkage
const STEPS: { word: string; dur: number }[] = [
  { word: 'LAUNCHER DESIGN', dur: 16 },
  { word: 'COMPACT MODE', dur: 12 },
  { word: 'HOTKEY RECORDER', dur: 9 },
  { word: 'HOTKEY TYPES', dur: 8 },
  { word: 'VOICE FEATURES', dur: 7 },
  { word: 'SETTINGS DESIGN', dur: 8 },
  { word: 'AI CHAT', dur: 10 },
  { word: 'FILE SEARCH', dur: 12 },
  { word: 'RAYCAST', dur: 999 }, // Last word: triggers the single convergence after stabilizing
];

const START = 8; // Opening black screen stillness

// Original film 1280 width → 1920 width conversion (×1.5)
const NEW_LEFT_EDGE = 618; // 412×1.5: NEW left edge (= left screen margin)
const WORD_RIGHT_EDGE = 1302; // 868×1.5: feature word right edge (= right screen margin, 1920-1302=618 symmetrical)

const FS = 42; // Original font height is small (under 720p cap ~20px → 1080p ~30px → font size ~42)
const LSP = 3; // letterSpacing
// Convergence endpoint calculated based on this font's actual step (monospaced monitor: 0.6em + letterSpacing),
// ensuring "NEW RAYCAST" engages with exactly one space, entire line centered at 960, no overlap
const ADV = 0.6 * FS + LSP; // Step per character
const LINE_W = 11 * ADV; // "NEW RAYCAST" total 11 characters
const MERGED_LEFT = 960 - LINE_W / 2; // NEW left edge after convergence
const MERGED_RIGHT = 960 + LINE_W / 2; // RAYCAST right edge after convergence
const CONVERGE_DUR = 36; // Convergence duration: original film ~1.2s ≈ 36 frames
const CONVERGE_DELAY = 10; // Keep still for 10 frames after RAYCAST stabilizes before converging (original film 32.4→32.7s)
const SUB_DELAY = 18; // Italic subtitle appears ~0.6s after convergence freezes

export const TextColumnConverge: React.FC = () => {
  const f = useCurrentFrame();
  const t = f - START;

  // Locate current step
  let acc = 0;
  let idx = 0;
  let stepStart = 0;
  for (let i = 0; i < STEPS.length; i++) {
    if (t >= acc) { idx = i; stepStart = acc; }
    acc += STEPS[i].dur;
  }
  const cur = STEPS[idx];
  const isLast = idx === STEPS.length - 1;
  const local = t - stepStart;

  // Single convergence: continuous ease-in-out slide after RAYCAST stabilizes for CONVERGE_DELAY frames
  const cvT = isLast ? local - CONVERGE_DELAY : -1;
  const cv = interpolate(cvT, [0, CONVERGE_DUR], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // NEW left edge: 618 → 831; Feature word right edge: 1302 → 1088
  const newLeft = interpolate(cv, [0, 1], [NEW_LEFT_EDGE, MERGED_LEFT]);
  const wordRight = interpolate(cv, [0, 1], [WORD_RIGHT_EDGE, MERGED_RIGHT]);

  const converged = cv >= 1;

  // Italic subtitle: SUB_DELAY frames after convergence freezes, near hard cut (4 frames quick fade-in, no displacement)
  const subT = converged ? cvT - CONVERGE_DUR - SUB_DELAY : -1;
  const subOp = interpolate(subT, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const visible = t >= 0;

  const font: React.CSSProperties = {
    fontFamily: '"SF Mono", Menlo, monospace',
    fontWeight: 500,
    fontSize: FS,
    letterSpacing: 3,
    color: '#f2f2f4',
    whiteSpace: 'nowrap',
    lineHeight: 1,
  };

  return (
    <AbsoluteFill style={{ background: '#050506', overflow: 'hidden' }}>
      {visible && (
        <div style={{ position: 'absolute', inset: 0 }}>
          {/* NEW: left edge positioning (pinned to left screen margin during cycling) */}
          <div style={{
            ...font, position: 'absolute',
            left: newLeft, top: 519,
          }}>
            NEW
          </div>
          {/* Feature word: right edge positioning (word changes length, right edge stays put) */}
          <div style={{
            ...font, position: 'absolute',
            right: 1920 - wordRight, top: 519,
          }}>
            {cur.word}
          </div>

          {/* Italic subtitle: emerges directly below the entire line after convergence, sharing the same left edge */}
          <div style={{
            ...font,
            fontStyle: 'italic',
            color: '#d8d8dc',
            position: 'absolute',
            left: MERGED_LEFT, top: 519 + FS + 14,
            opacity: subOp,
          }}>
            COMING 2026
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
