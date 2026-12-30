# Pre-K level return audit

Rule: leaving or finishing a Benny level returns to the Pre-K level grid, not the knight dashboard. Exiting the grid itself still goes home.

## Paths read and checked

| Place | Result |
| --- | --- |
| Homepage Benny button (`ModeSelect`) | Opens Pre-K map through `/game/play?tab=rpg`; unchanged. |
| Game dashboard Pre-K choice (`GameDashboard`) | Opens the same map; unchanged. |
| Student dashboard (`AuraReadingSection`) | Hands the individual level to `AuraPractice`; its exit and completion now use the same grid return. Runtime check blocked by this account's school-profile setup gate; guard left unchanged. |
| `AuraPractice` Pre-K reader | Levels exit returns to `world_map`; header brand now does the same on both game and school entry paths. |
| `YubiVideoAdventure` | Levels button available before starting, during playback, on blocked playback, and at the ending. Missing-content screen already calls the same back handler. |
| `YubiEpisodeWrapper` | Database video, hardcoded video, and legacy runner all forward the same back/completion callbacks. Loading screen retains the outer header exit. |
| `YubiAdventure` legacy runner | Existing exit and completion callbacks already return to the grid; button renamed Levels. |
| `RPGOneWordReader` | Used by the separate K–12 chooser path, not the Pre-K router; its existing parent-controlled exit stays unchanged. |
| `RPGWorldMap` and `PreKLevelGrid` | Each tile opens its own level; grid exit still goes home. |
| `usePreKLevelStars` completion writer | Saves checkmarks, no navigation. Completion now returns after this save and invalidates the grid before secondary work. |
| `useCampaignProgress` | Battle-session/progress saves and query invalidation, no route change. Secondary updates continue while the map is displayed. |
| `awardVillageProgress` and migration definition of `award_village_progress` | Reward persistence only, no navigation. |
| `updateStudentReadingStats`, online flush, and migration definition of `upsert_reading_stats` | Stats persistence/retry only, no navigation. |

## Playback issues exposed during verification

- Repeatedly setting the incoming video to an already-set source retriggered the phase effect. The source assignment now returns the existing state when unchanged.
- A three-keyframe spring animation was unsupported by the installed animation library; word-card animation now uses duration-based easing.

## Test limits

Browser checks use the requester's session and stub writes so they do not alter real completion, reward, or reading records. They exercise the actual video sequence and navigation, not live durable-save reliability or physical-device microphone accuracy. Database-function definitions were read from migrations, not queried as live runtime definitions.