import React from 'react'
import { useState,useEffect } from 'react'
export default function App() {
  const[time,setTime]=useState(new Date())

  useEffect(()=>{
    const interval= setInterval(()=>{
      setTime(new Date);
    },1000)
  

  return()=> clearInterval(interval)
  },[]);

  return (
    <div>
       <div className="container">
      <h1 id='heading'>Digital Clock</h1>

      <h2>
        {time.toLocaleTimeString()}
      </h2>

      <h3>
        {time.toLocaleDateString()}
      </h3>
    </div>
    
  </div>
  )
}