import React from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'
import { useTheme } from '../context/ThemeContext'

const FeaturedCard = ({ item }) => {
  const { theme } = useTheme()
  const addClass = theme === 'rose' ? 'bg-rose-600' : 'bg-purple-600'

  return (
    <div className='group relative overflow-hidden rounded-xl shadow hover:shadow-lg transition'>
      <div className='relative h-56 bg-gray-100'>
        <img
          src={item.images?.[0] || item.image}
          alt={item.title}
          className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
          loading='lazy'
          onError={(e) => { e.target.onerror=null; e.target.src='https://placehold.co/800x600?text=No+Image' }}
        />

        <div className='absolute top-3 left-3 bg-white/90 text-sm font-semibold text-gray-800 px-3 py-1 rounded-md shadow'>
          ${item.price}
        </div>

        <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
          <Link to={`/product/${item.id}`} className='bg-white/90 px-4 py-2 rounded-lg font-medium text-gray-900 mr-2'>Quick View</Link>
          <button onClick={() => alert(`Added ${item.title} to cart`)} className={`${addClass} text-white px-4 py-2 rounded-lg`}>Add</button>
        </div>
      </div>

      <div className='px-4 py-3 bg-white'>
        <div className='flex items-center justify-between'>
          <h3 className='text-sm font-semibold text-gray-900 truncate'>{item.title}</h3>
          <Link to={`/category/${item.category}`} className='text-xs text-gray-500 capitalize hover:text-gray-800'>{item.category}</Link>
        </div>

        <div className='mt-2 flex items-center justify-between'>
          <div className='flex flex-wrap gap-2'>
            {item.tags?.slice(0,2).map(tag => (
              <span key={tag} className='bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full'>{tag}</span>
            ))}
          </div>
          <div className='hidden sm:block'>
            <Button onClick={() => alert(`Buying ${item.title}`)} title={'Buy'} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeaturedCard
