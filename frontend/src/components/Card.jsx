import React from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'

const Card = ({ item }) => {

    return (
        <div className='group border border-gray-300 hover:shadow-lg shadow-gray-500 my-5 mx-5 rounded-lg hover:scale-105 duration-300 cursor-pointer overflow-hidden bg-white'>
            <Link to={`/product/${item.id}`} className='block'>
              <div className='relative'>
                <div className='w-full h-60 bg-gray-100 overflow-hidden'>
                  <img
                    className='w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110'
                    src={item.images?.[0] || item.image}
                    alt={item.title}
                    loading='lazy'
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600?text=No+Image' }}
                  />
                </div>

                {/* Price badge */}
                <div className='absolute top-3 right-3 bg-white/90 text-sm font-semibold text-gray-800 px-3 py-1 rounded-lg shadow'>${item.price}</div>

                {/* Title overlay */}
                <div className='absolute left-0 bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent text-white px-3 py-2'>
                  <div className='text-sm font-medium truncate'>{item.title}</div>
                </div>
              </div>

              <div className='px-4 pb-3 pt-3 flex flex-wrap gap-2'>
                {item.tags?.map((tag) => (
                  <Link key={tag} to={`/tag/${tag}`} className='bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-gray-300'>{tag}</Link>
                ))}
              </div>
            </Link>

            <div className='flex justify-center pb-4'>
                <div className='opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    <Button onClick={() => alert(`Buying ${item.title}`)} title={"Buy Now"}/>
                </div>
            </div>
        </div>
    )
}

export default Card