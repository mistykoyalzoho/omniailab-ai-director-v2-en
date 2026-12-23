// ---
// name: omniailab-motion-demo-smash-cut
// description: smash-cut | Smash cut (noise -> dead silence)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// smash-cut | Smash cut (noise -> dead silence)
// 0–41f Roaring segment: 5 Cards flying past the camera at high speed from multiple directions (screen-space translate + scale 1.5–3
// in-your-face + slight rotate, each card running two staggered passes, the second pass faster = overall still accelerating), background
// FakeDashboard A continuously accelerates inward pushing 1–1.55 with ease-in and rolling rotate 1.8°—
// kinetic momentum peaks right before the cut point. At 42f, a hard cut on a single frame to variant B, a neat, static panoramic view with nothing moving,
// holding static for 93f (>50f). The contrast is the technique itself. Total 135f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, Card, FakeDashboard } from '../../_fixtures/Fixtures';

const CUT = 42; // Hard cut frame: >=42 entirely static

// Each flying card: two passes, the second pass shorter (faster), ease-in ensuring acceleration throughout each journey.
// from/to are off-screen start/end points (center-relative coordinates), in-flight scale 1.5–3 charging into the camera.
type Fly = {
  from: [number, number];
  to: [number, number];
  rot: [number, number]; // Micro-rotation start -> end
  seed: number;
  w: number;
  h: number;
};

const FLIES: Fly[] = [
  { from: [-1400, -120], to: [1400, 60], rot: [-6, 5], seed: 1, w: 440, h: 290 },
  { from: [1400, 180], to: [-1400, -100], rot: [7, -4], seed: 2, w: 400, h: 260 },
  { from: [-300, -900], to: [200, 900], rot: [-3, 8], seed: 3, w: 460, h: 300 },
  { from: [-1300, 800], to: [1300, -750], rot: [5, -7], seed: 4, w: 420, h: 280 },
  { from: [1350, -780], to: [-1350, 820], rot: [-8, 4], seed: 5, w: 480, h: 310 },
];

// kth pass of card i: start = i*4 + k*20, duration 16 / 12 (second pass faster).
// card4's second pass (36–48f) is abruptly truncated by the hard cut at frame 42—hitting the exact note of "never decelerate into the cut point".
const passWindow = (i: number, k: number): [number, number] => {
  const start = i * 4 + k * 20;
  const dur = k === 0 ? 16 : 12;
  return [start, start + dur];
};

const FlyCard: React.FC<{ fly: Fly; i: number; frame: number }> = ({ fly, i, frame }) => {
  // Find currently active pass (two passes)
  let active: [number, number] | null = null;
  for (let k = 0; k < 2; k++) {
    const [s, e] = passWindow(i, k);
    if (frame >= s && frame < e) { active = [s, e]; break; }
  }
  if (!active) return null;
  const [s, e] = active;
  // ease-in: accelerates throughout, faster the closer it gets to the end point
  const p = interpolate(frame, [s, e], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const x = fly.from[0] + (fly.to[0] - fly.from[0]) * p;
  const y = fly.from[1] + (fly.to[1] - fly.from[1]) * p;
  const rot = fly.rot[0] + (fly.rot[1] - fly.rot[0]) * p;
  const scale = 1.5 + 1.5 * p; // 1.5 -> 3 charging into camera
  // Velocity-gated directional motion blur: instantaneous velocity proportional to p under ease-in, faster speed means more blur
  const blur = 1 + 4 * p;
  return (
    <div style={{
      position: 'absolute', left: 960 - fly.w / 2, top: 540 - fly.h / 2,
      transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`,
      filter: `blur(${blur}px)`,
    }}>
      <Card w={fly.w} h={fly.h} seed={fly.seed}
        style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }} />
    </div>
  );
};

export const SmashCut: React.FC = () => {
  const frame = useCurrentFrame();

  // -- Dead silence segment: starting from 42f, variant B neat static panoramic view, no animated properties at all --
  if (frame >= CUT) {
    return <FakeDashboard variant="B" />;
  }

  // -- Roaring segment: background ease-in accelerating push-in + roll, still accelerating 3f before cut point --
  const bgScale = interpolate(frame, [0, CUT], [1, 1.55], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const bgRot = interpolate(frame, [0, CUT], [0, 1.8], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, overflow: 'hidden', position: 'relative' }}>
      <div style={{
        width: 1920, height: 1080,
        transform: `scale(${bgScale}) rotate(${bgRot}deg)`,
        transformOrigin: '50% 50%',
        filter: 'blur(1.5px)', // Background slightly blurred to frame foreground flying cards
      }}>
        <FakeDashboard variant="A" />
      </div>
      {FLIES.map((fly, i) => (
        <FlyCard key={i} fly={fly} i={i} frame={frame} />
      ))}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
