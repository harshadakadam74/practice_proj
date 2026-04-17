import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const Hero = () => {
  const { theme } = useTheme()
  const grad = theme === 'rose' ? 'from-rose-600 to-rose-500' : 'from-purple-600 to-purple-500'
  const textLight = theme === 'rose' ? 'text-rose-100' : 'text-purple-100'
  const btnText = theme === 'rose' ? 'text-rose-700' : 'text-purple-700'

  return (
    <section className={`bg-linear-to-br ${grad} text-white py-16`}>
      <div className='max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8'>
        <div className='md:w-1/2'>
          <h1 className='text-4xl md:text-5xl font-extrabold leading-tight mb-4'>Discover products you love</h1>
          <p className={`text-lg mb-6 ${textLight}`}>Curated selection of quality items — fast shipping, trusted sellers, and the best prices.</p>
          <div className='flex items-center gap-3'>
            <Link to='/products' className={`bg-white ${btnText} px-5 py-3 rounded-lg font-semibold shadow hover:opacity-95`}>Shop Now</Link>
            <Link to='/products' className='text-white/90 px-4 py-3 rounded-lg border border-white/30 hover:bg-white/10'>Browse Products</Link>
          </div>
        </div>

        <div className='md:w-1/2 flex justify-center'>
          <div className='w-full max-w-md bg-white/10 rounded-lg p-4'>
            <img src='https://placehold.co/600x400?text=Shop+Hero' alt='Shop hero' className='w-full object-cover rounded-md shadow-md' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero