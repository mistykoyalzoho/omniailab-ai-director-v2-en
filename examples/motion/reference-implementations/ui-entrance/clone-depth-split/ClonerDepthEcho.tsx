// ---
// name: omniailab-motion-demo-cloner-depth-echo
// description: Cloner Depth Split - Cloned Queue
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Cloner Depth Split - Cloned Queue
// A master card instantly "photocopies" into 7 clones, equidistant along the Z-axis (120px gap,
// opacity decay from 100% to 20%, group rotated 8° rotateY for a profile view), popping out with 12f stagger; holds for 25f;
// all clones accelerate and collapse back into the master card (10f ease-in), with the master scaling to 1.08x upon impact.
// Settles to a true freeze for 40f after f120. All frames derived.
import React from 'react';
import { useCurrentFrame, interpolate, spring, Easing } from 'remotion';
import { G, Card, TitleBlock } from '../../_fixtures/Fixtures';

const FPS = 30;
const N = 7; // Number of clones
const GAP_Z = 120;

const SPREAD_START = 18; // Spread start frame
const HOLD_END = 18 + 12 + 25; // f55: Hold end frame
const MERGE_DUR = 10; // Collapse duration

export const ClonerDepthEcho: React.FC = () => {
  const frame = useCurrentFrame();

  // Collapse progress (synchronized across all, ease-in acceleration)
  const merge = interpolate(frame, [HOLD_END, HOLD_END + MERGE_DUR], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Master pop effect upon merging
  const popS = spring({
    frame: frame - (HOLD_END + MERGE_DUR),
    fps: FPS,
    config: { damping: 11, stiffness: 200, mass: 0.7 },
    durationInFrames: 18,
  });
  const heroScale = frame >= HOLD_END + MERGE_DUR ? 1 + 0.08 * Math.sin(popS * Math.PI) : 1;

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 100, width: '100%', textAlign: 'center' }}>
        <TitleBlock text="CLONER DEPTH ECHO" size={72} />
      </div>

      <div style={{ position: 'absolute', inset: 0, perspective: 1600, perspectiveOrigin: '58% 46%' }}>
        <div
          style={{
            position: 'absolute',
            left: 960 - 260,
            top: 540 - 170 + 40,
            transformStyle: 'preserve-3d',
            transform: 'rotateY(16deg)',
          }}
        >
          {/* Clone queue: Rendered from back to front to ensure correct occlusion */}
          {Array.from({ length: N }, (_, k) => N - k).map((idx) => {
            // idx 1..N, larger idx means further back
            const spread = spring({
              frame: frame - SPREAD_START - (idx - 1) * 1.6,
              fps: FPS,
              config: { damping: 14, stiffness: 160, mass: 0.8 },
              durationInFrames: 16,
            });
            const p = spread * (1 - merge);
            const z = -GAP_Z * idx * p;
            // Diagonal offset to make the queue visually distinct (like viewing a column from the side)
            const dx = 64 * idx * p;
            const dy = -34 * idx * p;
            const op = (1 - (idx / N) * 0.8) * spread * (1 - merge);
            if (op <= 0.005) return null;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, ${z.toFixed(2)}px)`,
                  opacity: op,
                }}
              >
                <Card w={520} h={340} seed={3} />
              </div>
            );
          })}
          {/* Master Card */}
          <div style={{ position: 'absolute', transform: `translateZ(0px) scale(${heroScale.toFixed(4)})` }}>
            <Card w={520} h={340} seed={3} style={{ boxShadow: '0 10px 36px rgba(31,28,23,0.22)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
