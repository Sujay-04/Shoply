import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataContextApi } from '../../Context/DataContext'

const Product = () => {
  const [products] = useContext(DataContextApi)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')
  const navigate = useNavigate()

  const categories = ['all', ...new Set(products.map(p => p.category))]

  const filtered = products
    .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      return 0
    })
  

  return (
    <div className="min-h-screen bg-gray-50 animate-page-enter">

      {/* HEADER */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center gap-4">

          {/* Logo */}
          <span
            className="text-xl font-bold tracking-tight text-gray-900 cursor-pointer mr-4 shrink-0"
            onClick={() => navigate('/')}
          >
            SHOPLY
          </span>

          {/* Search */}
          <div className="relative flex-1 w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="text-sm border border-gray-200 rounded-full px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer shrink-0"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* CATEGORY PILLS */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all border
                ${selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* RESULTS COUNT */}
        <p className="text-sm text-gray-400 mb-6">
          Showing <span className="font-semibold text-gray-700">{filtered.length}</span> products
        </p>

        {/* LOADING */}
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
            <p className="text-gray-400 text-sm">Loading products...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-32">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg">No products found for "<span className="font-semibold">{search}</span>"</p>
          </div>
        ) : (
          /* PRODUCT GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <div
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col cursor-pointer group hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200 transition-all duration-300"
              >
                {/* Image */}
                <div className="h-56 bg-gray-50 flex items-center justify-center p-6 relative overflow-hidden">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Category badge */}
                  <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-xs font-semibold text-gray-600 px-2.5 py-1 rounded-full capitalize border border-gray-100">
                    {product.category}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1 leading-snug">
                    {product.title}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mt-1 mb-3">
                    <div className="flex">
                      {[1,2,3,4,5].map(star => (
                        <span key={star} className={`text-xs ${star <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{product.rating}</span>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">${product.price}</span>
                    <button
                      onClick={e => { e.stopPropagation(); }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Product