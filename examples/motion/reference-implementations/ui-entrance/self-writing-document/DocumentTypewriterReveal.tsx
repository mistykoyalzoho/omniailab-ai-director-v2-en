// ---
// name: omniailab-motion-demo-document-typewriter-reveal
// description: Document self-writing - the full-page true typesetting document is "written" by itself after the cursor, with sidebar follow-up,
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Document self-writing - the full-page true typesetting document is "written" by itself after the cursor, with sidebar follow-up,
// History entries fall into orbit one by one. The beat with the highest information density, the rhythm is steady and allows the audience to read the words.
// Reference implementation stripped from template SceneWbr (self-contained):
// 20 pieces of content are written in pairs according to the beat (the background color mask right anchors the left → right narrowing, the accent color caret rides to reveal the front edge,
// There is always only one "pen tip"); the person's name @-mention will grow an accent color background after the wipe is completed; the left and right double columns will
// The background color patch closes up and down to enter the market, and the thin line of accent color on the inner edge fades as the reveal grows; the 6 historical entries at the end are from above
// Fall into the sidebar track one by one (light bounce + aerial shadow); the camera only takes a slight breath after zooming from the close-up of the title to the full page.
// Camera: Title close-up zoom 1.25 → 64f Full page zoom 0.997 → Micro breathing. All blocks 8f wipe,
// The g-th pair of cue = 6 + g·3.5, the last pair ~49f is completed (before the 64f full page settles).
import { interpolate, useCurrentFrame, Easing } from 'remotion';
import { PageCam2D, CamKey2D } from '../../_fixtures/PageCam2D';
import layout from '../../_textures/live-layout.json';

export const DOCUMENT_TYPEWRITER_REVEAL_DURATION = 110;

type Block = { x: number; y: number; w: number; h: number; tag: string };
const blocks = layout.wbr.blocks as Block[];
const leftRail = layout.wbr.leftRail;
const rightRail = layout.wbr.rightRail;
const PAGE_H = layout.wbr.pageH;

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const PAPER = '#fdfcfa';
const AMBER = 'oklch(52% 0.115 65)';
const AMBER_WASH = 'oklch(95% 0.05 85)';
const SANS = 'ui-sans-serif, system-ui, -apple-system, sans-serif';

const CAM_KEYS: CamKey2D[] = [
  { frame: 0, cx: 920, cy: 280, zoom: 1.25 },
  { frame: 22, cx: 920, cy: 310, zoom: 1.21 },
  { frame: 64, cx: 960, cy: 540, zoom: 0.997 },
  { frame: 78, cx: 960, cy: 540, zoom: 1.003 },
  { frame: 102, cx: 960, cy: 540, zoom: 0.995 },
];

const REVEAL_EASE = Easing.bezier(0.4, 0, 0.6, 1);
const cueFor = (i: number) => 6 + Math.floor(i / 2) * 3.5;
const WIPE = 8;

const PAST_WEEKS = [
  { week: '2026 Week 27', date: 'July 3', title: '2026-W27 · Foundation Lab Weekly' },
  { week: '2026 Week 26', date: 'June 26', title: '2026-W26 · Foundation Lab Weekly' },
  { week: '2026 Week 25', date: 'June 19', title: '2026-W25 · Foundation Lab Weekly' },
  { week: '2026 Week 24', date: 'June 12', title: '2026-W24 · Foundation Lab Weekly' },
  { week: '2026 Week 23', date: 'June 5', title: '2026-W23 · Foundation Lab Weekly' },
  { week: '2026 Week 22', date: 'May 29', title: '2026-W22 · Foundation Lab Weekly' },
];
const WEEK_Y0 = 228;
const WEEK_H = 56;
const WEEK_CUE = (i: number) => 58 + i * 5;
const WEEK_DROP = Easing.bezier(0.2, 1.15, 0.3, 1);

// member-name headings (tag=h2) get the @-mention amber wash; the pinned
// "Jackie's Download" digest heading (the first h2) is not a member name.
const memberH2 = new Set<number>();
{
  let seenH2 = 0;
  blocks.forEach((b, i) => {
    if (b.tag === 'h2' && seenH2++ > 0) memberH2.add(i);
  });
}

