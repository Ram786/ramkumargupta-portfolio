import { describe, expect, it } from 'vitest';
import {
  THEME_COLORS,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
  getNextThemePreference,
  parseThemePreference,
  resolveTheme,
} from '@/lib/theme';

describe('Theme preference state machine', () => {
  it('parses stored preferences safely and defaults unknown values to system', () => {
    expect(parseThemePreference('light')).toBe('light');
    expect(parseThemePreference('dark')).toBe('dark');
    expect(parseThemePreference('system')).toBe('system');
    expect(parseThemePreference(null)).toBe('system');
    expect(parseThemePreference(undefined)).toBe('system');
    expect(parseThemePreference('sepia')).toBe('system');
  });

  it('resolves system preference from OS media query and honors explicit overrides', () => {
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('light', true)).toBe('light');
  });

  it('cycles all three modes and flips immediately on first click from system', () => {
    // OS is light: system (light) -> dark -> light -> system
    const l1 = getNextThemePreference('system', false);
    const l2 = getNextThemePreference(l1, false);
    const l3 = getNextThemePreference(l2, false);
    expect([l1, l2, l3]).toEqual(['dark', 'light', 'system']);

    // OS is dark: system (dark) -> light -> dark -> system
    const d1 = getNextThemePreference('system', true);
    const d2 = getNextThemePreference(d1, true);
    const d3 = getNextThemePreference(d2, true);
    expect([d1, d2, d3]).toEqual(['light', 'dark', 'system']);
  });

  it('produces a valid, self-contained anti-FOUC init script', () => {
    expect(THEME_INIT_SCRIPT).toContain(THEME_STORAGE_KEY);
    expect(THEME_INIT_SCRIPT).toContain(THEME_COLORS.dark);
    expect(THEME_INIT_SCRIPT).toContain(THEME_COLORS.light);
    expect(() => new Function(THEME_INIT_SCRIPT)).not.toThrow();
  });
});
