import { useCallback, useSyncExternalStore } from 'react'
import { site } from '../config/site'

const STORAGE_KEY = site.themeStorageKey

function getSnapshot() {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

function subscribe(callback) {
  const obs = new MutationObserver(callback)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => obs.disconnect()
}

function getServerSnapshot() {
  return false
}

export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setTheme = useCallback((mode) => {
    const dark = mode === 'dark'
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(isDark ? 'light' : 'dark')
  }, [isDark, setTheme])

  return { isDark, setTheme, toggleTheme }
}
