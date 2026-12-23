// ---
// name: omniailab-motion-demo-smear-multiples
// description: Afterimage clone (afterimage clone) - smear frame multiple afterimages.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Afterimage clone (afterimage clone) - smear frame multiple afterimages.
// When the card moves horizontally at high speed, 4 "countable" translucent complete clones are dragged behind it (each takes the current frame minus k*2 frames)
// The position at time, the same interpolation function is evaluated by changing the frame number, the natural frame is determined), and the continuous blur with motion blur
// phase difference. The clone is only visible when the body speed is >25px/f (speed = position difference between adjacent frames).
// Keyframes: 0–25 left slot hold → 25–37 traverse 900px (inOut cubic with 3% overshoot) →
// 35–38 Delayed clone shrinks to 0 and closes into the main body + opacity returns to zero → 37–43 Overshoot rebound → 43–130 Full stop.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, Card, TitleBlock } from '../../_fixtures/Fixtures';

const X0 = 240; // Left slot card left edge
const X1 = 1140; // Right slot card left edge(traverse 900px)
const OVER = 27; // 3% overshoot
const Y = 380; // top of card(Center vertically 1080-320)

// Body position: 25–37 traverse to the overshoot point at high speed, 37–43 rebound and sit down, then remain constant → frame determined
const posAt = (f: number): number =>
  f < 37
    ? interpolate(f, [25, 37], [X0, X1 + OVER], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      })
    : interpolate(f, [37, 43], [X1 + OVER, X1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

const Slot: React.FC<{ x: number }> = ({ x }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 20,
      top: Y - 20,
      width: 520,
      height: 360,
      border: `3px dashed ${G.bar}`,
      borderRadius: 20,
      boxSizing: 'border-box',
    }}
  />
);

export const SmearMultiples: React.FC = () => {
  const frame = useCurrentFrame();
  const bodyX = posAt(frame);
  // Body speed = position difference between adjacent frames; only render clone if >25px/f
  const speed = Math.abs(posAt(frame) - posAt(frame - 1));
  const speedGate = interpolate(speed, [25, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Position and close: 35–38 The clone delay shrinks to 0 within three frames (position slides to the main body) + opacity returns to zero
  const cv = interpolate(frame, [35, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const convergeFade = frame >= 35 ? 1 - cv : 0;

  const ghostOps = [0.45, 0.3, 0.18, 0.09];

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="SMEAR MULTIPLES" size={54} />
      </div>
      <Slot x={X0} />
      <Slot x={X1} />
      {/* 4 clones: The k-th one takes the position of frame - k*2 frame time; the closing period delay × (1-cv) shrinks to 0 */}
      {ghostOps.map((baseOp, i) => {
        const k = i + 1;
        const gx = posAt(frame - k * 2 * (1 - cv));
        const op = baseOp * Math.max(speedGate, convergeFade);
        if (op <= 0.001) return null;
        return (
          <div key={k} style={{ position: 'absolute', left: gx, top: Y, opacity: op }}>
            <Card w={480} h={320} seed={5} />
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: bodyX, top: Y }}>
        <Card w={480} h={320} seed={5} />
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

