# Mobile media update

# Pre-K level return
- [x] Keep every level exit and header logo on the Pre-K level grid.
- [x] Return after saving completion without waiting for secondary stats.
- [x] Verify start-screen exit, playback exit, logo, and completion in the running app (writes stubbed; desktop/iPad/phone exit checks passed).
- [ ] Verify school-dashboard handoff with a school-enabled account — blocked: requester's account is directed to school setup.

# RPG educator demo

- [x] Stabilize Reading Journey tab switching and scrolling.
- [x] Add individual, mode-scoped sound progress without exposing class data.
- [x] Align summary statistics and distinguish timed assessments from game practice.
- [x] Add calmer classroom effects with optional full effects.
- [x] Verify populated signed-in report and battle effect-mode controls; document audit and testing limits.
- [ ] Verify spoken power-up effects and microphone accuracy on school iPads — blocked: physical devices and readers unavailable.
- [ ] Exercise teacher and parent report entry points as those roles — blocked: appropriate account sessions unavailable.


- [x] Convert imported media addresses for the bundled iOS app.
- [x] Resolve database-supplied hosted media paths for native playback.
- [x] Verify URL rules, native pointer transformation, HTTP media delivery, and website sign-in button visibility (four tests passed; preview build OK).
- [ ] Verify actual Benny/Pre-K playback on iPhone — blocked: no Apple device access; sandbox Chromium did not decode the HTTPS video.
- [ ] Restore native Google/Apple sign-in — blocked: secure external-browser session handoff and Apple device verification are not available in the existing app.