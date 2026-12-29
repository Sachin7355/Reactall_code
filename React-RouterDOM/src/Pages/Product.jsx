import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Product() {
  return (
    <div>
      
      <div className='flex justify-center gap-8  pt-3.5 '>
        <Link  className='text-white ' to='/product/men'>Men</Link>
      <Link className='text-white' to='/product/women'>Women</Link>
      </div>
      <div>
        {/* <h1>Product page</h1> */}
      </div>
      <Outlet />
    </div>
  )
}

export default Product
