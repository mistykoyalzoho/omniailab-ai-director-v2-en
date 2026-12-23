// ---
// name: omniailab-motion-demo-whip-pan-real
// description: E-style basic whip-pan -- realistic full-page frozen texture (reference-implementations/_textures/).
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// E-style basic whip-pan -- realistic full-page frozen texture (reference-implementations/_textures/).
// World: projects-full top section (Scene A) placed horizontally side-by-side with the same page's bottom section (Scene B)
// -- simulating "section handoff between functional segments", camera whips 2880px in 8f (peak ~540px/f),
// blur covers only the whip segment. Beat: 0-35 A hold -> 35-43 whip (blurred) -> 43-120 B hold (truly static).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';

export const WHIPPAN_DUR = 120;

const SWING = 2880; // 1.5 screens
// Observation windows are both aligned to the cards grid area (page space y≈247 onwards), viewport top aligned to y=180
const VIEW_Y = -180;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const dx = interpolate(frame, [35, 43], [0, SWING], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.6, 0, 0.4, 1),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: '#f9f6f1', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', transform: `translateX(${-dx}px)` }}>
        {/* Scene A: Project board completely full */}
        <Img
          src={staticFile('textures/live/projects-full.png')}
          style={{ position: 'absolute', left: 0, top: VIEW_Y, width: 1920 }}
        />
        {/* Gap paper-color empty space 960px -- flashes past during the middle of the whip, entirely blurred */}
        {/* Scene B: Bottom section of the same page (PERCEPTION & SENSING area), scene change discernible and content-rich */}
        <Img
          src={staticFile('textures/live/projects-full.png')}
          style={{ position: 'absolute', left: SWING, top: -666, width: 1920 }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const WhipPanReal: React.FC = () => (
  // Peak ~540px/f: sampling configured as "echo spacing ≤ character height", 20 samples for continuous motion trail
  <CameraMotionBlur shutterAngle={200} samples={20}>
    <Scene />
  </CameraMotionBlur>
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) -- Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
