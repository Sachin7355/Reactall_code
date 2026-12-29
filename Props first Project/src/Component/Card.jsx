import React from 'react'
import {Bookmark} from 'lucide-react'
function Card(Props) {
  console.log(Props.company);
  
  return (
      <div className="Card">
        <div className="top">
          <img src={Props.logo} alt="" />
            <button>Save <Bookmark /></button>
        </div>
        <div className="center">
            <h3>{Props.company}<span>{Props.Time}</span></h3>
            <h2>{Props.Job}</h2>

        </div>
        <div className='time'>
            <button>Part Time</button> 
            <button>Full Time</button> 
        </div>
        <div className="bottom">

        </div>
        <div className='location'>

            <h3>{Props.pay}</h3>
            <p>{Props.location}</p>

        </div>
        <div className='app'>
                <button>Apply Now</button>
                </div>

      </div>
    // </div>
  )
}

export default Card
