import React from 'react'

function App() {
   function btnclick(){
         console.log("click button")
    }
    function mouseenter(){
      console.log("Mouse Enter")
    }
    const pageScrolling = (elem)=>{
      // if(elem>0){
      //   console.log("seedha scrooling")
      // }
      // else{
      //   console.log("ulta scrolling")
      // }
      console.log("scrolling...",elem)
    
    }
  return (
   
    
    <div>
      <button onMouseEnter={mouseenter()} onClick={btnclick}>click here</button> <br />
      <input onChange={function(elem){
        console.log(elem.target.value)
      }} type="text" name="" id="" />
      <div className='box' onMouseMove={(elems)=>{
        console.log(elems.clientX)
      }}>

       
      </div>



      <div onWheel={(elem)=> {
     pageScrolling(elem.deltaY)
      }}>
         <div className='Page1'>hey</div>
        <div className='Page2'></div>
        <div on className='Page3'></div>
      </div>
      
      
      
    </div>
    
  )
}

export default App
