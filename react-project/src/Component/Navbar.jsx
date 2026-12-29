import React from 'react'

const Navbar = () => {
  const user = "sachin Gautam"
  return (
    <div>
        <div className="nav">
            This is a my Navbar
        </div>
         <div className="card">
        <h1>{user}</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi alias aut recusandae unde facilis iusto esse, saepe veritatis dolor. Repellat possimus corporis voluptates vel fugit iusto distinctio ipsa ducimus vero?</p>
      </div>
    </div>
  )
}

export default Navbar
