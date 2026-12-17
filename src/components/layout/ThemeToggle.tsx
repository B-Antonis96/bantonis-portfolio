'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Button from 'react-bootstrap/Button';
import { themeToggleContent } from '@/data/site';

////////////////////////////
//// THEME TOGGLE TYPES ////
////////////////////////////

// Type Theme: Restricts the UI theme value to the two supported modes.
type Theme = 'light' | 'dark';
const THEME_EVENT = 'portfolio-theme-change';
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

////////////////////////////////////
//// THEME TOGGLE STORE HELPERS ////
////////////////////////////////////

// Method readTheme: Reads the saved preference or falls back to the system preference.
function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem('theme');
  } catch {
    // Block storageFallback: Blocked storage falls through to the cookie and system preference.
  }
  if (saved === 'light' || saved === 'dark') return saved;
  const cookieTheme = document.cookie
    .split('; ')
    .find((row) => row.startsWith('theme='))
    ?.split('=')[1] as Theme | undefined;
  if (cookieTheme === 'light' || cookieTheme === 'dark') return cookieTheme;
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

// Method saveTheme: Persists the selected theme for client reads and early page rendering.
function saveTheme(theme: Theme) {
  try {
    window.localStorage.setItem('theme', theme);
  } catch {
    // Block storageFallback: The cookie below still keeps the choice when storage is blocked.
  }
  document.cookie = `theme=${theme}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; SameSite=Lax`;
}

// Method subscribe: Keeps the theme button in sync with storage, custom events, and OS changes.
function subscribe(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handleChange = () => onStoreChange();

  window.addEventListener('storage', handleChange);
  window.addEventListener(THEME_EVENT, handleChange);
  mediaQuery.addEventListener('change', handleChange);

  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(THEME_EVENT, handleChange);
    mediaQuery.removeEventListener('change', handleChange);
  };
}

////////////////////////////////
//// THEME TOGGLE COMPONENT ////
////////////////////////////////

// Component ThemeToggle: Switches between light and dark theme without hydration drift.
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light');

  // Block documentTheme: Writes the current theme value to the document.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Method toggle: Saves the next theme and notifies active listeners immediately.
  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <Button
      onClick={toggle}
      size="sm"
      variant={theme === 'dark' ? 'outline-light' : 'outline-dark'}
      aria-label={themeToggleContent.ariaLabel}
    >
      {theme === 'dark' ? themeToggleContent.darkLabel : themeToggleContent.lightLabel}
    </Button>
  );
}
