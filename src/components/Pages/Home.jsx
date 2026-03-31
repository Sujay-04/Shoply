import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../Navbar'

const Home = () => {
  const navigate = useNavigate()
  

  const categories = [
    { name: 'Electronics', emoji: '⚡', bg: 'bg-blue-50', text: 'text-blue-600' },
    { name: 'Clothing', emoji: '👗', bg: 'bg-pink-50', text: 'text-pink-600' },
    { name: 'Jewelry', emoji: '💎', bg: 'bg-purple-50', text: 'text-purple-600' },
    { name: 'Beauty', emoji: '✨', bg: 'bg-yellow-50', text: 'text-yellow-600' },
  ]

  const features = [
    { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
    { icon: '🔒', title: 'Secure Checkout', desc: '100% protected payments' },
    { icon: '🎧', title: '24/7 Support', desc: 'Always here to help' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden ">

      {/* NAVBAR */}
      <Navbar />

      <div className="animate-page-enter">
        {/* HERO */}
      <section
        className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
      >
        {/* Glow blobs */}
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full pointer-events-none opacity-60"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)' }} />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full pointer-events-none opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)' }} />

        {/* Badge */}
        <div className="inline-block bg-white/10 border border-white/20 text-indigo-300 text-xs tracking-widest uppercase px-5 py-2 rounded-full mb-8">
          New Collection 2026
        </div>

        {/* Heading */}
        <h1 className="text-6xl md:text-8xl font-bold text-white leading-tight tracking-tight mb-6 max-w-3xl">
          Shop Without{' '}
          <span className="bg-gradient-to-r from-indigo-300 to-pink-300 bg-clip-text text-transparent">
            Limits
          </span>
        </h1>

        <p className="text-lg text-white/60 max-w-md leading-relaxed mb-12">
          Discover thousands of products at unbeatable prices. Quality you can trust, delivered to your door.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => navigate('/products')}
            className="bg-indigo-400 hover:bg-indigo-300 text-indigo-950 font-bold px-10 py-4 rounded-full text-base transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/30"
          >
            Browse Products →
          </button>
          <button onClick={()=> navigate('/aboutx')} className="bg-transparent border border-white/30 hover:border-white/70 text-white px-10 py-4 rounded-full text-base transition-all">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-12 mt-20 pt-10 border-t border-white/10">
          {[['10K+', 'Products'], ['50K+', 'Customers'], ['4.9★', 'Rating']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-white tracking-tight">{num}</div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 md:px-16 py-24">
        <p className="text-xs tracking-widest text-gray-400 uppercase mb-3">Browse by</p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 tracking-tight">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map(cat => (
            <div
              key={cat.name}
              onClick={() => navigate('/products')}
              className={`${cat.bg} rounded-2xl p-10 cursor-pointer border border-transparent hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}
            >
              <div className="text-4xl mb-5">{cat.emoji}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.name}</h3>
              <p className={`text-sm font-semibold ${cat.text}`}>Shop now →</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO BANNER */}
      <section
        className="mx-6 md:mx-16 mb-24 rounded-3xl px-10 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)' }}
      >
        <div className="absolute -right-10 -top-10 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(165,180,252,0.2) 0%, transparent 70%)' }} />
        <div>
          <p className="text-xs tracking-widest text-indigo-300 uppercase mb-3">Limited time offer</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">
            Up to 50% off<br />on all electronics
          </h2>
          <p className="text-white/50 mt-3 text-base">Don't miss out — limited stock available</p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="bg-white text-indigo-900 font-bold px-10 py-5 rounded-full text-base hover:scale-105 transition-transform shrink-0"
        >
          Claim Deal →
        </button>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-16 mb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-x divide-y divide-gray-200 border border-gray-200 rounded-2xl overflow-hidden">
          {features.map(f => (
            <div key={f.title} className="bg-white px-8 py-10 text-center hover:bg-gray-50 transition-colors">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h4 className="text-base font-bold text-gray-900 mb-1">{f.title}</h4>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 px-6 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xl font-bold tracking-tight text-gray-900">SHOPLY</div>
        <p className="text-sm text-gray-400">© 2026 Shoply. All rights reserved.</p>
      </footer>
      </div>

    </div>
  )
}

export default Home