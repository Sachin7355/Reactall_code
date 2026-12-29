import React from 'react'
import Card from './Component/Card.jsx'

function App() {
  return (
    <div className='Parent'>
      
          {<Card user= "Sachin" age = {18} />}
          {<Card user="Gautam" age={22} />}
          {<Card user="Balwant" age={28} />}

    </div>
  )
}

export default App
