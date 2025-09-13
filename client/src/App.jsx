import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App(){
  return (
    <div className='min-h-screen bg-white text-gray-800'>
      <Header />
      <main className='p-4 max-w-3xl mx-auto'>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}
