// ---
// name: omniailab-motion-demo-riso-beat-pump
// description: Riso Beat Pump — beat-punch-in × riso-misregistration-hit
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Riso Beat Pump — Combined rhythm of beat-punch-in and riso-misregistration-hit.
// Beat frames: [30, 54, 78, 102] (one beat every 24f). On each hit frame:
// ① The entire frame scales up instantly to 1.08 on the hit frame (no ease-in), decaying back to 1 via exp(-t/3) within 14f;
// ② The title splits into G.mid/G.ink two-color plates with a multiply blend mode offset. Initial offset escalates per beat at 4/7/11/16px
//    (each plate in opposite directions -> total separation of 8/14/22/32px), converging to registration via a 12f decaying cosine oscillation;
// ③ The corresponding beat tick at the bottom flashes dark and remains persistent. Structure: 0–29f hold; 30–115f four beats; 116–139f true rest.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G, Card, TitleBlock } from '../../_fixtures/Fixtures';

const HITS = [30, 54, 78, 102]; // Beat hit frames
const AMP = [4, 7, 11, 16]; // Initial offset per single plate per beat (px), escalating per beat
const PUMP_WIN = 14; // Scale pump window: settles precisely to 1 after 14f (ensures true rest at the end)
const SPLIT_WIN = 12; // Misregistration window: settles precisely to 0 after 12f (margin < 0.4px, hard cut to registration)

// Monochromatic plate with the same glyphs as TitleBlock (misregistration requires color-adjustable copies)
const Plate: React.FC<{ color: string; dx: number; dy: number }> = ({ color, dx, dy }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `translate(${dx}px, ${dy}px)`,
      mixBlendMode: 'multiply',
    }}
  >
    <div
      style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontWeight: 800,
        fontSize: 160,
        color,
        letterSpacing: -1,
        whiteSpace: 'nowrap',
      }}
    >
      ON THE BEAT
    </div>
  </div>
);

export const RisoBeatPump: React.FC = () => {
  const frame = useCurrentFrame();

  // Find the most recent hit beat (24f interval > 14f window, so only one beat is ever active)
  let beatIdx = -1;
  for (let i = 0; i < HITS.length; i++) {
    if (frame >= HITS[i]) beatIdx = i;
  }
  const t = beatIdx >= 0 ? frame - HITS[beatIdx] : Infinity;

  // ① Full frame pump: hits 1.08 instantly on the hit frame (t=0 at full value, no ease-in), decays exponentially back to 1
  const pump = t < PUMP_WIN ? 1 + 0.08 * Math.exp(-t / 3) : 1;

  // ② Title misregistration: decaying cosine oscillation (period 6f, shakes twice), precisely 0 outside the window = registered
  const split = t < SPLIT_WIN;
  const m = split ? Math.cos((2 * Math.PI * t) / 6) * Math.exp(-t / 3) : 0;
  const dx = beatIdx >= 0 ? AMP[beatIdx] * m : 0;
  const dy = dx * 0.45; // Small y offset to better resemble unaligned plates

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Full screen container: scale pump applies to all content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${pump})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Title area: normal body / dual-plate misregistration mutually exclusive toggle */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 660 }}>
          {!split && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TitleBlock text="ON THE BEAT" size={160} />
            </div>
          )}
          {split && (
            <>
              <Plate color={G.mid} dx={-dx} dy={dy} />
              <Plate color={G.ink} dx={dx} dy={-dy} />
            </>
          )}
        </div>

        {/* Bottom row of 3 small cards */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 660,
            display: 'flex',
            justifyContent: 'center',
            gap: 44,
          }}
        >
          <Card w={330} h={200} seed={2} />
          <Card w={330} h={200} seed={5} />
          <Card w={330} h={200} seed={8} />
        </div>

        {/* Beat ticks: flashes dark on hit (8f scale pulse 1.8→1) and stays dark */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 950,
            display: 'flex',
            justifyContent: 'center',
            gap: 60,
          }}
        >
          {HITS.map((hit, i) => {
            const dt = frame - hit;
            const on = dt >= 0;
            const s = on && dt < 8 ? 1 + 0.8 * (1 - dt / 8) : 1;
            return (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  background: on ? G.ink : G.bar,
                  transform: `scale(${s})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is prohibited.
