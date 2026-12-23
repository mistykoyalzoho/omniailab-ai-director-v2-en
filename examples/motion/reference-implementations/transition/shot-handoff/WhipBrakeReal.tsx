// ---
// name: omniailab-motion-demo-whip-brake-real
// description: Style-E emergency brake whip-brake -- real card slices horizontal gallery, after whipping past 9 cards
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Style-E emergency brake whip-brake -- real card slices horizontal gallery, after whipping past 9 cards.
// Emergency brake with long-tail slide into the target card (card4-hires, high-res texture).
// Velocity: First 70% of distance takes 12f (blurred), last 30% of distance uses ease-out 48f long tail.
// Timing: 0-30 start hold -> 30-42 full-speed whip -> 42-90 emergency brake slide-in -> 90-130 true stillness.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import layout from '../../_textures/live-layout.json';

export const WHIPBRAKE_DUR = 130;

const RAIL = layout.projects.cards.slice(0, 9); // 9 real cards lined up in sequence
const GAP = 60;
const CARD_W = 460;
const TARGET_I = 9; // 10th position: card4-hires target card
const TOTAL = (TARGET_I + 1) * (CARD_W + GAP);
// End point: target card centered (120 = track start offset)
const END = 120 + TARGET_I * (CARD_W + GAP) + CARD_W / 2 - 960;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  // First 70% of distance 12f, last 30% of distance 48f ease-out long tail
  const dx = interpolate(frame, [30, 42, 90], [0, END * 0.7, END], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: '#f9f6f1', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 340, transform: `translateX(${-dx}px)` }}>
        {RAIL.map((c, k) => (
          <Img
            key={c.file + k}
            src={staticFile(`textures/live/${c.file}`)}
            style={{
              position: 'absolute', left: 120 + k * (CARD_W + GAP), top: 0,
              width: CARD_W, borderRadius: 12,
              boxShadow: '0 4px 16px rgba(31,28,23,0.10)',
            }}
          />
        ))}
        {/* Target card: high-res texture, emergency brake landing point */}
        <Img
          src={staticFile('textures/live/card4-hires.png')}
          style={{
            position: 'absolute', left: 120 + TARGET_I * (CARD_W + GAP), top: -20,
            width: CARD_W, borderRadius: 12,
            boxShadow: '0 10px 32px rgba(31,28,23,0.18)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const WhipBrakeReal: React.FC = () => (
  // Peak ~710px/f: Sampling density configured as "echo spacing <= character height", 20 samples for continuous motion blur
  <CameraMotionBlur shutterAngle={200} samples={20}>
    <Scene />
  </CameraMotionBlur>
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, propagation, or redistribution is strictly prohibited.
