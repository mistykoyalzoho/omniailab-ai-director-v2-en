// ---
// name: omniailab-motion-demo-flying-words
// description: Crossing the Sea of Words — Flying Words Deep Tunnel of Words (motion-lab final version converted to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Crossing the sea of words — Flying Words word depth tunnel (motion-lab final version converted to native Remotion)
// The placeholder words are generated in the distance and pass by the camera along the z-axis. The transparency is [0,1,0.5,0.2,0]
// The life cycle curve changes to form a 3D word tunnel; the camera does not move, the elements move, and the spawn is completely deterministic and seamless from beginning to end.
// The vocabulary list can be replaced as a whole with project keywords. Design coordinates 480×270 (DesignStage scaled up).
import React from 'react';
import { DesignStage, lerp, rand, useT } from '../../_fixtures/Motion';

export const FLYING_WORDS_DURATION = 180; // 6000ms @30fps

// Placeholder word list: Just replace it with the project's own keywords. The number of words/word length is close and it will not affect the rhythm.
const WORDS = ['Motion', 'Layout', 'Camera', 'Stagger', 'Easing', 'Beat', 'Keyframe', 'Blur',
  'Scale', 'Transform', 'Rotate', 'Parallax', 'Opacity', 'Depth', 'Tween', 'Loop',
  'Spring', 'Delay', 'Fade', 'Composite', 'Grid', 'Pivot'];
const N = WORDS.length;

// The static attributes of each word are all determined by rand(seed) (the seed is consistent with the original and can be reproduced across renderings)
const ITEMS = WORDS.map((w, i) => {
  const hue = 200 + rand(i * 11) * 130;
  // The angle is spread according to the golden angle + the radius avoids the center to prevent the nearby areas from being piled together into a ball.
  const a = i * 2.39996 + rand(i * 7 + 1) * 0.8;
  const r = 82 + rand(i * 13 + 2) * 165;
  return {
    text: w,
    fontSize: 20 + rand(i + 3) * 16,
    color: `hsl(${hue},${58 + rand(i + 5) * 30}%,${70 + rand(i + 9) * 18}%)`,
    textShadow: `0 0 16px hsla(${hue},90%,66%,.45)`,
    x: Math.cos(a) * r,
    y: Math.sin(a) * r * 0.6,
    rz: (rand(i + 21) - 0.5) * 14,
    ph: i / N,
  };
});

// Life cycle transparency curve: [0,1,0.5,0.2,0] piecewise linear
const OP = [0, 1, 0.5, 0.2, 0];
const OT = [0, 0.25, 0.6, 0.85, 1];
const curve = (u: number) => {
  for (let k = 0; k < 4; k++) {
    if (u <= OT[k + 1]) {
      const p = (u - OT[k]) / (OT[k + 1] - OT[k]);
      return OP[k] + (OP[k + 1] - OP[k]) * p;
    }
  }
  return 0;
};

const CYCLES = 2; // Integer circle → t=0/t=1 The picture is consistent

export const FlyingWords: React.FC = () => {
  const t = useT();
  return (
    // Use percentages for the gradient base → Place it on the outer bg of the DesignStage and rasterize it natively at the composite resolution
    // (Consistent with the smoothness of the original rendering DPR=4; drawing a large gradient in the scaling container will produce a 4px wide color band)
    <DesignStage bg="radial-gradient(60% 60% at 50% 50%,#131a2c,#05060b 75%)">
      {/* Scene: perspective camera (perspective zooms in with DesignStage) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1100,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
          }}
        >
          {ITEMS.map((it, i) => {
            const u = (t * CYCLES + it.ph) % 1;
            const z = lerp(u, -1750, 800); // Spawn far away → passing by
            const drift = 0.5 + u * 1.35; // gather in the distance, The closer it gets, the more it spreads out
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  transformOrigin: '50% 50%',
                  whiteSpace: 'nowrap',
                  fontWeight: 800,
                  fontSize: it.fontSize,
                  lineHeight: 1,
                  fontFamily: "-apple-system,'Segoe UI',sans-serif",
                  letterSpacing: '0.5px',
                  color: it.color,
                  textShadow: it.textShadow,
                  margin: '-14px 0 0 -60px',
                  transform: `translate3d(${it.x * drift}px,${it.y * drift}px,${z}px) rotateZ(${it.rz}deg)`,
                  opacity: curve(u),
                  filter: u > 0.86 ? `blur(${(u - 0.86) * 26}px)` : 'none',
                }}
              >
                {it.text}
              </div>
            );
          })}
        </div>
        {/* Central halo, strengthening the "end of the tunnel" (DOM order after the word → stacked on top) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 220,
            height: 220,
            margin: -110,
            borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(120,150,255,.22),transparent 68%)',
            filter: 'blur(6px)',
            opacity: 0.75 + Math.sin(t * Math.PI * 4) * 0.12,
          }}
        />
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

