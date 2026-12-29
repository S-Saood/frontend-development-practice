import  {useState} from 'react'
import Counter from './Counter'

function App() {
  const[count, setCount]=useState(0)

  return (
    <div>
      <Counter 
      setCount={setCount}
      count={count}/>
    </div>
  )
}

export default App