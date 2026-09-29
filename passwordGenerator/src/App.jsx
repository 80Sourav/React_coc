import { useState , useCallback , useEffect, useRef} from 'react'

import './App.css'

function App() {
  const [length,setLength]=useState(8)
  const [num, setNum]=useState(false)
  const [char,setChar]=useState(false)
  const [pass,setPass]=useState("")
  const passref=useRef(null)
  
  const passwordGen = useCallback(()=>{
    let pas=""
    let str=" ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(num){
     str+="0123456789"
    }
    if(char){
      str+="!@#$%^&*+-=[]{}~`"
    }
    for (let i = 1; i <= length; i++) {
      let chr=Math.floor(Math.random()*str.length+1)
      pas += str.charAt(chr)
    }
    setPass(pas)
  },[length,num,char,setPass])
  useEffect(()=>{passwordGen()},[length,num,char,passwordGen])
  const copy=useCallback(()=>{
    passref.current?.select()
    passref.current?.setSelectionRange(0,101)
    window.navigator.clipboard.writeText(pass)
  },[pass])
  
  return (
    <>
      
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-10 text-orange-500 bg-gray-700 '>
        <h1 className='text-white text-center my-2'>Password Generator</h1>
         <div className='flex shadow rounded-lg overflow-hidden  '>
            <input 
              type="text"
              value={pass}
              className='outline-none w-full py-1 px-3 bg-white text-black ' 
              placeholder='password'
              readOnly 
              ref={passref}
            />
            <button  onClick={copy} className='outline-none text-white bg-blue-500 px-3 py-1 shrink-0  cursor-pointer'>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}}
             />
             <label>Length : {length}</label>
          </div>
          <div className="flex items-center gap-1">
            <input 
            type="checkbox"
            defaultChecked={num}
            id='numberInput'
            onChange={()=>{
              setNum((prev)=>!prev)
            }}
            />
            <label>Numbers</label>
          </div>
          <div className="flex items-center gap-1">
            <input 
            type="checkbox"
            defaultChecked={char}
            id='charInput'
            onChange={()=>{
              setChar((prev)=>!prev)
            }}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
