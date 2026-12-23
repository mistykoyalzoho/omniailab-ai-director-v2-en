---
name: omniailab-blocking-weapon-library
description: Blocking weapon library and action mapping — table of stable weapon IDs with suitable actions/poses.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Blocking Weapon Library and Action Mapping

Use with `BLOCKING SKILL.md`: the `weapon` field in blocking data must use a **stable ID** from the table below, so the same weapon keeps the same form and grip across every shot and a cut never swaps in a similar weapon held a different way.

## Weapon Table

| weapon ID | Name | Suitable actions / story beats | Recommended poses | Not suitable for |
|---|---|---|---|---|
| `longsword` | Medieval longsword | Sword duels, charges, guarding, slashing | `fight`, `run`, `stand` | Modern gunfights, everyday scenes |
| `knife` | Tactical dagger | Stealth, close-quarters combat, threats, reverse-grip ambush | `fight`, `crouch`, `run` | Long-range attacks |
| `parang` | Tactical machete | Jungle, heavy chops, clearing obstacles, close-range pursuit | `fight`, `run`, `stand` | Precise swordplay, firearm aiming |
| `spear` | Combat spear | Thrusts, formations, holding a gate, polearm standoffs | `fight`, `stand`, `run` | Cramped interiors, grappling at close range |
| `baseball-bat` | Baseball bat | Street fights, self-defense, swings, chases | `fight`, `run`, `stand` | Military gunfights, classical swordplay |
| `g21-pistol` | G21 pistol | One-handed aiming, indoor tactics, overwatch, close-range gunfights | `fight`, `crouch`, `kneel-one` | Long-range precision shooting |
| `ak15k-rifle` | AK-15K rifle | Two-handed carry, patrol, assault, suppressive fire | `fight`, `crouch`, `kneel-one`, `stand` | One-handed swinging, seated everyday scenes |

## Selection Priority

1. When the user names a specific weapon, map it to the matching ID.
2. When the story makes the weapon category clear, choose by period, range and action.
3. "Holding a gun" with no type specified: use `g21-pistol` for close-range interiors, `ak15k-rifle` for military assault or suppression.
4. "Holding a blade" with no type specified: use `knife` for covert close combat, `parang` for heavy chopping or jungle, `longsword` for classical duels.
5. **When there is no weapon semantics, omit `weapon`; do not automatically arm everyday characters or minors.**

## Action Constraints

- **Firearms**: held in the right hand, right elbow pointing toward the grip; for the AK-15K, state explicitly in the prompt that the left hand supports the handguard.
- **Spear**: keep at least `1.2 m` of thrusting space in front; keep the shaft from passing through teammates.
- **Longsword, machete, baseball bat**: keep at least `0.8 m` of clearance on the swing side.
- **Dagger**: distance between character and target is typically `0.6–1.0 m`.
- If no existing pose can hold the weapon naturally, prefer `fight` and fine-tune with shoulder, elbow and wrist `poseControls`.

## Cross-Shot Continuity Requirements

- The same character **must not change weapon ID** within the same scene; any weapon swap must specify when and where it is put down / picked up.
- Weapon state (holstered / held / swung / dropped / where it fell) is item 8 of "The Twelve Items Every Cut Must Inherit" in section 9.3 of `BLOCKING SKILL.md`, and is carried over shot by shot.
- For weapon form and contact consistency see also `COMBAT SKILL.md` (weapon contact and force closure in fight shots); this table covers only **selection and grip conventions**, not action choreography.

---

> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
