# RPG demo polish for the high school visit

## 1. Fix "View Full Stats" breaking when you switch tabs (top priority)
In your recording, clicking History then Quest makes the stats window go see-through and then vanish back to the world map. First step: reproduce it in the preview to confirm the cause, then fix it so:
- Every tab (Overview, Sounds, History, Quest) switches instantly and stays open.
- The window only closes with the X, the Escape key, or a tap outside it.
- It scrolls properly on iPad and small laptops.

## 2. Put the phoneme heatmap in "My Reading Journey"
- Add a "Sounds Heatmap" view for that one student inside the full stats window (in the Sounds tab), showing every sound as a green / yellow / red tile with simple labels: "Mastered", "Practicing", "Needs help".
- Same view works for the student, their parent and their teacher (it only ever shows that one child, never class averages).
- A friendly empty state when a student hasn't read enough yet.

## 3. Fix numbers a principal will notice
Your screenshot shows a student with 155 stories read and 98–100% accuracy labeled "Pre-K Grade", "2 WCPM" and "Well Below Benchmark". That contradiction will raise eyebrows. I'll check the real reading data to find why words-per-minute comes out at 2–3, then fix the calculation (or hide WCPM until there is a valid timed reading), so the level and benchmark match how the student actually reads. The small card and the full window will show the same numbers (right now one says 98%, the other 100%).

## 4. Calm the battle effects for a classroom audience
- Keep the effects, but tone down the power-up zoom/slash: shorter, smaller zoom, no screen shake.
- Word-meaning emojis: show one small emoji next to the word instead of a burst, and only on the first time a word appears in a battle.
- Default the existing "effects" setting to a calmer "Classroom" level, with full effects still one tap away.

## Honest audit (what educators will and won't like)
What will impress them:
- Kids read aloud to attack — reading is the game, not a reward after it. That's the core difference from most "learning games".
- Real reading measures (accuracy, words read, sounds mastered) that parents and teachers can see.
- Standards labels on worlds (CCSS) and a clear scope and sequence.

What could hurt the pitch:
- Contradictory stats (section 3) — the biggest risk; educators look at data first.
- Too much on screen at once on the map: gold, XP, gems, hearts, streaks, "NEW!" badges, challenge mode, Classic/Agent switch. Teachers may read this as "a game with some reading". For the demo, lead with one student reading one battle, then show the Reading Journey + heatmap.
- The zoom/slash and emoji bursts are fun for kids, but in a room of adults they can look busy. The calmer default (section 4) is the safer choice.
- The mic is the make-or-break moment. In a loud gym or classroom, recognition can misfire. Demo in a quieter spot, use a headset if you can, and have a pre-played account ready.
- Nothing has been tested on real school iPads with real kids yet; don't promise numbers we haven't measured.

Suggested 5-minute demo order: homepage → student reads a battle → defeat a boss → My Reading Journey → Sounds heatmap → "this is what the teacher and parent see too".

## Technical details
- `FullReadingStatsModal.tsx`: AnimatePresence wraps the always-mounted backdrop and isn't gated on `isOpen`. Likely the issue, but confirm by reproducing first. Plan is to gate it on `isOpen`, move to the Radix Dialog, let only the backdrop close on click, and use `forceMount`-free TabsContent inside one scroll container.
- Heatmap: add a single-student mode to `PhonemeHeatmap.tsx` (or a small `StudentPhonemeHeatmap`) that reads `student_skill_vectors` for `studentId`, with `hideClassAverage` forced on. RLS already scopes access for the student, parent and teacher; verify each role with a query before relying on it.
- WCPM: query `reading_sessions` for the demo student to see what duration/word counts produce 2–3 WCPM; fix the aggregation in `readingJourneyLevel.ts` / panel stats, and make both views use one shared stats source.
- Effects: change intensity values in the existing combat effects toggle; no logic changes to scoring or recognition.
- Check with Playwright: open the modal, click every tab twice, confirm it stays open; heatmap renders for the demo account.
