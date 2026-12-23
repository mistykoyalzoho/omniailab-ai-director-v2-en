// ---
// name: omniailab-motion-demo-letterform-zoom
// description: Reference implementation — reference-implementations/transition/fly-through-transition/LetterformZoom.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
// operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import React, { useId } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

// letterform-zoom [transition]: The counter of the giant title "DASH" reveals the new page as the camera zooms in rapidly.
// The moment the triangular counter of the letter 'A' fills the entire screen, the new page takes over, and the remaining strokes slide out of frame.
// Structure: Bottom layer FakeDashboard B sits statically in full screen (subtle dolly); upper layer "beige cover plate" uses
// an SVG <mask> (white background + black text) to cut a hole at the glyphs — revealing B through the hole;
// the entire cover plate group undergoes an exponential scale 1→28 (60f, slow in the first 20f, steep in the last 40f) centered on the A counter's center (transform-origin).
// Once scale passes the threshold, the cover plate quickly exits = removing the mask, and B takes over full screen.

const FS = 560; // Title font size
// A counter (triangular hole) center: estimated from Helvetica Bold metrics —
// "DASH" total width ≈ 2.833em, centering start x≈167, A occupies 571–975 → counter center x≈773;
// Baseline y=741 (uppercase centered), counter is approx. 0.42em above baseline → y≈508.
const ORIGIN = { x: 773, y: 508 };
const BASELINE = 741;
const ZOOM_MAX = 28;

const titleFont: React.CSSProperties = {
  fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif',
  fontWeight: 900,
  fontSize: FS,
};

export const LetterformZoom: React.FC = () => {
  const frame = useCurrentFrame();
  // Generate mask ID per instance to avoid cross-referencing in multiple instances on the same screen (useId's «:» is invalid in url(), needs cleaning)
  const cutId = `lfz-cut-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  // 0–25f establish hold; 25–85f zoom in. Slow start bezier layered with exponential scale = slow first half, steep second half
  const t = interpolate(frame, [25, 85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.6, 0, 0.85, 0.5),
  });
  const scale = Math.pow(ZOOM_MAX, t); // Exponential push: proportional "warp-speed" feel

  // Scale passes threshold (hole has filled the middle of the screen) → remaining strokes of the cover plate fly off-screen and exit (remove mask)
  const plateOpacity = interpolate(scale, [15, 24], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Motion blur: expected visual blur amount increases with the push; CSS filter is magnified by transform,
  // so divide by scale to compensate
  const visBlur = interpolate(t, [0, 0.45, 1], [0, 1.5, 16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const blurCss = visBlur / scale;

  // New page subtle dolly: pushes in slightly 1→1.1 during the zoom phase, settles back to 1 within 25f after taking over (easing out)
  const bScale =
    frame < 85
      ? interpolate(t, [0, 1], [1, 1.1])
      : interpolate(frame, [85, 110], [1.1, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* New page: initially revealed only through the counter, full screen after takeover (110–140f static ending) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bScale})`,
          transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
        }}
      >
        <FakeDashboard variant="B" />
      </div>

      {/* Beige cover plate (glyph cutout) + glyph outline + subtitle gray bar: entire group flies off-screen after exponential push */}
      {plateOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${scale})`,
            transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
            opacity: plateOpacity,
            filter: blurCss > 0.02 ? `blur(${blurCss}px)` : undefined,
          }}
        >
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, display: 'block' }}
          >
            <defs>
              <mask id={cutId}>
                <rect width={1920} height={1080} fill="#fff" />
                <text
                  x={960}
                  y={BASELINE}
                  textAnchor="middle"
                  fill="#000"
                  style={titleFont}
                >
                  DASH
                </text>
              </mask>
            </defs>
            <rect width={1920} height={1080} fill={G.bg} mask={`url(#${cutId})`} />
            {/* Glyph fine outline: makes the contour of the "hole" readable against the beige background */}
            <text
              x={960}
              y={BASELINE}
              textAnchor="middle"
              fill="none"
              stroke={G.ink}
              strokeWidth={3}
              opacity={0.3}
              style={titleFont}
            >
              DASH
            </text>
          </svg>
          {/* Subtitle gray bar: flung off-screen along with the cover plate, enhancing the sense of "remaining page elements" */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 812,
              display: 'flex',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            <div style={{ width: 240, height: 16, background: G.bar, borderRadius: 8 }} />
            <div style={{ width: 130, height: 16, background: G.line, borderRadius: 8 }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
