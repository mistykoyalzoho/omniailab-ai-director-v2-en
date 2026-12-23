---
name: omniailab-blocking-stage-schema
description: Blocking data model — field and value dictionary for the OmniAiLab Director's Stage SCENE_JSON.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Blocking Data Model (OmniAiLab Director's Stage SCENE_JSON)

This file is the data dictionary for `BLOCKING SKILL.md`, defining the fields and values of the **scene data (`SCENE_JSON`)**. Use valid JSON without comments; **all coordinates and dimensions are in meters**.

## Field Mapping Notes (Important)

`SCENE_JSON` is the structured input of the **OmniAiLab Director's Stage**. Field names follow the fields actually shipped in the OmniAiLab Director's Stage; if the shipped fields are named differently from this file, map them by **semantic equivalence** (position → coordinates, facing → angle, pose → preset, size → length/width/height...). **Do not drop or alter semantics, and do not write Director's Stage fields into the body of image / video prompts.**

`aspectRatio`, `fov`, duration and the like are **Director's Stage / platform parameters** and may appear only in this file or the platform UI.

## Full Example

```json
{
  "version": "1.0",
  "scene": {"name": "Warehouse standoff", "environment": "Abandoned warehouse", "time": "Night", "scale": "meters"},
  "characters": [
    {
      "id": "char_guard",
      "name": "Guard",
      "color": "#d84a3a",
      "position": [0, 0, 0],
      "facing": 0,
      "posePreset": "fight",
      "poseControls": {},
      "bodyType": "standard",
      "weapon": "ak15k-rifle",
      "scale": 1,
      "labels": ["Subject"],
      "movementPath": [[0, 0, 0], [1.2, 0, -1.5]]
    }
  ],
  "props": [],
  "camera": {
    "shot": "Eye-level medium shot",
    "lensMm": 48,
    "fov": 48,
    "position": [5.8, 1.6, 6.6],
    "target": [0, 1.1, 0],
    "movement": "Slow push-in",
    "aspectRatio": "16:9",
    "bodyView": "hands",
    "handView": "both"
  },
  "lighting": {"key": "Cool key light from back left", "fill": "Weak fill from front right", "mood": "Tense"},
  "continuity": ["Character and weapon identity unchanged"],
  "characterPathDuration": 4,
  "directorAnnotations": []
}
```

## Top-Level Keys

| Key | Required | Description |
|---|---|---|
| `version` | Yes | Data version number |
| `scene` | Yes | Scene metadata (name, environment, time, units) |
| `characters` | Yes | Array of characters on set |
| `props` | Yes | Array of props and set pieces; may be empty |
| `camera` | Yes | Camera position and optical parameters |
| `lighting` | Yes | Lighting design (key / fill / mood) |
| `continuity` | Yes | Continuity items this shot must inherit |
| `characterPathDuration` | No | Total duration of character movement |
| `directorAnnotations` | No | Director markings (strokes / arrows / text on the top-down view) |

## Character Fields (`characters[]`)

- **Required**: `id`, `name`, `color`, `position`, `facing`.
- `position`: `[x, y, z]`, ground at `y=0`, `+Y` is up.
- `facing`: facing angle; `0` faces `-Z`, `1.5708` faces `-X`, `-1.5708` faces `+X`, `3.1416` faces `+Z`.
- `posePreset`: use the 21 pose presets listed in `BLOCKING SKILL.md`.
- `poseControls`: optional joint object supporting angle control of body, torso, head, shoulders, elbows, hands, hips, knees and feet.
- `bodyType`: `standard`, `slim`, `strong`, `child`, `giant`.
- `weapon`: optional; may only use stable IDs from `blocking-weapon-library.md`.
- `scale`: overall scale, default `1`.
- `labels`: canvas labels such as "Subject", "Teammate", "Audience".
- `movementPath`: optional array of positions; **at least two points** are required to preview movement.
- `locked`: optional boolean; **when locked, moving, rotating, deleting and editing properties are prohibited**. Characters inherited across shots must be set to `true`.

## Prop Fields (`props[]`)

- `kind`: `table`, `chair`, `bench`, `cup`, `tree`, `lamp`, `device`, `box`.
- `size`: `[length X, height Y, width Z]`.
- `box.semanticType`: `block`, `wall`, `door`, `window`, `step`, `bed`, `sofa`, `vehicle`.

## Camera Fields (`camera`)

- `shot`: text description of shot size and angle (for context; does not replace `position` / `target`).
- `lensMm` / `fov`: focal length and field of view.
- `position` / `target`: camera coordinates and look-at point, **sharing the same coordinate system as the characters**.
- `movement`: text description of the camera move.
- `aspectRatio`: `auto`, `1:1`, `2:1`, `3:4`, `4:3`, `16:9`, `21:9`, `9:16`. **Director's Stage field only; never in the prompt body**; the actual delivery ratio follows the P1 lock and the P5 parameter table.
- `bodyView`: only `hands` or `none` (first-person view).
- `handView`: `left`, `right`, `both`.
- `keyframes`: optional array of camera points, each containing `position`, `target`, `fov`, `time`.
- `motionRegion`: optional, containing `center`, `radius`, `startDistance`, `endDistance`, `cameraHeight`, `azimuth`, `preset`.

## Lighting Fields (`lighting`)

- `key`: key light direction and color temperature.
- `fill`: fill light direction and intensity.
- `mood`: mood description.

> Lighting design must follow the "Film-Wide Style Lock" in P1; this field is only a spatial description and does not change P1's lighting conventions.

## Continuity Field (`continuity`)

An array of strings listing, item by item, what this shot must inherit from the previous shot. At minimum it covers the parts relevant to this shot from "The Twelve Items Every Cut Must Inherit" in section 9.3 of `BLOCKING SKILL.md`.

## Director Annotations (`directorAnnotations`)

`tool` can be `pen`, `arrow` or `text`; point coordinates are canvas-normalized `0–1`. Used to mark blocking, eyelines and areas of emphasis on the Director's Stage top-down view.

---

> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
