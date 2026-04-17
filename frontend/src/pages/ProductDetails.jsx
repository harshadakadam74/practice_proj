import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Button from '../components/Button'
import { getProductById } from '../services/api'

const PLACEHOLDER = 'https://placehold.co/800x600?text=No+Image'

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [mainImage, setMainImage] = useState(null)

  useEffect(() => {
    // initial loading state is already true
    getProductById(id)
      .then(p => {
        setProduct(p)
        setMainImage(p?.images?.[0] || p?.image || PLACEHOLDER)
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className='p-8'>Loading...</p>
  if (error || !product) {
    return (
      <div className='p-8'>
        <h2 className='text-2xl font-semibold mb-4'>Product not found</h2>
        <p className='mb-4 text-gray-600'>We couldn't find the product you're looking for — it may have been removed.</p>
        <Link to='/' className='text-primary-700 underline'>Back to home</Link>
      </div>
    )
  }

  return (
    <div className='max-w-4xl mx-auto p-6'>
      <div className='flex flex-col md:flex-row gap-6'>
        <div className='md:w-1/2 bg-white rounded-lg shadow p-4'>
          <img
            src={mainImage}
            alt={product.title}
            className='w-full max-h-96 object-contain mb-4'
            onError={(e) => { e.target.onerror = null; e.target.src = PLACEHOLDER }}
          />

          <div className='flex gap-2'>
            {(product.images || [product.image]).map((img, idx) => (
              <button
                key={img}
                onClick={() => setMainImage(img || PLACEHOLDER)}
                className={`rounded overflow-hidden border ${mainImage === img ? 'border-primary-700' : 'border-gray-200'}` }
              >
                <img
                  src={img || PLACEHOLDER}
                  alt={`${product.title} ${idx + 1}`}
                  className='h-16 w-24 object-cover'
                  onError={(e) => { e.target.onerror = null; e.target.src = PLACEHOLDER }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className='md:w-1/2'>
          <h1 className='text-2xl font-bold mb-2'>{product.title}</h1>
          <p className='text-gray-600 mb-4'>{product.description || 'No description available.'}</p>

          <div className='mb-4'>
            <span className='text-xl font-semibold mr-4'>$ {product.price ?? 'N/A'}</span>
            <Link to={`/category/${product.category}`} className='text-sm text-gray-500 px-2 py-1 bg-gray-100 rounded hover:text-gray-700'>{product.category}</Link>
          </div>

          <div className='flex flex-wrap gap-2 mb-6'>
            {product.tags?.length ? (
              product.tags.map(tag => (
                <Link key={tag} to={`/tag/${tag}`} className='bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-gray-300'>{tag}</Link>
              ))
            ) : (
              <span className='text-sm text-gray-500'>No tags</span>
            )}
          </div>

          <div className='flex items-center gap-4'>
            <Button onClick={() => alert(`Buying ${product.title}`)} title={'Buy Now'} />
            <Link to='/' className='text-primary-700 underline'>Back</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
