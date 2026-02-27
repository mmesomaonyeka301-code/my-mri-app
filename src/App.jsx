import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './home'
import About from './About'
import Collections from './Collections'
import Shop from './Shop'
import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
  return (
    <BrowserRouter>
        <Navbar />

        <div>

        <Routes>
             <Route path="/" element={<Home />} />
             <Route path="/about" element={<About />} />
             <Route path="/collections" element={<Collections />} />
              <Route path="/shop" element={<Shop />} />
        </Routes> 
        </div>
        <br />

        <Footer />
      
    </BrowserRouter>
  )
}

export default App;