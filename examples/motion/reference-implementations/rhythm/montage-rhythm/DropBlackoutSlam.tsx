// ---
// name: omniailab-motion-demo-drop-blackout-slam
// description: Drop-blackout-slam — A rhythm technique inspired by EDM concert blackouts:
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
// operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Drop-blackout-slam — A rhythm technique inspired by EDM concert blackouts:
// Frames 0–49: Fake dashboard plays normally (breathing scale 1.0↔1.02) + bottom-right beat marker flashes every 12f;
// Frames 50–61: Cut to pure black #0c0c0c for exactly 12f of absolute silence, completely empty screen (all build-up relies on this single silent beat);
// Frame 62: Large white title "DROP" slams from scale 1.35 to 1.0 (5f cubic out), simultaneous full-screen
// 10px screen shake with exponential decay (τ≈2.5f, settles in ~12f), background changes to G.ink with a bright ring rapidly expanding
// and dissolving from the center; fully static from frame ~80 to 130, ending with ≥40f of true stillness.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

// Frame-determined pseudo-random (strict rule: Math.random is forbidden)
const h = (n: number) => {
  const s = Math.sin(n * 127.3) * 43758.5453;
  return s - Math.floor(s);
};

const BLACK_IN = 50; // Cut-to-black frame
const SLAM = 62; // Slam-in frame

export const DropBlackoutSlam: React.FC = () => {
  const f = useCurrentFrame();

  // ===== Section 1: Frames 0–49 Normal Playback =====
  if (f < BLACK_IN) {
    // Breathing scale 1.0↔1.02, period 48f
    const breathe = 1.01 + 0.01 * Math.sin((f / 48) * Math.PI * 2);
    // Beat marker: flashes every 12f (bright for 4f, then decays)
    const beatPhase = f % 12;
    const beatOn = interpolate(beatPhase, [0, 1, 5], [0.25, 1, 0.25], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const beatScale = interpolate(beatPhase, [0, 1, 5], [1, 1.5, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return (
      <div style={{ width: 1920, height: 1080, background: G.bg, overflow: 'hidden', position: 'relative' }}>
        <div style={{ width: 1920, height: 1080, transform: `scale(${breathe})`, transformOrigin: '50% 50%' }}>
          <FakeDashboard variant="B" />
        </div>
        {/* Bottom-right beat marker */}
        <div
          style={{
            position: 'absolute',
            right: 56,
            bottom: 48,
            width: 36,
            height: 36,
            borderRadius: 18,
            background: G.ink,
            opacity: beatOn,
            transform: `scale(${beatScale})`,
          }}
        />
      </div>
    );
  }

  // ===== Section 2: Frames 50–61 Pure Black Silence, Completely Empty Screen =====
  if (f < SLAM) {
    return <div style={{ width: 1920, height: 1080, background: '#0c0c0c' }} />;
  }

  // ===== Section 3: Slam-in Starting from Frame 62 =====
  const t = f - SLAM;

  // Title: scale 1.35 → 1.0, 5f cubic out
  const slamScale = interpolate(t, [0, 5], [1.35, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Screen shake: 10px exponential decay, τ≈2.5f, settles in ~12f; t≥14 forces zero to ensure true stillness at the end
  const amp = t >= 14 ? 0 : 10 * Math.exp(-t / 2.5);
  const shakeX = amp === 0 ? 0 : (h(f * 3.7 + 1) - 0.5) * 2 * amp;
  const shakeY = amp === 0 ? 0 : (h(f * 7.1 + 2) - 0.5) * 2 * amp;

  // Bright ring: rapidly expands and dissipates from the center, completes in ~16f (after t≥16, opacity=0 and no longer rendered)
  const ringR = interpolate(t, [0, 16], [80, 900], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ringOpacity = interpolate(t, [0, 3, 16], [0.85, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, background: G.ink, overflow: 'hidden', position: 'relative' }}>
      <div
        style={{
          width: 1920,
          height: 1080,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Bright ring: rapid expansion and dissipation */}
        {t < 16 && (
          <div
            style={{
              position: 'absolute',
              left: 960 - ringR,
              top: 540 - ringR,
              width: ringR * 2,
              height: ringR * 2,
              borderRadius: '50%',
              border: '10px solid #ffffff',
              opacity: ringOpacity,
            }}
          />
        )}
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: 340,
            color: '#ffffff',
            letterSpacing: -6,
            transform: `scale(${slamScale})`,
            lineHeight: 1,
          }}
        >
          DROP
        </div>
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
