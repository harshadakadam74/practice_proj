import React, { useState } from 'react'

const LoginModal = ({ open, onClose, onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (!open) return null

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please provide email and password')
      return
    }
    // Dummy login: accept any credentials
    onLogin({ name: email.split('@')[0] || email, email })
    setEmail('')
    setPassword('')
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      <div className='absolute inset-0 bg-black/40' onClick={onClose} />
      <div className='relative bg-white rounded-lg shadow-lg w-full max-w-md mx-4 p-6'>
        <h2 className='text-xl font-semibold mb-3'>Sign in</h2>
        <form onSubmit={submit}>
          <label className='block text-sm text-gray-700'>Email</label>
          <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} className='w-full border px-3 py-2 rounded mb-3' />

          <label className='block text-sm text-gray-700'>Password</label>
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className='w-full border px-3 py-2 rounded mb-3' />

          {error && <div className='text-red-600 text-sm mb-2'>{error}</div>}

          <div className='flex items-center gap-3'>
            <button type='submit' className='bg-primary-600 text-white px-4 py-2 rounded'>Sign in</button>
            <button type='button' onClick={onClose} className='px-3 py-2 rounded border'>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginModal
