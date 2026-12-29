import React, { useState } from 'react'
import axios from 'axios';


function App() {
  //  async function apicalling() {
  //       const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  //       const data = await response.json()
  //        console.log(data)
  //     }
    const [data,setdata] = useState([])

  const getdata = async ()=>{
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
    setdata(response.data)
  }
  return (
    <div>
   <button onClick={getdata}>Get data</button>
   <div>
    {data.map(function(elem,idx){
       return <h3>Hello , {elem.author} {idx}</h3>
    })}
   </div>
    </div>
  )
}

export default App
