// ---
// name: omniailab-motion-demo-countdown-arc-scatter
// description: Arc countdown -- Countdown Arc dial-number sweep (final motion-lab version ported to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Arc countdown -- Countdown Arc dial-number sweep (final motion-lab version ported to native Remotion)
// White dial: equal-sized dark numerals sit tangentially along one broad arc; the dial sweeps ~96° and decelerates to a sharp stop (numerals
// fade in/out at the arc ends according to angular position), while short tick marks return upright; "5" stops at the apex, then becomes the title's first character,
// "min / to / install" fade in word by word with blur; the final whole word changes to the accent color (retaining the final-two-letter color treatment).
// Design coordinates 480×270 (uniformly scaled by DesignStage); parameter values use this coordinate system.
import React from 'react';
import { DesignStage, E, lerp, seg, useT } from '../../_fixtures/Motion';

export const COUNTDOWN_ARC_SCATTER_DURATION = 33; // 1100ms @30fps

const INK = '#17181c';
const ACCENT_RGB = [59, 130, 246]; // #3b82f6
const R0 = 150; // Arc radius
const SP = 24; // Angular spacing between adjacent numerals
// i=6 is "5"; its angle returns to zero at the arc apex when it settles
const NUMS = [45, 35, 28, 22, 17, 10, 5, 4, 3];
// Target position of "5" (relative to pivot)
const TARGET = { x: -148, y: -30 };

// Shared typeface for numerals/title
const NUM_FONT: React.CSSProperties = {
  color: INK,
  fontWeight: 600,
  fontSize: 40,
  letterSpacing: '-0.5px',
  whiteSpace: 'nowrap',
};

// Timing windows for word-by-word blur fades: min → to → install
const WORDS: { text: string; mr: number; win: [number, number] }[] = [
  { text: 'min', mr: 11, win: [0.54, 0.68] },
  { text: 'to', mr: 11, win: [0.62, 0.78] },
  { text: 'install', mr: 0, win: [0.7, 0.9] },
];

const mix = (k: number, a: number, b: number) => Math.round(lerp(k, a, b));

export const CountdownArcScatter: React.FC = () => {
  const t = useT();
  // Dial sweep: +96° → 0°, outCubic deceleration to a sharp stop
  const rot = lerp(seg(t, 0, 0.52, E.outCubic), 96, 0);
  const hand = seg(t, 0.52, 0.7, E.inOutCubic); // Translation of "5" into its final position
  const out = seg(t, 0.5, 0.7, E.inQuad); // Other numerals fade out in place
  // Final whole word (final-two-letter treatment) changes to accent color #17181c → ACCENT
  const bl = seg(t, 0.84, 0.98);
  return (
    <DesignStage bg="#fff">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#fff',
          overflow: 'hidden',
          fontFamily: '-apple-system,system-ui,sans-serif',
        }}
      >
        {/* pivot: positioning origin for every element */}
        <div style={{ position: 'absolute', left: '50%', top: '58%', width: 0, height: 0 }}>
          {NUMS.map((n, i) => {
            const is5 = n === 5;
            const pa = (i - 6) * SP + rot; // Current angular position
            const rad = (pa * Math.PI) / 180;
            let x = Math.sin(rad) * R0;
            let y = -Math.cos(rad) * R0;
            let rSelf = pa; // Tangential layout: rotate with angular position
            let op = Math.max(0, Math.min(1, (70 - Math.abs(pa)) / 22)); // Fade in/out at both arc ends
            if (is5) {
              x = lerp(hand, x, TARGET.x);
              y = lerp(hand, y, TARGET.y);
              rSelf *= 1 - hand;
            } else {
              op *= 1 - out;
            }
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  ...NUM_FONT,
                  opacity: op,
                  transform: `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${rSelf}deg)`,
                  // Keep "5" sharp; other numerals blur as they fade
                  filter: is5 ? undefined : `blur(${out * 3}px)`,
                }}
              >
                {n}
              </div>
            );
          })}
          {/* Short dial pointer (thin dark line, returns upright as dial rotates) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 0,
              height: 0,
              transform: `rotate(${rot * 0.35}deg)`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: -1.5,
                top: -101,
                width: 3,
                height: 26,
                borderRadius: 2,
                background: INK,
                opacity: 1 - out,
              }}
            />
          </div>
          {/* Title (positioned relative to pivot, neutral placeholder copy); "5" settles at its left edge */}
          <div
            style={{
              position: 'absolute',
              left: -124,
              top: -30,
              transform: 'translateY(-50%)',
              ...NUM_FONT,
            }}
          >
            {WORDS.map(({ text, mr, win }, k) => {
              const p = seg(t, win[0], win[1], E.outCubic);
              const isLast = k === WORDS.length - 1;
              return (
                <span
                  key={k}
                  style={{
                    display: 'inline-block',
                    marginRight: mr || undefined,
                    opacity: p,
                    filter: `blur(${(1 - p) * 6}px)`,
                    color: isLast
                      ? `rgb(${mix(bl, 23, ACCENT_RGB[0])},${mix(bl, 24, ACCENT_RGB[1])},${mix(bl, 28, ACCENT_RGB[2])})`
                      : undefined,
                  }}
                >
                  {text}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) -- Unauthorized copying, distribution, or redistribution is prohibited.

