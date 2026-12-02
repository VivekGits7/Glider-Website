import { useCallback, useState } from 'react';

export type Theme = 'dark' | 'light';

// Apply theme to page
function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f7f8' : '#1f1f1f');
}

// Theme state
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  // Set before render so canvases read new colors
  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('glider-theme', next);
      } catch {
        // Private mode, ignore
      }
      return next;
    });
  }, []);
  return { theme, toggle };
}
