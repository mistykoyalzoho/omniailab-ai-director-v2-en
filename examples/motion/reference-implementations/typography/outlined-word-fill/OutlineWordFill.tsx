// ---
// name: omniailab-motion-demo-outline-word-fill
// description: Outline Word Fill — Outline to Solid Fill Hollow text glow fill (motion-lab final version converted to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Outline Word Fill — Outline to Solid Fill Hollow text glow fill (motion-lab final version converted to native Remotion)
// The hollow "Faster" (thin gray outline, medium weight) shrinks and settles into the center from about 3.2x huge size with an ease-in-out motion;
// A huge dashed circle behind it then continuously shrinks from off-screen to surround the text while slowly self-rotating, with horizontal dashed lines on both sides extending inward from the frame edges toward the circle;
// The outline brightens slightly first, then solid white instantly lights up within a single frame (no slow sweep), with a fleeting micro-glow before freezing into pure white.
// Design coordinates 480x270 (DesignStage proportionally scaled), parameter table values are calibrated to this coordinate system.
import React from 'react';
import { DesignStage, E, lerp, rand, seg, useT } from '../../_fixtures/Motion';

export const OUTLINE_WORD_FILL_DURATION = 75; // 2500ms @30fps

// Background micro-dust: position/size/opacity entirely seed-driven, static across frames
const DUST = Array.from({ length: 14 }, (_, i) => ({
  size: 1 + rand(i * 7 + 2) * 1.2,
  opacity: 0.06 + rand(i + 55) * 0.14,
  left: `${rand(i + 13) * 100}%`,
  top: `${rand(i + 29) * 100}%`,
}));

export const OutlineWordFill: React.FC = () => {
  const t = useT();
  // Hollow text shrinks and settles from ~3.2x ease-in-out (original footage 4.83-5.15s)
  const born = seg(t, 0.05, 0.14, E.outCubic);
  const zoom = seg(t, 0.05, 0.19, E.outCubic);
  // Outline brightens slightly just before lighting up (6.4-6.55s)
  const bright = seg(t, 0.66, 0.73, E.outQuad);
  const gv = Math.round(lerp(bright, 86, 145));
  // Dashed circle: appears after text settles, shrinks all the way from off-screen to around the text (5.1-6.6s)
  const cin = seg(t, 0.16, 0.3, E.outQuad);
  const shrink = seg(t, 0.16, 0.76, E.outCubic);
  // Horizontal dashed lines extend inward from frame edges to the circle (5.9-6.5s)
  const ext = seg(t, 0.5, 0.72, E.outCubic);
  // Solid white instantly lights up within a single frame (original footage 6.54-6.56s hard cut, no slow sweep)
  const pop = seg(t, 0.742, 0.762);
  // Fleeting micro-glow, then freezes to pure white
  const flash = pop * (1 - seg(t, 0.762, 0.86, E.outQuad));
  // Note: Original effect.js background is #050505, but sample mp4 measured background level after x264 encoding is rgb(3,3,3)
  // (shadow quantization loss), here we use #030303 based on sample actual level to ensure frame consistency.
  return (
    <DesignStage bg="#030303">
      <div style={{ position: 'absolute', inset: 0, background: '#030303', overflow: 'hidden' }}>
        {/* Background micro-dust */}
        {DUST.map(({ size, opacity, left, top }, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: '50%',
              background: '#fff',
              opacity,
              left,
              top,
            }}
          />
        ))}
        {/* Large dashed circle (SVG, shrinks and settles from off-screen + slow self-rotation) + left/right horizontal dashed lines */}
        <svg
          viewBox="-240 -135 480 270"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          <g transform={`scale(${lerp(shrink, 2.8, 1)}) rotate(${t * 18})`}>
            <circle
              cx={0}
              cy={0}
              r={88}
              fill="none"
              stroke="#7d838e"
              strokeWidth={1}
              strokeDasharray="6 8"
              opacity={cin * 0.85}
            />
          </g>
          <line
            y1={0}
            y2={0}
            x1={-240}
            x2={-240 + ext * 144}
            stroke="#7d838e"
            strokeWidth={1}
            strokeDasharray="5 7"
            opacity={ext}
          />
          <line
            y1={0}
            y2={0}
            x1={240}
            x2={240 - ext * 144}
            stroke="#7d838e"
            strokeWidth={1}
            strokeDasharray="5 7"
            opacity={ext}
          />
        </svg>
        {/* Double-layer text (medium weight, occupies about 30% of frame width): bottom layer outline, top layer solid white */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            fontFamily: '-apple-system,"Helvetica Neue",sans-serif',
            fontSize: 48,
            fontWeight: 500,
            letterSpacing: 0.5,
            lineHeight: 1,
            opacity: born,
            transform: `translate(-50%,-53%) scale(${lerp(zoom, 3.2, 1)})`,
          }}
        >
          <div
            style={{
              color: 'transparent',
              WebkitTextStroke: `1px rgb(${gv - 4},${gv},${gv + 8})`,
              opacity: 1 - pop,
            }}
          >
            Faster
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              color: '#fff',
              opacity: pop,
              textShadow:
                flash > 0.01 ? `0 0 ${flash * 16}px rgba(255,255,255,${flash * 0.45})` : 'none',
            }}
          >
            Faster
          </div>
        </div>
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or redistribution is strictly prohibited.
