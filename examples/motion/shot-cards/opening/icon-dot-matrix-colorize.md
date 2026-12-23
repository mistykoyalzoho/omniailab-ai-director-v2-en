---
name: omniailab-motion-icon-field-colorize
description: Grayscale mini-icons emerge in staggered offsets to fill the full screen, pausing for a beat before multiple brand-colored horizontal band ripples sweep rapidly downward across the scene—an opening/closing card for "showcase the full functional panorama first, ignite the brand in an instant."
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Icon Field Colorize

Applicable: Opening layout to establish product capability surfaces (icons = functional universe) followed by a decisive brand-colored splash; functional collection pages, ecosystem/integration scale showcases, pre-roll cushions before the logo title.
Duration: Emergence ~45f staggered + hold ~10f + color flip 12–45f + final state hold; total segment 3–4s.
Energy: Medium (emergence is the setup, the color flip moment is the sole climax).

## Intent
Use grayscale first to establish "abundance"—hundreds of mini-icons stagger-float in to fill the frame, with grayscale ensuring they read as background texture without stealing focus; pause for a beat so the audience registers the "fully loaded" state, then brand colors sweep rapidly across the entire screen in the form of horizontal band ripples, instantly illuminating the grayscale world. The crucial pitfall is that **the color flip must not be a hard cut on the same frame**: actual footage analysis shows multiple color waves sweeping downward rapidly within ~0.5s (blue covers the screen first, followed sequentially by orange/green/red covering lower row bands), resolving into a final state of four-layered horizontal color bands—the ripple effect gives the "illumination" direction and velocity, whereas a hard cut only reads as a sudden image swap.

## Motion Core
- Icon Field: 150–200 mini-icons in a grid arrangement (half-grid offset per row), 3–4 shades of grayscale randomly distributed; mulberry32 determines grouping/grayscale/shape.
- Emergence: Staggered fade-in across ~10 batches (4f between batches + ≤3f jitter within batches), each with a 0.55 → 1.07 → 1 micro-bounce (ease-out entry + 7% overshoot and settle).
- Pause for a beat (~10f): Allows "full coverage" to register, building anticipation before the color flip.
- Color Flip: Multiple color waves advancing row by row, row difference ~1.4f + column slight tilt 0.25f + per-icon ≤3f jitter (beveled wave front, not synchronized whole-row frames); each wave covers downward from its own starting row, with subsequent waves covering lower row bands → final multi-color horizontal bands.
- Color flip moment applies a 1.22x pop per icon (3f sinusoidal bulge), adding a "snap" texture to the wave front.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Icon Count | 170 (17×10 @1080p, CELL 110px) | <100 fails to read as a "field"; >250 makes individual icons too small, color flip pop invisible |
| Total Emergence Length | ~45f (10 batches × 4f + final batch fade-in 8f) | Too fast reads as a flash; >60f makes the audience wait too long for the climax |
| Total Color Flip Length | Original footage ~12f full scene completion; demo 45f | Faster is more explosive; only lengthen for instructional/slow-paced scenarios |
| Wave Count | 4 waves (corresponding to final state color band count) | 1 wave = single-color illumination also works; wave colors = brand palette |
| Row Difference | 1.4f/row + column 0.25f slight tilt | Row difference >3f makes waves read as a line scanner; 0 = hard cut |
| Color Flip Pop | 1.22x sine 3f | Without pop, wave front is unreadable; >1.4x icons visually clash with each other |

## Known Pitfalls
- The demo was tuned and validated on grayscale/placeholder assets—parameters are tuning starting points rather than finalized production specs; initial production runs must re-verify against real assets.
- **Color flip must not be a hard cut on the same frame**—dense-frame verification of original footage confirms rapid sweeps of multiple wave ripples (bear-app 25fps dense frames: blue → orange/green/red completes in ~0.5s); hard cuts read as image swaps with no sense of "illumination."
- Icons must be recognizable solid-line glyphs (heart/star/lightning/checkmark...); abstract color blocks fail to convey the "functional universe" semantic.
- Division of labor with Bubble Group Screen Takeover: That card features an action sequence of bubble clusters flooding in to take over the screen; this card has extremely restrained motion, with the dramatic focus centered on the instant gray-to-color flip.
- Division of labor with Theme Switching: That card handles UI light/dark theme switching; this card is the brand color illumination of a decorative icon field and does not carry interface semantics.

## Reference Implementation
reference-implementations/opening/icon-dot-matrix-colorize/
(IconFieldColorize.tsx)
Original footage source: bear-app.mp4 ≈0.0–3.0s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary dissemination is strictly prohibited.