export const DocumentTypewriterReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const kick = interpolate(frame, [8, 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // caret follows only the newest block still being written
  let caretIdx = -1;
  blocks.forEach((_, i) => {
    if (frame >= cueFor(i) && frame <= cueFor(i) + WIPE + 2) caretIdx = i;
  });

  return (
    <>
      <PageCam2D src="textures/live/wbr-full.png" pageH={PAGE_H} keys={CAM_KEYS}>
        {blocks.map((p, i) => {
          const cue = cueFor(i);
          const coverT = interpolate(frame, [cue, cue + WIPE], [1, 0], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: REVEAL_EASE,
          });
          const bx = p.tag === 'li' ? p.x - 28 : p.x - 4;
          const by = p.y - 3;
          const bw = p.w + (p.tag === 'li' ? 34 : 10);
          const bh = p.h + 6;
          const caretX = bx + bw * (1 - coverT);
          const caretH = Math.min(20, p.h - 2);
          const nameCue = cue + WIPE + 4;
          const nameGrow = memberH2.has(i)
            ? interpolate(frame, [nameCue, nameCue + 8], [0, 1], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1),
              })
            : 0;

          return (
            <div key={i}>
              {nameGrow > 0 ? (
                <div
                  style={{
                    position: 'absolute', left: p.x - 3, top: p.y - 1,
                    width: (p.w + 8) * nameGrow, height: p.h + 2,
                    background: AMBER_WASH, opacity: 0.7, borderRadius: 3, pointerEvents: 'none',
                  }}
                />
              ) : null}

              {coverT > 0 ? (
                <div
                  style={{
                    position: 'absolute', left: bx, top: by, width: bw, height: bh,
                    overflow: 'hidden', pointerEvents: 'none',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute', right: 0, top: 0, bottom: 0,
                      width: `${coverT * 100}%`, background: PAPER,
                    }}
                  />
                </div>
              ) : null}

              {i === caretIdx ? (
                <div
                  style={{
                    position: 'absolute', left: caretX, top: p.y + (p.h - caretH) / 2,
                    width: 2, height: caretH, background: AMBER,
                    opacity: coverT > 0 ? 1 : interpolate(frame, [cue + WIPE, cue + WIPE + 2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                    pointerEvents: 'none',
                  }}
                />
              ) : null}
            </div>
          );
        })}

        {/* side-rail entrances: paper patch shrinks downward = rail revealed */}
        {[
          { rail: leftRail, cue: 46, inner: 'right' as const },
          { rail: rightRail, cue: 54, inner: 'left' as const },
        ].map(({ rail, cue, inner }, i) => {
          const t = interpolate(frame, [cue, cue + 10], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1),
          });
          const lineFade = interpolate(frame, [cue + 10, cue + 24], [1, 0], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          return (
            <div key={`rail${i}`}>
              {t < 1 ? (
                <div
                  style={{
                    position: 'absolute', left: rail.x, top: rail.y + rail.h * t,
                    width: rail.w, height: rail.h * (1 - t), background: PAPER, pointerEvents: 'none',
                  }}
                />
              ) : null}
              {frame >= cue && lineFade > 0 ? (
                <div
                  style={{
                    position: 'absolute',
                    left: inner === 'right' ? rail.x + rail.w - 1.5 : rail.x,
                    top: rail.y, width: 1.5, height: rail.h * t,
                    background: AMBER, opacity: lineFade, pointerEvents: 'none',
                  }}
                />
              ) : null}
            </div>
          );
        })}

        {/* past weeks drop into the left rail from above, stacking in order */}
        {PAST_WEEKS.map((w, i) => {
          const cue = WEEK_CUE(i);
          if (frame < cue) return null;
          const t = interpolate(frame, [cue, cue + 8], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: WEEK_DROP,
          });
          const appear = interpolate(frame, [cue, cue + 3], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const air = Math.max(0, 1 - t);
          return (
            <div
              key={w.week}
              style={{
                position: 'absolute', left: 4, top: WEEK_Y0 + i * WEEK_H,
                width: leftRail.w - 8, height: WEEK_H,
                transform: `translateY(${-44 * air}px)`, opacity: appear,
                boxShadow: air > 0.02 ? `0 ${10 * air}px ${20 * air}px rgba(30,25,18,${0.16 * air})` : 'none',
                background: PAPER, borderBottom: '1px solid rgba(31,41,55,0.07)',
                padding: '8px 10px 0', boxSizing: 'border-box',
                fontFamily: SANS, pointerEvents: 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#1f2937' }}>{w.week}</span>
                <span style={{ fontSize: 10, color: '#9ca3af' }}>{w.date}</span>
              </div>
              <div style={{ marginTop: 2, fontSize: 11, color: '#6b7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {w.title}
              </div>
            </div>
          );
        })}
      </PageCam2D>

      {/* screen-space kicker, top-right */}
      <div
        style={{
          position: 'absolute', top: 16, right: 96, textAlign: 'right',
          fontFamily: MONO, fontSize: 24, letterSpacing: '0.14em',
          color: 'oklch(50% 0.006 82)', textTransform: 'uppercase',
          opacity: kick, pointerEvents: 'none',
        }}
      >
        Weekly Brief · 2026-W28
      </div>
    </>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination or secondary distribution is prohibited.

