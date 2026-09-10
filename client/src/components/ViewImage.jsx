import React from 'react'
import { IoClose } from 'react-icons/io5'

const ViewImage = ({ url, close }) => {
  return (
    // 1. Premium Backdrop Blur with higher z-index to overlay other modals properly
    <div className='fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-md flex justify-center items-center p-4 sm:p-6 animate-fade-in'>
        
        {/* 2. Modal Card Container (max-w-2xl for better image viewing) */}
        <div className='bg-white w-full max-w-2xl rounded-3xl shadow-[0_25px_60px_rgb(0,0,0,0.2)] overflow-hidden relative flex flex-col p-6 animate-fade-in-up'>
            
            {/* 3. Floating Close Button */}
            <button 
                onClick={close} 
                className='absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors duration-200 bg-white/80 backdrop-blur-sm shadow-sm'
                aria-label="Close Preview"
            >
                <IoClose size={22}/>
            </button>

            {/* 4. Image Display Area with Clean Light Background */}
            <div className='w-full h-[65vh] sm:h-[70vh] bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center p-2 border border-slate-100'>
                <img 
                    src={url}
                    alt='Full Screen Preview'
                    // mix-blend-multiply ensures white/transparent image backgrounds merge nicely
                    className='w-full h-full object-contain mix-blend-multiply'
                />
            </div>

        </div>
    </div>
  )
}

export default ViewImage