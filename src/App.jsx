import React, { useContext, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import DataContext, { DataContextApi } from './Context/DataContext'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Pages/Home'
import Product from './components/Pages/Product'
import Productdetails from './components/Pages/Productdetails'
import About from './components/Pages/About'
const App = () => {
 
 return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Product />} />
        <Route path='/products/:id' element={<Productdetails />} />
        <Route path='/about' element={<About />} />
      </Routes>
    </div>
  )
}

export default App
