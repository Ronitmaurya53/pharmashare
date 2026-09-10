import React from 'react'

const CardLoading = () => {
  return (
    // 1. Premium Outer Card: Soft borders, shadow aur 2xl rounded corners
    <div className='bg-white border border-slate-100 p-3 lg:p-4 grid gap-3 lg:gap-4 min-w-[150px] lg:min-w-[220px] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] animate-pulse'>
      
      {/* 2. Image Placeholder: Bada aur thik proportion mein */}
      <div className='w-full h-32 lg:h-40 bg-slate-100 rounded-xl'></div>
      
      {/* 3. Text Placeholders: Title aur subtitle ki lines */}
      <div className='flex flex-col gap-2 mt-1'>
          <div className='h-4 lg:h-5 bg-slate-100 rounded-md w-3/4'></div>
          <div className='h-3 lg:h-4 bg-slate-100 rounded-md w-1/2'></div>
      </div>
      
      {/* 4. Category/Weight Placeholder */}
      <div className='h-3 lg:h-4 bg-slate-100 rounded-md w-1/3'></div>

      {/* 5. Footer: Price & Button Placeholder */}
      <div className='flex items-center justify-between gap-3 mt-2'>
        {/* Price Skeleton */}
        <div className='h-5 lg:h-6 bg-slate-100 rounded-md w-14 lg:w-16'></div>
        
        {/* Button Skeleton: Naye 'AddToCartButton' se match karne ke liye Pill shape (rounded-full) */}
        <div className='h-8 lg:h-9 bg-slate-100 rounded-full w-20 lg:w-24'></div>
      </div>

    </div>
  )
}

export default CardLoading