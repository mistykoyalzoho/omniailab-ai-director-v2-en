// ---
// name: omniailab-motion-demo-brace-expand
// description: Brace Expand Reveal (motion-lab finalized version converted to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Brace Expand Reveal (motion-lab finalized version converted to native Remotion)
// A pair of closely spaced braces first appears in the center in a small font size, then slides apart
// horizontally with an overshoot (outBack ~8%) while scaling up to title size.
// The text is revealed in the middle as if being pulled open by a curtain (clip width strictly bound to brace spacing).
// After settling, the letter spacing slightly relaxes.
// Design coordinates 480x270 (DesignStage proportionally scaled), parameter table values calibrated to this coordinate system.
import React from 'react';
import { DesignStage, E, lerp, seg, useT } from '../../_fixtures/Motion';

export const BRACE_EXPAND_DURATION = 114; // 3800ms @30fps

const FONT = '-apple-system,system-ui,sans-serif';
const HALF = 148; // Final half-distance of braces

// Single brace: x is current horizontal offset (negative left, positive right), sc is synchronous scaling factor
const Brace: React.FC<{ ch: string; x: number; sc: number; on: number }> = ({ ch, x, sc, on }) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      fontWeight: 800,
      fontSize: 44,
      fontFamily: FONT,
      color: '#fff',
      transform: `translate(-50%,-50%) translateX(${x}px) scale(${sc})`,
      opacity: on,
    }}
  >
    {ch}
  </div>
);

export const BraceExpand: React.FC = () => {
  const t = useT();
  const on = t >= 0.07 ? 1 : 0; // Appear standalone first (small font size, moves after ~2 frames)
  const ex = seg(t, 0.13, 0.34, E.outBack); // Pop open: overshoot ~8% then spring back
  const sc = lerp(ex, 0.6, 1); // Font size scales up synchronously to title size
  const x = HALF * ex * sc;
  // Subtle letter spacing relaxation after settling
  const ls = lerp(seg(t, 0.42, 0.62, E.inOutQuad), 1, 2.6);
  return (
    <DesignStage bg="#0a0b10">
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: 0, height: 0 }}>
        {/* Text reveal width strictly bound to brace spacing (curtain effect, not typewriter) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: 'translate(-50%,-50%)',
            overflow: 'hidden',
            height: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: Math.max(0, x * 2 - 34),
            opacity: on,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 38,
              fontFamily: FONT,
              color: '#fff',
              whiteSpace: 'nowrap',
              letterSpacing: `${ls}px`,
              transform: `scale(${sc})`,
            }}
          >
            Your title
          </div>
        </div>
        <Brace ch="{" x={-x} sc={sc} on={on} />
        <Brace ch="}" x={x} sc={sc} on={on} />
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
