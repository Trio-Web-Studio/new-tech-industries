import React, { useCallback, useEffect, useSyncExternalStore } from 'react';
import { type ResolvedTheme, ThemeContext, type ThemeMode } from './themeState';

const STORAGE_KEY = 'nti-theme';
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const fn of listeners) fn();
}

function subscribeThemeStore(callback: () => void) {
  listeners.add(callback);
  const mql =
    typeof window !== 'undefined' ? window.matchMedia?.('(prefers-color-scheme: dark)') : null;
  mql?.addEventListener('change', callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    mql?.removeEventListener('change', callback);
    window.removeEventListener('storage', callback);
  };
}

function readStoredMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'system';
}

function getServerMode(): ThemeMode {
  return 'system';
}

function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === 'dark') return 'dark';
  if (mode === 'light') return 'light';
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const mode = useSyncExternalStore(subscribeThemeStore, readStoredMode, getServerMode);
  const resolvedTheme = resolveTheme(mode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const setMode = useCallback((next: ThemeMode) => {
    try {
      if (next === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    notifyListeners();
  }, []);

  const cycleMode = useCallback(() => {
    const current = readStoredMode();
    const next: ThemeMode =
      current === 'system' ? 'light' : current === 'light' ? 'dark' : 'system';
    setMode(next);
  }, [setMode]);

  return (
    <ThemeContext.Provider value={{ mode, resolvedTheme, setMode, cycleMode }}>
      {children}
    </ThemeContext.Provider>
  );
};
