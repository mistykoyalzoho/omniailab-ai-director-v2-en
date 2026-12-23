// ---
// name: omniailab-motion-demo-font-weight-pump
// description: Font-weight-pump—Title strokes thicken and spring back with the beat, making the text dance along with the kick drum.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Font-weight-pump—Title strokes thicken and spring back with the beat, making the text dance along with the kick drum.
// Beats every 20f: hit frames 30/50/70/90/110. On hit, -webkit-text-stroke jumps 0→10px
// instantly, followed by a 10f power decay (1-t/10)^0.8 springing back to 0; fontWeight jumps
// discretely from 400→900 in the hit window (env>0.15), paired with continuous stroke decay for
// a smooth "continuous thickening" reading. Beats 3 and 5 (frames 70/110) are accented, with an
// extra scaleX 1→1.08 tied to the decay (transform scaling does not alter layout). 5 beat dots
// at the bottom serve as beat references.
// Structure: 0–29f static hold; 30–119f five-beat pulse; 120–139f true static outro (20f, 110+10=120 with no residue).
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G } from '../../_fixtures/Fixtures';

const BEATS = [30, 50, 70, 90, 110];
const ACCENTS = new Set([2, 4]); // Accents on the 3rd and 5th beats
const DECAY = 10; // Number of decay frames

// 10f power decay envelope after a hit: t=0 → 1, t>=10 → exactly 0 (ensures true static outro)
const envAt = (frame: number, beat: number) => {
  const t = frame - beat;
  if (t < 0 || t >= DECAY) return 0;
  return Math.pow(1 - t / DECAY, 0.8);
};

export const FontWeightPump: React.FC = () => {
  const frame = useCurrentFrame();

  // Only one active beat is possible (beat interval 20f > decay 10f), take the maximum envelope and its beat index
  let env = 0;
  let activeBeat = -1;
  BEATS.forEach((b, i) => {
    const e = envAt(frame, b);
    if (e > env) {
      env = e;
      activeBeat = i;
    }
  });

  const strokeW = 10 * env; // Continuous decay for stroke thickness
  const weight = env > 0.15 ? 900 : 400; // Discrete font weight jump within the hit window
  const accent = activeBeat >= 0 && ACCENTS.has(activeBeat);
  const scaleX = accent ? 1 + 0.08 * env : 1; // Widen by one notch on accent beats

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Helvetica, Arial, sans-serif',
      }}
    >
      {/* Fixed-width centered container; transform scaling does not alter layout */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontSize: 150,
            fontWeight: weight,
            color: G.ink,
            letterSpacing: 6,
            whiteSpace: 'nowrap',
            WebkitTextStroke: `${strokeW}px ${G.ink}`,
            transform: `scaleX(${scaleX})`,
            transformOrigin: 'center center',
          }}
        >
          PUMP IT UP
        </div>
      </div>

      {/* Bottom beat dots: 5 in total. The dot corresponding to the active beat flashes ink and scales up */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 130,
          width: 1920,
          display: 'flex',
          justifyContent: 'center',
          gap: 56,
        }}
      >
        {BEATS.map((b, i) => {
          const e = envAt(frame, b);
          const dotOpacity = e > 0.02 ? Math.min(1, 0.3 + e * 1.2) : 0;
          const dotScale = 1 + 0.8 * e;
          return (
            <div
              key={i}
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                background: G.line,
                position: 'relative',
                transform: `scale(${dotScale})`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 13,
                  background: G.ink,
                  opacity: dotOpacity,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
