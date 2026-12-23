// ---
// name: omniailab-motion-demo-karaoke-fill-sync
// description: Karaoke Fill Sync - As the voiceover reads each word, it fills in dark from left to right.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Karaoke Fill Sync - As the voiceover reads each word, it fills in dark from left to right.
// Illumination. Two lines of slogans "SHIP FASTER / BREAK NOTHING", each word has a double-layer identical text overlay: the bottom layer G.line
// light gray text, the top layer G.ink dark text uses clip-path: inset(0 X% 0 0) to linearly fill according to the intra-word progress (word-by-word independent
// overlay, clip percentage is the intra-word progress, no need to measure the pixel ratio of the word in the entire line). Word-level timeline simulates speech rate:
// SHIP 20–38, FASTER 42–75 (long word read slowly), BREAK 85–103, NOTHING 107–130, with pauses between words.
// Underneath the word currently being filled, there is an 8px dark underline following the right edge of the fill as a reading pointer. 0–19f hold; 130–149f true static.
import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { G } from '../../_fixtures/Fixtures';

type Word = { text: string; start: number; end: number };

const LINES: Word[][] = [
  [
    { text: 'SHIP', start: 20, end: 38 },
    { text: 'FASTER', start: 42, end: 75 },
  ],
  [
    { text: 'BREAK', start: 85, end: 103 },
    { text: 'NOTHING', start: 107, end: 130 },
  ],
];

const KaraokeWord: React.FC<{ word: Word; frame: number }> = ({ word, frame }) => {
  // Intra-word linear fill progress, clamp ensures it stays filled after reading completes
  const p = interpolate(frame, [word.start, word.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const active = frame >= word.start && frame < word.end; // Currently reading this word
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      {/* Bottom layer: Light gray unread text */}
      <span style={{ color: G.line }}>{word.text}</span>
      {/* Top layer: Dark text revealed from left to right according to progress */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          color: G.ink,
          clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        }}
      >
        {word.text}
      </span>
      {/* Reading pointer underline: appears only under the word currently being filled, right edge tracks fill progress */}
      {active && (
        <span
          style={{
            position: 'absolute',
            left: 0,
            bottom: -14,
            width: `${p * 100}%`,
            height: 8,
            background: G.ink,
          }}
        />
      )}
    </span>
  );
};

export const KaraokeFillSync: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: 240,
        boxSizing: 'border-box',
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontSize: 130,
        fontWeight: 800,
        letterSpacing: 2,
        lineHeight: 1.45,
      }}
    >
      {LINES.map((words, li) => (
        <div key={li} style={{ display: 'flex', gap: 48 }}>
          {words.map((w) => (
            <KaraokeWord key={w.text} word={w} frame={frame} />
          ))}
        </div>
      ))}
    </div>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
