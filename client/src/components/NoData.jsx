import React from 'react'
import noDataImage from '../assets/nothing here yet.webp'

// Props add kiye hain taaki aap isko har jagah alag text ke sath use kar sakein
const NoData = ({ 
    title = "Nothing here yet!", 
    description = "We couldn't find what you're looking for at the moment." 
}) => {
  return (
    // 1. Premium Centered Layout with Fade Animation
    <div className='flex flex-col items-center justify-center w-full min-h-[45vh] p-6 text-center animate-fade-in-up'>
      
      {/* 2. Image Container with Soft Blending */}
      <div className='w-40 h-40 sm:w-48 sm:h-48 mb-5 opacity-85 transition-transform hover:scale-105 duration-500 flex items-center justify-center'>
        <img
          src={noDataImage}
          alt='No data found'
          // object-contain aur mix-blend-multiply image ko background se perfectly merge kar denge
          className='w-full h-full object-contain mix-blend-multiply' 
        />
      </div>

      {/* 3. Sleek Typography */}
      <h3 className='text-lg sm:text-xl font-bold text-slate-800 mb-2 tracking-tight'>
          {title}
      </h3>
      <p className='text-sm text-slate-500 max-w-sm mx-auto leading-relaxed'>
          {description}
      </p>

    </div>
  )
}

export default NoData