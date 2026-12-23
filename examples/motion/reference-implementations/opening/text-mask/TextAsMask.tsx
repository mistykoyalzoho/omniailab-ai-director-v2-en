// ---
// name: omniailab-motion-demo-text-as-mask
// description: Text video mask (text masking) - kinetic typography
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Text video mask (text masking) - kinetic typography
// Ultra-bold text "SCALE" on a dark background, applying FakeDashboard inside the glyph shapes via CSS alpha mask:
// 0–20f hold to read the backdrop; 20–100f dashboard moves at constant velocity translateX +110→-110 inside the text (scale 1.15);
// 100–130f single bezier segment: mask layer scales up 1→26 to overflow (content layer uses 1/S inverse scaling to prevent distortion),
// while the unmasked fullscreen layer fades in to take over, dashboard 1.15→1.0 returns to center; 130–150f fullscreen static finish.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

const MASK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><text x="960" y="666" font-family="Helvetica, Arial, sans-serif" font-size="360" font-weight="900" letter-spacing="-8" text-anchor="middle" fill="white">SCALE</text></svg>`;
const MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(MASK_SVG)}")`;
// Mask zoom origin: positioned at the vertical stem of the letter L (approx. 61.5%) to ensure the zoom origin stays within the solid stroke
const ORIGIN = '61.5% 50%';

export const TextAsMask: React.FC = () => {
  const f = useCurrentFrame();
  const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

  // Ending transition progress: 100–130f single bezier segment
  const endT = interpolate(f, [100, 130], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  // Dashboard content motion: 20–100f constant drift, 100–130f returning to fullscreen
  const driftX = interpolate(f, [20, 100], [110, -110], clamp);
  const dx = f < 100 ? driftX : interpolate(endT, [0, 1], [-110, 0]);
  const dashS = interpolate(endT, [0, 1], [1.15, 1]);

  // Mask layer zoom-in (content layer inverse scaling to prevent dashboard geometric distortion)
  const maskS = interpolate(endT, [0, 1], [1, 26]);
  // Unmasked fullscreen layer fade-in to ensure a complete takeover
  const cover = interpolate(endT, [0.25, 0.9], [0, 1], clamp);
  // Bottom caption: fades out during transition out
  const caption = interpolate(f, [100, 114], [1, 0], clamp);

  const dashMotion: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    transform: `translateX(${dx}px) scale(${dashS})`,
    transformOrigin: '50% 50%',
  };

  return (
    <div style={{ width: 1920, height: 1080, background: G.ink, position: 'relative', overflow: 'hidden' }}>
      {/* Mask layer: wrapper handles mask + scale; inner uses 1/S inverse scaling to cancel out content deformation */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${maskS})`,
          transformOrigin: ORIGIN,
          WebkitMaskImage: MASK_URL,
          maskImage: MASK_URL,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: '1920px 1080px',
          maskSize: '1920px 1080px',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 / maskS})`, transformOrigin: ORIGIN }}>
          <div style={dashMotion}>
            <FakeDashboard variant="A" />
          </div>
        </div>
      </div>

      {/* Takeover layer: Fullscreen dashboard with the same motion transform, fades in to 1 during transition out */}
      <div style={{ position: 'absolute', inset: 0, opacity: cover }}>
        <div style={dashMotion}>
          <FakeDashboard variant="A" />
        </div>
      </div>

      {/* Bottom caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 90,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: 10,
          color: G.mid,
          opacity: caption,
        }}
      >
        TEXT AS MASK
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
