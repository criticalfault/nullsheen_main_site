---
title: "The Math of the Crawl: Floor-by-Floor Benchmarks"
date: 2026-11-29T12:00:00Z
draft: false
authors: ["Dean"]
banner: "/images/DungeonCrawlCarlCover.png"
tags: ['Dungeon Crawler Carl', 'GM Helper', 'TTRPG']
show_reading_time: true
description: "A floor-by-floor reference for Dungeon Crawler Carl GMs: where crawlers should be in Levels, Stats, weapon Ranks, and combat math from Floor 1 to Floor 5."
keywords: ["Dungeon Crawler Carl RPG", "Dungeon Crawler Carl GM guide", "Dungeon Crawler Carl benchmarks", "DCC RPG floor guide", "crawler stat benchmarks"]
---

I know a lot of us are struggling and we want to make make *Dungeon Crawler Carl RPG* work for us. We want to capture that feeling we had reading the books and be able to give it as a gift to our friends. My hope is that this math will save you the headache of scaling your friend's crawlers and find a good bench mark for your PCs to act against the rivals you are building. All of the information I used comes straight out of the PDFs (Though i only have a PDF of the Core book, I had to hand enter the few things I pulled from the starter set to get values for the lower floors). I did use Claude to do the calculations as trying to pool 200+ Mob averages by hand and cross checking everything would take one person -months- of work. This also assumes you are using the formulas directly out of the book for mob/bosses/etc. It also assume you are using the adventure/book as written for rewards. Hopefully seeing what that averages per floor will help you understand better where people should be, if you want to tweak it one or another. I will be using these rules in my campaign I am starting in January, so I will keep people updated if that is of interest of how using these rules went and what i would change when running this again. This also includes some house rules I am going to make (but has been marked with "House Rules" where I did so! 

Once I get some time in the game, i'll do my best to write a detailed review on it! Anyway, on with the analysis!

A crawler leaving the Third Floor is roughly Level 17–25, with a main weapon around Rank 9, +4 in their main Stats, and 4-point health slots. The tables below give you the same picture for Floors 1–5, worked out from the *Dungeon Crawler Carl RPG* core rulebook (Royal Court Edition).

The book gives every formula but never adds them up into "what should my players look like on Floor X?" This article does that sum. Numbers come from two places: the book's own formulas run forward through a typical campaign, and the printed stat blocks for the 196 Mobs, NPCs, and Bosses on Floors 3–5 in the core rulebook plus the Campaign Toolkit's sample Floor 1 and 2 Neighborhoods.

**Assumed campaign:** 3–4 sessions of 3–4 hours per floor, the Two-Hours leveling rule as written, crawlers who start on Floor 1, and some grinding most days. "Low / typical / high" means the 20th percentile, the median, and the 80th percentile.

---

## The eight formulas that drive everything

Almost every number in the game is the floor number (F) plus a Level or a Stat. Learn these and you can check any stat block at a glance.

| What | Rule | Page |
| --- | --- | --- |
| Levels | +1 per 2 hours of play for everyone; Bosses give +1 (Neighborhood) to +6 (Floor); Quests at least +1 | 169 |
| Stat points | None spendable on Floors 1–2. From Floor 3: 3 per Level gained, spent only in a saferoom. A crawler who started at 20 points has 20 + 3 × (Level − 1) | 169–170 |
| Stat Mod | Score 1 = +0, 2 = +1, 3–5 = +2, 6–9 = +3, 10–19 = +4, 20–49 = +5, 50+ = +6 | 57 |
| Health | Health slots × slot value; slot value = CON Mod. Damage after DR fills whole slots only; any remainder is lost | 94 |
| Skill Ranks | Mark a Skill when used; roll d20 ≥ Rank to gain +1. Ranks 1–4 roll every 2 hours, Rank 5+ only at the end of each floor or during grinding. Cap 15 | 128, 169–170 |
| To hit | d20 + Rank + Stat Mod vs Evade = 10 + DEX Mod + F | 82–84 |
| Weapon damage | Base die, +1 die at Ranks 5, 10 and 15, + a Rank die (Table 37) + Stat Mod | 176–177 |
| Difficulties | Stat check 10 + F; Opposed 10 + mod + F; Unopposed 10 + 2F | 59 |

