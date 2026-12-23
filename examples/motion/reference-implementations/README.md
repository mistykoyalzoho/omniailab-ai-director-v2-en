---
name: omniailab-motion-demos
description: Reference implementation source code for shot cards — one runnable TSX demo per card, ready to copy into your project; look up by card name, and use the parameter table on the card as the source of truth.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Reference Implementation (Demo Source Code)

Most shot cards point to this directory under "Reference Implementation"; you must read the card first and then locate the exact demo file via its specified path—do not assume the directory structure based solely on the card name. The components here are tuned Remotion implementations — **Read the exact source code before using a card** (SKILL.md Principle 5).

Usage: Copy the required `.tsx` file into your Remotion project (30fps / 1920×1080) and register it as a Composition to run. Two types of shared dependencies:

- `_fixtures/Fixtures.tsx` — Grayscale mock UI scene components (FakeDashboard/Card/TitleBlock/G color palette). Most demos import this; update the import path to your project's location when copying demos.
- `_fixtures/PageCam2D.tsx` — 2.5D page camera (same coordinate math as the template's PageCam, self-contained, depends only on remotion). Reused by "real texture" demos (Spotlight Locked Card / Typing Filter Page Flip / Card Dealing Fly-in / Content Row Embedding / List Stacking Press-Elastic / Self-Typing Document / Full Crew Group Photo Release). When copying these demos, bring this along and update the import path.
- `_textures/` — Full-page screenshots and `live-layout.json` used by a few "real asset version" demos (Crash Zoom / Layered Parallax Camera / Variable Speed Freeze-Frame / Camera Pass-off / Page Waterfall Wall, plus this batch of newly completed Spotlight Locked Card / Typing Filter Page Flip / Card Dealing Fly-in / Content Row Embedding / List Stacking Press-Elastic / Self-Typing Document / Full Crew Group Photo Release). The `staticFile('textures/live/xxx.png')` calls in these demos require copying the files with the same name from `_textures/` to your project's `public/textures/live/` (Page Waterfall Wall exception: it uses `textures/xxx.png`, place it in `public/textures/`).

A few demos use `@remotion/motion-blur` (CameraMotionBlur), which requires `npm i @remotion/motion-blur`. List (8 files / 6 cards):

- `camera/ji-tui-zhuang-ji/CrashZoomReal.tsx`, `CrashImpactReal.tsx`
- `camera/spatial-breakdown-camera-move/DroneDiveLanding.tsx`
- `opening/starburst-pop-card/MagicianCardFlourish.tsx`
- `rhythm/speed-ramp-freeze/SpeedRampReal.tsx`
- `transition/shot-handoff/WhipPanReal.tsx`, `WhipBrakeReal.tsx`
- `transition/hidden-cut-transition/InvisibleCut.tsx`

## Motion-series Demos (48 Cards Integrated in August 2026)

The reference implementations for this batch of cards are native Remotion `.tsx` components, just like the other demos, and are used identically: copy them into your project and register the Composition to run. There are only two differences:

- The shared dependency is `_fixtures/Motion.tsx` (instead of Fixtures.tsx): E easing table / seg / lerp / deterministic rand / useT / DesignStage. Bring this along and update the import path when copying demos.
- Visuals are rendered using `<DesignStage>`'s 480×270 design coordinates and scaled up proportionally to the composition resolution; all numerical values in the card parameter tables are calibrated in this coordinate system, so changing the composition resolution does not require adjusting parameters. A few text-heavy demos use `raster="zoom"` (layout-phase scaling, rasterizing small font sizes at the target size for greater clarity); the default transform scale is composition-phase scaling, and both share the same API.

Each component simultaneously exports `const <CARD_NAME_UPPER_SNAKE>_DURATION` (frame count at 30fps), which can be used directly when registering the Composition:

```tsx
import { BlurSlide, BLUR_SLIDE_DURATION } from './blur-slide-in-title/BlurSlide';
<Composition id="BlurSlide" component={BlurSlide}
  durationInFrames={BLUR_SLIDE_DURATION} fps={30} width={1920} height={1080} />
```

All animations are driven by normalized t (`useT()`) calculations with no true randomness, resulting in deterministic frame-by-frame rendering. Exception for three text-heavy components (Glass Capsule Dictation / Single-Choice Blackout / Capsule Slot Rotation): they measure text width in real-time via `useLayoutEffect` upon mounting (constant thereafter, still determined frame-by-frame within a single render), meaning their layout adapts to the fonts of the rendering environment — cross-platform font fallbacks will cause overall width drift; a fallback estimated value is prepared within the components, and you can hardcode the measured value if you mind. Every component has passed full-frame SSIM comparison and acceptance against the original sample MP4s (mean ≥ 0.97 / min ≥ 0.93, or with documented encoding noise exemptions).

## Real Video Footage (ClipCard, components/ClipCard.tsx)

All 152 shot cards in the library originally assumed that subjects were DOM/SVG generated elements or page screenshots, and none could directly host real MP4 footage. `components/ClipCard` fills this gap: it wraps a video inside a rounded "card," allowing camera movement skeletons tuned for rectangular card elements (Spotlight Locked Card / Starburst Pop-up Card / Neon Border Wrap Fitting / Quad-Split Parallel) to drive real footage natively. Copy `components/ClipCard.tsx` into your project to use it.

```tsx
import { ClipCard } from './components/ClipCard';

// Place footage in public/clips/demo.mp4; pass loopDurationInFrames to enable
// crossfade looping if the footage is shorter than the shot (OffthreadVideo lacks a loop prop and freezes upon ending)
<ClipCard src="clips/demo.mp4" size={560} caption="AI generated"
  loopDurationInFrames={60} durationInFrames={120} />
```

| Parameter | Default | Description |
|------|------|------|
| `src` | Required | Video path under `public/` (resolved via `staticFile`) |
| `caption` / `captionSize` | None / 17 | Mono subtitle line below the card; raise `captionSize` to ≥32px for small cards / distant camera angles (Q11) |
| `size` / `radius` | 560 / 20 | Card side length (square footage) / corner radius |
| `muted` | true | When `false`, loops crossfade audio complementarily without stacking dual full-volume tracks |
| `startFrom` | 0 | Frame of the video to start playing from (trimming) |
| `loopDurationInFrames` | None | Playable length of the video (composition frames) → enables looping |
| `loopCrossfadeInFrames` | 8 | Number of overlapping crossfade frames for the loop layer |
| `durationInFrames` | Composition duration | Encompassing shot duration — **must be passed**, otherwise short shots embedded in long projects will generate invisible layers |

Known Gotchas:
- If `durationInFrames` is omitted, layer counts are calculated based on the total Composition duration (short shot in long project issue).
- When `startFrom` ≥ playable length, or step < crossfade, it automatically falls back to single-layer playback (no looping).
- Looping footage is recommended to be 30fps and square (camera movement skeletons are calibrated for square cards).

Reference demo: `reference-implementations/ui-entrance/clipcard-looping/ClipCardLooping.tsx`
(covers three scenarios: `muted=false` looping, `startFrom > 0` + looping, short Sequence in long Composition).

## Testing and Verification

1. **Type Compilation** (`pr-checks.yml` verify job): All files matched by `find demos -name '*.tsx'` run through `tsc --noEmit --strict`. New demos must pass strict compilation.
2. **Rendering Smoke Test** (`scripts/smoke-render-demos.py`): Scans all demos with length exports (`_DURATION` / `_DUR`), automatically generates `project/src/smoke-root.tsx` to register all of them, renders the first frame of each via `remotion still`, and asserts that output is non-empty and the process doesn't crash — preventing demos that "compile but fail to run" (e.g., illegal composition IDs, missing runtime imports, missing textures). Run locally for the full suite:

   ```bash
   # Requires template dependencies + motion-blur (temporarily installed in CI)
   cd template && npm ci && npm i --no-save "@remotion/motion-blur@$(node -p "require('./package.json').dependencies.remotion")"
   cd .. && python3 scripts/smoke-render-demos.py        # Full suite
   python3 scripts/smoke-render-demos.py --subset BlurSlide,Scramble  # Subset
   python3 scripts/smoke-render-demos.py --list          # List renderable demos
   ```

   When `--subset` points to a non-existent/unfound demo, the script exits with code 1 (explicit error reporting). Demos requiring real MP4 footage (such as ClipCardLooping using `public/clips/`) are skipped and reported in the output without blocking the full suite.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or redistribution is strictly prohibited.
