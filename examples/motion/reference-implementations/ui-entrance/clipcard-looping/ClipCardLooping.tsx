// ---
// name: omniailab-motion-demo-clip-card-looping
// description: clipcard-looping —— ClipCard Cross-Fade Looping Card
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// clipcard-looping —— ClipCard Cross-Fade Looping Card
// Covers the three edge scenarios called out during maintainer review:
//   1) Unmuted (muted=false) cross-fade loop — outgoing/incoming layer volumes fade in/out
//      complementarily without stacking full audio tracks in the overlap zone;
//   2) Combination of startFrom > 0 and loop — effective loop step = loopDurationInFrames - startFrom,
//      otherwise each layer starting from startFrom and stepping by full length would freeze at the end of the footage;
//   3) Short Sequence nested in a long Composition — layer count calculated by shot duration (durationInFrames prop)
//      rather than total Composition duration, preventing layers that are never seen.
//
// Footage: The src of ClipCard is a real mp4 under public/. Before rendering this demo,
// place a short video into the project's public/clips/clipcard-demo.mp4 (recommended 30fps, square).
// All three scenarios share the same footage but are driven by different parameters for easy side-by-side playback comparison.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { ClipCard } from '../../../components/ClipCard';

export const CLIPCARD_LOOPING_DURATION = 120; // 4s @30fps
const CLIP = 'clips/clipcard-demo.mp4';

export const ClipCardLooping: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: '#0b0b0f',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 36,
      }}
    >
      {/* Scenario 1: muted=false + loop — Complementary volume fade-in, avoiding dual audio stacking */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <ClipCard
          src={CLIP}
          muted={false}
          loopDurationInFrames={60}
          loopCrossfadeInFrames={10}
          durationInFrames={120}
          size={200}
          caption="muted=false · loop"
          captionSize={11}
        />
        {/* Scenario 2: startFrom=12 + loop — Effective step 60-12=48 */}
        <ClipCard
          src={CLIP}
          muted
          startFrom={12}
          loopDurationInFrames={60}
          loopCrossfadeInFrames={10}
          durationInFrames={120}
          size={200}
          caption="startFrom=12 · loop"
          captionSize={11}
        />
      </div>

      {/* Scenario 3: Short Sequence (120f) embedded in a long Composition (durationInFrames not passed,
          layer count would calculate from useVideoConfig composition duration -> need to explicitly pass durationInFrames;
          wrapped in a Sequence here to simulate a "short shot in a long project" structure) */}
      <Sequence name="short-shot" from={0} durationInFrames={120} layout="none">
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <ClipCard
            src={CLIP}
            muted
            loopDurationInFrames={45}
            loopCrossfadeInFrames={8}
            durationInFrames={120}
            size={200}
            caption="45f clip · 120f shot"
            captionSize={11}
          />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
