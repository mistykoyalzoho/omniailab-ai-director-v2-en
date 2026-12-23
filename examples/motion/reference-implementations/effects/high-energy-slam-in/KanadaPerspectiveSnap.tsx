// ---
// name: omniailab-motion-demo-kanada-perspective-snap
// description: Kanada Perspective Snap — Yoshinori Kanada-style exaggerated perspective entrance.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Kanada Perspective Snap — Yoshinori Kanada-style exaggerated perspective entrance.
// A card whips into the center of the frame at high speed with fisheye-level exaggerated perspective: container perspective 300→1500px
// (short focal length to long focal length, perspective distortion converges accordingly), card rotate3d(0.5,1,0.1) 58°→0 +
// scale 1.7→1 + translateX -700→0, with a foreground corner bursting out of the frame feel. The moment it settles, it "snaps" flat:
// rotateY overshoots +5° then returns to 0 over 4f; simultaneously a 6px screen shake decays over 2f, and the elongated diagonal shadow collapses into a normal projection.
// During the whipping phase, the entire card has a blur(2px) overlay for speed feel, which is removed immediately upon settling (ensuring frame-by-frame consistency at the tail end).
// Keyframes: 0–18 perspective whip-in (out cubic) → 14–18 rotateY overshoot to +5° →
// 18–22 spring back to 0 + screen shake decay + shadow regularization → 22–130 completely static (≥45f).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, Card, TitleBlock } from '../../_fixtures/Fixtures';

// Deterministic pseudo-random (used for screen shake jitter)
const h = (n: number): number => {
  const s = Math.sin(n * 127.3) * 43758.5453;
  return s - Math.floor(s);
};

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const CARD_W = 520;
const CARD_H = 340;
const CX = (1920 - CARD_W) / 2; // 700
const CY = (1080 - CARD_H) / 2; // 370

export const KanadaPerspectiveSnap: React.FC = () => {
  const frame = useCurrentFrame();

  // 0–18f whip-in main channel (out cubic: abrupt start, slow end, snap-to-stop feel)
  const p = interpolate(frame, [0, 18], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const persp = interpolate(p, [0, 1], [300, 1500]); // Short focal fisheye to long focal convergence
  const angle3d = interpolate(p, [0, 1], [58, 0]); // rotate3d(0.5,1,0.1)
  const scale = interpolate(p, [0, 1], [1.7, 1]);
  const tx = interpolate(p, [0, 1], [-700, 0]);

  // rotateY overshoot channel: 14–18f rushes to +5°, 18–22f "snaps" back to 0
  const rotY =
    frame < 18
      ? interpolate(frame, [14, 18], [0, 5], CLAMP)
      : interpolate(frame, [18, 22], [5, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  // Settling screen shake: starts at 18f with 6px, decays to 0 within 2f (stays 0 after 21f, ensuring true stillness)
  const shakeAmp = frame >= 18 ? interpolate(frame, [18, 21], [6, 0], CLAMP) : 0;
  const shakeX = shakeAmp * (h(frame * 7 + 1) * 2 - 1);
  const shakeY = shakeAmp * (h(frame * 13 + 2) * 2 - 1);

  // Shadow: elongated diagonal shadow during flight phase (large offset, large blur) → converges to normal projection upon settling (18–22f collapse)
  const shOff = frame < 18 ? interpolate(p, [0, 1], [1, 0.35]) : interpolate(frame, [18, 22], [0.35, 0], { ...CLAMP, easing: Easing.out(Easing.quad) });
  const shX = interpolate(shOff, [0, 1], [0, 70]);
  const shY = interpolate(shOff, [0, 1], [8, 52]);
  const shBlur = interpolate(shOff, [0, 1], [14, 36]);
  const shAlpha = interpolate(shOff, [0, 1], [0.16, 0.3]);

  // Whip speed blur: 2px overlay during perspective distortion phase, removed immediately upon settling (18f), no per-frame filters in tail end
  const blur = frame < 18 ? 2 : 0;

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: shakeX, top: shakeY, width: 1920, height: 1080 }}>
        <div style={{ position: 'absolute', left: 120, top: 96 }}>
          <TitleBlock text="KANADA PERSPECTIVE SNAP" size={54} />
        </div>
        {/* Target Slot (dashed box, providing a reference for "where it lands") */}
        <div
          style={{
            position: 'absolute',
            left: CX - 20,
            top: CY - 20,
            width: CARD_W + 40,
            height: CARD_H + 40,
            border: `3px dashed ${G.bar}`,
            borderRadius: 22,
            boxSizing: 'border-box',
          }}
        />
        {/* Perspective container: perspective converges from fisheye to long focal length as it settles */}
        <div style={{ position: 'absolute', left: CX, top: CY, perspective: `${persp}px`, perspectiveOrigin: '30% 50%' }}>
          <div
            style={{
              transform: `translateX(${tx}px) scale(${scale}) rotate3d(0.5, 1, 0.1, ${angle3d}deg) rotateY(${rotY}deg)`,
              transformOrigin: '20% 50%',
              filter: `drop-shadow(${shX}px ${shY}px ${shBlur}px rgba(0,0,0,${shAlpha}))${blur ? ` blur(${blur}px)` : ''}`,
            }}
          >
            <Card w={CARD_W} h={CARD_H} seed={3} />
          </div>
        </div>
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is prohibited.
