// ---
// name: omniailab-motion-demo-magician-card-flourish
// description: Starburst Card Flourish v6 - Batch 15 (No screenshots, user feedback is absolute truth):
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Starburst Card Flourish v6 - Batch 15 (No screenshots, user feedback is absolute truth):
// User feedback (verbatim): "This light needs a bit of glow, 0.8 seconds is enough; then the starburst should be made more physically realistic in optics, the current one looks too much like cheap CGI; when the card first comes out, it needs to have a springing-out effect, meaning it starts slow upon ejection, and then decelerates during the curved trajectory phase"
// ① Light effect duration 1.5s -> 0.8s (24f), thicker glow (three layers of soft halos wrapping around);
// ② Optical realistic starburst remake: equal-width rectangular bars changed to diffraction spikes (radial gradient wedges - thinner the further out and exponential brightness fade), three-layer color stacking (thin white core / blue middle layer / wide pale outer layer resembling dispersion), slowing down rotation (24f turns ~40 degrees, real starburst rotation is a lens effect, too fast looks fake);
// ③ Springing-out entrance: slow-in -> burst -> decelerating arc (takeoff starts with slow power storage to squeeze out, sharp acceleration for the ejection, and the arc segment globally decelerates to arrive at the center for a hard freeze).
// v5 remaining retained: extreme distant fly-out from center + 13 revolutions + 94% freeze + sheen sweep. Total length 141 frames.
import React, { useId } from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { G } from '../../_fixtures/Fixtures';

const CARD_W = 380;
const CARD_H = 540;
// Diagonal axis (card's own diagonal direction, normalized)
const AX = CARD_W / Math.hypot(CARD_W, CARD_H);
const AY = CARD_H / Math.hypot(CARD_W, CARD_H);

// —— Timeline (30fps / 126 frames) ——
// v9.6 (Batch 18): Light effect 0.5s -> 0.3s (9f)
const TAKEOFF = 9;               // Card takes off after 0.3s (9f) opening light effect
const FLASH_END = 12;            // Flash tail completely disappears (collapse drags by about 3 frames)
const FLIGHT = 50;               // Flight frames
const LAND = TAKEOFF + FLIGHT;   // f=53 hard freeze
const SHEEN_START = LAND + 8;    // Start sheen sweep after holding the freeze for 8 frames
const SHEEN_DUR = 26;            // Sheen sweep duration (one-off)
const TURNS = 13;                // Total flight revolutions (integer -> facing the camera squarely right at the moment of freeze)
const FINAL_SCALE = 1.88;        // Final state: card height 540 x 1.88 ≈ 1015 ≈ 94% of screen height (1080)

