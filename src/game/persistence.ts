const STORAGE_KEY = 'flag-explorer-state';

export function saveState(conquered: string[], currentFlagCode: string | null): void {
  try {
    const data = { conquered, currentFlagCode };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

export function loadState(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.conquered)) return null;
    return data.conquered;
  } catch (e) {
    console.warn('Load failed, starting fresh:', e);
    return null;
  }
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY);
}
