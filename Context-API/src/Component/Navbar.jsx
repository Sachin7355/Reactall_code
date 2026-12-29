import React, { useContext } from 'react'
import { ThemeDataContext } from './ThemeContext'


function Navbar() {
  const [theme]  = useContext(ThemeDataContext)

  return (
    <div className='nav'>
        <h1>{theme}</h1>
        <div className='link'>
      <a href="/">Home</a>
      <a href="/">About</a>
      <a href="/">Contact</a>
        </div>
    </div>
  )
}
export default Navbar
