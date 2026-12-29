import Card from './Component/Card'
import Navbar from './Component/Navbar'
function App(){
 
       const user = 'Sachin bhai'

  return (
    <div>
                <Navbar/>

      {/* <div className="card">
        <h1>{user}</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi alias aut recusandae unde facilis iusto esse, saepe veritatis dolor. Repellat possimus corporis voluptates vel fugit iusto distinctio ipsa ducimus vero?</p>
      </div> */}
       {/* <div className="card">
        <h1>Sachin Gautam</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi alias aut recusandae unde facilis iusto esse, saepe veritatis dolor. Repellat possimus corporis voluptates vel fugit iusto distinctio ipsa ducimus vero?</p>
      </div>
       <div className="card">
        <h1>Sachin Gautam</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi alias aut recusandae unde facilis iusto esse, saepe veritatis dolor. Repellat possimus corporis voluptates vel fugit iusto distinctio ipsa ducimus vero?</p>
      </div> */}
      <Card/>
      {<Card/>}
      {<Card/>}

    </div>
  )
}

export default App