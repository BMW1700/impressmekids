# Mom's video notes — in-app fixes

## What I can fix here
1. Kitchen: rename world "kitchen item's" to "kitchen items".
2. Household Objects 2: fix the word "towl" to "towel" (card text and what the kid is listened for).
3. Household Objects 2: replace any leftover "Sir Bookears" on the page before the video with "Benny Bookears".
4. Food Level 5: stop showing "Big Sky Adventure" — that name comes from a built-in fallback for level 5; use the level's own name ("Food with Benny") instead, everywhere a fallback name would show.
5. Helpers: the word list already says "police officer"; check the on-screen word card and fix any remaining "policeman" text in the app. If it's baked into the video, it goes to the redo list.
6. Clothing Level 1 duplicate: hide the weaker copy (note #15) so only the better one (#19) shows. Hidden, not deleted, so it can be restored.
7. Return the notes with a ✅ on each item fixed here and a "Google Flow" tag on items needing a new video.

## Needs Google Flow (not fixable here)
Non-cartoon Benny redos (#1–10, 21–24), bad ears, "chair" not a chair, heart cut off, cow duck feet, lion pointing, Clothing #12 pointing/"hot", Foods #14 pointing, "sop" printed on the soap bar, Spanish-sounding audio, "grape" vs "grapes" spoken.

## Possibly fixable in the editor (I'll check each)
- #18 Weather: cut the first "look at this" by cropping the video start.
- #16 Vehicles 2: crop the opening where Benny's mouth doesn't move.

## Technical details
- Data edits on `prek_worlds.title` and `prek_level_words.word` for the specific rows; hide duplicate via level `status`/visibility flag, no schema change.
- `src/lib/yubiStoryCopy.ts` level-number title map ("Big Sky Adventure") — prefer DB title when present.
- Crop edits use the existing timeline crop fields; verify in Playwright preview.
