// ---
// name: omniailab-motion-demo-blur-slide
// description: Blur Slide into the title — Blur Slide into the title word by word (motion-lab final version converted to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Blur slide into the title — Blur Slide entry word by word (motion-lab final version converted to native Remotion)
// The title enters word by word: y 40→0 + blur 10→0 + opacity 0→1, the stagger between words is extremely short (1 frame level),
// easeOutCubic——y/blur/opacity three-channel "professional text reveal" that converges simultaneously with ease; the subtitle follows the same method.
// The design coordinates are 480×270 (DesignStage scaled up), and the parameter table values ​​are calibrated with this coordinate system.
import React from 'react';
import { DesignStage, E, lerp, seg, useT } from '../../_fixtures/Motion';

export const BLUR_SLIDE_DURATION = 114; // 3800ms @30fps

// Placeholder copy: The number and length of words are close to the original. When replacing, keep 4 words / 5 words to maintain the stagger rhythm.
const H1_WORDS = 'Your headline goes here'.split(' ');
const H2_WORDS = 'Short supporting subtitle for placeholders'.split(' ');

// Single line word-by-word rendering: tLine is the normalized progress of the line, gap is the stagger between words, dy is the entry displacement
const Line: React.FC<{
  words: string[];
  tLine: number;
  gap: number;
  dy: number;
  style: React.CSSProperties;
}> = ({ words, tLine, gap, dy, style }) => (
  <div style={{ display: 'flex', gap: '0.32em', ...style }}>
    {words.map((w, i) => {
      const p = seg(tLine, i * gap, i * gap + 0.32, E.outCubic);
      return (
        <span
          key={i}
          style={{
            opacity: p,
            transform: `translateY(${lerp(p, dy, 0)}px)`,
            filter: `blur(${(1 - p) * 10}px)`,
          }}
        >
          {w}
        </span>
      );
    })}
  </div>
);

export const BlurSlide: React.FC = () => {
  const t = useT();
  return (
    <DesignStage bg="#0a0b10">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          overflow: 'hidden',
        }}
      >
        {/* The main title enters first, the subtitle will follow up after the time window is wrong */}
        <Line
          words={H1_WORDS}
          tLine={seg(t, 0.06, 0.62)}
          gap={0.055}
          dy={40}
          style={{
            fontWeight: 800,
            fontSize: 34,
            lineHeight: 1.15,
            fontFamily: '-apple-system,sans-serif',
            color: '#eef1fa',
            letterSpacing: '-0.5px',
          }}
        />
        <Line
          words={H2_WORDS}
          tLine={seg(t, 0.34, 0.9)}
          gap={0.04}
          dy={26}
          style={{
            fontWeight: 400,
            fontSize: 14,
            lineHeight: 1.4,
            fontFamily: '-apple-system,sans-serif',
            color: '#7d86a3',
          }}
        />
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

