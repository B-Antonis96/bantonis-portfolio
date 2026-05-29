'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Button from 'react-bootstrap/Button';
import { themeToggleContent } from '@/data/site';

type Theme = 'light' | 'dark';
const THEME_EVENT = 'portfolio-theme-change';

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('theme') as Theme | null;
  if (saved === 'light' || saved === 'dark') return saved;
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  // Keep the toggle in sync across tabs, manual theme changes, and OS theme updates.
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

export default function ThemeToggle() {
  // useSyncExternalStore avoids hydration drift for values that live outside React state.
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
    // Notify any mounted listeners immediately without waiting for a reload.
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
