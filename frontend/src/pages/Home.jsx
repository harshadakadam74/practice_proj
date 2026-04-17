import React from 'react'
import Hero from '../components/Hero'
import FeaturedProducts from '../components/FeaturedProducts'
import { useTheme } from '../context/ThemeContext'

const Home = () => {
  const { theme } = useTheme()
  const borderClass = theme === 'rose' ? 'border-rose-600' : 'border-purple-600'
  const titleClass = theme === 'rose' ? 'text-rose-700' : 'text-purple-700'

  return (
    <div>
      <Hero />

      <main>
        <FeaturedProducts count={8} />

        <section className='max-w-6xl mx-auto px-4 py-12'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div className={`bg-white rounded-lg p-6 shadow text-center border-t-4 ${borderClass}`}>
              <h3 className={`text-xl font-semibold mb-2 ${titleClass}`}>Free Shipping</h3>
              <p className='text-gray-600'>On orders over $50</p>
            </div>

            <div className={`bg-white rounded-lg p-6 shadow text-center border-t-4 ${borderClass}`}>
              <h3 className={`text-xl font-semibold mb-2 ${titleClass}`}>30-day Returns</h3>
              <p className='text-gray-600'>Hassle-free returns within 30 days</p>
            </div>

            <div className={`bg-white rounded-lg p-6 shadow text-center border-t-4 ${borderClass}`}>
              <h3 className={`text-xl font-semibold mb-2 ${titleClass}`}>24/7 Support</h3>
              <p className='text-gray-600'>We're here to help, anytime</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home