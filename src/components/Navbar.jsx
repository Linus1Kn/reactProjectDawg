import React from 'react'

export default function Navbar({ setPage, setSite }) {
  return (
    <div className='w-full bg-blue-500 p-3 flex'>
      <h1 className='text-white font-black text-4xl'>dawg</h1>

      <div className='flex pl-10'>

        <button 
          className="rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold p-1 px-3 flex justify-center items-center" 
          onClick={function(){setSite(0); setPage(1)}}
        >
          Dogs
        </button>


        <button 
          className="rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold p-1 px-3 flex justify-center items-center" 
          onClick={function(){setSite(1); setPage(1)}}
        >
          Favourites
        </button>

      </div>
    </div>
  )
}
