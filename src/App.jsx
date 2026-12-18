import { useState } from 'react'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Menu from './pages/Menu'
import Home from './pages/Home'

function App() {


  return (
    <>
      <div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="menu" >Menu</Link>
        </nav>

        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='menu' element={<Menu />}></Route>
        </Routes>

      </div>
    </>
  )
}

export default App
