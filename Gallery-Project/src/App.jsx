import React, { useEffect,useState } from 'react'
import axios from 'axios'
import Card from './Component/Card'

function App() {
  const [userdata,setuserdata] = useState([])
  const [index,setindex] = useState([])
async function getdata(){
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=`)
    setuserdata(response.data)
    console.log(response.data)
  }

useEffect(()=>{
getdata()
},[index])

  let printdata = <h3 className='text-gray-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>loading...</h3>

  if(userdata.length>0){
    printdata = userdata.map(function(elem,idx){
      return <div key={idx}  >
               <Card data={elem} />

      </div>
    })
  }


  return (
    <div className='h-screen w-full overflow-auto bg-gray-950 text-white'>
      <div  className='flex flex-wrap gap-8 justify-center'>
       {printdata}
      </div>
      <div className='flex gap-8 justify-center m-9'>
      <button 
      style={{opacity: index == 1 ? 0.5 :1}}

      className='bg-amber-600 py-4 px-6 rounded-2xl active:scale-95 font-bold text-2xl'
      
      onClick={()=> {
        setuserdata([])
        if(index>1){
                  setindex(index - 1)

        }
      }}
      
      >Prev</button>
      <h2 className='text-2xl'>Page No.{index}</h2>


      <button className='bg-amber-600 py-4 px-6 rounded-2xl active:scale-95 font-bold text-2xl'
      
      onClick={()=> {
        setuserdata([])
        setindex(index + 1)
      }}
      
      >Next</button>
      </div>
    </div>
  )
}

export default App
