// ---
// name: omniailab-motion-demo-glass-pill-dictation-typing
// description: Glass Pill Dictation (motion-lab finalized version ported to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Glass Pill Dictation (motion-lab finalized version ported to native Remotion)
// A fixed-width glass pill on a pure black background: pops up at ~1.25x scale slightly larger, then smoothly settles into place.
// The inside of the pill goes from dark on the left to bright on the right.
// Laminated with a layer of accent color light (ACCENT variable, purple by default); the cursor appears first, followed by the placeholder sentence
// "Speak or type here" appearing via typing animation. The light gradually fades out as typing progresses, finishing as a neutral dark glass bar;
// the right end features a stroke rounded-square containing vertical waveform bars—the quietest beat in the entire film.
// Design coordinates: 480×270 (DesignStage proportionally scaled), parameter table values are calibrated to this coordinate system.
import React, { useLayoutEffect, useRef, useState } from 'react';
import { DesignStage, E, lerp, seg, useT } from '../../_fixtures/Motion';

export const GLASS_PILL_DICTATION_TYPING_DURATION = 50; // 1650ms @30fps

// Template accent color: Replace this single variable with the project's brand color in actual use (shared by inner light + outer glow)
const ACCENT_RGB = '146,126,212';
const UI = '-apple-system,system-ui,"Segoe UI",sans-serif';
const PH = 46; // Pill height
const ICON = 30; // Right-end waveform icon box size
const BASE = [13, 7, 10, 6, 9]; // Baseline heights of vertical bars (dictation icon, taller on the left, shorter on the right)
const TEXT = 'Speak or type here'; // Placeholder sentence, length close to original (19→18 chars), typing rhythm unchanged

export const GlassPillDictationTyping: React.FC = () => {
  const t = useT();

  // Fixed width: The original pill width is about 2x the width of the full sentence, does not scale with words — measure the full sentence width once upon mount
  const measRef = useRef<HTMLDivElement>(null);
  const [textW, setTextW] = useState(180); // Fallback estimate, overwritten by useLayoutEffect measurement (before the first frame renders)
  useLayoutEffect(() => {
    if (measRef.current) setTextW(measRef.current.offsetWidth);
  }, []);
  const PW = Math.round(textW + 168);

  // Entrance: Slightly larger (~1.25x) quick fade-in, settling smoothly into place within ~0.45s
  const s = lerp(seg(t, 0, 0.22, E.outCubic), 1.25, 1);
  // Typing: Caret appears first (~t0.03), characters type out at a constant speed from t0.06 to 0.73, holding at the end
  const n = Math.floor(seg(t, 0.06, 0.73) * TEXT.length + 1e-6);
  const caretO = seg(t, 0.025, 0.045) * (1 - seg(t, 0.75, 0.8));
  // Accent color light fades out gradually with typing progress; simultaneously trims a bit of excess stroke brightness
  const g = 1 - seg(t, 0.08, 0.76, E.inOutQuad);

  return (
    <DesignStage bg="#000">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#000',
          overflow: 'hidden',
          // Dark area color correction: Original sample x264 crushes the dark tail of the outer glow (levels 1~2 gray) to pure 0.
          // Therefore, the glow tail in this render is one stop brighter and drags further than the sample.
          // contrast(1.008) is equivalent to reducing the black point by ~1 level (255*0.008/2≈1),
          // leaving midtones untouched, calibrated via reference frame measurement (f1 0.9205→0.9844).
          filter: 'contrast(1.008)',
        }}
      >
        {/* Centered via translateX: When PW is odd, the center falls on a .5 half-pixel; left/flex layout 
            will round it, offsetting the design pixel by 0.5; transform matrices do not snap,
            enabling pixel-perfect alignment with the original pill center */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: (270 - PH) / 2,
            height: PH,
            width: PW,
            borderRadius: PH / 2,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px 0 16px',
            overflow: 'hidden',
            background: '#0d0d13',
            willChange: 'transform,opacity',
            opacity: seg(t, 0, 0.025),
            transform: `translateX(${(480 - PW) / 2}px) scale(${s})`,
            boxShadow: `inset 0 0 0 1px rgba(255,255,255,${0.16 + 0.1 * g}), inset 0 14px 22px rgba(255,255,255,${0.03 + 0.04 * g}), 0 0 ${26 * g}px rgba(${ACCENT_RGB},${0.28 * g})`,
          }}
        >
          {/* Embedded accent color light: Gradient from dark left to bright right, fading out as typing progresses (original light is inside the pill, no outer halo) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              opacity: g,
              background: `linear-gradient(90deg,rgba(${ACCENT_RGB},0) 0%,rgba(${ACCENT_RGB},.35) 42%,rgba(${ACCENT_RGB},.95) 100%)`,
            }}
          />
          <div
            style={{
              position: 'relative',
              font: `400 21px ${UI}`,
              color: '#f4f4f5',
              whiteSpace: 'pre',
              letterSpacing: 0.3,
              flex: 'none',
            }}
          >
            {TEXT.slice(0, n)}
          </div>
          <div
            style={{
              position: 'relative',
              width: 2,
              height: 23,
              borderRadius: 1,
              background: '#eaeaec',
              marginLeft: 2,
              flex: 'none',
              opacity: caretO,
            }}
          />
          <div
            style={{
              position: 'relative',
              marginLeft: 'auto',
              width: ICON,
              height: ICON,
              borderRadius: 9,
              boxSizing: 'border-box',
              border: '1.5px solid rgba(255,255,255,.5)',
              background: 'rgba(255,255,255,.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            {/* Waveform vertical bars slight breathing effect (original is nearly static, with minimal motion) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 2.2, height: '100%' }}>
              {BASE.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 1.5,
                    borderRadius: 1.5,
                    background: '#ececee',
                    height: h + 1.6 * Math.sin(t * 18 + i * 1.7),
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Hidden measurement bar: Same font and letter spacing as body text, measures the full sentence width once to determine the pill's fixed width */}
        <div
          ref={measRef}
          style={{
            position: 'absolute',
            visibility: 'hidden',
            whiteSpace: 'pre',
            font: `400 21px ${UI}`,
            letterSpacing: 0.3,
            top: -999,
          }}
        >
          {TEXT}
        </div>
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
