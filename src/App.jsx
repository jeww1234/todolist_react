import { useState } from 'react'
import './App.css'
import AddTask from './component/AddTask'

function App() { 

  return (
    <div className='main'>
      <div className='back-box'>
        <img src="/back2.jpg" className="absolute inset-0 w-full h-full object-cover"/>
        <div className='content p-[25px]'>
          <AddTask />
        </div>
      </div>
    </div>
  )
}

export default App
