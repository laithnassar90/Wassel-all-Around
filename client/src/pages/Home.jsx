import React from 'react'
import { useSelector } from 'react-redux'

export default function Home(){
  const text = useSelector(state => state.sample.value)
  return (
    <section className='text-center'>
      <h1 className='text-3xl font-extrabold my-6'>Wassel — Community</h1>
      <p className='mb-6'>{text}</p>
      <div className='space-x-2'>
        <button className='px-4 py-2 bg-wassel-500 text-white rounded'>Get Started</button>
        <button className='px-4 py-2 border rounded'>Learn more</button>
      </div>
    </section>
  )
}
