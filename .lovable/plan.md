# Fix the in-app items from Mom's video notes

## What gets fixed here
1. **#11 Kitchen items** — rename the world "kitchen item's" to "kitchen items".
2. **#13 Helpers** — change the word card "policeman" to "police officer" (matching still case-insensitive, so the child saying "police officer" counts).
3. **#17 Household objects** — fix the word card "towl" → "towel", and its line "its a towl" → "it's a towel". Bonus typo on the soap line: "was our hands" → "wash our hands".
4. **#17 "Sir Bookears" in small letters** — the old name was replaced everywhere last round; re-check the page before that video in the browser and fix anything still showing it.
5. **#21 Food Level 5 says "Big Sky Adventure"** — that's a leftover title from the old built-in story levels being shown on top of uploaded levels. Uploaded Benny levels will show their own title instead.
6. **#15 Clothing duplicate** — hide (unpublish, not destroy) the duplicate "shirt, pants, socks" level so only the better one (#19) shows. Waiting on which one to hide.

## What has to go back to Google Flow (can't be fixed here)
- Every "DELETE/REDO not cartoon Benny" video (#1–10, 21–24), bad ears, wrong animals, chair not a chair, cow duck feet, heart cut off, lion on wrong side.
- #12 Clothing pointing / "hat" sounds like "hot", #14 needs pointing, #16 mouth not moving, #17 "sop" printed on the soap bar, #6 Benny says "grape" at the end.
- #18 double "look at this" — you can trim it yourself with the crop handles in the level editor; I won't guess the timing blind.

## Final deliverable
Your mom's notes returned word-for-word, with ✔️ next to each item fixed in the app and a note on the ones that need Flow.

## Technical details
- Data edits via SQL on `prek_worlds.title`, `prek_level_words.word/success_line`; unpublish via `prek_levels.is_published=false`.
- Code: in `RPGOneWordReader` / `yubiStoryCopy.ts`, prefer the DB level/world title for DB-backed Pre-K levels over `LEVEL_MISSION_TITLES` / `WORLD_DEFAULT[103].title`.
- Verify in the browser: Food L5 title, Household L2 pre-video page, Helpers word card.
