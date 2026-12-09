# Audit follow-up: tighten the note fixes

## What the audit found
- Kitchen rename and "towel" fix are saved correctly in the live data.
- Same level map for every user: confirmed by the code — order comes from the published levels, not per user.
- Problem 1: my change to the level-picker cards could swap the short mission names (e.g. "Space Picnic") for generic story names on older Benny worlds. Not needed for the "Big Sky" fix, so undo it.
- Problem 2: two more typos in Household Objects 2 lines Benny says: "its a toothbrush" and "wash" spelled "was" ("we use soap and water to was our hands").
- Not verified: no click-through in the app yet.

## Steps
1. Undo the level-picker card title change; keep the in-level header fix that removes "Big Sky Adventure".
2. Fix the two typos to "it's a toothbrush" and "...to wash our hands".
3. Scan every published Benny level's words and lines for other obvious typos and list them for you before changing.
4. Open the app: check Food Level 5 header, kitchen items name, Household Objects 2 cards, and that the 24-level map order matches your screenshot.

## Technical details
- Revert `RPGLevelSelect.tsx` line 310 to `prekMissionTitle ?? level.story.title`.
- Data update on `prek_level_words.success_line` for level 6c6c403b…
- Playwright check of map and reader header.
