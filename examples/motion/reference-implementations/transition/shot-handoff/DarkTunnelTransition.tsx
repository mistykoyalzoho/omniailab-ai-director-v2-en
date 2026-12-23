// ---
// name: omniailab-motion-demo-dark-tunnel-transition
// description: Style B dark-tunnel direct navigation — camera pushes foreground out along the motion direction → pure dark tunnel glide for a few frames →
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Style B dark-tunnel direct navigation — camera pushes foreground out along the motion direction → pure dark tunnel glide for a few frames →
// Background scales up head-on from depth, single continuous take. The primary transition for high-energy to high-energy scene jumps.
// Reference implementation (real texture): Scene A = projects-full board (end of front plate),
// push out 10f camera pushes right (foreground slides left out of frame in screen space); dark tunnel section retains micro-gradient dust points to make
// "still moving" perceptible, avoiding a pitch-black dead screen; Scene B = wbr-full weekly report page starting from scale ~0.6 + blur,
// scaling up and focusing in over 10f. Exit and entry share the same direction (camera pushes right → Scene B greets from the right edge,
// also leftward in screen space), with a continuous velocity curve.
// Timing: 0–26 A hold → 26–36 push out (foreground shifts left out of frame, dark tunnel fades in starting at 32f to anchor the tail,
// leaving no pitch-black dead frames) → 40–42 dark tunnel full → 42–52 B scales in → 52–120 B hold (truly static).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';

export const DARKTUNNEL_DUR = 120;

// Both scenes use the cards grid area as the observation window; Scene A top aligned to y=180, Scene B (wbr) top aligned to y=0
const A_VIEW_Y = -180;
const A_W = 1920;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene A push out: 26→36, camera pushes right = foreground pans left out of frame in screen space.
  // Screen space direction must match Scene B (both left): previously written as 0→+1920 (content moves right)
  // clashed with Scene B +960→0 (moving left), reading as a hard-cut splice between two clips.
  const pushX = interpolate(frame, [26, 36], [0, -A_W], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.2, 1),
  });

  // Dark tunnel: 32→40 from 0→1 (entering tunnel), 42→50 1→0 (making Scene B greeting visible).
  // Fade-in must anchor the tail of Scene A's push-out (f34–35 Scene A is mostly out of frame) — starting only at f36
  // would leak 2f of pitch-black dead frames first; not purely black — retains micro-gradient + dust points to make "still moving" perceptible.
  const tunnelVis = interpolate(frame, [32, 40, 42, 50], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.6, 1),
  });

  // Scene B head-on scale-in: 42→52, starting from scale 0.6 + blur and pulling focus, while continuing to move along
  // the same motion axis as A (X right) — exit and entry share the same direction with continuous velocity,
  // reading as "navigating straight through a dark tunnel" rather than two scenes acting independently.
  const bIn = interpolate(frame, [42, 52], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1),
  });
  const bScale = 0.6 + 0.4 * bIn;
  const bBlur = (1 - bIn) * 12;
  // Slide in from the right edge (+960→0), moving left in screen space — same direction as Scene A's foreground moving left out of frame,
  // the camera is simply a single continuous take moving all the way right.
  const bShiftX = (1 - bIn) * 960;

  // Dust points: deterministic index derivation (rendering must be reproducible). As the camera moves all the way right,
  // world-fixed dust points sweep left across screen space — drift direction must match both scenes.
  const DUST = Array.from({ length: 4 }, (_, i) => ({
    x: 780 + i * 320,
    y: 300 + ((i * 137) % 480),
    drift: 6 + (i % 3) * 4, // px/frame, slow drift indicating "still moving"
  }));

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d0d10', overflow: 'hidden' }}>
      {/* Scene A (push-out section) */}
      {frame < 42 ? (
        <div style={{ position: 'absolute', transform: `translateX(${pushX}px)` }}>
          <Img
            src={staticFile('textures/live/projects-full.png')}
            style={{ position: 'absolute', left: 0, top: A_VIEW_Y, width: A_W }}
          />
        </div>
      ) : null}

      {/* Dark tunnel: micro-gradient + dust points, not a pitch-black dead screen */}
      {frame >= 32 && frame < 50 ? (
        <AbsoluteFill style={{ opacity: tunnelVis, pointerEvents: 'none' }}>
          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(900px 500px at 50% 45%, rgba(40,42,50,0.9), rgba(12,12,16,1) 70%)',
            }}
          />
          {DUST.map((d, i) => (
            <div
              key={i}
              style={{
                position: 'absolute', left: d.x - frame * d.drift, top: d.y,
                width: 2, height: 2, borderRadius: '50%',
                background: 'rgba(120,125,140,0.35)',
              }}
            />
          ))}
        </AbsoluteFill>
      ) : null}

      {/* Scene B: continue sliding right along A's motion axis (from left edge) + head-on scale-up + focus pull */}
      {frame >= 42 ? (
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: 1920, height: 1080,
            transform: `translateX(${bShiftX}px) scale(${bScale})`, filter: `blur(${bBlur}px)`,
            transformOrigin: '50% 45%',
          }}
        >
          <Img
            src={staticFile('textures/live/wbr-full.png')}
            style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}
          />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const DarkTunnelTransition: React.FC = () => (
  <Scene />
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
