import React, { useState } from 'react'
import { IoClose } from "react-icons/io5";
import uploadImage from '../utils/UploadImage';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError';

const EditCategory = ({ close, fetchData, data: CategoryData }) => {
    const [data, setData] = useState({
        _id: CategoryData._id,
        name: CategoryData.name,
        image: CategoryData.image
    })
    const [loading, setLoading] = useState(false)

    const handleOnChange = (e) => {
        const { name, value } = e.target
        setData((preve) => {
            return {
                ...preve,
                [name]: value
            }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.updateCategory,
                data: data
            })
            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                close()
                fetchData()
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    const handleUploadCategoryImage = async (e) => {
        const file = e.target.files[0]
        if (!file) return
        
        setLoading(true)
        const response = await uploadImage(file)
        const { data: ImageResponse } = response
        setLoading(false)

        setData((preve) => {
            return {
                ...preve,
                image: ImageResponse.data.url
            }
        })
    }

    return (
        // 1. Premium Backdrop & Centering
        <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4'>
            
            {/* 2. Compact Floating Card (max-w-md instad of 4xl) */}
            <div className='bg-white w-full max-w-md rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden animate-fade-in-up'>
                
                {/* Header */}
                <div className='flex items-center justify-between px-6 py-5 border-b border-slate-100'>
                    <h1 className='text-lg font-bold text-slate-800'>Update Category</h1>
                    <button 
                        onClick={close} 
                        className='p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200'
                    >
                        <IoClose size={22} />
                    </button>
                </div>

                {/* Form */}
                <form className='p-6' onSubmit={handleSubmit}>
                    <div className='grid gap-5'>
                        
                        {/* Name Input */}
                        <div>
                            <label htmlFor='categoryName' className='block text-sm font-medium text-slate-600 mb-1.5'>
                                Category Name
                            </label>
                            <input
                                type='text'
                                id='categoryName'
                                placeholder='e.g., Painkillers, Vitamins'
                                value={data.name}
                                name='name'
                                onChange={handleOnChange}
                                className='w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400'
                            />
                        </div>

                        {/* Image Upload Area */}
                        <div>
                            <p className='block text-sm font-medium text-slate-600 mb-1.5'>Category Image</p>
                            
                            <div className='flex items-center gap-5'>
                                {/* Image Preview Box */}
                                <div className='h-24 w-24 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 shadow-sm'>
                                    {data.image ? (
                                        <img
                                            alt='category'
                                            src={data.image}
                                            className='w-full h-full object-contain mix-blend-multiply p-2'
                                        />
                                    ) : (
                                        <span className='text-xs text-slate-400 font-medium'>No Image</span>
                                    )}
                                </div>
                                
                                {/* Upload Button */}
                                <div className='flex flex-col gap-1'>
                                    <label htmlFor='uploadCategoryImage'>
                                        <div className={`
                                            inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200
                                            ${!data.name 
                                                ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                                                : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer border border-emerald-200"}
                                        `}>
                                            {loading ? "Uploading..." : "Change Image"}
                                        </div>
                                        <input 
                                            disabled={!data.name} 
                                            onChange={handleUploadCategoryImage} 
                                            type='file' 
                                            id='uploadCategoryImage' 
                                            className='hidden'
                                            accept='image/*' 
                                        />
                                    </label>
                                    <p className='text-[10px] text-slate-400 mt-1'>
                                        *Please enter a name first to upload
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                    </div>

                    {/* Submit Button */}
                    <div className='mt-8'>
                        <button
                            disabled={!data.name || !data.image}
                            className='w-full py-3.5 rounded-xl font-semibold transition-all duration-200 shadow-sm disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md active:scale-[0.98]'
                        >
                            Update Category
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default EditCategory