import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar2() {
    const navigate = useNavigate()

  return (
    <div className='pt-5  px-6 items-center flex '>
        <div className='flex gap-5'>
      <button
      onClick={()=>{
        navigate('/')
      }}
       className='bg-amber-500 px-4 py-2 rounded active:scale-95 font-bold' >Returen to Home Page</button>
      <button
            onClick={()=>{
        navigate(-1)
      }}
      className='bg-amber-500 px-4 py-2 rounded active:scale-95 font-bold'>Back</button>
      <button
            onClick={()=>{
        navigate(+1)
      }}
      className='bg-amber-500 px-4 py-2 rounded active:scale-95 font-bold'>Next</button>

        </div>
        

    </div>
  )
}

export default Navbar2
