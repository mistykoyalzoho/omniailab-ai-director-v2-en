// ---
// name: omniailab-motion-demo-trailer-bumper
// description: trailer-bumper | pre-roll fast-cut teaser
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// trailer-bumper | pre-roll fast-cut teaser
// Structure is everything: Triple 9f fast cuts (A full page / B full page / A 2.2x extreme close-up push-in) -> 6f pitch-black breath.
// -> Official opening master title fade-in + subtle rise 16f hold. Each fast-cut shot features a subtle 1 -> 1.04 push-in.
// True static finish: all animations end after 49f, holding still for 91f (>40f).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';

// Timeline (frames)
const CUT_1 = 0;   // Shot 1: Variant A full page
const CUT_2 = 9;   // Shot 2: Variant B full page
const CUT_3 = 18;  // Shot 3: Variant A 2.2x extreme close-up push-in
const BLACK = 27;  // Pitch-black silence
const TITLE = 33;  // Official opening
const TITLE_IN = 16; // Title fade-in + subtle rise duration

// Subtle push-in within fast-cut shots: local 0 -> 9f, scale 1 -> 1.04 (linear, live-camera feel)
const push = (frame: number, start: number) =>
  interpolate(frame, [start, start + 9], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const TrailerBumper: React.FC = () => {
  const frame = useCurrentFrame();

  // —— Sections 1–3: Triple Fast Cuts ——
  if (frame < BLACK) {
    let inner: React.ReactNode;
    if (frame < CUT_2) {
      // Shot 1: A full page + subtle push-in
      inner = (
        <div style={{ width: 1920, height: 1080, transform: `scale(${push(frame, CUT_1)})`, transformOrigin: '50% 50%' }}>
          <FakeDashboard variant="A" />
        </div>
      );
    } else if (frame < CUT_3) {
      // Shot 2: B full page + subtle push-in
      inner = (
        <div style={{ width: 1920, height: 1080, transform: `scale(${push(frame, CUT_2)})`, transformOrigin: '50% 50%' }}>
          <FakeDashboard variant="B" />
        </div>
      );
    } else {
      // Shot 3: A's 2.2x scaled crop extreme close-up (framed on the middle column card), overlaid with identical subtle push-in
      const s = 2.2 * push(frame, CUT_3);
      inner = (
        <div style={{ width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: '58% 40%' }}>
          <FakeDashboard variant="A" />
        </div>
      );
    }
    return (
      <div style={{ width: 1920, height: 1080, overflow: 'hidden', background: G.bg }}>
        {inner}
      </div>
    );
  }

  // —— Section 4: Pitch-black silence 6f, must be pitch black with nothing else ——
  if (frame < TITLE) {
    return <div style={{ width: 1920, height: 1080, background: '#000000' }} />;
  }

  // —— Section 5: Official opening — light background master title fade-in + subtle rise, holding after 16f ——
  const opacity = interpolate(frame, [TITLE, TITLE + TITLE_IN], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rise = interpolate(frame, [TITLE, TITLE + TITLE_IN], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${rise}px)`,
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 800,
          fontSize: 168,
          color: G.ink,
          letterSpacing: -2,
          textAlign: 'center',
        }}
      >
        THE LAUNCH
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
