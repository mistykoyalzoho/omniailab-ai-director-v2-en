// ---
// name: omniailab-motion-demo-card-stack
// description: Card Stack — Card Stack 3D fan expansion (motion-lab final version converted to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Card stack — Card Stack 3D fan expansion (motion-lab final version converted to native Remotion)
// 8 cards spring from under the screen (stagger 3 frames), stacked into a pile and fanned out: each card
// (i-3.5)*8° rotation + traverse + z regress to form a 3D sector. The entrance animation and the fan-shaped final state offset are layered and superimposed.
// The design coordinates are 480×270 (DesignStage scaled up), and the parameter table values ​​are calibrated with this coordinate system.
import React from 'react';
import { DesignStage, E, lerp, rand, seg, useT } from '../../_fixtures/Motion';

export const CARD_STACK_DURATION = 126; // 4200ms @30fps

const N = 8;
const HUES = [222, 238, 254, 270, 286, 302, 318, 334];
const GLYPHS = ['◆', '●', '▲', '■', '✦', '◐', '◇', '○'];

export const CardStack: React.FC = () => {
  const t = useT();
  return (
    <DesignStage bg="#0a0b10">
      {/* 3D scene container: perspective 900px for card translateZ to regress to produce depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#0a0b10',
          perspective: '900px',
          overflow: 'hidden',
        }}
      >
        {Array.from({ length: N }, (_, i) => {
          const hue = HUES[i];
          // Admission: spring pops in under the screen, stagger 3 frames (0.033/picture)
          const inT = seg(t, 0.02 + i * 0.033, 0.02 + i * 0.033 + 0.3);
          const y = lerp(E.spring(inT, 0.3), 300, 0);
          // Sector shape: expand at one time after all members are in position (static final state offset × expansion progress)
          const fan = seg(t, 0.55, 0.8, E.inOutCubic);
          const k = i - (N - 1) / 2;
          const rot = k * 8 * fan;
          const tx = k * 34 * fan;
          const tz = -10 * Math.abs(k) * fan;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 110,
                height: 150,
                // The original collection page is content-box: 1px border extension, the card actually occupies 112×152
                boxSizing: 'content-box',
                margin: '-85px 0 0 -55px',
                borderRadius: 12,
                transformOrigin: '50% 130%',
                background: `linear-gradient(165deg,hsl(${hue},45%,26%),hsl(${hue},55%,14%))`,
                border: `1px solid hsla(${hue},60%,60%,.35)`,
                boxShadow: '0 12px 34px rgba(0,0,0,.5)',
                transform: `translate3d(${tx}px,${y}px,${tz}px) rotate(${rot}deg)`,
                opacity: Math.min(1, inT * 4),
                zIndex: 20 - Math.abs(k * 2),
              }}
            >
              {/* Card surface decoration: two information strips (the width is deterministically random using rand, and the seed is consistent with the source) + centering symbol */}
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  top: 14,
                  width: 40 + rand(i) * 40,
                  height: 8,
                  borderRadius: 4,
                  background: `hsla(${hue},70%,70%,.8)`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  top: 30,
                  width: 26 + rand(i + 9) * 30,
                  height: 6,
                  borderRadius: 3,
                  background: `hsla(${hue},40%,60%,.4)`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '62%',
                  transform: 'translate(-50%,-50%)',
                  fontSize: 30,
                  color: `hsla(${hue},80%,75%,.9)`,
                }}
              >
                {GLYPHS[i]}
              </div>
            </div>
          );
        })}
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

