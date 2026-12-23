// ---
// name: omniailab-motion-demo-scramble-decode
// description: Scramble-decode text - Terminal hacker style text intro.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Scramble-decode text - Terminal hacker style text intro.
// Title "DECODE SPEED" characters rapidly cycle through random letters/numbers first (changes every 2f, seed hash takes character),
// locking in one by one from left to right: the i-th character locks to the true character at frame 20+i*6. Upon locking, the character flashes in inverted colors
// (G.ink color block with white text for 2f) and then recovers. During the cycling phase, characters use G.mid, and after locking, G.ink.
// Keyframes: 0-20f all scramble → 20-86f lock in one by one from left to right → 87-130f completely static to settle.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G } from '../../_fixtures/Fixtures';

const TEXT = 'DECODE SPEED';
const CHARSET = 'ABCDEF0123456789#$%&';
const LOCK_START = 20; // Lock frame for the 0-th character
const LOCK_STEP = 6; // Locking interval between adjacent characters
const FLASH_LEN = 2; // Duration frames for the inverted color flash upon locking

// Frame-determined pseudo-randomness
const h = (n: number) => {
  const s = Math.sin(n * 127.3) * 43758.5453;
  return s - Math.floor(s);
};

export const ScrambleDecode: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = TEXT.split('');
  const lockedCount = chars.filter((c, i) => c === ' ' || frame >= LOCK_START + i * LOCK_STEP).length;
  const allLocked = lockedCount === chars.length;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
      }}
    >
      <div
        style={{
          fontFamily: 'ui-monospace, Menlo, Monaco, monospace',
          fontWeight: 800,
          fontSize: 120,
          letterSpacing: 2,
          display: 'flex',
        }}
      >
        {chars.map((ch, i) => {
          if (ch === ' ') {
            return <span key={i} style={{ display: 'inline-block', width: '0.7em' }} />;
          }
          const lockFrame = LOCK_START + i * LOCK_STEP;
          const locked = frame >= lockFrame;
          const flashing = locked && frame < lockFrame + FLASH_LEN;
          // Cycling phase: change pseudo-random character every 2 frames
          const tick = Math.floor(frame / 2);
          const scrambleLockChar = CHARSET[Math.floor(h(i * 101 + tick * 7 + 13) * CHARSET.length)];
          const shown = locked ? ch : scrambleLockChar;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                width: '1ch',
                textAlign: 'center',
                color: flashing ? G.card : locked ? G.ink : G.mid,
                background: flashing ? G.ink : 'transparent',
              }}
            >
              {shown}
            </span>
          );
        })}
      </div>
      {/* Bottom progress indicator bar: ratio of locked characters, enhancing the sense of progression as it "sweeps from left to right" */}
      <div style={{ width: 900, height: 10, background: G.line, borderRadius: 5, overflow: 'hidden' }}>
        <div
          style={{
            width: `${(lockedCount / chars.length) * 100}%`,
            height: '100%',
            background: allLocked ? G.ink : G.mid,
            borderRadius: 5,
          }}
        />
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, distribution, or secondary distribution is prohibited.
