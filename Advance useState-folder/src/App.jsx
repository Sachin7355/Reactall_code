import React, { useState } from 'react'

function App() {
  const [num , setNum] = useState({user:"Sachin" , age:19})
  function btnclick(){
  const  NewNum = {...num}
  NewNum.user = "Aman"
  // console.log(SetNum)
    NewNum.age = 30

  setNum(NewNum)

setNum(sam=>({...sam , age:40 }))




  }

  const [arr , arrnum] = useState([20,30,40])
   function arrfun(){
     const New = [...arr]
     New.push(99)
    //  console.log(New)
     arrnum(New)
  }

  const [a , setA] = useState(10)
  function  change(){
    setA(prev =>(prev + 1))
    setA(prev =>(prev + 1))
    setA(prev =>(prev + 1))
  }
  return (
    <div>
      <h1>{num.user} {num.age}</h1>
      <button onClick={btnclick}>Click here</button>
      <div>
        <h4>{arr}</h4>
        <button onClick={arrfun}>Click</button>
      </div>
      <div>
        <h2>{a}</h2>
        <button onClick={change}>click</button>
      </div>
    </div>
  )
}

export default App
