import React from 'react'
import { useTheme } from '../context/ThemeContext'

const Button = ({title, onClick}) => {
  const { theme } = useTheme()
  const cls = theme === 'rose' ? 'bg-rose-700 hover:bg-rose-900' : 'bg-purple-700 hover:bg-purple-900'

  return (
    <div className='flex justify-center items-center'>
    <div onClick={onClick} className={`${cls} duration-800 rounded-2xl flex justify-center items-center text-white px-5 py-2 w-50 h-15 mb-6`}>{title}</div>
    </div>
  )
}

export default Button
