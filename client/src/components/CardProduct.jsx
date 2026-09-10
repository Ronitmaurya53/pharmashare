import React from 'react'
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import { Link } from 'react-router-dom'
import { valideURLConvert } from '../utils/valideURLConvert'
import { pricewithDiscount } from '../utils/PriceWithDiscount'
import AddToCartButton from './AddToCartButton'

const CardProduct = ({ data }) => {
  const url = `/product/${valideURLConvert(data.name)}-${data._id}`
  
  return (
    // 1. Premium Card Container: Hover animations, soft shadow, and Flex-col for perfect alignment
    <Link 
        to={url} 
        className='group flex flex-col bg-white border border-slate-100 p-3 lg:p-4 min-w-[150px] lg:min-w-[220px] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-pointer'
    >
      
      {/* 2. Image Section */}
      <div className='relative w-full h-32 lg:h-40 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center p-2 mb-3'>
          <img 
              src={data.image[0]}
              alt={data.name}
              // object-contain aur mix-blend-multiply image ke white background ko hide karke premium look dete hain
              className='w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500'
          />
      </div>

      {/* 3. Badges Section */}
      <div className='flex flex-wrap items-center gap-1.5 mb-2'>
          <span className='px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100'>
              10 min
          </span>
          {Boolean(data.discount) && (
              <span className='px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100'>
                  {data.discount}% OFF
              </span>
          )}
      </div>

      {/* 4. Product Details (flex-grow ensures the footer is pushed to the bottom) */}
      <div className='flex flex-col flex-grow'>
          <h3 className='font-semibold text-slate-800 text-sm lg:text-base line-clamp-2 leading-snug'>
              {data.name}
          </h3>
          <p className='text-slate-500 text-xs lg:text-sm mt-1'>
              {data.unit}
          </p>
      </div>

      {/* 5. Footer: Price & Add to Cart */}
      <div className='flex items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-50'>
          
          <div className='flex flex-col'>
              <span className='font-bold text-slate-900 text-sm lg:text-base'>
                  {DisplayPriceInRupees(pricewithDiscount(data.price, data.discount))} 
              </span>
              {/* Show Original Price with Strikethrough if Discount exists */}
              {Boolean(data.discount) && (
                  <span className='text-[10px] sm:text-xs text-slate-400 line-through'>
                      {DisplayPriceInRupees(data.price)}
                  </span>
              )}
          </div>
          
          <div className='w-full max-w-[85px] sm:max-w-[100px]'>
              {data.stock === 0 ? (
                  // Premium Out of Stock Badge
                  <span className='block text-rose-500 text-[10px] sm:text-xs font-semibold text-center bg-rose-50 py-1.5 sm:py-2 rounded-full w-full'>
                      Out of stock
                  </span>
              ) : (
                  <AddToCartButton data={data} />
              )}
          </div>

      </div>
    </Link>
  )
}

export default CardProduct