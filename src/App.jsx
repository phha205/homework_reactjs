import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hwlayout from './HwLayout/Hwlayout'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Hwlayout/>
    </>
  )
}

export default App
