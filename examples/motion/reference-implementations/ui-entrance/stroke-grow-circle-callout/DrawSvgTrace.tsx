// ---
// name: omniailab-motion-demo-draw-svg-trace
// description: Outline growth annotation (Outline growth annotation) — Typical DrawSVG entrance and exit.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
// operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Outline growth annotation (Outline growth annotation) — Typical DrawSVG entrance and exit.
// Screen center 560x380 card position initially empty, a G.ink 4px stroke runs a full circle along the rounded rectangle contour,
// "drawing" the outline out (rect pathLength=1, dasharray=1, dashoffset 1→0);
// A 0.045-long 6px thick short dash is stacked at the head of the line as a "pen tip" running at the very front. At the moment of closure, the outline flashes once,
// deepening and thickening, the card content fades in over 8f, the stroke fades out and is replaced by the card's own border; followed by the title underline,
// then another short-version stroke growth (second usage).
// Keyframes: 0–8 empty field hold → 8–48 outline stroke growth 40f (inOut cubic) →
// 48–56 flash black and thicken (48–50 up, 50–56 back) + content 8f fade-in →
// 54–64 stroke fade-out / self border fade-in → 68–86 underline short version growth → 90–140 true static 50f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

const CW = 560;
const CH = 380;
const CX = (1920 - CW) / 2; // 680
const CY = (1080 - CH) / 2; // 350
const PEN = 0.045; // Pen tip dash length (ratio of the whole circle)

export const DrawSvgTrace: React.FC = () => {
  const frame = useCurrentFrame();

  // Contour stroke progress: 8–48, 40f, inOut cubic
  const p = interpolate(frame, [8, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Closure flash: 48–50 rushes to peak, 50–56 falls back. Peak = pure black + 4→8px thickening
  const flashUp = interpolate(frame, [48, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flashDown = interpolate(frame, [50, 56], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const flash = frame < 50 ? flashUp : flashDown;
  const strokeW = 4 + flash * 4;
  const strokeColor = flash > 0.5 ? '#000000' : G.ink;

  // Content fade-in: 48–56 (8f)
  const contentOp = interpolate(frame, [48, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Stroke fade-out / card self border fade-in: 54–64
  const traceOp = interpolate(frame, [54, 64], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const borderOp = 1 - traceOp;

  // Pen tip: short dash covering [p-PEN, p], visible only during the stroke phase
  const penOp = p > 0.02 && p < 0.985 ? 1 : 0;

  // Second usage: title underline short version growth 68–86 (18f, out cubic)
  const up = interpolate(frame, [68, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const upenOp = up > 0.03 && up < 0.97 ? 1 : 0;
  const UW = 300; // Underline length

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="DRAW SVG TRACE" size={54} />
      </div>

      {/* Card content (hand-written grayscale blocks: title bar / underline position / text row / avatar row), fades in 8f after closure */}
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: CY,
          width: CW,
          height: CH,
          borderRadius: 14,
          background: G.card,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          padding: 32,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: contentOp,
        }}
      >
        <div style={{ height: 24, width: 340, background: G.bar, borderRadius: 10 }} />
        {/* Underline placeholder: drawn by the SVG below, leaving a 6px gap here */}
        <div style={{ height: 6 }} />
        <div style={{ height: 13, width: '86%', background: G.line, borderRadius: 6 }} />
        <div style={{ height: 13, width: '72%', background: G.line, borderRadius: 6 }} />
        <div style={{ height: 13, width: '60%', background: G.line, borderRadius: 6 }} />
        <div style={{ marginTop: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ width: 34, height: 34, borderRadius: 17, background: G.mid }} />
          <div style={{ height: 12, width: 96, background: G.line, borderRadius: 6 }} />
        </div>
      </div>

      {/* Card's own border: takes over when the stroke fades out */}
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: CY,
          width: CW,
          height: CH,
          borderRadius: 14,
          border: `2px solid ${G.border}`,
          boxSizing: 'border-box',
          opacity: borderOp,
        }}
      />

      {/* Stroke growth layer: main line 4px + pen tip 6px short dash */}
      {traceOp > 0.001 && (
        <svg
          width={CW}
          height={CH}
          style={{ position: 'absolute', left: CX, top: CY, overflow: 'visible', opacity: traceOp }}
        >
          <rect
            x={1}
            y={1}
            width={CW - 2}
            height={CH - 2}
            rx={14}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeW}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - p}
            strokeLinecap="round"
          />
          {penOp > 0 && (
            <rect
              x={1}
              y={1}
              width={CW - 2}
              height={CH - 2}
              rx={14}
              fill="none"
              stroke={G.ink}
              strokeWidth={7}
              pathLength={1}
              strokeDasharray={`${PEN} ${1 - PEN}`}
              strokeDashoffset={PEN - p}
              strokeLinecap="round"
            />
          )}
        </svg>
      )}

      {/* Second usage: title underline short version stroke growth (stays resident after drawing) */}
      {up > 0.001 && (
        <svg
          width={UW}
          height={8}
          style={{ position: 'absolute', left: CX + 32, top: CY + 32 + 24 + 10, overflow: 'visible' }}
        >
          <line
            x1={0}
            y1={4}
            x2={UW}
            y2={4}
            stroke={G.ink}
            strokeWidth={4}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - up}
            strokeLinecap="round"
          />
          {upenOp > 0 && (
            <line
              x1={0}
              y1={4}
              x2={UW}
              y2={4}
              stroke={G.ink}
              strokeWidth={7}
              pathLength={1}
              strokeDasharray={`${PEN * 2} ${1 - PEN * 2}`}
              strokeDashoffset={PEN * 2 - up}
              strokeLinecap="round"
            />
          )}
        </svg>
      )}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
