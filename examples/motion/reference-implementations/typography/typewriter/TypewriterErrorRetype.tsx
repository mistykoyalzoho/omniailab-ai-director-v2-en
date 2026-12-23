// ---
// name: omniailab-motion-demo-typewriter-error-retype
// description: typewriter-error-retype | Typewriter Error and Retype
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// typewriter-error-retype | Typewriter Error and Retype
// Light background centered large text: type "just a dashboard" (16 chars) starting at f2 at 2f/char -> pause at f32-48.
// 16f (cursor blinks twice = hesitation) -> start deleting "a dashboard" (11 chars,
// characters disappear directly) backspace-style at 1.5f/char starting at f48 ->
// decisively type "your command center" (19 chars) at 1.5f/char starting at f68,
// finished at f95 -> cursor blinks for two cycles (10f/cycle) then permanently goes off at f110. Three-gear rhythm: type 2f / delete
// 1.5f / retype 1.5f with no pause. Total stillness after f110, 160f total length -> trailing absolute stillness for 50f.
// Monospace feel: fixed-width span per character, no letter-spacing animation. All frames deterministic.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G } from '../../_fixtures/Fixtures';

const TEXT1 = 'just a dashboard'; // 16 chars
const KEEP = 5; // "just " retained
const DEL = TEXT1.length - KEEP; // 11 chars to delete
const TEXT2 = 'your command center'; // 19 chars

const T1 = 2; // First pass typing start, 2f/char
const PAUSE_START = T1 + (TEXT1.length - 1) * 2; // f32 typing complete
const DS = PAUSE_START + 16; // f48 start delete, 1.5f/char
const RS = 68; // Retype start, 1.5f/char (short pause of 3.5f after deletion finishes at f64.5)
const TYPE2_END = RS + (TEXT2.length - 1) * 1.5; // f95 typing complete
const CURSOR_OFF = 115; // Turns off after two 10f blink cycles (last visual change at f110)

const CHAR_W = 58; // Monospace character width for fontSize 96

// Cursor visibility: solid during typing/deletion; blinks twice with an 8f cycle during the pause section; blinks twice with a 10f cycle after typing is complete; permanently off afterwards
const cursorOn = (f: number): boolean => {
  if (f >= CURSOR_OFF) return false;
  if (f >= TYPE2_END) {
    // From f95: on[95,100) off[100,105) on[105,110) off[110,115)
    return Math.floor((f - TYPE2_END) / 5) % 2 === 0;
  }
  if (f >= DS) return true; // Deletion + Retyping: solid (decisive)
  if (f >= PAUSE_START) {
    // Hesitation section f32-48: on[32,36) off[36,40) on[40,44) off[44,48)
    return Math.floor((f - PAUSE_START) / 4) % 2 === 0;
  }
  return true; // First pass typing: solid
};

export const TypewriterErrorRetype: React.FC = () => {
  const f = useCurrentFrame();

  // Number of characters typed in the first pass
  const n1 = f < T1 ? 0 : Math.min(TEXT1.length, Math.floor((f - T1) / 2) + 1);
  // Number of characters deleted (from the end)
  const removed = f < DS ? 0 : Math.min(DEL, Math.floor((f - DS) / 1.5) + 1);
  // Number of characters typed in the second pass
  const n2 = f < RS ? 0 : Math.min(TEXT2.length, Math.floor((f - RS) / 1.5) + 1);

  const shown =
    TEXT1.slice(0, Math.max(KEEP, n1 - removed)).slice(0, n1) +
    TEXT2.slice(0, n2);

  const chars = shown.split('');

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
      }}
    >
      {/* Left-edge anchoring: final sentence 24 chars x 58 = 1392px, 264 from left perfectly centers it overall;
          No horizontal shifting during typing (true typewriter feel) */}
      <div
        style={{
          position: 'absolute',
          left: 264,
          top: 490,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {chars.map((c, i) => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              width: CHAR_W,
              textAlign: 'center',
              fontFamily: '"Courier New", Courier, monospace',
              fontSize: 96,
              fontWeight: 700,
              color: G.ink,
              lineHeight: 1.1,
            }}
          >
            {c === ' ' ? ' ' : c}
          </span>
        ))}
        {/* Cursor: vertical line, conditionally mounted instead of opacity 0 */}
        {cursorOn(f) && (
          <span
            style={{
              display: 'inline-block',
              width: 7,
              height: 100,
              marginLeft: 4,
              background: G.ink,
            }}
          />
        )}
      </div>
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