// Card front: Grayscale poster card
const CardFace: React.FC = () => (
  <div style={{
    width: CARD_W, height: CARD_H, borderRadius: 22, background: G.card,
    border: `2px solid ${G.border}`, boxSizing: 'border-box', padding: 26,
    display: 'flex', flexDirection: 'column', gap: 16, overflow: 'hidden',
  }}>
    <div style={{ height: 26, width: '62%', background: G.bar, borderRadius: 13 }} />
    <div style={{ height: 12, width: '84%', background: G.line, borderRadius: 6 }} />
    <div style={{
      flex: 1, borderRadius: 14, background: `linear-gradient(145deg, #e6e6e4, ${G.bar})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ width: 110, height: 110, borderRadius: 55, background: G.mid, opacity: 0.55 }} />
    </div>
    <div style={{ height: 12, width: '74%', background: G.line, borderRadius: 6 }} />
    <div style={{ height: 12, width: '52%', background: G.line, borderRadius: 6 }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
      <div style={{ width: 34, height: 34, borderRadius: 17, background: G.mid }} />
      <div style={{ height: 11, width: 90, background: G.line, borderRadius: 5 }} />
      <div style={{ marginLeft: 'auto', width: 58, height: 24, borderRadius: 12, background: G.ink, opacity: 0.75 }} />
    </div>
  </div>
);

// Card back: Dark gray diagonal stripes
const CardBack: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, borderRadius: 22, background: '#3c3c40',
    border: '2px solid #55555a', boxSizing: 'border-box', overflow: 'hidden',
  }}>
    <div style={{
      position: 'absolute', inset: 0,
      background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0 14px, transparent 14px 28px)',
    }} />
    <div style={{
      position: 'absolute', inset: 34, borderRadius: 12, border: '2px solid rgba(255,255,255,0.16)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ width: 72, height: 72, borderRadius: 36, border: '3px solid rgba(255,255,255,0.22)' }} />
    </div>
  </div>
);

// —— Opening flash (v8, Batch 17): Based on user reference image IMG_2505 ——
// Reference image characteristics (real lens flare starburst, summarized upon close inspection):
// ① X-shaped diagonal starburst (4 diagonal 45° needle-like light beams), not a + shaped orthogonal one;
// ② Light beams are extremely thin (needle-like), with one of the diagonal axes significantly longer, almost spanning the entire frame;
// ③ Core is small and extremely bright (overexposed white dot), glow halo is very restrained (decays into black within a small radius);
// ④ Cyan-blue (cyan on top star / blue on bottom star in reference image, taking the mid-tone cyan-blue);
// ⑤ Background is pure black, beam edges are clean and sharp (real diffraction, no wide blurred outer layer).
// Duration 0.5s: Fade in (f0-4) -> Full flare micro-flash (f4-10) -> Collapse (f10-15).
const SpawnFlash: React.FC<{ f: number }> = ({ f }) => {
  // Gradient IDs generated per instance, multiple instances in the same scene won't cross-reference (useId's ":" is invalid in url(), needs sanitization)
  // Hooks must be called before conditional returns
  const SPIKE_ID = `mcf-needle-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  if (f > FLASH_END) return null;
  const grow = interpolate(f, [0, 2.5], [0.2, 1], {
    extrapolateRight: 'clamp', easing: Easing.out(Easing.quad),
  });
  const shrink = interpolate(f, [6, TAKEOFF, FLASH_END], [1, 0.3, 0.05], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad),
  });
  const s = grow * shrink;
  // Brightness micro-flash (subtle jitter at real light source level)
  const flicker = 0.94 + 0.06 * (0.5 + 0.5 * Math.sin(f * 1.9) * Math.sin(f * 0.83 + 1.7));
  const opacity = interpolate(f, [0, 2, 6, FLASH_END], [0, 1, 1, 0], {
    extrapolateRight: 'clamp',
  }) * flicker;
  // v9: User feedback "The light rays of the opening flash point should rotate 90 degrees" - starburst dynamically rotates 90° during the flash
  const rot = interpolate(f, [0, FLASH_END], [0, 90], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) });
  // Needle-like light beams: extremely thin wedges (narrow root, zero tip) + exponential brightness fade - referenced against the image
  // v9 (Batch 18): User feedback "The light rays of the opening flash point should rotate 90 degrees" - overall rotation 90°: long axis -38° -> 52° (steeply slanted nearly vertical), short axis 52° -> 142°
  const needle = (deg: number, len: number, w0: number, op: number) => (
    <g key={`${deg}-${len}`} transform={`rotate(${deg})`} opacity={op}>
      <path d={`M 0 ${-w0 / 2} L ${len} 0 L 0 ${w0 / 2} Z`} fill={`url(#${SPIKE_ID})`} />
      <path d={`M 0 ${-w0 / 2} L ${len} 0 L 0 ${w0 / 2} Z`} fill={`url(#${SPIKE_ID})`} transform="scale(-1,1)" />
    </g>
  );
  return (
    <div style={{
      position: 'absolute', left: 960, top: 540, width: 0, height: 0,
      transform: `scale(${s})`, opacity, pointerEvents: 'none',
    }}>
      {/* v9.6 Center remake (checked against user reference image ②): Not a white sphere -
          Tiny overexposed bright spot + blue glow + a ring of radial micro-rays (short spikes) */}
      <div style={{
        position: 'absolute', left: -13, top: -13, width: 26, height: 26, borderRadius: 13,
        background: 'radial-gradient(circle, #ffffff 0%, rgba(225,245,255,0.95) 45%, rgba(140,215,255,0) 80%)',
        filter: 'blur(0.6px)',
      }} />
      <div style={{
        position: 'absolute', left: -70, top: -70, width: 140, height: 140, borderRadius: 70,
        background: 'radial-gradient(circle, rgba(90,175,255,0.75) 0%, rgba(50,130,245,0.35) 45%, rgba(40,110,235,0) 75%)',
        filter: 'blur(4px)',
      }} />
      {/* Radial micro-rays: A ring of short spikes around the core (starburst detail from reference image) */}
      <svg width={260} height={260} viewBox="-130 -130 260 260" style={{
        position: 'absolute', left: -130, top: -130, transform: `rotate(${-rot * 0.6}deg)`,
      }}>
        {[15, 52, 88, 123, 160, 197, 231, 268, 305, 341].map((deg, i) => {
          const ln = 46 + ((i * 37) % 3) * 16;
          return (
            <g key={deg} transform={`rotate(${deg})`} opacity={0.75}>
              <path d={`M 8 -1.1 L ${ln} 0 L 8 1.1 Z`} fill="rgba(150,210,255,0.85)" filter="blur(0.8px)" />
            </g>
          );
        })}
      </svg>
      {/* X-shaped diagonal needle starburst - Replicated points against IMG_2505: Beams are bright and saturated throughout
          (cyan-blue runs through the full length, extinguishing only at the very end), beam body wrapped with same-colored glow */}
      <svg width={3200} height={3200} viewBox="-1600 -1600 3200 3200" style={{
        position: 'absolute', left: -1600, top: -1600, transform: `rotate(${rot}deg)`,
      }}>
        <defs>
          {/* v9.6: Purer blue (beam in reference image is saturated blue, white segment only flashes for an instant at the root) */}
          <linearGradient id={SPIKE_ID} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#eaf6ff" stopOpacity="1" />
            <stop offset="0.05" stopColor="#8cc8ff" stopOpacity="0.95" />
            <stop offset="0.3" stopColor="#3f9bff" stopOpacity="0.88" />
            <stop offset="0.62" stopColor="#2277f2" stopOpacity="0.6" />
            <stop offset="0.88" stopColor="#1b64e0" stopOpacity="0.25" />
            <stop offset="1" stopColor="#1a5fd8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Long diagonal axis: Glow cladding (wide blur, same-color luminescent) + bright main beam + overexposed thin core */}
        <g filter="blur(7px)" opacity={0.75}>
          {needle(-38, 826, 26, 1)}
        </g>
        <g filter="blur(1.8px)">
          {needle(-38, 840, 8, 1)}
        </g>
        {needle(-38, 819, 3, 1)}
        {/* Short diagonal axis: Same three layers */}
        <g filter="blur(5px)" opacity={0.75}>
          {needle(52, 413, 20, 1)}
        </g>
        <g filter="blur(1.5px)">
          {needle(52, 420, 6.5, 1)}
        </g>
        {needle(52, 410, 2.6, 1)}
      </svg>
    </div>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // Hard freeze: Takes off at f=TAKEOFF after flash, time freezes upon arrival (f=LAND) - all quantities calculated based on tEff
  const tEff = Math.min(1, Math.max(0, (f - TAKEOFF) / FLIGHT));
  const airborne = f >= TAKEOFF;

  // —— Spin (v7): User feedback "When close to the camera, the card's spin speed starts to decay as it approaches"
  // First 40% of travel is nearly uniform and extremely fast, afterwards angular velocity continuously decays with tEff (easeOut power 2.4),
  // spinP(1)=1 ensures full revolutions - exactly facing the camera at the moment of freeze
  const spinP = tEff < 0.4
    ? tEff * 1.55
    : 0.62 + 0.38 * (1 - Math.pow(1 - (tEff - 0.4) / 0.6, 2.4));
  const theta = TURNS * 360 * Math.min(1, spinP);

  // —— Trajectory: Deep in the distance at the center of the frame (tiny) -> arcs towards the camera -> nearly full-frame freeze at the center ——
  // v6 Ejection curve (User feedback "Starts slow upon ejection, and then decelerates during the curved trajectory phase"):
  // slow-in (first 14% slow power storage to squeeze out 6% of travel) -> slope jump = ejection kick ->
  // arc segment easeOut(cubic) global deceleration to arrive at the center
  const tp = tEff < 0.14
    ? 0.06 * (tEff / 0.14) * (tEff / 0.14)
    : 0.06 + 0.94 * (1 - Math.pow(1 - (tEff - 0.14) / 0.86, 3));
  const arc = Math.sin(tp * Math.PI);
  const cx = 960 + arc * 360;
  const cy = 540 - arc * 250;
  // Depth: True perspective scale=F/(F+z)*FINAL_SCALE, z pushes in from extreme distance to 0 --
  // Final card height ≈ 94% of screen height (closely hugging upper and lower bounds)
  const FOCAL = 900;
  const z = interpolate(tp, [0, 1], [14000, 0]);
  const scale = FINAL_SCALE * (FOCAL / (FOCAL + z)); // 0.11 → 1.88, no overshoot

  // Back-facing determination
  const facingBack = Math.cos((theta * Math.PI) / 180) < 0;

  // -- Post-settlement sheen sweep: A diagonal highlight band sweeps across the card from left to right (one-shot) --
  const sheenP = interpolate(f, [SHEEN_START, SHEEN_START + SHEEN_DUR], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const sheenVisible = f >= SHEEN_START && f <= SHEEN_START + SHEEN_DUR;
  // Slightly lift the overall card brightness as the sheen passes (sine single arch), ensuring a tangible "overall gloss"
  const sheenLift = sheenVisible ? 0.07 * Math.sin(sheenP * Math.PI) : 0;

  return (
    <div style={{ width: 1920, height: 1080, background: '#000000', position: 'relative', overflow: 'hidden' }}>
      {/* -- Card: Flies out from the center after the flash, flying through pure black space -- */}
      <div style={{
        position: 'absolute', left: cx - CARD_W / 2, top: cy - CARD_H / 2,
        width: CARD_W, height: CARD_H,
        transform: `scale(${scale})`,
        transformOrigin: '50% 50%',
        opacity: airborne ? 1 : 0,
      }}>
        <div style={{
          width: '100%', height: '100%',
          transform: `perspective(1300px) rotate3d(${AX}, ${AY}, 0, ${theta}deg)`,
          transformOrigin: '50% 50%',
          position: 'relative',
          borderRadius: 22,
          filter: sheenLift > 0 ? `brightness(${1 + sheenLift})` : undefined,
        }}>
          <CardFace />
          <div style={{ opacity: facingBack ? 1 : 0, position: 'absolute', inset: 0 }}>
            <CardBack />
          </div>
          {/* Dynamic sidelight during rotation (attached to the card face, non-ambient light); freezes with theta after settling */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 22, pointerEvents: 'none',
            background: `linear-gradient(${115 + Math.sin((theta * Math.PI) / 180) * 30}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,${0.14 + 0.14 * Math.abs(Math.sin((theta * Math.PI) / 180))}) 50%, rgba(255,255,255,0) 70%)`,
            mixBlendMode: 'screen',
          }} />
          {/* One-shot sheen sweep after settling: diagonal highlight band sweeps left → right across the entire card */}
          {sheenVisible && (
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden',
              pointerEvents: 'none',
            }}>
              <div style={{
                position: 'absolute', top: '-45%', bottom: '-45%',
                left: `${-70 + sheenP * 215}%`, width: '42%',
                background: 'linear-gradient(100deg, rgba(200,200,205,0) 0%, rgba(225,225,230,0.5) 34%, rgba(255,255,255,0.9) 50%, rgba(225,225,230,0.5) 66%, rgba(200,200,205,0) 100%)',
                transform: 'rotate(16deg)',
                mixBlendMode: 'overlay',
              }} />
              {/* Overlay a screen layer for brightening, making the highlight band on gray areas pop more */}
              <div style={{
                position: 'absolute', top: '-45%', bottom: '-45%',
                left: `${-70 + sheenP * 215}%`, width: '26%',
                background: 'linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0) 100%)',
                transform: 'rotate(16deg)',
                mixBlendMode: 'screen',
              }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Flash layer is independent of CameraMotionBlur (fine needle beam rotation would otherwise be sampled and split into striped clones)
const FlashLayer: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <SpawnFlash f={f} />
    </div>
  );
};

export const MagicianCardFlourish: React.FC = () => (
  <>
    <CameraMotionBlur shutterAngle={150} samples={7}>
      <Scene />
    </CameraMotionBlur>
    <FlashLayer />
  </>
);
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
