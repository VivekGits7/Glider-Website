export const REPO = 'https://github.com/VivekGits7/Glider';

// Repository links
export const LINKS = {
  build: `${REPO}/blob/main/BUILD.md`,
  releases: `${REPO}/releases`,
  latestRelease: `${REPO}/releases/latest`,
  troubleshoot: `${REPO}/blob/main/TROUBLESHOOT.md`,
  license: `${REPO}/blob/main/LICENSE`,
};

export type OS = 'mac' | 'win' | 'lin';

// Guess visitor OS
export function detectOS(): OS {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = (nav.userAgentData?.platform || nav.userAgent || '').toLowerCase();
  if (p.includes('win')) return 'win';
  if (p.includes('linux') && !p.includes('android')) return 'lin';
  return 'mac';
}

// Hero download button
export const CTA: Record<OS, { label: string; meta: string }> = {
  mac: { label: 'Download for Mac', meta: 'Apple silicon' },
  win: { label: 'Download for Windows', meta: 'Windows 64-bit' },
  lin: { label: 'Build for Linux', meta: 'Linux, from source' },
};

// Default shortcuts per OS
export type Combo = 'dictate' | 'read' | 'rewrite' | 'changes' | 'undo';
export const KEYS: Record<Combo, Record<OS, string[]>> = {
  dictate: { mac: ['fn'], win: ['Right Ctrl'], lin: ['Ctrl', 'Alt', 'Space'] },
  read: { mac: ['⌃', '⌥'], win: ['Ctrl', 'Win'], lin: ['Ctrl', 'Alt', 'R'] },
  rewrite: { mac: ['⌥', '1'], win: ['Alt', '1'], lin: ['Alt', '1'] },
  changes: { mac: ['⌥', '0'], win: ['Alt', '0'], lin: ['Alt', '0'] },
  undo: { mac: ['⌘', 'Z'], win: ['Ctrl', 'Z'], lin: ['Ctrl', 'Z'] },
};

// Page sections
export const SECTIONS = [
  { id: 'how', label: 'How it works' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'app', label: 'The app' },
  { id: 'download', label: 'Download' },
] as const;
