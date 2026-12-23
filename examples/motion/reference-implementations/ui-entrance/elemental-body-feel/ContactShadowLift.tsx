// ---
// name: omniailab-motion-demo-contact-shadow-lift
// description: contact-shadow-lift | Contact shadow lift animation
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// contact-shadow-lift | Contact shadow lift animation
// A row of 3 cards on a light background, each being "called out" and lifted sequentially:
// card translateY(-28px) + scale(1.08), with an independent elliptical shadow directly underneath
// synchronously scaling up and fading out—creating a sense of paper lifting off the desk;
// upon landing, the shadow tightens and becomes opaque, with a 2f compression squash (scale 0.99)
// upon touch down. All three cards perform this sequence one by one. Ending with a true rest of >=35f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, Card } from '../../_fixtures/Fixtures';

const outCubic = Easing.out(Easing.cubic);
const inCubic = Easing.in(Easing.cubic);

// Local timeline for each card (local frame t):
// [0,10)   Lift up    out-cubic
// [10,28)  Hover      18f
// [28,36)  Fall back  in-cubic
// [36,38)  Landing squash  scale 0.99
// [38,43)  Rebound    0.99->1.0 out-cubic
// t<0 or t>=43 Fully stationary (rest state)
const LIFT_Y = -28; // Original draft -8 -> increased to -20 -> QA insurance bumped to -28
const LIFT_S = 1.08;

const cardMotion = (t: number) => {
  const y = interpolate(t, [0, 10], [0, LIFT_Y], {
    easing: outCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) + interpolate(t, [28, 36], [0, -LIFT_Y], {
    easing: inCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  let s: number;
  if (t < 28) {
    s = interpolate(t, [0, 10], [1, LIFT_S], {
      easing: outCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
  } else if (t < 38) {
    s = interpolate(t, [28, 36], [LIFT_S, 0.99], {
      easing: inCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
  } else {
    s = interpolate(t, [38, 43], [0.99, 1], {
      easing: outCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
  }

  // Lift progress 0 (on desk) -> 1 (airborne), driving the shadow
  const lift = interpolate(t, [0, 10], [0, 1], {
    easing: outCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) - interpolate(t, [28, 36], [0, 1], {
    easing: inCubic, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return { y, s, lift };
};

const CARD_W = 360;
const CARD_H = 220;
const GAP = 120;
const STARTS = [2, 42, 82]; // Three cards called out sequentially with 40f intervals; final animation ends at f125, leaving 35f of true rest

export const ContactShadowLift: React.FC = () => {
  const frame = useCurrentFrame();
  const rowW = CARD_W * 3 + GAP * 2;
  const left0 = (1920 - rowW) / 2;
  const top = (1080 - CARD_H) / 2 - 20;

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      {/* Fake dashboard-style top bar to give the light background a sense of scene context */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 84, background: G.panel, borderBottom: `2px solid ${G.line}`, display: 'flex', alignItems: 'center', padding: '0 48px', gap: 24, boxSizing: 'border-box' }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: G.side }} />
        <div style={{ height: 18, width: 220, background: G.bar, borderRadius: 9 }} />
        <div style={{ marginLeft: 'auto', width: 36, height: 36, borderRadius: 18, background: G.mid }} />
      </div>

      {[0, 1, 2].map((i) => {
        const t = frame - STARTS[i];
        const { y, s, lift } = cardMotion(t);
        const x = left0 + i * (CARD_W + GAP);

        // Independent contact shadow (not box-shadow): radial gradient ellipse directly underneath the card
        const shScale = 1 + 0.72 * lift;     // 1.0 -> 1.72 (further exaggerated contrast)
        const shOpacity = 0.55 - 0.37 * lift; // 0.55 -> 0.18
        const shW = CARD_W * 0.88;
        const shH = 44;

        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                left: x + (CARD_W - shW) / 2,
                top: top + CARD_H - shH / 2 - 4,
                width: shW,
                height: shH,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 42%, rgba(0,0,0,0) 72%)',
                transform: `scale(${shScale})`,
                opacity: shOpacity,
              }}
            />
            <Card
              w={CARD_W}
              h={CARD_H}
              seed={i + 2}
              style={{
                position: 'absolute',
                left: x,
                top,
                boxShadow: 'none',
                transform: `translateY(${y}px) scale(${s})`,
              }}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is prohibited.
