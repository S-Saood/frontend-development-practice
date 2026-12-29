import {useState} from 'react'
import BulbToggle from './BulbToggle'

function App() {
  const[toggle, setToggle]=useState(false)

  let isOpen = false

  return (
    <div>
      <BulbToggle
      setToggle={setToggle}
      toggle={toggle}
      isOpen={isOpen}/>
    </div>
  )
}

export default App