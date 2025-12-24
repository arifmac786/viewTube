 import React from 'react'
 import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
 
 const App = () => {
   return (
     <div className='min-h-screen bg-[#0f0f0f] text-white'>
      {/* Header */}
      <header className='h-14 flex items-center px-4 border-b border-gray-800'>
        <h1 className='text-xl font-semibold text-red-500'>YouTube Clone</h1>
      </header>
      {/* main content */}
      <main className='p-4'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
        </Routes>
      </main>
     </div>
   )
 }
 
 export default App