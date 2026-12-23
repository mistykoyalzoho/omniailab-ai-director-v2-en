// ---
// name: omniailab-motion-demo-grain-dissolve
// description: Grain Dissolve → Condense Text Atomization & Cohesion (motion-lab finalized version ported to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Grain Dissolve → Condense Text Atomization & Cohesion (motion-lab finalized version ported to native Remotion)
// The clean single-line text "{ ACME. Now Live }" first bursts into boiling noise particles (silhouettes faintly visible, white glow),
// while a selection bounding box with 45° diagonal stripe fill and pixelated square corner handles appears. About halfway through the noise boiling, the bounding box disappears,
// and the noise cloud rapidly condenses into a larger bold short logotype (placeholder word "ACME"), with displacement decay dropping to zero, and the glow surging and subsiding,
// solidifying into a sharp, glowing short logotype. The four-corner HUD brackets/dots and the left/right center short dashes remain active throughout the entire sequence.
// Filter chain: feTurbulence seed frame-by-frame + displacement scale two-way animation, final text passes through the filter together before being released.
// Design coordinates 480x270 (DesignStage proportional scaling), SVG viewBox 640x360 fills the entire frame.
import React, { useId } from 'react';
import { E, DesignStage, seg, useT } from '../../_fixtures/Motion';

export const GRAIN_DISSOLVE_DURATION = 60; // 2000ms @30fps

// Selection box geometry (viewBox coordinates)
const BX = 128;
const BY = 148;
const BW = 384;
const BH = 62;

// 45° diagonal stripes: one every 34 units from x = bx-bh, bottom-right → top-left
const HATCH_XS: number[] = [];
for (let x = BX - BH; x < BX + BW; x += 34) HATCH_XS.push(x);

// Four-corner pixel chess handles (two staggered 5x5 blocks)
const Handle: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x - 5},${y - 5})`} fill="#cfd2d8">
    <rect width={5} height={5} />
    <rect x={5} y={5} width={5} height={5} />
  </g>
);

// HUD corner brackets + dots (sx/sy control orientation)
const Corner: React.FC<{ x: number; y: number; sx: number; sy: number }> = ({ x, y, sx, sy }) => (
  <>
    <path
      d={`M${x + 14 * sx} ${y}H${x}V${y + 14 * sy}`}
      fill="none"
      stroke="#3a3a40"
      strokeWidth={1.5}
    />
    <circle cx={x + 34 * sx} cy={y + 28 * sy} r={1.6} fill="#8b8d94" />
  </>
);

export const GrainDissolve: React.FC = () => {
  const t = useT();
  // Filter/clipPath IDs generated per instance, preventing cross-reference collisions when multiple instances are placed in the same Composition
  // (useId colons «:» are invalid in CSS url(), sanitize them into pure alphanumeric characters)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const fid = `gd-${uid}`;
  const cid = `gd-${uid}-clip`;
  const burst = seg(t, 0.13, 0.28, E.outCubic); // Clean text → Atomization
  const cond = seg(t, 0.60, 0.71, E.inOutCubic); // Full-line noise cloud → Short logotype noise cloud
  const lock = seg(t, 0.68, 0.90, E.outCubic); // Displacement decay solidification
  const settle = seg(t, 0.88, 1, E.outCubic); // Glow fallback
  // White glow: mild during atomization, surges during condensation, falls back to soft light after solidification
  const glow = burst * 0.3 + cond * 0.7 - settle * 0.45;
  return (
    <DesignStage bg="#0a0a0c">
      <svg
        viewBox="0 0 640 360"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', background: '#0a0a0c' }}
      >
        <defs>
          <filter id={fid} x="-40%" y="-150%" width="180%" height="400%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={0.9 + burst * 0.4}
              numOctaves={2}
              seed={Math.floor(t * 46)}
              result="n"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale={burst * 52 * (1 - lock)}
              xChannelSelector="R"
              yChannelSelector="G"
              result="d"
            />
            <feGaussianBlur in="d" stdDeviation={burst * 1.1 * (1 - lock)} />
          </filter>
        </defs>
        {/* Four-corner HUD brackets + dots + left/right center short dashes (resident throughout) */}
        <g>
          <Corner x={88} y={96} sx={1} sy={1} />
          <Corner x={552} y={96} sx={-1} sy={1} />
          <Corner x={88} y={264} sx={1} sy={-1} />
          <Corner x={552} y={264} sx={-1} sy={-1} />
          <line x1={52} y1={180} x2={76} y2={180} stroke="#4a4a50" strokeWidth={1.5} strokeDasharray="4 3" />
          <line x1={564} y1={180} x2={588} y2={180} stroke="#4a4a50" strokeWidth={1.5} strokeDasharray="4 3" />
        </g>
        {/* Selection box: emerges during atomization, removed before condensation */}
        <g opacity={burst * (1 - seg(t, 0.55, 0.64))}>
          <clipPath id={cid}>
            <rect x={BX} y={BY} width={BW} height={BH} />
          </clipPath>
          <g clipPath={`url(#${cid})`}>
            {HATCH_XS.map((x) => (
              <line key={x} x1={x} y1={BY + BH} x2={x + BH} y2={BY} stroke="#2c2c31" strokeWidth={1} />
            ))}
          </g>
          <rect x={BX} y={BY} width={BW} height={BH} fill="none" stroke="#55565c" strokeWidth={1} />
          <Handle x={BX} y={BY} />
          <Handle x={BX + BW} y={BY} />
          <Handle x={BX} y={BY + BH} />
          <Handle x={BX + BW} y={BY + BH} />
        </g>
        {/* Text group: full-line text and final logotype share the filter chain + white glow */}
        <g
          style={{
            filter: `url(#${fid}) drop-shadow(0 0 ${4 + glow * 20}px rgba(255,255,255,${Math.max(0, glow) * 0.9}))`,
          }}
        >
          <text
            x={320}
            y={191}
            textAnchor="middle"
            opacity={1 - cond}
            style={{
              fill: '#eceef2',
              font: "500 33px Inter,'Helvetica Neue',system-ui,sans-serif",
              letterSpacing: '2.5px',
            }}
          >
            {'{ ACME. Now Live }'}
          </text>
          <text
            x={320}
            y={198}
            textAnchor="middle"
            opacity={cond}
            style={{
              fill: '#fff',
              font: "800 54px Inter,'Helvetica Neue',system-ui,sans-serif",
              letterSpacing: '4px',
            }}
          >
            ACME
          </text>
        </g>
      </svg>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
