import { useState } from 'react'
import './App.css'
import AddTask from './component/AddTask.jsx'

function App() { 

  return (
    <div className='main'>
      <div className='back-box'>
        <div className='content'>
          <AddTask />
        </div>
      </div>
    </div>
  )
}

export default App
