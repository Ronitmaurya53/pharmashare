import React, { useState } from 'react'
import { IoClose } from "react-icons/io5";
import uploadImage from '../utils/UploadImage';
import { useSelector } from 'react-redux';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';

const UploadSubCategoryModel = ({ close, fetchData }) => {
    const [subCategoryData, setSubCategoryData] = useState({
        name: "",
        image: "",
        category: []
    })
    const [imageLoading, setImageLoading] = useState(false)
    const allCategory = useSelector(state => state.product.allCategory)

    const handleChange = (e) => {
        const { name, value } = e.target
        setSubCategoryData((preve) => ({
            ...preve,
            [name]: value
        }))
    }

    const handleUploadSubCategoryImage = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        setImageLoading(true)
        try {
            const response = await uploadImage(file)
            const { data: ImageResponse } = response
            setSubCategoryData((preve) => ({
                ...preve,
                image: ImageResponse.data.url
            }))
        } catch (error) {
            toast.error("Image upload failed")
        } finally {
            setImageLoading(false)
        }
    }

    const handleRemoveCategorySelected = (categoryId) => {
        // Splice ki jagah filter use karna React state ke liye zyada safe aur clean hota hai
        const updatedCategories = subCategoryData.category.filter(el => el._id !== categoryId)
        setSubCategoryData((preve) => ({
            ...preve,
            category: updatedCategories
        }))
    }

    const handleSubmitSubCategory = async (e) => {
        e.preventDefault()

        try {
            const response = await Axios({
                ...SummaryApi.createSubCategory,
                data: subCategoryData
            })

            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                if (close) close()
                if (fetchData) fetchData()
            }
        } catch (error) {
            AxiosToastError(error)
        }
    }

    // Premium Styles Reusable Variables (Keeps code clean)
    const inputStyle = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400";
    const labelStyle = "block text-sm font-semibold text-slate-700 mb-1.5";

    // Form Validation Check
    const isFormValid = subCategoryData.name && subCategoryData.image && subCategoryData.category.length > 0;

    return (
        // 1. Premium Backdrop Blur
        <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4'>
            
            {/* 2. Compact & Sleek Card Container (max-w-md instead of 5xl) */}
            <div className='bg-white w-full max-w-md rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden animate-fade-in-up'>
                
                {/* Header */}
                <div className='flex items-center justify-between px-6 py-5 border-b border-slate-100'>
                    <h1 className='text-lg font-bold text-slate-800'>Add New Sub Category</h1>
                    <button 
                        onClick={close} 
                        className='p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors duration-200'
                    >
                        <IoClose size={22} />
                    </button>
                </div>

                {/* Form Body */}
                <form className='p-6' onSubmit={handleSubmitSubCategory}>
                    <div className='grid gap-6'>
                        
                        {/* Name Input */}
                        <div>
                            <label htmlFor='name' className={labelStyle}>Sub Category Name</label>
                            <input
                                id='name'
                                name='name'
                                placeholder='e.g. Syrup, Tablet, Drops'
                                value={subCategoryData.name}
                                onChange={handleChange}
                                className={inputStyle}
                                autoFocus
                            />
                        </div>

                        {/* Image Upload Layout */}
                        <div>
                            <p className={labelStyle}>Image</p>
                            <div className='flex items-center gap-5'>
                                {/* Image Preview Box */}
                                <div className='h-24 w-24 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 shadow-sm'>
                                    {subCategoryData.image ? (
                                        <img
                                            alt='subCategory'
                                            src={subCategoryData.image}
                                            className='w-full h-full object-contain mix-blend-multiply p-2'
                                        />
                                    ) : (
                                        <p className='text-xs text-slate-400 font-medium text-center px-2'>No Image</p>
                                    )}
                                </div>
                                
                                {/* Upload Button */}
                                <div className="flex flex-col gap-1">
                                    <label htmlFor='uploadSubCategoryImage'>
                                        <div className='inline-flex items-center justify-center px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-sm font-semibold hover:bg-emerald-100 cursor-pointer transition-all duration-200'>
                                            {imageLoading ? "Uploading..." : "Upload Image"}
                                        </div>
                                        <input
                                            type='file'
                                            id='uploadSubCategoryImage'
                                            className='hidden'
                                            accept='image/*'
                                            onChange={handleUploadSubCategoryImage}
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Category Selection */}
                        <div>
                            <label className={labelStyle}>Select Parent Category</label>
                            
                            <select
                                className={inputStyle}
                                onChange={(e) => {
                                    const value = e.target.value
                                    if (!value) return
                                    const categoryDetails = allCategory.find(el => el._id === value)
                                    
                                    // PREVENT DUPLICATES: Check if category already exists in the array
                                    if (categoryDetails && !subCategoryData.category.some(c => c._id === categoryDetails._id)) {
                                        setSubCategoryData((preve) => ({
                                            ...preve,
                                            category: [...preve.category, categoryDetails]
                                        }))
                                    }
                                    e.target.value = "" // Reset dropdown after selection
                                }}
                            >
                                <option value={""}>Choose a category...</option>
                                {allCategory.map((category) => (
                                    <option value={category?._id} key={category._id + "subcategory"}>
                                        {category?.name}
                                    </option>
                                ))}
                            </select>

                            {/* Selected Categories Chips */}
                            <div className='flex flex-wrap gap-2 mt-3'>
                                {subCategoryData.category.map((cat) => (
                                    <div key={cat._id + "selectedValue"} className='text-xs font-semibold flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm'>
                                        {cat.name}
                                        <button 
                                            type="button" 
                                            className='hover:text-rose-500 text-slate-400 transition-colors cursor-pointer' 
                                            onClick={() => handleRemoveCategorySelected(cat._id)}
                                        >
                                            <IoClose size={16} />
                                        </button>
                                    </div>
                                ))}
                                {subCategoryData.category.length === 0 && (
                                    <p className="text-xs text-slate-400 italic">Please select at least one parent category.</p>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Submit Button */}
                    <div className='mt-8'>
                        <button
                            disabled={!isFormValid}
                            className='w-full py-3.5 rounded-xl font-semibold transition-all duration-200 shadow-sm disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md active:scale-[0.98]'
                        >
                            Add Sub Category
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default UploadSubCategoryModel