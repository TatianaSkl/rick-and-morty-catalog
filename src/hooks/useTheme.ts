import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// Keep the key and values in sync with the inline script in index.html.
const STORAGE_KEY = 'theme'

// The inline script in index.html already applied the saved theme to <html>
// before the first paint, so the class is the source of the initial value.
function getInitialTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

// Turns off CSS transitions (not animations, so the Loader keeps spinning)
// until the returned <style> element is removed.
function disableTransitions(): HTMLStyleElement {
  const style = document.createElement('style')
  style.dataset.themeSwitch = ''
  style.textContent = '*, *::before, *::after { transition: none !important; }'
  document.head.appendChild(style)
  return style
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    const isDark = theme === 'dark'
    // The theme switches instantly (no color transitions). On mount the class is
    // already correct, so transitions are only turned off for a real change.
    const style = root.classList.contains('dark') !== isDark ? disableTransitions() : null
    let frame: number | undefined

    root.classList.toggle('dark', isDark)
    root.style.colorScheme = theme

    if (style) {
      // Force a style recalculation, so the new colors apply while transitions are off.
      void window.getComputedStyle(root).color
      frame = window.requestAnimationFrame(() => style.remove())
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Storage is not available: the theme still works in this tab.
    }

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      style?.remove()
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}
