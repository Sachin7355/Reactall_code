import React from 'react'

function Card(props) {
  return (
    <div className='h-40 w-44   m-10'>
      <a    href={props.data.download_url} target="_blank" rel="noopener noreferrer">
        <img className='h-full object-cover rounded-2xl ' src={props.data.download_url} alt=""
         />
        <h2 className='font-bold'>{props.data.author}</h2>
      </a>
    </div>
  )
}

export default Card
