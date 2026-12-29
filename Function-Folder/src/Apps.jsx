import React, { useState } from 'react'

function Apps() {
    const [title , settitle] = useState('')
    function formsubmit(e){
       e.preventDefault()
console.log("Form submited by" ,title)
settitle('')
    }
  return (
    <div>
      <form onSubmit={(e)=>{
        formsubmit(e)
      }}>
        <input type="text" placeholder='Enter your name'
        
         value={title}
         onChange={(e)=>{
            settitle(e.target.value)
         }}
        />
        <button>Click</button>
      </form>
    </div>
  )
}

export default Apps
