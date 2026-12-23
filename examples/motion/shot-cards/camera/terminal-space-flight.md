---
name: omniailab-motion-terminal-3d
description: Three terminal windows occupy 3D space. The camera flies between them with sinusoidal push-ins and pullbacks; each arrival triggers a typed command and line-by-line results, turning command execution into a spatial narrative.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Terminal-window fly-through

Applicable to: CLI/ workflow demonstration of developer products: filming the "three-step command" into a three-stop space journey
Duration: approximately 6.0s (180f@30fps; approximately 1.6s stay + 0.85s flight at each of the three stops)
Energy: Medium (flying gives a sense of movement, typing gives a sense of rhythm, the whole is a calm technical narrative)

## Intent
Terminal output is generated as the anti-cinematic language of "flat scrolling", and this card spatializes it: each command occupies a physical window in the space, and the camera visits window by window like passing through a computer room. Zooming out mid-flight gives viewers a glimpse of "there are more windows" - a full sense of workflow.

## Core animation
- Each of the three windows holds pose (x/y/z/ry), and the camera moves**Inverse transformation**: `translateZ(300-pull) rotateY(-ry) translate3d(-x,-y,-z)`——Write the window attitude table to get the camera path
- Two-segment flight window STEP`[0.30,0.44][0.64,0.78]`(inOutCubic), on the way`sin(π)*210px` Sine distance bulge - retreating when taking off, approaching when arriving, "breathing" transition
- Distance focus: Each window is calculated according to the distance x from the camera focus,`opacity 0.34–1 + blur 0–2.2px + brightness 0.7–1`——The defocused window blurs into the background and does not steal the show.
- Three elements of a typewriter: command character by character (0.09 window), two cursor flashing frequencies (40Hz base flashing quickly during typing/26Hz slow flashing after typing), output line press`0.022/ OK` Peak shifting slides in from the left (− 7px → 0 )
- Typing starting point TYPE`[0.05,0.47,0.81]` All after arriving at the station - no typing during the flight, no distractions

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Zoom out the bulge| sin(π)×210px | After cutting off, the flight is "panning" without "taking off and landing"; > 300 will go through the background gradient boundary|
| fly/stay ratio| 0.14 / 0.20 | The stop must accommodate typing 0.09 + output 0.145 + countdown margin|
| focus falloff| / 420px, blur peak 2.2px| The smaller the denominator, the greater the defocus; the x distance between the three windows (approximately 640px) should be > 1.5 times the denominator|
| typing speed| Command 0.09 normalization (approximately 16 characters)| Change the length command to keep the number of characters approximate, or inversely calculate the window width based on the number of characters|
| Output peak stagger| 0.022/ rows, each 0.035 duration| The total output of 4 lines is about 0.15; when there are many lines, the compression interval ensures that the output is completed within the dwell period.|
| window gesture| ry ±16–32°, z −110~+90 | The angle difference is the source of "spatial dispersion"; everything facing forward will degenerate into a flat carousel.|

## Known pitfalls
- The camera is implemented by inverse transformation,**The window itself transform and the camera formula must be strictly reciprocal**——When changing the attitude table, only change the pose data, do not change the two transform strings
- The command/output copy is a common tool chain placeholder (git/npm/log). When changing the real command of the project, the information structure of "command short, output 3 – 4 lines" is maintained.
- The cursor flashes away`floor(t*26/40)`, the flashing frequency changes after dur is changed. It is necessary to visually check the comparison of "fast flashing during typing and slow flashing in standby".
- The third window starts with typing 0.81 and outputs to 0.955 + settle - TYPE. When the table moves backward, leave a tail of ≥ 0.04, otherwise the last line will be cut to black before it is completed.

## Reference implementation
reference-implementations/camera/terminal-space-flight/
 (Terminal3D.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
