import React from 'react'
import { IoClose } from "react-icons/io5";
import { FiAlertTriangle } from "react-icons/fi"; // Ek warning icon add kiya hai

const ConfirmBox = ({ cancel, confirm, close }) => {
  return (
    // 1. Smooth Backdrop Blur
    <div className='fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-sm p-4 flex justify-center items-center'>
      
      {/* 2. Premium Alert Card */}
      <div className='bg-white w-full max-w-sm p-6 sm:p-8 rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] relative animate-fade-in-up text-center'>
            
            {/* Close Button (Top Right) */}
            <button 
                onClick={close}
                className='absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors'
            >
                <IoClose size={22} />
            </button>

            {/* 3. Warning Icon (Centered) */}
            <div className='w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 mt-2'>
                <FiAlertTriangle className='text-red-500 text-3xl' />
            </div>

            {/* Text Content */}
            <h1 className='text-xl font-bold text-slate-800 mb-2'>
                Permanent Delete?
            </h1>
            <p className='text-sm text-slate-500 mb-8 leading-relaxed'>
                Are you sure you want to delete this item? This action cannot be undone and the data will be lost forever.
            </p>

            {/* 4. Action Buttons (Proper UX Colors) */}
            <div className='flex items-center gap-3 w-full'>
                <button 
                    onClick={cancel} 
                    className='flex-1 py-3 px-4 font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors'
                >
                    Cancel
                </button>
                <button 
                    onClick={confirm} 
                    className='flex-1 py-3 px-4 font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95'
                >
                    Yes, Delete
                </button>
            </div>
      </div>
    </div>
  )
}

export default ConfirmBox