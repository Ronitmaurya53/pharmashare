import React from 'react'
import { IoClose } from "react-icons/io5";

const AddFieldComponent = ({ close, value, onChange, submit }) => {
  return (
    // 1. Smooth Backdrop Blur
    <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4'>
        
        {/* 2. Premium Card with Soft Shadow */}
        <div className='bg-white rounded-2xl shadow-xl w-full max-w-md animate-fade-in-up'>
            
            {/* Header Section with subtle border */}
            <div className='flex items-center justify-between px-6 py-4 border-b border-slate-100'>
                <h1 className='text-lg font-bold text-slate-800'>Add New Field</h1>
                <button 
                    onClick={close}
                    className='p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200'
                >
                    <IoClose size={22}/>
                </button>
            </div>
            
            {/* Input & Action Section */}
            <div className='p-6'>
                <label className='block text-sm font-medium text-slate-600 mb-2'>
                    Field Name
                </label>
                <input
                     className='w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400'
                     placeholder='e.g., Dosage, Quantity, Expiry'
                     value={value}
                     onChange={onChange}
                     autoFocus // Modal khulte hi direct type kar sakte hain
                />
                
                <button
                    onClick={submit}
                    className='mt-6 w-full bg-slate-900 text-white font-medium py-3 rounded-xl hover:bg-slate-800 active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md'
                >
                    Add Field
                </button>
            </div>
            
        </div>
    </section>
  )
}

export default AddFieldComponent