import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Home from './Usestatehook/Home'
import About from './Usestatehook/About'

import Des from './Usestatehook/Des'
import Cont from './Usestatehook/cont'
import Login from './Usestatehook/Login'
import Objectdcs from './Usestatehook/Objectdcs'
import Navbar from './Usestatehook/Navbar'

function App() {
  return (
    <>
      <BrowserRouter>
      <Navbar />

        <Des />
        <Cont />
        <Login />

        <Objectdcs /> 

        <nav>
          <Link to="/">Home</Link>
          <Link to="/About">About</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
        </Routes>
</BrowserRouter>
      
    </>
  )
}

export default App