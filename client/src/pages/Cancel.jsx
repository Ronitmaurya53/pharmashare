import React from 'react'
import { Link } from 'react-router-dom'
import { FiXCircle, FiArrowLeft } from "react-icons/fi";

const Cancel = () => {
  return (
    // 1. Full-screen centering so it sits perfectly in the middle of the page
    <div className='min-h-[75vh] flex items-center justify-center p-4 bg-slate-50'>
        
        {/* 2. Premium White Card with Soft Shadow */}
        <div className='bg-white w-full max-w-md p-8 rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.05)] border border-slate-100 flex flex-col items-center text-center animate-fade-in-up'>
            
            {/* 3. Soft Rose-Colored Icon Container */}
            <div className='w-24 h-24 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-6 relative'>
                {/* Subtle ping animation for attention without being aggressive */}
                <div className="absolute inset-0 rounded-full border-4 border-rose-100 animate-ping opacity-50"></div>
                <FiXCircle size={48} className="relative z-10" />
            </div>

            {/* 4. Reassuring Typography */}
            <h1 className='text-2xl font-extrabold text-slate-800 mb-3 tracking-tight'>
                Order Cancelled
            </h1>
            <p className='text-sm text-slate-500 mb-8 leading-relaxed px-4'>
                Your payment or order process was interrupted. Don't worry, if any amount was deducted, it will be automatically refunded to your original payment method within 3-5 business days.
            </p>

            {/* 5. Smooth Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full">
                <Link 
                    to="/cart" 
                    className="flex-1 inline-flex items-center justify-center px-6 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors duration-200 active:scale-95"
                >
                    Try Again
                </Link>
                
                <Link 
                    to="/" 
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
                >
                    <FiArrowLeft size={18} />
                    Go to Home
                </Link>
            </div>
            
        </div>
    </div>
  )
}

export default Cancel