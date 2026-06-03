import { useState, useEffect, useCallback } from 'react'

export default function useDarkMode() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'system'
    return localStorage.getItem('awanna-color-mode') || 'system'
  })

  const [systemDark, setSystemDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Listen perubahan tema perangkat
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Apply theme
  useEffect(() => {
    const isDark = mode === 'dark' || (mode === 'system' && systemDark)
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('awanna-color-mode', mode)

    // Update meta theme-color for mobile status bar
    const metaThemeColor = document.getElementById('theme-color-meta')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isDark ? '#0C0A09' : '#FAFAF9')
    }
  }, [mode, systemDark])

  const cycle = useCallback(() => {
    setMode((prev) => {
      if (prev === 'system') return 'light'
      if (prev === 'light') return 'dark'
      return 'system'
    })
  }, [])

  const isDark = mode === 'dark' || (mode === 'system' && systemDark)

  return { isDark, mode, cycle }
}
