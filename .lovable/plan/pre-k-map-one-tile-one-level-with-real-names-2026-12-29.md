# Pre-K map: one tile, one level, with real names

## What is wrong now

- Levels 18, 19 and 20 on the map are the three body part levels in your screenshot. Tapping any of them opens the whole "bodyparts" world page instead of that one level. That page starts at the first level, so 19 and 20 look like repeats. The two Action Words levels have the same problem.
- "Arms, Legs, Fingers" is stored in a different world, so it sits apart from the other body parts at level 16.
- On an iPad, the level name doesn't show on the map. It only appears when a mouse is over the tile.
- "Cheeks" is spelled "cheecks", which is what kids see and what the mic listens for.

## What will change

1. **One tile opens one level.** Tapping a tile starts that level straight away. The page listing other levels goes away for Pre-K. Finishing or going back returns to the map.
2. **Topics sit together.** Each part of a topic follows the one before it, as its own numbered level.
3. **Every level is named by its topic and words.** The name shows on the tile, inside the level and in your admin screens. It updates by itself if the words change.
4. **"Cheecks" becomes "cheeks."**

Worlds stay as they are in your admin area. Everyone sees the same map, and kids keep their check marks even where a level's number changes.

## The new map

| # | Level name |
|---|---|
| 1 | Body Parts: Mouth, Teeth, Tongue |
| 2 | Body Parts: Head, Chin, Cheeks |
| 3 | Body Parts: Arms, Legs, Fingers |
| 4 | Body Parts: Tummy, Back, Shoulders |
| 5 | Colors: Grey, Brown, White |
| 6 | Animals: Cow, Pig, Duck |
| 7 | Animals: Zebra, Lion, Horse |
| 8 | Food and Drinks: Apple, Banana, Cereal |
| 9 | Food and Drinks: Corn, Peas, Soda |
| 10 | Food and Drinks: Water, Milk, Juice |
| 11 | Food and Drinks: Bread, Cookie, Cracker |
| 12 | Food and Drinks: Pasta, Egg, Cheese |
| 13 | Clothing: Shirt, Pants, Socks |
| 14 | Around the House: Toothbrush, Towel, Soap |
| 15 | Around the House: Plate, Spoon, Fork |
| 16 | Community Helpers: Teacher, Firefighter, Police Officer |
| 17 | Action Words: Running, Jumping, Walking |
| 18 | Action Words: Eating, Drinking, Sleep |
| 19 | Weather and Nature: Cloud, Snow, Wind |
| 20 | Weather and Nature: Rainbow, Storm, Moon |
| 21 | Weather and Nature: Star, Sky, Puddle |
| 22 | Vehicles: Truck, Bus, Bike |
| 23 | Vehicles: Airplane, Helicopter, Boat |
| 24 | Vehicles: Ambulance, Police Car, Tractor |

I put Body Parts first and chose the order of the other topics. Tell me if you want a different topic order.

These are the 24 levels published today. Both shapes levels are unpublished, so they are not on the map. When you publish them, they will appear together under Shapes, right after Colors.

## How I will check it

- Open levels 1 to 4 from the map and confirm each plays its own three words.
- Do the same for both Action Words levels.
- Finish or leave a level and confirm it returns to the map.
- Check that the names fit on computer, iPad and phone sizes.
- Confirm existing check marks stay on the right levels.

## Technical details

- **Direct open:** `PreKLevelGrid.onOpen` passes world and level. `AuraPractice.tsx` builds the selected level, records the attempt and sets `prek_reader` directly. Pre-K back and complete handlers return to `world_map`. Non-Pre-K RPG level select is untouched.
- **Student dashboard:** `AuraReadingSection.tsx` shares the same map but has no Pre-K reader, so its Pre-K tiles need to hand off to the `AuraPractice` flow and open the tapped level.
- **Topic:** additive migration adds nullable `prek_worlds.topic`, backfilled for published and draft worlds. The admin world form gets a topic picker, so new levels group automatically.
- **Order and names:** pure helpers in `preKLevelMap.ts` sort by fixed topic order, then `level_number`, then `world_number`, and build "Topic: Word, Word, Word". Levels without a topic go last and keep their stored title.
- **Name usage:** grid tile and aria label, in-level header, admin level list and builder heading, and new reading-history entries. Stored titles for the 24 levels are updated to match.
- **Progress:** `world_number` and `level_number` do not change, so completions and attempts stay attached.
- **Word fix:** update `prek_level_words.word` from "cheecks" to "cheeks".
- **Tests:** extend `preKLevelMap.test.ts` for topic grouping, part order, naming, and same-world levels staying separate.
