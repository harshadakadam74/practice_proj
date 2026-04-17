import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Card from '../components/Card'
import { getProducts } from '../services/api'

const Products = () => {
  const [category, setCategory] = useState('all')
  const [tag, setTag] = useState('all')
  const [searchParams, setSearchParams] = useSearchParams()
  const q = (searchParams.get('q') || '').trim()
  const [searchTerm, setSearchTerm] = useState(q)
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setSearchTerm(q)
  }, [q])

  useEffect(() => {
    // initial loading state is true
    getProducts()
      .then(setAllProducts)
      .catch(() => setAllProducts([]))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(() => ['all', ...Array.from(new Set(allProducts.map(p => p.category)))], [allProducts])
  const tags = useMemo(() => ['all', ...Array.from(new Set(allProducts.flatMap(p => p.tags || [])))], [allProducts])

  const matchesSearch = (p) => {
    if (!q) return true
    const s = q.toLowerCase()
    return p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s) || p.category.toLowerCase().includes(s) || (p.tags || []).some(t => t.toLowerCase().includes(s))
  }

  const filtered = allProducts.filter(p => (category === 'all' || p.category === category) && (tag === 'all' || (p.tags || []).includes(tag)) && matchesSearch(p))

  const onSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = searchTerm.trim()
    if (trimmed) setSearchParams({ q: trimmed })
    else setSearchParams({})
  }

  return (
    <div className='max-w-6xl mx-auto p-6'>
      <h1 className='text-2xl font-bold mb-4'>Products</h1>

      <div className='flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-6'>
        <form onSubmit={onSearchSubmit} className='flex items-center gap-2 mb-4 sm:mb-0'>
          <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder='Search products...' className='px-3 py-2 border rounded' aria-label='Search products' />
          <button type='submit' className='px-3 py-2 bg-primary-600 text-white rounded'>Search</button>
          <button type='button' onClick={() => { setSearchTerm(''); setSearchParams({}); }} className='px-3 py-2 bg-gray-100 rounded'>Clear</button>
        </form>

        <div className='flex items-center gap-2 mb-3 sm:mb-0'>
          <label className='mr-2 text-sm text-gray-600'>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className='border px-3 py-2 rounded'>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className='flex items-center gap-2'>
          <label className='mr-2 text-sm text-gray-600'>Tag</label>
          <select value={tag} onChange={(e) => setTag(e.target.value)} className='border px-3 py-2 rounded'>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className='ml-auto mt-3 sm:mt-0'>
          <button onClick={() => { setCategory('all'); setTag('all'); setSearchTerm(''); setSearchParams({}); }} className='bg-gray-100 px-3 py-2 rounded'>Clear filters</button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className='text-gray-600'>No products found.</p>
      ) : (
        <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {filtered.map(item => <Card key={item.id} item={item} />)}
        </div>
      )}

    </div>
  )
}

export default Products
