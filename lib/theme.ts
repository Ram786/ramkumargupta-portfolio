export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ramkg-theme';

export const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#f8f6ef',
  dark: '#101817',
};

export function parseThemePreference(
  value: string | null | undefined,
): ThemePreference {
  if (value === 'light' || value === 'dark' || value === 'system') {
    return value;
  }
  return 'system';
}

export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (preference === 'light' || preference === 'dark') {
    return preference;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

/**
 * Cycles across all three preferences (System, Dark, Light) so that the very
 * first click from System immediately flips the visible appearance, while the
 * third click returns to System.
 */
export function getNextThemePreference(
  current: ThemePreference,
  systemPrefersDark: boolean,
): ThemePreference {
  if (current === 'system') {
    return systemPrefersDark ? 'light' : 'dark';
  }
  if (current === 'dark') {
    return systemPrefersDark ? 'system' : 'light';
  }
  return systemPrefersDark ? 'dark' : 'system';
}

export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var p=(s==='light'||s==='dark'||s==='system')?s:'system';var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var r=p==='system'?(d?'dark':'light'):p;var el=document.documentElement;el.dataset.theme=r;el.dataset.themePreference=p;el.style.colorScheme=r;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',r==='dark'?'${THEME_COLORS.dark}':'${THEME_COLORS.light}');}}catch(e){}})();`;
