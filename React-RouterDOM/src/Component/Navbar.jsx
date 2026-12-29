import React from 'react'
import {Link, Links} from 'react-router-dom'

function Navbar() {
  return (
    <div className='  flex justify-between px-11 bg-cyan-500 h-20 items-center text-white '>
            <h2 className='font-bold text-2xl'>Sachin Gautam</h2>
            <div className='flex gap-9'>
      <Link  to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/product'>Product</Link>
      <Link to='/course'>Course</Link>
            </div>

    </div>

      
  )
}

export default Navbar
