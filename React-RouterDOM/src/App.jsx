import React, { useState } from 'react'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import { Route, Routes } from 'react-router-dom'
import Product from './Pages/Product'
import Nofound from './Pages/Nofound'
import Men from './Pages/Men'
import Women from './Pages/Women'
import CourseDetails from './Pages/CourseDetails'
import Courses from './Pages/Courses'
import Navbar2 from './Component/Navbar2'

function App() {

  return (
    <div className='relative min-h-screen bg-gray-950 '>
      <Navbar />
      <Navbar2 />
      <Routes>
<Route path='/' element={<Home />} />
<Route path='/about' element={<About />} />
<Route path='/product' element={<Product />} >
<Route path='men' element={<Men />} />
<Route path='women' element={<Women />} />
</Route>
<Route path='/course/:id' element={<CourseDetails />} />
<Route path='/course' element={<Courses/>} />
<Route path='*' element={<Nofound />} />



      </Routes>
      <Footer  />
    </div>
  )
}

export default App
