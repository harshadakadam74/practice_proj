import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Card from '../components/Card'
import { getProducts } from '../services/api'

const Category = () => {
  const { slug } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // initial loading state already true
    // fetch all products with optional server-side category filter
    getProducts({ category: slug })
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [slug])

  return (
    <div className='max-w-6xl mx-auto p-6'>
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-2xl font-bold'>Category: <span className='capitalize'>{slug}</span></h1>
        <Link to='/products' className='text-primary-600 hover:underline'>See all products</Link>
      </div>

      {loading ? (
        <p className='text-gray-600'>Loading...</p>
      ) : items.length === 0 ? (
        <p className='text-gray-600'>No products found in this category.</p>
      ) : (
        <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {items.map(item => <Card key={item.id} item={item} />)}
        </div>
      )}
    </div>
  )
}

export default Category