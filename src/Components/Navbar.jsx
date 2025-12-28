import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-indigo-900 text-white py-2'>
        <div className="logo">
            <span className='font-bold mx-4 text-xl'>iTask</span>
        </div>
        <ul className="flex gap-8 mx-9">
        <li className='cursor-pointer'>Home</li>
        <li className='cursor-pointer'>Your Task</li>
        </ul>
    </nav>
  )
}

export default Navbar
