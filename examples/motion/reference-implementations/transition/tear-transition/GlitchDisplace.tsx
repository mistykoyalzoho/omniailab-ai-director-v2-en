// ---
// name: omniailab-motion-demo-glitch-displace
// description: glitch-displace | Noise Displacement Tear
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// glitch-displace | Noise Displacement Tear
// FakeDashboard A plays to 45f, 45–62f tearing transition: page splits into 16 horizontal strips
// (outer overflow hidden + inner full-page inverse translateY alignment), each strip's translateX
// is driven by h(strip_index*31+f*7) for ±70px jitter, amplitude envelope 0→peak→0 (out-cubic rise,
// linear decay, impact test case). Simultaneously overlays 2 full-page light/dark offset ghosts (+12px dark / -12px bright inverted,
// opacity ≤0.35, grayscale version replacing RGB split). At 58f during jitter attenuation, hard cuts to variant="B",
// jitters another 4f until 62f settling. From 62f, removes mask and outputs B directly (strips/ghosts all conditionally unmounted),
// 62–135f true static for 73f ≥ 40f. Frame determination: h() pseudo-random, no Math.random.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

const STRIPS = 16;
const H = 1080;
const STRIP_H = H / STRIPS; // 67.5
const AMP = 70; // Peak strip offset (spec alternative boosted value, QA needs to spot the tear at a glance)

// In-library standard pseudo-random
const h = (n: number) => {
  const s = Math.sin(n * 127.3) * 43758.5453;
  return s - Math.floor(s);
};

export const GlitchDisplace: React.FC = () => {
  const frame = useCurrentFrame();

  const tearing = frame >= 45 && frame < 62;
  const variant: 'A' | 'B' = frame >= 58 ? 'B' : 'A';

  if (!tearing) {
    // Before 45f A stays static; from 62f B removes mask and is truly static (no transform / filter / ghosts)
    return (
      <AbsoluteFill style={{ background: G.bg }}>
        <FakeDashboard variant={variant} />
      </AbsoluteFill>
    );
  }

  // Amplitude envelope: 45–48f out-cubic surge → plateau → 56–62f linear decay (frame-driven, deterministic)
  const rise = interpolate(frame, [45, 48], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const decay = interpolate(frame, [56, 62], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const env = Math.min(rise, decay);

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* Bottom base full page, preventing background color gaps from horizontal shifting between strips */}
      <AbsoluteFill>
        <FakeDashboard variant={variant} />
      </AbsoluteFill>

      {/* Light/dark offset ghosts (grayscale version of RGB split): +12px darkened / -12px inverted brightened */}
      <AbsoluteFill
        style={{
          transform: 'translateX(12px)',
          opacity: 0.35 * env,
          filter: 'brightness(0.45)',
        }}
      >
        <FakeDashboard variant={variant} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: 'translateX(-12px)',
          opacity: 0.28 * env,
          filter: 'invert(1)',
        }}
      >
        <FakeDashboard variant={variant} />
      </AbsoluteFill>

      {/* 16 horizontal strips: outer clipping, inner full-page inverse translateY alignment + per-frame horizontal jitter */}
      {Array.from({ length: STRIPS }).map((_, i) => {
        const dx = (h(i * 31 + frame * 7) * 2 - 1) * AMP * env;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: i * STRIP_H,
              left: 0,
              width: 1920,
              height: STRIP_H,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: 1920,
                height: H,
                transform: `translate(${dx.toFixed(2)}px, ${-i * STRIP_H}px)`,
              }}
            >
              <FakeDashboard variant={variant} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
