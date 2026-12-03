export type PresentationMode = 'classroom' | 'full' | 'off';
const KEY = 'yubi.rpg.presentation.v1';
export function readPresentationMode(): PresentationMode {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'classroom' || stored === 'full' || stored === 'off') return stored;
    return localStorage.getItem('yubi.rpg.spectacle.enabled.v1') === '0' ? 'off' : 'classroom';
  } catch { return 'classroom'; }
}
let mode = readPresentationMode();
export function getPresentationMode() { return mode; }
export function setPresentationMode(value: PresentationMode) {
  mode = value;
  try { localStorage.setItem(KEY, value); } catch { /* Session preference still applies. */ }
}
export function nextPresentationMode(value: PresentationMode): PresentationMode {
  return value === 'classroom' ? 'full' : value === 'full' ? 'off' : 'classroom';
}
export function presentationMotionScale(value: PresentationMode, reducedMotion: boolean) {
  return reducedMotion || value === 'off' ? 0 : value === 'classroom' ? 0.15 : 1;
}
export function shouldShowWordCue(word: string, seen: Set<string>) {
  const normalized = word.trim().toLowerCase().replace(/[^a-z']/g, '');
  if (!normalized || seen.has(normalized)) return false;
  seen.add(normalized);
  return true;
}
