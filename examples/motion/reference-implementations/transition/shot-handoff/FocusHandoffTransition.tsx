// ---
// name: omniailab-motion-demo-focus-handoff-transition
// description: Style C Focus Handoff Transition — Foreground slides out of the focal plane (blur deepens) while background moves in reverse
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Style C Focus Handoff Transition — Foreground slides out of the focal plane (blur deepens) while background moves in reverse
// Pull focus to enter, using focus as an edit point. Segmented transitions for block-to-block within the same page / long-page document browsing.
// Reference implementation (real texture): Both A and B are taken from the **same** projects-full long page — Scene A targets
// the upper grid area (cards, starting around y≈180), Scene B targets the **lower half of the same page** (Perception &
// Sensing / Research Infra section, starting around y≈900), simulating "browsing the same long page with block handoffs."
// Timing: 0–24 A hold → 24–40 A fade out + blur 0→8px push out, while 26–42 B goes from 8px→0
// pull focus + fade in + reverse slide-in (staggered by 2f start — starting on the exact same frame makes the whole screen look blurry); the two scenes act as focus exchanges within the crossover
// window → 42–120 B hold (truly static). Establish the shallow depth-of-field language first, then use it.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';

export const FOCUSHANDOFF_DUR = 120;

const PAGE_H = 1746; // CSS height of projects-full (layout.projects.pageH)
// Scene A observation window: targets the upper grid area (viewport top aligned to page y=180)
const A_VIEW_Y = -180;
// Scene B observation window: the lower half of the same page (viewport top aligned to page y=900, displaying
// the Perception & Sensing / Research Infra section), viewport bottom must not exceed page bottom
const B_VIEW_Y = -900;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene A: 24→40 fade out + deepening blur + slight push-out (foreground slides out of the focal plane)
  const aOut = interpolate(frame, [24, 40], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.3, 1),
  });
  const aBlur = aOut * 8;
  const aDrift = aOut * 60; // Slight shift to the left, read as "sliding out" rather than a stationary fade

  // Scene B: 26→42 pull focus to enter (staggered by 2f start), 8px→0 + fade in + reverse slide-in
  const bIn = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1),
  });
  const bBlur = (1 - bIn) * 8;
  const bDrift = (1 - bIn) * -50; // Reverse (slides in from the right)

  return (
    <AbsoluteFill style={{ backgroundColor: '#faf7f2', overflow: 'hidden' }}>
      {/* Scene A: Upper half of the same page (grid area) */}
      <div style={{ position: 'absolute', opacity: 1 - aOut, filter: `blur(${aBlur}px)`, transform: `translateX(${-aDrift}px)` }}>
        <Img
          src={staticFile('textures/live/projects-full.png')}
          style={{ position: 'absolute', left: 0, top: A_VIEW_Y, width: 1920, height: PAGE_H }}
        />
      </div>

      {/* Scene B (Upper layer): Lower half of the same page (sections area), pulling focus within the crossover window */}
      <div style={{ position: 'absolute', opacity: bIn, filter: `blur(${bBlur}px)`, transform: `translateX(${bDrift}px)` }}>
        <Img
          src={staticFile('textures/live/projects-full.png')}
          style={{ position: 'absolute', left: 0, top: B_VIEW_Y, width: 1920, height: PAGE_H }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const FocusHandoffTransition: React.FC = () => (
  <Scene />
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or re-distribution is strictly prohibited.
