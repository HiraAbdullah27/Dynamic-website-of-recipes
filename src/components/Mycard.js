import React from 'react'

function Mycard() {
  return (
    <div className='bg-yellow-400 gap-5 grid-cols-3 flex content-center justify-center'>
        <div className='bg-purple-600 justify-items-center rounded-2xl w-[30%] '>
        <img src='/img1.jfif' className=' rounded-full' ></img>
        <h2 className='text-2xl font-sans' >heading1</h2>
        </div>

  <div className='bg-purple-600 justify-items-center rounded-2xl w-[30%] '>
        <img src='/img1.jfif' className=' rounded-full' ></img>
        <h2 className='text-2xl font-sans' >heading1</h2>
        </div>


          <div className='bg-purple-600 justify-items-center rounded-2xl w-[30%] '>
        <img src='/img1.jfif' className=' rounded-full' ></img>
        <h2 className='text-2xl font-sans' >heading1</h2>
        </div>

    </div>
  )
}

export default Mycard