import React from 'react'
import RightCard from './RightCard'
import LeftCard from './LeftCard'

function RightContent(Props) {
  console.log(Props);
  
  return (
    <div id='right' className=' h-full w-full  overflow-x-auto rounded-4xl flex gap-6  justify-between'>
      {/* <div className=' p-3 flex gap-0.6' > */}
       {/* <img className='p-4 h-full bg-cover rounded-4xl w-1/2 ' src="./public/second.jpg" alt="" 
       /> */}
               {/* <img className=' p-4  h-full  bg-cover rounded-4xl w-1/2 ' src="./public/third.jpg" alt="" /> */}

      {/* </div> */}
      
       {Props.users.map(function(elem,idx){
        return <RightCard id={idx} omg={elem.img} tag={elem.tag} color={elem.color} />
       })}

    </div>
  )
}

export default RightContent
