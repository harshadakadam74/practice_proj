import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const year = new Date().getFullYear()
  const { theme } = useTheme()
  const iconColor = theme === 'rose' ? 'text-rose-600 dark:text-rose-300' : 'text-purple-600 dark:text-purple-300'

  const subscribe = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/\S+@\S+\.\S+/.test(trimmed)) return alert('Please enter a valid email')
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className='bg-gray-900 text-gray-100'>
      <div className='max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8'>
        <div>
          <Link to='/' className='flex items-center gap-3 mb-3'>
            <div className='w-10 h-10 bg-linear-to-tr from-primary-600 to-primary-500 rounded-md flex items-center justify-center text-white font-bold'>MS</div>
            <span className='text-lg font-semibold'>MyStore</span>
          </Link>
          <p className='text-sm text-gray-300'>Quality products, fast shipping, and great customer support. Shop with confidence.</p>

          <div className='flex items-center gap-3 mt-4'>
            <a href='#' aria-label='Twitter' className='text-gray-300 hover:text-white'>
              <svg className={`w-5 h-5 ${iconColor}`} fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M20 7.5c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.4-1.8-.7.4-1.5.7-2.3.9C16.8 6 15.6 5.5 14.3 5.5c-2 0-3.6 1.6-3.6 3.6 0 .3 0 .6.1.9C7.6 9.7 5.2 8.3 3.7 6c-.3.5-.5 1-.5 1.7 0 1.2.6 2.3 1.6 2.9-.5 0-1-.1-1.4-.4v.1c0 1.6 1.1 3 2.6 3.3-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.7 3.7 2.7-1.4 1.1-3.2 1.7-5.1 1.7H4c2 1.3 4.3 2 6.8 2 8.2 0 12.7-6.8 12.7-12.7v-.6c.8-.6 1.4-1.3 1.9-2.1-.8.4-1.6.6-2.4.7z' />
              </svg>
            </a>
            <a href='#' aria-label='Facebook' className='text-gray-300 hover:text-white'>
              <svg className={`w-5 h-5 ${iconColor}`} fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 4.9 3.5 9 8 9v-6.4H7.6V12H10V9.7c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .1 2 .1v2.2H15c-1.1 0-1.3.5-1.3 1.2V12h2.3l-.4 2.6H13.7V21c4.5 0 8.3-3.6 8.3-9z' />
              </svg>
            </a>
            <a href='#' aria-label='Instagram' className='text-gray-300 hover:text-white'>
              <svg className={`w-5 h-5 ${iconColor}`} fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.5.6.2 1 .5 1.5 1 .5.5.8.9 1 1.5.2.4.4 1 .5 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.5 2.2-.2.6-.5 1-1 1.5-.5.5-.9.8-1.5 1-.4.2-1 .4-2.2.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.5-.6-.2-1-.5-1.5-1-.5-.5-.8-.9-1-1.5-.2-.4-.4-1-.5-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.5-2.2.2-.6.5-1 1-1.5.5-.5.9-.8 1.5-1 .4-.2 1-.4 2.2-.5C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 .1 5.8.2 5 .5 4.3.9 3.6 1.3 3 1.9 2.4 2.5 1.8 3.1 1.2 3.6.9 4.3.5 5 .2 5.8.1 7 0 8.3 0 8.7 0 12s0 3.7.1 5c.1 1.2.3 2 .6 2.7.4.7 1 1.3 1.6 1.9.6.6 1.2 1.2 1.9 1.6.7.3 1.5.5 2.7.6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.2-.1 2-.3 2.7-.6.7-.4 1.3-1 1.9-1.6.6-.6 1.2-1.2 1.6-1.9.3-.7.5-1.5.6-2.7.1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.2-.3-2-.6-2.7-.4-.7-1-1.3-1.6-1.9C19 1.9 18.4 1.3 17.7.9 17 .5 16.2.2 15 .1 13.7 0 13.3 0 12 0z' />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className='text-sm font-semibold mb-3'>Quick Links</h4>
          <ul className='text-sm text-gray-300 space-y-2'>
            <li><Link to='/products' className='hover:text-white'>Products</Link></li>
            <li><Link to='/about' className='hover:text-white'>About</Link></li>
            <li><Link to='/contact' className='hover:text-white'>Contact</Link></li>
            <li><a href='#' className='hover:text-white'>Gift Cards</a></li>
          </ul>
        </div>

        <div>
          <h4 className='text-sm font-semibold mb-3'>Support</h4>
          <ul className='text-sm text-gray-300 space-y-2'>
            <li><a href='#' className='hover:text-white'>Help Center</a></li>
            <li><a href='#' className='hover:text-white'>Shipping & Returns</a></li>
            <li><a href='#' className='hover:text-white'>Order Tracking</a></li>
            <li><a href='#' className='hover:text-white'>Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className='text-sm font-semibold mb-3'>Newsletter</h4>
          <p className='text-sm text-gray-300 mb-3'>Get the latest deals and updates.</p>
          {!subscribed ? (
            <form onSubmit={subscribe} className='flex gap-2'>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email address' className='flex-1 px-3 py-2 rounded border text-gray-900' aria-label='Email address' />
              <button type='submit' className='px-4 py-2 bg-primary-600 text-white rounded'>Subscribe</button>
            </form>
          ) : (
            <div className='text-sm text-green-400'>Thanks for subscribing!</div>
          )}
        </div>
      </div>

      <div className='border-t border-gray-800'>
        <div className='max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400'>
          <div>© {year} MyStore. All rights reserved.</div>
          <div className='flex items-center gap-4 mt-2 md:mt-0'>
            <a href='#' className='hover:text-white'>Privacy</a>
            <a href='#' className='hover:text-white'>Terms</a>
            <a href='#' className='hover:text-white'>Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
