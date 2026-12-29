import { useEffect, useState } from 'react'
import { ThemeContext } from './useTheme.js'

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  function toggleTheme() {
    setIsDark((currentTheme) => !currentTheme)
  }

  return (
    <ThemeContext value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext>
  )
}
