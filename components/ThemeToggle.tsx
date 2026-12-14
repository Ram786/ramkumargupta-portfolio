'use client';

import React, { useSyncExternalStore } from 'react';
import {
  THEME_COLORS,
  THEME_STORAGE_KEY,
  getNextThemePreference,
  parseThemePreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from '@/lib/theme';

const THEME_EVENT = 'ramkg-theme-change';
const SERVER_SNAPSHOT = 'unmounted|system|light';

let transitionTimer: ReturnType<typeof setTimeout> | null = null;

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="theme-icon"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="theme-icon"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16.2 12.1A6.5 6.5 0 0 1 7.9 3.8a6.5 6.5 0 1 0 8.3 8.3Z" />
    </svg>
  );
}

function readStoredPreference(): ThemePreference {
  try {
    return parseThemePreference(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'system';
  }
}

function readSystemDark(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
}

function applyThemeToDocument(
  preference: ThemePreference,
  resolved: ResolvedTheme,
  animate: boolean,
) {
  const root = document.documentElement;
  if (animate) {
    root.dataset.themeTransition = 'true';
    if (transitionTimer) {
      clearTimeout(transitionTimer);
    }
    transitionTimer = setTimeout(() => {
      delete root.dataset.themeTransition;
      transitionTimer = null;
    }, 220);
  }
  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
  root.style.colorScheme = resolved;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_COLORS[resolved]);
  }
}

function getClientSnapshot(): string {
  const pref = readStoredPreference();
  const sysDark = readSystemDark();
  const resolved = resolveTheme(pref, sysDark);
  return `mounted|${pref}|${resolved}`;
}

function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');

  const handleSystemChange = (event: MediaQueryListEvent) => {
    const pref = readStoredPreference();
    if (pref === 'system') {
      applyThemeToDocument('system', resolveTheme('system', event.matches), true);
    }
    onStoreChange();
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    const pref = readStoredPreference();
    applyThemeToDocument(pref, resolveTheme(pref, mq.matches), false);
    onStoreChange();
  };

  const handleCustomChange = () => {
    onStoreChange();
  };

  mq.addEventListener('change', handleSystemChange);
  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_EVENT, handleCustomChange);

  return () => {
    mq.removeEventListener('change', handleSystemChange);
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_EVENT, handleCustomChange);
  };
}

export function ThemeToggle() {
  const snapshot = useSyncExternalStore(
    subscribeTheme,
    getClientSnapshot,
    getServerSnapshot,
  );

  const [mountState, rawPref, rawResolved] = snapshot.split('|');
  const mounted = mountState === 'mounted';
  const preference = parseThemePreference(rawPref);
  const resolved: ResolvedTheme = rawResolved === 'dark' ? 'dark' : 'light';

  const handleToggle = () => {
    const sysDark = readSystemDark();
    const nextPref = getNextThemePreference(preference, sysDark);
    const nextResolved = resolveTheme(nextPref, sysDark);

    try {
      if (nextPref === 'system') {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextPref);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }

    applyThemeToDocument(nextPref, nextResolved, true);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const displayLabel = !mounted
    ? 'Auto'
    : preference === 'system'
      ? 'Auto'
      : preference === 'dark'
        ? 'Dark'
        : 'Light';

  const nextPref = mounted
    ? getNextThemePreference(preference, readSystemDark())
    : 'dark';

  const nextLabel =
    nextPref === 'system'
      ? 'Auto (system preference)'
      : nextPref === 'dark'
        ? 'Dark mode'
        : 'Light mode';

  const currentDescription =
    preference === 'system'
      ? `Auto (system ${resolved})`
      : preference === 'dark'
        ? 'Dark'
        : 'Light';

  const ariaLabel = mounted
    ? `Theme: ${currentDescription}. Switch to ${nextLabel}.`
    : 'Theme: Auto';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={ariaLabel}
      title={ariaLabel}
      data-preference={mounted ? preference : 'system'}
    >
      {mounted && resolved === 'dark' ? <MoonIcon /> : <SunIcon />}
      <span className="theme-toggle-label">{displayLabel}</span>
    </button>
  );
}
