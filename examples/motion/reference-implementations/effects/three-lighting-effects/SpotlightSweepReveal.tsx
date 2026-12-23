// ---
// name: omniailab-motion-demo-spotlight-sweep-reveal
// description: Reference implementation -- reference-implementations/effects/three-lighting-effects/SpotlightSweepReveal.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

// spotlight-sweep-reveal: Spotlight swinging text reveal
// Dark background #2a2a28, two-line title persistent at opacity 0.07; bright version uses radial-gradient mask for the same text,
// light beam x oscillates via sin sweeping two full cycles (period ~55f), full text brightens and freezes after f110,
// light beam/cone linearly fades out and unmounts when f>=125, true still frame for 35f from 125-160.

const BG = '#2a2a28';
const INKW = '#f5f5f3';

const CX = 960;
const CY = 540;
const AMP = 560; // Sweep amplitude
const PERIOD = 55; // Frames per single sweep cycle
const SWEEP_END = 110; // End of two sweep cycles
const REVEAL_END = 125; // Brightening complete, true still frame afterwards

const textStyle: React.CSSProperties = {
  fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
  fontSize: 150,
  fontWeight: 800,
  lineHeight: 1.15,
  letterSpacing: '0.04em',
  color: INKW,
  textAlign: 'center',
  whiteSpace: 'pre',
};

const TitleText: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
    <div style={textStyle}>{'SPOTLIGHT\nON'}</div>
  </AbsoluteFill>
);

export const SpotlightSweepReveal: React.FC = () => {
  const f = useCurrentFrame();

  // Spotlight x: sin oscillation, stops at center after two cycles
  const sweepF = Math.min(f, SWEEP_END);
  const x = CX + AMP * Math.sin((2 * Math.PI * sweepF) / PERIOD);

  // Full text brighten (diffusion feel out-cubic)
  const brighten = interpolate(f, [SWEEP_END, REVEAL_END], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  // Spotlight/light cone fade out (linear)
  const fadeOut = interpolate(f, [SWEEP_END, REVEAL_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sweepAlive = f < REVEAL_END; // Conditional unmount to ensure true stillness at the end

  const maskGrad = `radial-gradient(circle 380px at ${x}px ${CY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0) 100%)`;

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      {/* Persistent dark version text */}
      <AbsoluteFill style={{ opacity: 0.07 }}>
        <TitleText />
      </AbsoluteFill>

      {sweepAlive && (
        <>
          {/* Light cone: narrows from the top down to the spotlight */}
          <AbsoluteFill
            style={{
              opacity: fadeOut,
              clipPath: `polygon(${CX - 70}px -40px, ${CX + 70}px -40px, ${x + 420}px ${CY + 230}px, ${x - 420}px ${CY + 230}px)`,
              background:
                'linear-gradient(to bottom, rgba(245,245,243,0.16), rgba(245,245,243,0.03) 85%, rgba(245,245,243,0) 100%)',
            }}
          />
          {/* Soft light beam falling on the dark wall */}
          <AbsoluteFill
            style={{
              opacity: fadeOut,
              background: `radial-gradient(circle 460px at ${x}px ${CY}px, rgba(245,245,243,0.22) 0%, rgba(245,245,243,0.08) 55%, rgba(245,245,243,0) 100%)`,
            }}
          />
          {/* Bright version text with frame-animated radial mask */}
          <AbsoluteFill
            style={{
              opacity: fadeOut === 1 ? 1 : Math.max(fadeOut, 0),
              WebkitMaskImage: maskGrad,
              maskImage: maskGrad,
            }}
          >
            <TitleText />
          </AbsoluteFill>
        </>
      )}

      {/* Fully bright freeze layer */}
      <AbsoluteFill style={{ opacity: brighten }}>
        <TitleText />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
