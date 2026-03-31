import React, { useContext, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DataContextApi } from '../../Context/DataContext'

const Productdetails = () => {
  const { id } = useParams()
  const [products] = useContext(DataContextApi)
  const navigate = useNavigate()

  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  const product = products.find(p => p.id === parseInt(id))

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }
  

  // Loading state
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center animate-page-enter ">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
          <p className="text-gray-400 text-sm">Loading product...</p>
        </div>
      </div>
    )
  }

  // Not found state
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">😕</div>
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <p className="text-gray-400">The product you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/products')}
          className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-full transition-colors"
        >
          Back to Products
        </button>
      </div>
    )
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const filledStars = Math.round(product.rating)

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 px-6 md:px-16 h-16 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <span
          className="text-xl font-bold tracking-tight text-gray-900 cursor-pointer"
          onClick={() => navigate('/')}
        >
          SHOPLY
        </span>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => navigate('/')}>Home</span>
          <span>/</span>
          <span className="cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => navigate('/products')}>Products</span>
          <span>/</span>
          <span className="text-gray-700 font-medium line-clamp-1 max-w-[160px]">{product.title}</span>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
        >
          All Products
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-indigo-600 transition-colors mb-8 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back to Products
        </button>

        {/* MAIN PRODUCT SECTION */}
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm mb-8">
          <div className="flex flex-col md:flex-row">

            {/* IMAGE PANEL */}
            <div className="md:w-2/5 bg-gray-50 flex items-center justify-center p-12 min-h-[400px] relative">
              {/* Category badge */}
              <span className="absolute top-5 left-5 bg-white text-xs font-semibold text-gray-600 px-3 py-1.5 rounded-full capitalize border border-gray-100 shadow-sm">
                {product.category}
              </span>
              <img
                src={product.thumbnail}
                alt={product.title}
                className="max-h-72 max-w-full object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* DETAILS PANEL */}
            <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-between">
              <div>
                {/* Title */}
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug tracking-tight mb-3">
                  {product.title}
                </h1>

                {/* Brand */}
                {product.brand && (
                  <p className="text-sm text-indigo-600 font-semibold mb-4 uppercase tracking-wider">
                    {product.brand}
                  </p>
                )}

                {/* Rating row */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star} className={`text-lg ${star <= filledStars ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                  {product.stock && (
                    <>
                      <span className="text-gray-200">|</span>
                      <span className="text-sm text-gray-400">{product.stock} in stock</span>
                    </>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                  {product.discountPercentage && (
                    <>
                      <span className="text-lg text-gray-300 line-through">
                        ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                      </span>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
                        -{Math.round(product.discountPercentage)}% OFF
                      </span>
                    </>
                  )}
                </div>

                {/* Short description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {product.description}
                </p>
              </div>

              {/* QUANTITY + ADD TO CART */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-600">Quantity</span>
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors text-lg font-medium"
                    >
                      −
                    </button>
                    <span className="px-4 py-2 text-sm font-bold text-gray-900 min-w-[40px] text-center border-x border-gray-200">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors text-lg font-medium"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 py-3.5 rounded-full font-bold text-sm transition-all duration-300
                      ${added
                        ? 'bg-green-500 text-white scale-95'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-200'}`}
                  >
                    {added ? '✓ Added to Cart!' : `Add to Cart — $${(product.price * quantity).toFixed(2)}`}
                  </button>
                  <button className="px-5 py-3.5 rounded-full border border-gray-200 hover:border-red-300 hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all text-lg">
                    ♡
                  </button>
                </div>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-4 pt-2">
                  {['🚚 Free shipping', '↩️ 30-day returns', '🔒 Secure checkout'].map(badge => (
                    <span key={badge} className="text-xs text-gray-400">{badge}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm mb-12">
          {/* Tab headers */}
          <div className="flex border-b border-gray-100">
            {['description', 'details', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 text-sm font-semibold capitalize transition-all border-b-2 -mb-px
                  ${activeTab === tab
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-400 hover:text-gray-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-8">
            {activeTab === 'description' && (
              <p className="text-gray-600 leading-relaxed text-sm max-w-2xl">
                {product.description}
              </p>
            )}
            {activeTab === 'details' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                {[
                  ['Category', product.category],
                  ['Brand', product.brand || 'N/A'],
                  ['Rating', `${product.rating} / 5`],
                  ['Stock', product.stock ? `${product.stock} units` : 'In stock'],
                  ['SKU', `SKU-${product.id.toString().padStart(4, '0')}`],
                ].map(([key, val]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-500 capitalize">{key}</span>
                    <span className="text-sm font-semibold text-gray-900 capitalize">{val}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="flex flex-col sm:flex-row gap-10 items-start">
                {/* Score summary */}
                <div className="text-center shrink-0">
                  <div className="text-6xl font-bold text-gray-900">{product.rating}</div>
                  <div className="flex justify-center mt-2">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={`text-xl ${s <= filledStars ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">out of 5</p>
                </div>
                {/* Bar chart */}
                <div className="flex-1 space-y-2 w-full max-w-sm">
                  {[5,4,3,2,1].map(star => {
                    const pct = star === filledStars ? 60 : star === filledStars - 1 ? 25 : 5
                    return (
                      <div key={star} className="flex items-center gap-3">
                        <span className="text-xs text-gray-400 w-4">{star}</span>
                        <span className="text-yellow-400 text-xs">★</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className="bg-yellow-400 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 w-8">{pct}%</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-6">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => (
                <div
                  key={p.id}
                  onClick={() => { navigate(`/products/${p.id}`); window.scrollTo(0, 0) }}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="h-40 bg-gray-50 flex items-center justify-center p-4">
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-gray-800 line-clamp-2 mb-2">{p.title}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-gray-900">${p.price}</span>
                      <span className="text-xs text-yellow-500 font-medium">★ {p.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FOOTER */}
      <footer className="mt-16 border-t border-gray-200 px-6 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xl font-bold tracking-tight text-gray-900">SHOPLY</div>
        <p className="text-sm text-gray-400">© 2026 Shoply. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default Productdetails