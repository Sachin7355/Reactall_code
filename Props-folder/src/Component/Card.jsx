import React from 'react'

function Card(Props) {
  return (
    <div className='Parent'>
      <div className='card'>
        <img src="./public/card.jpg" alt="" />
          <h1>{Props.user} {Props.age} </h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <button>Learn more</button>
      </div>
    </div>
  )
}

export default Card
