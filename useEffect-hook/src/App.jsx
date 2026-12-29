import React, { useEffect, useState } from 'react'

function App() {
  const [num , setnum] = useState(0)
  const [num2 , setnum2] = useState(10)

  function change(){
    console.log("kya baat hai")
  }

useEffect(function(){
  change()
},[num])


  return (
    // <div>
    //   <h2> Num is {num}</h2>
    //   <h2>Num2 is {num2}</h2>
    //   <button onMouseEnter={() => {
    //      setnum(num + 1)
    //   }}
      
    //   onMouseLeave={() => {
    //     setnum2(num2 + 10)
    //   }}
      
    //   >Click</button>
<div>

  <h1>num is {num}</h1>
  <h1>num is {num2}</h1>
  <button onClick={()=>{
    setnum(num + 2)
  }}>Change A</button>
  <button onClick={()=> {
setnum2(num2 + 4)
  }}>Change B</button>
</div>


    // </div>
    
  )
}

export default App
