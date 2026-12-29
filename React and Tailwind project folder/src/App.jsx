import React from 'react'
import Section1 from './Component/Section1/Section1'
import Section2 from './Component/Section2/Section2'
import Navbar from './Component/Section1/Navbar'

function App() {
  const users =[
    {
      
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQssdM97Hui25ljju0egC6vwvCLdYtM5HTwIOd7IBTGng&s=10",
      color:"blue",
      intro:" ",
      tag:"Satisfied"
    },
    {
       img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsAt6n222VV76LRfEps3wv5WxHC6Zw57ZMrScgMAzE4g&s=10 ",
            color:"green",
       intro:" ",
      tag:" Undersarved"
    },
    {
       img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPCuIFbXGKer8Tc4oZAvoC5VS_2GnIxGhRYOWLNk7JZg&s=10",
            color:"lightseagreen",
       intro:" ",
      tag:"Underbank "
    },
     {
       img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdcUhtu9f30FHXo7dH7XUzCh3cHSZ9Wtcao8i0q8V2g&s=10",
            color:"red",
       intro:" ",
      tag:"Underbank "
    }
  ]
  return (
    <div className='h-screen w-full bg-blue-950'>
                    <Navbar/>

      <Section1 users={users} />

      <Section2 />
    </div>
  )
}

export default App
