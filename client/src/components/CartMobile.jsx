import React from 'react'
import { useGlobalContext } from '../provider/GlobalProvider'
import { FaCartShopping } from 'react-icons/fa6'
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import { Link } from 'react-router-dom'
import { FaCaretRight } from "react-icons/fa";
import { useSelector } from 'react-redux'

const CartMobileLink = () => {
    const { totalPrice, totalQty } = useGlobalContext()
    const cartItem = useSelector(state => state.cartItem.cart)

    // Clean Conditional Rendering: Agar cart khali hai toh kuch nahi dikhana
    if (!cartItem || cartItem.length === 0) return null;

    return (
        // 1. Fixed Floating Island: Screen ke bilkul center-bottom mein fix rahega
        <div className='fixed bottom-4 left-3 right-3 sm:left-6 sm:right-6 z-50 lg:hidden'>
            
            {/* 2. Entire Bar is a Link (Better Mobile UX) */}
            <Link 
                to={"/cart"} 
                className='flex items-center justify-between bg-emerald-600 text-white p-3 rounded-2xl shadow-[0_12px_30px_-10px_rgba(5,150,105,0.7)] active:scale-[0.98] transition-all duration-200 backdrop-blur-md border border-emerald-500'
            >
                {/* Left: Icon & Price Info */}
                <div className='flex items-center gap-3 lg:gap-4'>
                    
                    {/* Glassmorphism Icon Background */}
                    <div className='bg-white/20 p-2.5 rounded-xl flex items-center justify-center'>
                        <FaCartShopping size={18} />
                    </div>
                    
                    <div className='flex flex-col'>
                        <span className='font-bold text-sm sm:text-base leading-tight'>
                            {DisplayPriceInRupees(totalPrice)}
                        </span>
                        <span className='text-[11px] sm:text-xs font-medium text-emerald-100 mt-0.5'>
                            {totalQty} {totalQty > 1 ? 'items' : 'item'} added
                        </span>
                    </div>

                </div>

                {/* Right: Action Button Styling */}
                <div className='flex items-center gap-1 bg-white/10 hover:bg-white/20 transition-colors px-3 py-1.5 rounded-lg'>
                    <span className='text-xs sm:text-sm font-semibold tracking-wide'>
                        View Cart
                    </span>
                    <FaCaretRight size={16} />
                </div>
                
            </Link>
        </div>
    )
}

export default CartMobileLink