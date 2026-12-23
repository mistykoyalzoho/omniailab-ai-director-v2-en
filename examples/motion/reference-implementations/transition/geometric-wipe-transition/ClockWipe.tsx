// ---
// name: omniailab-motion-demo-clock-wipe
// description: clock-wipe|Clock scan erase
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// clock-wipe|Clock scan erase
// FakeDashboard A → B. 30–90f A stealth radar needle sweeps clockwise from 12 o'clock,
// Page B uses a large fan-shaped clip-path polygon on the upper layer to open frame by frame; the scanning edge has bright lines (white core + dark stroke + soft light).
// 90–96f bright lines fade out, 96f starts to remove the mask (B directly fills the screen, no clip-path, bright lines are uninstalled),
// 96–150f true rest 54f ≥ 40f. Frames are determined, no randomness.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { FakeDashboard } from '../../_fixtures/Fixtures';

const CX = 960;
const CY = 540;
const R = 1400; // greater than the distance from center to corner ~1101, Scalloped completely covered angle
const SEGS = 72; // The number of vertices is fixed and dense enough, Avoid jagged jumps

// The 12 o'clock direction is 0°, clockwise (screen coordinate y is downward)
const polar = (deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)];
};

const fanClip = (theta: number): string => {
  const pts: string[] = [`${CX}px ${CY}px`];
  for (let i = 0; i <= SEGS; i++) {
    const [x, y] = polar((theta * i) / SEGS, R);
    pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }
  return `polygon(${pts.join(', ')})`;
};

export const ClockWipe: React.FC = () => {
  const frame = useCurrentFrame();

  // 30–90f pointer 0→360°, linear (clock scanning must be constant to resemble radar)
  const theta = interpolate(frame, [30, 90], [0, 360], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wipeDone = frame >= 90;

  // Bright line: Always on during scanning, linear fade-out from 90-96f, conditional unloading from 96f (hood removal case)
  const lineOpacity = interpolate(frame, [90, 96], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineMounted = frame >= 30 && frame < 96;

  const [x2, y2] = polar(theta, R);

  return (
    <AbsoluteFill style={{ background: '#ececea' }}>
      {/* Bottom layer: Page A. Uninstall after wiping (the upper layer B has filled the screen) */}
      {!wipeDone && (
        <AbsoluteFill>
          <FakeDashboard variant="A" />
        </AbsoluteFill>
      )}

      {/* Upper level: Page B. During scanning, hang the fan-shaped clip-path, and after wiping, remove the mask directly */}
      {frame >= 30 && (
        <AbsoluteFill style={wipeDone ? undefined : { clipPath: fanClip(theta) }}>
          <FakeDashboard variant="B" />
        </AbsoluteFill>
      )}

      {/* Scan bright lines: soft light + dark stroke + white core, pointing from the center of the screen to the current angle */}
      {lineMounted && (
        <svg
          width={1920}
          height={1080}
          style={{ position: 'absolute', inset: 0, opacity: lineOpacity, pointerEvents: 'none' }}
        >
          {/* Soft light strip (1.5x added after QA: If you can't see clearly on the white background, deepen + widen) */}
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(255,255,255,0.35)" strokeWidth={26} strokeLinecap="round" />
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(255,255,255,0.60)" strokeWidth={13} strokeLinecap="round" />
          {/* Dark stroke: "Lightening" is not visible on a white background, darkening ensures that the pointer can also be read in light-colored areas */}
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(0,0,0,0.55)" strokeWidth={9} strokeLinecap="round" />
          {/* white core */}
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(255,255,255,0.95)" strokeWidth={4} strokeLinecap="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

