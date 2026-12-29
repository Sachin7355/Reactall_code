import React, { useEffect, useState } from 'react'

function App() {

  // const [a , setA] = useState(0)
  // function numchange(){
  //   setA(20)
  // }

const [num , setA] = useState(0)

function increase(){
  setA(num + 1)
}

function Dencrease(){
  setA(num - 1)
}

function jump(){
  setA(num + 5)
}


  return (
    
    // <div>
    //   <div>Value num is {a} </div>
    //   <button onClick={numchange}>click here</button>
   
    // </div>

  <div className='btn'>
        <h1>{num}</h1>
        <button onClick={increase}>Increase</button>
        <button onClick={Dencrease} >Dencrease</button>
        <button onClick={jump} >Jump by 5</button>

      
    </div>

  






  )
}

export default App
