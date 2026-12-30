# Return to the Pre-K Level Page When Leaving or Passing a Level

## Why This Happened

In your screen recording, two things combined to send you to the knight RPG page:

1. **No Back button on the "Tap to begin" screen**: When a Benny level opens, the Back button is hidden until after you tap "Tap to begin".
2. **Top-left YubiLearn logo always opens the knight RPG page**: With no Back button on that screen, clicking the YubiLearn logo in the top-left header sent you straight to the RPG mode page with the knight animation.
3. **Slow return after passing a level**: When a child finishes a level, the app currently waits for six separate saves in a row before returning to the level grid. If someone tries to leave while waiting, clicking the top-left logo sends them to the knight RPG page too.

## What We Will Change

1. **Show a clear "Levels" back button on every Pre-K level screen**
   - Add a visible `<- Levels` button on the "Tap to begin" screen (as well as keeping it visible throughout the level and on the finishing celebration screen).
   - Tapping it at any point returns straight to the Pre-K 24-level grid.

2. **Keep the top-left YubiLearn logo inside Pre-K when playing a Benny level**
   - While inside a Pre-K level, clicking the top-left YubiLearn logo returns to the Pre-K level page instead of opening the knight RPG page.
   - Outside Pre-K levels, the header logo keeps its existing behavior.

3. **Return promptly to the Pre-K level page after passing a level**
   - Save the level's green checkmark first, refresh the level grid, and return straight to the Pre-K level page.
   - Run the secondary background stats updates without holding the child on the finished level screen.

## Technical Details

- `src/components/aura/game/rpg/YubiVideoAdventure.tsx`: Render the `<- Levels` back button above the `tap-to-begin` overlay (`z-50`) and use the same `handleBack` handler during playback and on the `ending` overlay.
- `src/components/game/GameHeader.tsx`: Add an optional `onLogoClick?: () => void` prop. When provided, clicking the YubiLearn brand button calls `onLogoClick` instead of navigating to `/game/dashboard`.
- `src/pages/student/AuraPractice.tsx`:
  - In the `prek_reader` branch, pass `onLogoClick` to `GameHeader` that clears `preKStartTimeRef.current` and calls `setRpgView('world_map')`.
  - In `handlePreKComplete`, await `recordPreKLevelCompletion` and invalidate `['prek-level-completions']`, then immediately transition `setRpgView('world_map')` (guarded by `preKRunRef.current === run`), while letting legacy campaign battle/village/reading-stats persistence finish asynchronously with error logging and `refetch()`.
- Verification: Verify in the browser that opening a Pre-K level, leaving from "Tap to begin", clicking the top-left YubiLearn logo inside a level, leaving mid-level, and completing a level all return directly to the Pre-K level grid with the updated checkmark and never land on `/game/dashboard`.