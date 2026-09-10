import React from 'react'

// className prop add kiya hai taaki aap zaroorat ke hisaab se size change kar sakein
// Default size "w-5 h-5" rakha hai (Buttons ke liye perfect hai)
const Loading = ({ className = "w-5 h-5" }) => {
  return (
    <div className='flex justify-center items-center'>
      <div className='relative flex justify-center items-center'>
        
        {/* Background Track (Halka Green) */}
        <div 
          className={`absolute border-[2.5px] border-emerald-100/50 rounded-full ${className}`}
        ></div>
        
        {/* Spinning Progress (Dark Emerald Green) */}
        <div 
          className={`border-[2.5px] border-transparent border-t-emerald-600 rounded-full animate-spin ${className}`}
          role="status"
          aria-label="Loading"
        >
          <span className="sr-only">Loading...</span>
        </div>

      </div>
    </div>
  )
}

export default Loading