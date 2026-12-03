---
name: game-mechanics
description: TTRPG game mechanics, character model, dice resolution (d20/d6), harm/stress systems, and domain terminology for Eventuellit. MUST be used when designing, implementing, or writing rules, character stats, damage/combat logic, or mechanics data.
---

# Game Mechanics & Domain Knowledge

## Overview

Eventuellit-antologia is a TTRPG system for episodic 2-3-shot adventures in a "liquid space" solar system. Movement is affected by currents and friction instead of vacuum logic. The narrative focuses on rebellion against tyranny, scarcity, and high-stakes decision making.

- **Genre:** Retro-Space Opera (50% analog/retro, 35% hard sci-fi, 15% fantastic), Action Drama, Surrealist, Existential
- **System Base:** Modified versions of Jukka Sorsa's "Hood" and Ville Takanen's "FREE/FALL"
- **Language:** All game terms in Finnish

## Core Resolution: Noppakoura (5n20)

- Baseline action capacity: **5n20** per situation/round
- Players split dice across multiple tasks or concentrate into one
- Actions resolve through GM-defined **Axes** (e.g., speed + stealth)
- All required axes resolved simultaneously
- Axis result = highest die on that axis (k1 behavior)
- Baseline success threshold: **13**

### Difficulty Thresholds

| Difficulty | Threshold | Condition |
|---|---|---|
| Easy | 9 | Exceptionally favorable |
| Standard | 13 | Default |
| Hard | 17 | Extreme conditions |

Opposed checks (especially conflicts) should prefer opposition-based resolution over blanket threshold inflation.

### Critical Success (Doubles)

If an axis succeeds and at least two dice show the same face value, the roll is a critical success with a meaningful advantage. The matching dice do not need to beat the threshold individually as long as the axis succeeds. The GM may allow a critical success to compensate for failure on another axis in the same roll.

### Multiple Successes & Demanding Axes

- A single die reaching 2x the threshold counts as 2 successes, 3x counts as 3 successes, and so on.
- A demanding axis can require more than one success to pass.

## Character Model

### Archetypes (Hahmon tyyppi)

- **Sotilas:** Starting Sisu `3n8`, 2 skills
- **Ekspertti:** Starting Sisu `3n6`, 3 skills

### Core Attributes

Three categories, each with two attributes:

| Category | Attribute 1 | Attribute 2 |
|---|---|---|
| **Keho** | Fysiikka | Nopeus |
| **Mieli** | Ymmärrys | Persoona |
| **Terä** | Näkemys | Näppäryys |

- Characters select two strong attributes (or the same attribute twice) for **+n4** each
- When applicable, roll one attribute die and add its result to one d20 result on that axis (max 1 attribute die per axis)

### Kesto (Endurance)

- Category Kesto starts at **8** for Keho, Mieli, and Terä
- Each category increases by half the sum of its two attributes' max die values (e.g., `+n4` adds `+2` Kesto)
- **Rasituksen siirto:** Replace 1 Kesto loss in one category by paying 2 Kesto from another category

### Skills & Equipment

- **Skills** = narrative permission gates for specialized actions (episode-specific or GM-approved)
- **Equipment** = narrative/mechanical enabler (locks 1-5 Kesto while equipped; weapons define damage die and attack-axis dice limits)
- Missing skill/equipment: attempt by paying **1-3 Kesto** from the relevant category
- Positive fictional positioning may waive Kesto payment

## Cooperation

### Assist
One character assists another's axis roll. On success, the acting character gains **+1n20** on their next roll (max +1n20 per roll).

### Group Action
Participants pool dice into shared axes. Axes either require a combined number of successes from the group (typically between 1 and the number of acting characters) or one or more successes per character to avoid the axis's risk.

### Environment Effects
- Can add or remove axes (positive or negative), adjust Kesto costs, or modify success thresholds.

## Combat Flow: Ajastin 20-0

### Round Structure
1. **Declaration:** GM telegraphs normal opponent intent and timer positions, players declare and allocate dice, then GM telegraphs special-opponent intent
2. **Initiative:** Dice on Aloite axis define tempo: `5 * dice committed` or highest die rolled, whichever is higher
3. **Movement:** Own axis; one die moves up to **6 m** (unobstructed movement requires no roll)
4. **Defense:** Each hit on Puolustus removes one attacker hit of the defender's choice
5. **Attack:** Successful attack deals damage; if dice were committed to Hyökkäys and the roll fails, still roll damage using only the target's Uhkanopat
6. **Resolution:** Actions resolve in Ajastin order (highest first; players break ties)

## Damage System

### Sisu First
Combine attacker damage dice and the target's Uhkanopat into **vaurionopat**. The defender rolls **Sisu** dice and compares 1:1: if a damage die is strictly greater than a Sisu die, remove that pair. Continue until Sisu runs out or all remaining Sisu dice are greater than or equal to the remaining damage dice.

### Uhkanopat
If an attack causes no loss to Sisu, Kesto, or Harmi, add the attack's damage die to the target's **uhkanoppapino**. Otherwise, clear the target's uhkanoppapino.

### Kesto & Harmi
- Sisu depleted: lose Kesto equal to the highest remaining damage die, or take one **Harmi**
- Each Harmi is a **named tag** (free-text label written by the player, e.g., "Palovamma", "Shokki")
- **Active** (unhealed) Harmi tags reduce the action pool by **-1n20** each
- **Healed** Harmi tags no longer reduce the pool but persist and count toward the removal threshold
- At **5 total Harmi** (active + healed), the character is removed from play

## Recovery, Advancement & Downtime

### Recovery
- Start of combat: recover 1 lost Sisu die
- Rest during an episode: recover full Sisu and 1 Kesto in each category, clear uhkanoppapino
- Between episodes: recover full Sisu and Kesto, clear uhkanoppapino
- Active Harmi tags require between-episode downtime healing and a narrative explanation

### Advancement (Start of New Episode)
- Add one **n4** to an attribute
- Three equal dice combine into the next tier: `3n4 -> n6 -> n8 -> n10 -> n12`
- Recalculate Kesto (`8 + sum of category attribute max die values / 2`)
- Choose reward: **(2 new skills + 1n6 Sisu)** OR **(1 new skill + 1n8 Sisu)**

### Downtime (Väliaikatoiminnot on Aamunkoi)
Between episodes, characters allocate their available dice pool (`5n20 - active Harmit`, without attribute dice) across:
- **Harmien parantaminen:** 1 die heals 1 active Harmi (marks healed; stops reducing pool, still counts toward 5-Harmi limit)
- **Tutkimus- ja projektikellot:** Clocks of `4 / 6 / 8 / 10 / 12` segments; each n20 hitting `OK 13` adds `+1` tick, and critical doubles (hit + matching pair) add `+1` extra tick
- **Keikkavalmistautuminen:** Commit dice and describe preparation to carry an advantage into the next episode

## Technical Implementation Requirements

- Dynamic rules context for episode/scene-specific axis definitions and thresholds
- Dice state engine tracking: n20 pool allocation, per-axis outcomes, doubles detection, Sisu changes, Uhkanopat accumulation, Harmi pool reduction, Ajastin sequencing
- Character model derivations must be deterministic and test-covered
- Assist/group flow UX must support +1n20 grants and pooled group-axis resolution
- Environment-aware checks with positive/negative modifiers
