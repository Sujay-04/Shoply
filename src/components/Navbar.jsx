import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = (props) => {
  const navigate = useNavigate()
  
  // 1. Scrolled state yahan add karni padegi
  const [scrolled, setScrolled] = useState(false)

  // 2. Scroll event listener yahan lagana hoga
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-16 h-16 flex items-center justify-between
        ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm' : 'bg-transparent'}`}>
        
        <div className={`text-xl font-bold tracking-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
          SHOPLY
        </div>
        
        <div className={`hidden md:flex gap-8 text-sm transition-colors ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
          <span className="cursor-pointer hover:opacity-100 opacity-80 transition-opacity" onClick={() => navigate('/')}>Home</span>
          <span className="cursor-pointer hover:opacity-100 opacity-80 transition-opacity" onClick={() => navigate('/products')}>Products</span>
          <span className="cursor-pointer hover:opacity-100 opacity-80 transition-opacity" onClick={() => navigate('/about')}>About</span>
        </div>
        
        <button
          onClick={() => navigate('/products')}
          className={`text-sm font-semibold px-5 py-2 rounded-full transition-all
            ${scrolled
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
              : 'bg-white/15 hover:bg-white/25 text-white border border-white/30'}`}
        >
          Shop Now
        </button>
      </nav>
    </div>
  )
}

export default Navbar