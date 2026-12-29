import React from 'react'

function RightCard(Props) {
  return (
    <div className='h-full w-80 shrink-0 relative bg-red-500 rounded-4xl '>
        <img className='h-full w-full object-cover rounded-3xl ' src={Props.omg}  alt="" />
        <div className='absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between'>
            <h2 className='h-10 text-2xl font-bold text-center flex justify-center items-center p-7 w-10 bg-white rounded-full'>{Props.id + 1}</h2>
                          <p className=' text-shadow-2xs text-lg leading-normal text-white font-extralight pt-30'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis eum repellat molestiae quibusdam reprehenderit eos repellendus ullam, praesentium fuga incidunt at a, nam necessitatibus, mollitia minima neque nulla esse eius!</p>

            <div className='flex justify-between '>
               <button style={{backgroundColor:Props.color}}  className='rounded-full text-white px-7 py-3'>{Props.tag}</button>
               <button style={{backgroundColor:Props.color}} className=' rounded-full text-white px-7 py-3'><i className='ri-arrow-right-line'></i></button>
            </div>
        </div>

    </div>
  )
}

export default RightCard
