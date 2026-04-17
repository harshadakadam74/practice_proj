import React, { useState, useEffect } from 'react'
import FeaturedCard from './FeaturedCard'
import { useTheme } from '../context/ThemeContext'
import { getProducts } from '../services/api'

const FeaturedProducts = ({ count = 4 }) => {
  const [featured, setFeatured] = useState([])
  const { theme } = useTheme()
  const linkClass = theme === 'rose' ? 'text-rose-600' : 'text-purple-600'

  useEffect(() => {
    getProducts()
      .then(all => setFeatured(all.slice(0, count)))
      .catch(() => setFeatured([]))
  }, [count])

  return (
    <section className='max-w-6xl mx-auto px-4 py-12'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-2xl font-bold'>Featured Products</h2>
        <a href='/products' className={`${linkClass} hover:underline`}>See all</a>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
        {featured.map(item => (
          <FeaturedCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedProducts