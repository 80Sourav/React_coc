import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [age, setAge] = useState(18)
  const inc=()=>{
    setAge(age+1)
  }
  const dnc=()=>{
    setAge(age-1)
  }
  return (
    <>
     <h2>Sourav</h2>
     <h3>Age : {age}</h3>
     <button onClick={inc}>increase age </button>
     <br />
     <button onClick={dnc}>decrease age </button>
    </>
  )
}

export default App
