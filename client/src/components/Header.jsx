import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className='bg-wassel-500 text-white p-4 shadow-md'>
      <div className='max-w-3xl mx-auto flex items-center justify-between'>
        <Link to='/' className='text-xl font-bold'>Wassel</Link>
        <nav className='space-x-4'>
          <Link to='/' className='hover:underline'>Home</Link>
          <Link to='/about' className='hover:underline'>About</Link>
        </nav>
      </div>
    </header>
  )
}
