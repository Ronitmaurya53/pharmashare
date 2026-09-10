import React, { useState, useRef } from 'react'
import { IoClose } from "react-icons/io5";
import { FiUploadCloud } from "react-icons/fi"; // Premium clean icon for upload
import uploadImage from '../utils/UploadImage';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError';

const UploadCategoryModel = ({ close, fetchData }) => {
  const [data, setData] = useState({ name: "", image: "" });
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleOnChange = (e) => {
    const { name, value } = e.target
    setData((prev) => ({ ...prev, [name]: value }));
  }

  const handleUploadCategoryImage = async (file) => {
    if (!file) return;

    try {
      setLoading(true)
      const response = await uploadImage(file)
      const imageUrl = response.data?.data?.url || response.data?.url || ""
      setData((prev) => ({ ...prev, image: imageUrl }));
      toast.success("Image uploaded successfully!")
    } catch (error) {
      console.error("Upload failed", error)
      toast.error("Image upload failed")
    } finally {
      setLoading(false)
    }
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files[0]
    handleUploadCategoryImage(file)
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragover" || e.type === "dragenter") setDragActive(true)
    if (e.type === "dragleave") setDragActive(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadCategoryImage(e.dataTransfer.files[0])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!data.name || !data.image) return

    try {
      setLoading(true)
      const response = await Axios({ ...SummaryApi.addCategory, data })
      const { data: resData } = response
      if (resData.success) {
        toast.success(resData.message)
        close()
        fetchData()
      }
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }

  // Premium UI Styles
  const inputStyle = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400";
  const labelStyle = "block text-sm font-semibold text-slate-700 mb-1.5";

  return (
    // 1. Smooth Backdrop Blur
    <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4'>
      
      {/* 2. Compact Premium Card (max-w-md instead of 4xl) */}
      <div className='bg-white w-full max-w-md rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden animate-fade-in-up'>
        
        {/* Header */}
        <div className='flex items-center justify-between px-6 py-5 border-b border-slate-100'>
          <h1 className='text-lg font-bold text-slate-800'>Add New Category</h1>
          <button 
            onClick={close} 
            className='p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors duration-200'
          >
            <IoClose size={22}/>
          </button>
        </div>

        {/* Form Area */}
        <form className='p-6 grid gap-6' onSubmit={handleSubmit}>

          {/* Name Input */}
          <div>
            <label className={labelStyle}>Category Name</label>
            <input
              type='text'
              placeholder='e.g. Antibiotics, Vitamins'
              value={data.name}
              name='name'
              onChange={handleOnChange}
              className={inputStyle}
              autoFocus
            />
          </div>

          {/* Premium Drag & Drop Image Upload */}
          <div>
              <label className={labelStyle}>Category Image</label>
              <div 
                className={`relative border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 min-h-[160px]
                  ${dragActive 
                    ? "border-emerald-400 bg-emerald-50 scale-[1.02]" 
                    : "border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400"
                  }`}
                onDragEnter={handleDrag} 
                onDragOver={handleDrag} 
                onDragLeave={handleDrag} 
                onDrop={handleDrop}
                onClick={() => inputRef.current.click()}
              >
                {data.image ? (
                  // Image Preview with Hover Overlay
                  <div className="relative w-full h-32 group rounded-xl overflow-hidden flex items-center justify-center bg-white border border-slate-100">
                    <img alt='category preview' src={data.image} className='w-full h-full object-contain mix-blend-multiply p-2'/>
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-white font-medium text-sm flex items-center gap-2">
                            <FiUploadCloud size={18}/> Change Image
                        </p>
                    </div>
                  </div>
                ) : (
                  // Empty Dropzone State
                  <div className="flex flex-col items-center pointer-events-none">
                      <div className={`p-3 rounded-full mb-3 ${dragActive ? 'bg-emerald-100 text-emerald-600' : 'bg-white shadow-sm text-slate-400'}`}>
                          <FiUploadCloud size={24} />
                      </div>
                      <p className='text-sm font-semibold text-slate-700'>
                          Click to upload <span className="font-normal text-slate-500">or drag and drop</span>
                      </p>
                      <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG or WEBP (max. 5MB)</p>
                  </div>
                )}
                
                <input 
                  ref={inputRef} 
                  type='file' 
                  className='hidden' 
                  onChange={handleFileInputChange} 
                  accept="image/*"
                />
              </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
              <button
                type='submit'
                disabled={!data.name || !data.image || loading}
                className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-200 shadow-sm
                  ${data.name && data.image && !loading 
                    ? "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md active:scale-[0.98]" 
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
              >
                {loading ? "Saving Category..." : "Add Category"}
              </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default UploadCategoryModel