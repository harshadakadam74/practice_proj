import React, { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('rose')

  useEffect(() => {
    const saved = localStorage.getItem('colorTheme')
    if (saved) setTheme(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem('colorTheme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)

export default ThemeContext
