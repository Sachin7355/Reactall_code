import React, { useContext } from 'react'
import { ThemeDataContext } from './ThemeContext'

function Button() {
    const [theme,settheme] = useContext(ThemeDataContext)
  const change = () => {
    settheme('dark')
  }
  return (
    <div>
      <button
      onClick={
change
      }
      >{theme}</button>
    </div>
  )
}

export default Button
