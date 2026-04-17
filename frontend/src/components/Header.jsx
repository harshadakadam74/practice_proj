import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import LoginModal from './LoginModal'
import { useTheme } from '../context/ThemeContext'

const Header = () => {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [profileOpen, setProfileOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [user, setUser] = useState(null)
  const [showLogin, setShowLogin] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const { theme, setTheme } = useTheme()
  const iconColor = theme === 'rose' ? 'text-rose-600 dark:text-rose-300' : 'text-purple-600 dark:text-purple-300'
  const navigate = useNavigate()
  const profileRef = useRef(null)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') {
      document.documentElement.classList.add('dark')
      setIsDark(true)
    }
  }, [])

  useEffect(() => {
    // demo cart count (replace with real state/store later)
    setCartCount(2)
  }, [])

  useEffect(() => {
    const onDocClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    const q = search.trim()
    navigate(`/products${q ? `?q=${encodeURIComponent(q)}` : ''}`)
    setOpen(false)
  }

  const handleLogin = (u) => {
    setUser(u)
    setShowLogin(false)
  }

  const handleLogout = () => {
    setUser(null)
    setProfileOpen(false)
  }

  const toggleDark = () => {
    const next = !isDark
    setIsDark(next)
    if (next) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  return (
    <header className='bg-white dark:bg-gray-900 shadow sticky top-0 z-20'>
      <div className='max-w-6xl mx-auto px-4 py-3 flex items-center gap-4'>
        {/* Left: brand */}
        <div className='flex items-center gap-3'>
          <Link to='/' className='flex items-center gap-2'>
            <div className={`w-10 h-10 bg-linear-to-tr ${theme === 'rose' ? 'from-rose-600 to-rose-500' : 'from-purple-600 to-purple-500'} rounded-md flex items-center justify-center text-white font-bold`}>MS</div>
            <span className='text-lg font-semibold text-gray-900 dark:text-gray-100'>MyStore</span>
          </Link>
        </div>

        {/* Center: search */}
        <form onSubmit={onSubmit} className='flex-1 hidden sm:flex items-center mx-4'>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Search products, categories, tags...'
            aria-label='Search products'
            className='flex-1 px-4 py-2 border rounded-l-md focus:outline-none bg-white dark:bg-gray-800'
          />
          <button type='submit' className='px-4 py-2 bg-primary-600 text-white rounded-r-md hover:bg-primary-700'>Search</button>
        </form>

        {/* Right actions */}
        <div className='flex items-center gap-3 ml-auto'>
          <Link to='/' className='hidden sm:inline text-gray-700 dark:text-gray-300 hover:text-primary-700 transition px-3 py-2 rounded'>Home</Link>
          <Link to='/products' className='hidden sm:inline text-gray-700 dark:text-gray-300 hover:text-primary-700 transition px-3 py-2 rounded'>Products</Link>

          {/* Cart */}
          <button className='relative p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800' aria-label='Cart'>
            <svg className={`w-6 h-6 ${iconColor}`} fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 7h14l-2-7M9 21a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z'></path>
            </svg>
            {cartCount > 0 && (
              <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full'>{cartCount}</span>
            )}
          </button>

          {/* Profile */}
          <button onClick={toggleDark} className='p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800' aria-label='Toggle dark mode'>
            {isDark ? (
              <svg className='w-5 h-5 text-yellow-400' fill='currentColor' viewBox='0 0 20 20' aria-hidden='true'>
                <path d='M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.22 5.47a1 1 0 011.42 0l.7.7a1 1 0 11-1.42 1.42l-.7-.7a1 1 0 010-1.42zM3 11a1 1 0 100-2H2a1 1 0 100 2h1zM5.64 15.36a1 1 0 010-1.42l.7-.7a1 1 0 011.42 1.42l-.7.7a1 1 0 01-1.42 0zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM14.36 15.36a1 1 0 011.42 0l.7.7a1 1 0 11-1.42 1.42l-.7-.7a1 1 0 010-1.42zM18 11a1 1 0 100-2h-1a1 1 0 100 2h1zM14.36 6.64a1 1 0 010 1.42l-.7.7a1 1 0 11-1.42-1.42l.7-.7a1 1 0 011.42 0z' />
              </svg>
            ) : (
              <svg className={`w-5 h-5 ${iconColor}`} fill='currentColor' viewBox='0 0 20 20' aria-hidden='true'>
                <path d='M17.293 13.293A8 8 0 116.707 2.707a8 8 0 0010.586 10.586z' />
              </svg>
            )}
          </button>

          {/* Theme selector: Rose or Purple with swatches */}
          <div className='flex items-center gap-3'>
            <button onClick={() => setTheme('rose')} className={`flex items-center gap-2 px-2 py-1 rounded ${theme === 'rose' ? 'ring-2 ring-rose-400' : ''} hover:bg-gray-100 dark:hover:bg-gray-800`} aria-label='Select Rose' title='Rose theme'>
              <span className='w-4 h-4 rounded-full bg-rose-600 ring-1 ring-white dark:ring-gray-900' aria-hidden='true'></span>
              <span className='sr-only'>Rose</span>
            </button>

            <button onClick={() => setTheme('purple')} className={`flex items-center gap-2 px-2 py-1 rounded ${theme === 'purple' ? 'ring-2 ring-purple-400' : ''} hover:bg-gray-100 dark:hover:bg-gray-800`} aria-label='Select Purple' title='Purple theme'>
              <span className='w-4 h-4 rounded-full bg-purple-600 ring-1 ring-white dark:ring-gray-900' aria-hidden='true'></span>
              <span className='sr-only'>Purple</span>
            </button>
          </div>

          <div className='relative' ref={profileRef}>
            <button onClick={() => setProfileOpen(!profileOpen)} className='flex items-center gap-2 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800'>
              <div className='w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200'>{user ? user.name.charAt(0).toUpperCase() : 'H'}</div>
              <svg className={`w-4 h-4 ${iconColor}`} fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7'></path>
              </svg>
            </button>

            {profileOpen && (
              <div className='absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-md py-2'>
                {user ? (
                  <>
                    <Link to='/profile' className='block px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'>Profile</Link>
                    <Link to='/orders' className='block px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'>Orders</Link>
                    <div className='border-t my-1'></div>
                    <button onClick={handleLogout} className='w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'>Sign out</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => { setShowLogin(true); setProfileOpen(false) }} className='w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'>Sign in</button>
                    <Link to='/register' className='block px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'>Register</Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className='sm:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring'
            aria-expanded={open}
            aria-label='Toggle menu'
          >
            <svg className={`w-6 h-6 ${iconColor}`} fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16'></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className='sm:hidden bg-white border-t'>
          <div className='px-4 py-3'>
            <form onSubmit={onSubmit} className='flex items-center gap-2 mb-3'>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search products...' className='flex-1 px-3 py-2 border rounded bg-white dark:bg-gray-800' aria-label='Search products' />
              <button type='submit' className='px-3 py-2 bg-primary-600 text-white rounded'>Search</button>
            </form>

            <div className='flex flex-col gap-1'>
              <Link to='/' className='block px-3 py-2 rounded hover:bg-gray-100' onClick={() => setOpen(false)}>Home</Link>
              <Link to='/products' className='block px-3 py-2 rounded hover:bg-gray-100' onClick={() => setOpen(false)}>Products</Link>
              <Link to='/about' className='block px-3 py-2 rounded hover:bg-gray-100' onClick={() => setOpen(false)}>About</Link>
              <Link to='/contact' className='block px-3 py-2 rounded hover:bg-gray-100' onClick={() => setOpen(false)}>Contact</Link>
            </div>

            <div className='mt-3 border-t pt-3 flex items-center gap-3'>
              <button className='flex items-center gap-2 p-2 rounded hover:bg-gray-100' onClick={() => { }}>Cart ({cartCount})</button>
              <Link to='/profile' className='flex items-center gap-2 p-2 rounded hover:bg-gray-100'>Profile</Link>
            </div>
          </div>
        </div>
      )}

      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
    </header>
  )
}

export default Header
