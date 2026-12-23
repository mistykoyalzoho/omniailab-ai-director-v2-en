// ---
// name: omniailab-motion-demo-doc-park-left-pill-deal
// description: Document side-park deal - Doc Park left aligned + conclusion slow card dealing (motion-lab finalized to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Document side-park deal - Doc Park left aligned + conclusion slow card dealing (motion-lab finalized to native Remotion)
// After the scan ends, the document does not fade out, but slides to the left leaving only about 35% width visible and scales down to 0.92; the right side follows the voiceover rhythm
// with slow dealing of three white-background stroked pills (outBack pop-in), each followed by word-by-word darkening captions underneath,
// and the entire sentence fading out before the next one arrives; the left document continuously performs an extremely slow auto-scroll to maintain the "being read" feel.
// Design coordinates 480x270 (DesignStage proportionally scaled), 440x240 fixed-size canvas centered layout.
import React from 'react';
import { DesignStage, E, lerp, rand, seg, useT } from '../../_fixtures/Motion';

export const DOC_PARK_LEFT_PILL_DEAL_DURATION = 174; // 5800ms @30fps

// ---- Shared constants for this card (Light gray Swiss minimalist color scheme / typography, consistent with effect.js) ----
const SANS = '-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif';
const BG = '#F1F1F3'; // Page light gray
const INK = '#0B0B0C'; // Pure black
const TXT = '#111111'; // Body text black
const DIM = '#C9C9CE'; // Light gray placeholder text
const LINE = '#E6E6EA'; // Stroke
const SKEL = '#DEDEE3'; // Skeleton gray

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const h2r = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// Color interpolation: mix(p,'#C9C9CE','#111')
const mix = (p: number, a: string, b: string) => {
  const A = h2r(a), B = h2r(b), q = clamp01(p);
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * q)},${Math.round(A[1] + (B[1] - A[1]) * q)},${Math.round(A[2] + (B[2] - A[2]) * q)})`;
};

// Simple linear placeholder icon (pure SVG, zero dependencies)
const Icon: React.FC<{ k: 'leaf' | 'bowl' | 'wrap'; size: number }> = ({ k, size }) => (
  <div style={{ width: size, height: size, flex: '0 0 auto', color: TXT }}>
    <svg width={size} height={size} viewBox="0 0 16 16">
      {k === 'leaf' && (
        <>
          <path d="M3 13c0-6 5-10 10-10 0 6-4 10-10 10Z" fill="none" stroke="#111" strokeWidth={1.3} />
          <path d="M3 13 13 3" stroke="#111" strokeWidth={1.3} />
        </>
      )}
      {k === 'bowl' && (
        <>
          <path d="M2 7h12c0 4-2.6 6-6 6S2 11 2 7Z" fill="none" stroke="#111" strokeWidth={1.3} />
          <path d="M6 4.5V2M9.5 4.5V2" stroke="#111" strokeWidth={1.3} />
        </>
      )}
      {k === 'wrap' && (
        <>
          <circle cx={8} cy={8} r={5.6} fill="none" stroke="#111" strokeWidth={1.3} />
          <path d="M4.4 6.2h7.2M4.4 9.8h7.2" stroke="#111" strokeWidth={1.3} />
        </>
      )}
    </svg>
  </div>
);

// Word-by-word darkening captions (unified grammar for this series): Light gray placeholder -> word-by-word darken to black -> word-by-word fade back to light gray -> entire line zeroes out
// innP: Entrance darkening progress; outP: Exit progress (>0 overrides color and line opacity); showV: Base line opacity
const Caption: React.FC<{
  text: string;
  left: number;
  top: number;
  size: number;
  showV: number;
  innP: number;
  outP: number;
}> = ({ text, left, top, size, showV, innP, outP }) => {
  const words = text.split(' ');
  const n = words.length;
  const st = 0.78 / n, win = st * 1.5; // Entrance word-by-word stagger
  const stw = 0.55 / n;                // Exit word-by-word stagger
  const rowOpacity = outP > 0 ? clamp01(1 - (outP - 0.7) / 0.3) : showV;
  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        alignItems: 'baseline',
        whiteSpace: 'nowrap',
        left,
        top,
        opacity: rowOpacity,
      }}
    >
      {words.map((w, i) => {
        const q = clamp01((innP - i * st) / win);
        let color = mix(q, DIM, TXT);
        if (outP > 0) {
          const p = clamp01((outP - i * stw) / (stw * 1.4));
          color = mix(1 - p, DIM, TXT);
        }
        return (
          <span
            key={i}
            style={{
              font: `600 ${size}px/1.25 ${SANS}`,
              color,
              letterSpacing: (-0.03 * (1 - q)).toFixed(4) + 'em',
              marginRight: i === n - 1 ? 0 : 4.5,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

// ---- Document skeleton diagram (multi-column list placeholder) parameters: completely identical to effect.js mkDoc(DW,DH,3) ----
const DW = 250, DH = 190, COLS = 3;
const COL_W = (DW - 28 - (COLS - 1) * 10) / COLS;
const DOC_COLS = Array.from({ length: COLS }, (_, c) => {
  const x = 14 + c * (COL_W + 10);
  return {
    x,
    headW: (COL_W * 0.72).toFixed(1),
    rows: Array.from({ length: 7 }, (_, r) => (COL_W * (0.55 + rand(c * 13 + r * 7) * 0.45)).toFixed(1)),
  };
});

const ITEMS: { n: string; ic: 'leaf' | 'bowl' | 'wrap'; cap: string }[] = [
  { n: 'Quick Start', ic: 'leaf', cap: 'Start matches their preference' },
  { n: 'Bundle Plan', ic: 'bowl', cap: 'Plan fits their weekday usage' },
  { n: 'Starter Kit', ic: 'wrap', cap: 'Kit is their top repeat item' },
];
const PX = 214, PY = 54, PH = 34, PG = 14;
const T0 = [0.26, 0.48, 0.70]; // Dealing start points for the three pills

export const DocParkLeftPillDeal: React.FC = () => {
  const t = useT();
  // Document left park dwell: slide out leaving only ~35% width + scale down to 0.92
  const park = seg(t, 0.06, 0.24, E.inOutCubic);
  // Extremely slow auto-scroll (returns to integer cycle at t=1, keeping visual stable)
  const scrollY = (-((t * 3) % 1) * 40).toFixed(2);
  return (
    <DesignStage bg={BG}>
      {/* Page + 440x240 fixed-size canvas (centered) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: BG,
          overflow: 'hidden',
          fontFamily: SANS,
          WebkitFontSmoothing: 'antialiased',
        }}
      >
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: 440, height: 240, margin: '-120px 0 0 -220px' }}>
          {/* Left document pane: left park dwell + scale down, origin pinned to left edge midpoint */}
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: (240 - DH) / 2,
              width: DW,
              height: DH,
              transformOrigin: '0% 50%',
              transform: `translateX(${lerp(park, 0, -55)}%) scale(${lerp(park, 1, 0.92)})`,
            }}
          >
            {/* Document card: white background with stroke + skeleton bars (3 cols x 7 rows, widths determined by rand) */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: DW,
                height: DH,
                background: '#fff',
                border: `1px solid ${LINE}`,
                borderRadius: 10,
                boxShadow: '0 8px 26px rgba(0,0,0,.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  right: 0,
                  height: DH + 60,
                  transform: `translateY(${scrollY}px)`,
                }}
              >
                <div style={{ position: 'absolute', left: 14, top: 12, width: Math.round(DW * 0.34), height: 7, borderRadius: 3, background: INK, opacity: 0.85 }} />
                <div style={{ position: 'absolute', left: 14, top: 25, width: Math.round(DW * 0.2), height: 5, borderRadius: 3, background: SKEL }} />
                {DOC_COLS.map(({ x, headW, rows }, c) => (
                  <React.Fragment key={c}>
                    <div style={{ position: 'absolute', left: x, top: 44, width: `${headW}px`, height: 6, borderRadius: 3, background: '#9A9AA2' }} />
                    {rows.map((ww, r) => (
                      <div key={r} style={{ position: 'absolute', left: x, top: 58 + r * 13, width: `${ww}px`, height: 5, borderRadius: 2.5, background: SKEL }} />
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right three pills + word-by-word captions, slow dealing according to T0 rhythm */}
          {ITEMS.map((it, k) => {
            const f = T0[k];
            const o = seg(t, f, f + 0.035, E.outQuad);
            const b = seg(t, f, f + 0.062, E.outBack);
            // Captions: start darkening +3 frames after settling, fade out before next entrance
            const cs = f + 0.05, ce = k < 2 ? T0[k + 1] - 0.03 : 0.98;
            const showV = seg(t, cs, cs + 0.02);
            const innP = seg(t, cs, cs + (ce - cs) * 0.7);
            const outP = seg(t, ce - 0.05, ce, E.outQuad);
            return (
              <React.Fragment key={k}>
                <div
                  style={{
                    position: 'absolute',
                    left: PX,
                    top: PY + k * (PH + PG),
                    width: 172,
                    height: PH,
                    borderRadius: PH / 2,
                    background: '#fff',
                    border: `1px solid ${LINE}`,
                    boxSizing: 'border-box',
                    boxShadow: '0 4px 14px rgba(0,0,0,.06)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: '0 14px',
                    opacity: o,
                    transform: `translateY(${lerp(b, 14, 0).toFixed(2)}px) scale(${lerp(b, 0.94, 1).toFixed(4)})`,
                  }}
                >
                  <Icon k={it.ic} size={16} />
                  <div style={{ font: `600 12.5px/1 ${SANS}`, color: TXT, letterSpacing: '-.01em' }}>{it.n}</div>
                </div>
                <Caption
                  text={it.cap}
                  left={PX + 4}
                  top={PY + k * (PH + PG) + PH + 7}
                  size={11}
                  showV={showV}
                  innP={innP}
                  outP={outP}
                />
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or redistribution is strictly prohibited.
