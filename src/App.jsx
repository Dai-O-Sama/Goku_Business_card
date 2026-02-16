import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Info from './componests.jsx/Info'
import './App.css'
import About from './componests.jsx/About'
import Socials from './componests.jsx/Socials'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='business_card' >
      <div className='container'> 
        <Info/>
      </div>
      <div className='container'>
        <About/>
      </div>
      <div>
        <Socials/>
      </div>
    </div>
      
    </>
  )
}

export default App
