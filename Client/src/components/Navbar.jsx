import React from 'react'
import {Link, useNavigate} from 'react-router-dom'

const Navbar = () => {

  const navigate = useNavigate()

  return (
    <div className='flex items-center justify-between py-4'>
      <Link to='/'> 
        <h1 className='font-bold text-3xl'>TXt🪄IMg</h1>
      </Link>
      <div>
        <div className='flex items-center gap-2 sm:gap-3'>
          <button onClick={()=>navigate('/buy')} className='flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700'>
            <img src="https://png.pngtree.com/png-clipart/20250109/original/pngtree-purple-star-crystal-png-image_18970479.png" alt='star' className='w-6 drop-shadow'/>
            <p className='text-xs sm:text-sm font-medium text-gray-600'>Credits left : 5</p>
          </button>
          <p className='text-gray-600 max-sm:hidden pl-4'>Hi, AI-Coding</p>
          <div className='relative group'>
            <img src="/src/assets/user icon.png" className='w-10 drop-shadow' alt='profile'/>
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
