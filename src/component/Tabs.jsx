import React from 'react'

const Tabs = () => {

  const checkMode = (e) =>{
    console.log("!23123")
    let mode = e.target.textContent
    console.log("m", mode)
  }

  return (
    <div>
      <div className='task-tabs flex border-b relative'>
            <div id='under-line' className='h-[4px] absolute bg-[pink] w-[40px] bottom-[0px]'></div>
            <div onClick={checkMode} className='tab p-[0.3vw]'>All</div>
            <div onClick={checkMode} className='tab p-[0.3vw]'>DONE</div>
            <div onClick={checkMode} className='tab p-[0.3vw]'>NDONE</div>
        </div>
    </div>
  )
}

export default Tabs
