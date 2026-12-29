import React from 'react'
import Navbar from './Navbar'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

function Section1(Props) {
  // console.log(Props);
  
  return (
    <div className=' flex items-center h-full max-w-12/12 bg-gray-700 ml-6 mr-6  py-10 rounded-2xl' >
             <LeftContent/>
           
            <RightContent users={Props.users} />
    </div>
  )
}

export default Section1