The monster side follows the same math (pp. 270–273): a Mob has 5 + 3 × Level Stat points and Level-many health slots (max 10); DR = F; to hit = 10 + Stat Mod + F. A crawler carries about 12 more Stat points than a Mob of the same Level, plus Race and Class bonuses on top.

**Three things that trip up new GMs:**

- **The +5 plateau.** Every score from 20 to 49 gives +5. Crawlers hit +5 around Floor 4 and sit there — getting to +6 requires a score of 50.
- **Floors 1–2 are flat.** Levels pile up but Stat points can't be spent, so health slot values stay at 2–3 until Floor 3.
- **Rank 5 is a wall.** Below it, Skills get an Advancement Check every 2 hours of play. From Rank 5 on, use gives one roll per floor — grinding and "+X Skill" items become the main way up.

---

## Where a crawler should be, floor by floor

Use the "leaving" column to check a party at the stairs, and the middle of each range when designing that floor's fights. Stat Mods are for a crawler's two or three main Stats, before Race and Class bonuses.

### Levels, Stats, and Skills

| Floor | Level (arrive → leave) | Stat points (mid-floor) | Main Stat Mods | Health slot value | Main weapon Rank (leaving) | Second Skill Rank (leaving) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 → 5–8 | 20 (can't spend) | +2 (one at +3) | 2–3 | 5–7 | 3–4 |
| 2 | 5–8 → 9–15 | 20 (24–42 banked) | +2 (one at +3) | 2–3 | 6–9 | 5–7 |
| 3 | 9–15 → 17–25 | ~68 | +4 (+5 specialist) | 4 | 8–11 | 6–8 |
| 4 | 17–25 → 26–36 | ~98 | +5 | 5 | 10–13 | 7–9 |
| 5 | 26–36 → 35–47 | ~128 | +5 | 5 | 11–15 | 8–11 |

**Book cross-check:** the pre-built crawlers in Appendix 2 (pp. 638–643) carry their main weapon or Spell at Rank 10 with a few Skills at 11–12, which matches the Floor 4–5 rows. The book's crawler-type enemies on Floor 5 are Level 36–43 with 116–143 Stat points — right on the Floor 5 row.

### Rewards per crawler, per floor

The book sets no quota for achievements, boxes, or Bosses. These ranges are built from the book's sample Neighborhoods and its note that tutorial floors are generous and later floors are stingier (p. 21).

| Floor | Achievements | Loot boxes (typical tiers) | Bosses killed | Gold on hand, leaving |
| --- | --- | --- | --- | --- |
| 1 | 10–20 | 4–8, mostly Bronze, 1 Silver | 2–4 Neighborhood, 1 Borough | 20–600 |
| 2 | 8–15 | 4–7, Bronze and Silver | 3–4 Neighborhood, 0–1 Borough | 300–1,500 |
| 3 | 8–14 | 3–6, Silver and Gold | 3–5 Neighborhood, 0–1 Borough | 1,000–5,000 |
| 4 | 6–12 | 2–5, Silver and Gold | 3–5 Neighborhood or Borough | 3,000–12,000 |
| 5 | 6–12 | 2–5, Gold, rare Platinum | 3–5, one may be City-tier | 8,000–25,000 |

---

## What a hit costs, both ways

Slots are what matter, because DR and slot value eat most of each hit. Figures are for a typical crawler in light armor against the book's typical Mob or Boss.

| Floor | Crawler health (10 slots × value) | Crawler DR (light / heavy) | Chance to Evade a Mob | Mob hit costs | Boss big hit costs | Crawler to-hit chance | Hits to drop a Mob |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 20–30 | 0–1 / 1–2 | 45% | 2 slots | 4 slots | 80% | 1 |
| 2 | 20–30 | 1–2 / 2–4 | 40% | 4–5 slots | 6–7 slots | 75% | 2 |
| 3 | 40 | 2–3 / 4–6 | 40% | 3 slots | 5 slots | 85% | 3–4 |
| 4 | 50 | 3–4 / 6–8 | 35% | 2–3 slots | 5 slots | 95% | 2 |
| 5 | 50 | 4–5 / 8–10 | 30% | 4 slots | 6–7 slots | 95% | 3 |

A few things worth calling out:

- **Floors 2 and 5 are the spikes.** On Floor 2 crawlers still have 2-point slots against Mob dice that have already scaled up. On Floor 5 the book's Mobs average 26 damage while crawler CON stays stuck at +5.
- **Floor 4 is the breather.** Slot values jump to 5 while Mob dice hold at 3d.
- **Evade odds fall every floor.** Crawlers' DEX Mods cap around +5 on Floor 4, but the Evade target keeps climbing +1 a floor.
- **Heavy armor roughly doubles DR** but, under the optional encumbrance rule, puts Evade at Disadvantage — so dodge odds drop to about a third of the light-armor figure.

---

## What the book throws at them

From Floor 3, the book's Mobs sit at about the party's Level and Neighborhood Bosses at 1.5–2× it. On the tutorial floors the Campaign Toolkit's Mobs run at or below the party's Level, yet still hit hard because crawlers can't spend Stat points yet.

| Floor | Who | Level | Health (slots × value) | DR | Evade | To hit |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Mobs (6) | 3 (2–4) | 2–4 × 2 (× 1–3) | 1 | 13.5 (12–14) | 14 (12–15) |
| 1 | Boss (1) | 7 | 11 × 4 | 1 | 15 | 15 |
| 2 | Mobs (5) | 5 (5–7) | 5–7 × 3 (× 2–4) | 2 | 15 (13–16) | 15 (14–16) |
| 2 | Boss (1) | 10 | 12 × 5 | 2 | 16 | 16 |
| 3 | Mobs (39) | 15 (12–20) | 10 × 4 (× 3–4) | 3 | 17 | 17–18 |
| 3 | Bosses (9) | 30 (25–65) | 13 × 5 (13–18 × 5–7) | 3–4 | 18–19 | 18–19 |
| 4 | Mobs (37) | 20 (17–35) | 10 × 4 (× 4–5) | 4 | 18–19 | 18–19 |
| 4 | Bosses (11) | 42 (37–65) | 19 × 6 (14–19 × 5–8) | 4 | 19–20 | 19–21 |
| 5 | Mobs (44) | 43.5 (35–51) | 10 × 5 | 5 | 20–21 | 20–21 |
| 5 | Bosses (10) | 62.5 (60–80) | 15.5 × 6 (15–25 × 6–7) | 5 | 20–21 | 21–22 |

**What it means at the table:**

- From Floor 3, every Mob has 10 health slots. Fights get longer only through slot value and DR, which both track the floor number.
- Evade and to-hit both climb +1 per floor, so fights feel harder each time — not because anything changes dramatically, but because the margins keep tightening.

---

## Training costs - Attempted House Rule

The book gives one sample training price: 500 gold and 4 hours for a Spell Rank at a guild (p. 331). This table extends that to all Ranks using the same logic — a paid Rank is worth what grinding it saves.

| Training from Rank | Gold | Time | Typical floor |
| --- | --- | --- | --- |
| 1–4 | 500–2,500 | 1–4 h | Floors 1–2 (rarely worth it) |
| 5–6 | 3,000–4,000 | 5–6 h | Floor 3 |
| 7–9 | 5,000–7,500 | 7–9 h | Floors 3–4 |
| 10–11 | 9,000–11,000 | 10–11 h | Floors 4–5 |
| 12–13 | 13,500–16,000 | 12–13 h | Floor 5 |
| 14–15 | 20,000 | 14 h | Floor 5+ |

From Floor 4 on, one paid Rank in a main weapon costs roughly a floor's leftover gold — so every floor asks the same question: one guaranteed Rank, or gear and potions?

---

## Quick table check

One test catches most broken stat blocks: **slots per hit = (average damage − target DR) ÷ target's slot value, rounded down.** Against a typical crawler on Floors 3–5, a Mob that costs more than 3 slots per hit is a heavy hitter, and any single Boss attack over 5 slots warrants a warning or a once-per-round limit.

- **Party behind the curve?** Hand out Good Sleep, a Neighborhood Map, or a Silver box with a "+1 Skill" potion before the next Boss. Two Levels behind is noticeable; five is a wipe risk on Floors 2 and 5.
- **Party ahead?** Push Mob Levels to the top of the floor's band, or give a Boss a second action, rather than raising damage dice.
- **Different pace?** Each extra 2 hours of play per floor is about +1 Level and one more Skill check below Rank 5.

---

*A longer version of this article with item pricing, wand tables, and personal space costs was [posted to Reddit](https://www.reddit.com/r/DungeonCrawlerCarlRPG/comments/1yg0ba2/the_math_of_the_crawl_floorbyfloor_benchmarks/). The full spreadsheet sources are available on request.*
