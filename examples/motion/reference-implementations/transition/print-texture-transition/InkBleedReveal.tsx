// ---
// name: omniailab-motion-demo-ink-bleed-reveal
// description: Ink-bleed reveal - ink transition (track matte method).
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Ink-bleed reveal - ink transition (track matte method).
// Old scene: G.bg paper background + centered TitleBlock "BEFORE"; New scene FakeDashboard(A) placed into
// SVG <foreignObject>, wrapped with <maskId>: center shifted to upper left (800, 420) white circle as track matte.
// The circle itself is wrapped with feTurbulence (baseFrequency 0.02, octaves 3, seed 7 fixed) +
// feDisplacementMap (scale 60→160 growing per frame) to create tentacle-like bleeding edges - filter only affects
// the mask shape, new scene content remains sharp throughout. Frames 0-20 hold old scene; frames 20-98 radius
// 0→1450 (Easing.out(quad)) plus ±8% low-frequency sinusoidal perturbation (frames 78-98 perturbation decays to 0,
// bleeding fills the entire screen); frames 100-130 remove mask and directly lay out new scene, truly static for 30f.
import React, { useId } from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard, TitleBlock } from '../../_fixtures/Fixtures';

export const InkBleedReveal: React.FC = () => {
  const frame = useCurrentFrame();
  // Filter/mask IDs generated per instance to prevent cross-talk in multi-instance scenes (useId's «:» is invalid in url(), needs cleaning)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bleedId = `inkBleed-${uid}`;
  const maskId = `inkMask-${uid}`;

  // Ink drop landing point: upper-left of screen center
  const cx = 800;
  const cy = 420;

  // Base radius: frames 20–98, 0 → 1450px (farthest corner ~1300px + bleed displacement margin 150px)
  const baseR = interpolate(frame, [20, 98], [0, 1450], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ±8% low-frequency sinusoidal perturbation = uneven bleeding speed; frames 78–98 amplitude decays to 0 to ensure true stillness after full coverage
  const wobbleEnv = interpolate(frame, [78, 98], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const r = Math.max(0, baseR * (1 + 0.08 * Math.sin(frame * 0.32) * wobbleEnv));

  // Bleed edge divergence: displacement scale 60 → 160 (edges bleed and scatter more, longer fingertip branching)
  const dispScale = interpolate(frame, [20, 98], [60, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // From frame 100 mask is fully white: remove SVG and render new scene directly, ensuring pixel-perfect true stillness at the end
  const settled = frame >= 100;

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      {/* Old scene: paper background + BEFORE title */}
      <div style={{ position: 'absolute', inset: 0, background: G.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <TitleBlock text="BEFORE" size={120} />
      </div>

      {settled ? (
        <div style={{ position: 'absolute', inset: 0 }}>
          <FakeDashboard variant="A" />
        </div>
      ) : (
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, display: 'block' }}
        >
          <defs>
            {/* Filter is only attached to the mask circle - it warps the matte edge, not the picture content */}
            <filter id={bleedId} x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={dispScale} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
              <rect x="0" y="0" width="1920" height="1080" fill="black" />
              {r > 0.5 && <circle cx={cx} cy={cy} r={r} fill="white" filter={`url(#${bleedId})`} />}
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <foreignObject x="0" y="0" width="1920" height="1080">
              <FakeDashboard variant="A" />
            </foreignObject>
          </g>
        </svg>
      )}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary dissemination is strictly prohibited.
