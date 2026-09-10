import React, { useState } from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from '../utils/UploadImage';
import Loading from '../components/Loading';
import ViewImage from '../components/ViewImage';
import { MdDelete } from "react-icons/md";
import { useSelector } from 'react-redux'
import { IoClose } from "react-icons/io5";
import { FiPlus } from "react-icons/fi"; // Added plus icon for fields
import AddFieldComponent from '../components/AddFieldComponent';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import successAlert from '../utils/SuccessAlert';

const EditProductAdmin = ({ close, data: propsData, fetchProductData }) => {
  const [data, setData] = useState({
    _id: propsData._id,
    name: propsData.name,
    image: propsData.image,
    category: propsData.category,
    subCategory: propsData.subCategory,
    unit: propsData.unit,
    stock: propsData.stock,
    price: propsData.price,
    discount: propsData.discount,
    description: propsData.description,
    more_details: propsData.more_details || {},
  })
  
  const [imageLoading, setImageLoading] = useState(false)
  const [ViewImageURL, setViewImageURL] = useState("")
  
  const allCategory = useSelector(state => state.product.allCategory)
  const allSubCategory = useSelector(state => state.product.allSubCategory)
  
  const [selectCategory, setSelectCategory] = useState("")
  const [selectSubCategory, setSelectSubCategory] = useState("")
  const [openAddField, setOpenAddField] = useState(false)
  const [fieldName, setFieldName] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setData((preve) => ({ ...preve, [name]: value }))
  }

  const handleUploadImage = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    
    setImageLoading(true)
    const response = await uploadImage(file)
    const { data: ImageResponse } = response
    const imageUrl = ImageResponse.data.url

    setData((preve) => ({
      ...preve,
      image: [...preve.image, imageUrl]
    }))
    setImageLoading(false)
  }

  const handleDeleteImage = async (index) => {
    const newImages = [...data.image]
    newImages.splice(index, 1)
    setData((preve) => ({ ...preve, image: newImages }))
  }

  const handleRemoveCategory = async (index) => {
    const newCategories = [...data.category]
    newCategories.splice(index, 1)
    setData((preve) => ({ ...preve, category: newCategories }))
  }

  const handleRemoveSubCategory = async (index) => {
    const newSubCategories = [...data.subCategory]
    newSubCategories.splice(index, 1)
    setData((preve) => ({ ...preve, subCategory: newSubCategories }))
  }

  const handleAddField = () => {
    setData((preve) => ({
      ...preve,
      more_details: {
        ...preve.more_details,
        [fieldName]: ""
      }
    }))
    setFieldName("")
    setOpenAddField(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await Axios({
        ...SummaryApi.updateProductDetails,
        data: data
      })
      const { data: responseData } = response

      if (responseData.success) {
        successAlert(responseData.message)
        if (close) close()
        fetchProductData()
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  // Premium UI Styles
  const inputStyle = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400";
  const labelStyle = "block text-sm font-semibold text-slate-700 mb-1.5";
  const sectionCard = "bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]";

  return (
    // 1. Premium Backdrop & Layout
    <section className='fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center'>
      
      {/* 2. Scrollable Modal Container */}
      <div className='bg-slate-50 w-full max-w-4xl h-[90vh] flex flex-col rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up'>
        
        {/* 3. Sticky Header */}
        <div className='bg-white px-6 py-4 flex items-center justify-between border-b border-slate-100 shrink-0 z-10'>
          <h2 className='text-lg font-bold text-slate-800'>Edit Product Details</h2>
          <button onClick={close} className='p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors'>
            <IoClose size={24} />
          </button>
        </div>

        {/* 4. Scrollable Form Body */}
        <div className='flex-1 overflow-y-auto p-4 sm:p-6 scrollbar-thin scrollbar-thumb-slate-200'>
          <form id="edit-product-form" className='grid gap-6' onSubmit={handleSubmit}>
            
            {/* Basic Info Section */}
            <div className={sectionCard}>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Basic Information</h3>
                <div className='grid gap-5'>
                    <div>
                        <label htmlFor='name' className={labelStyle}>Product Name</label>
                        <input id='name' type='text' placeholder='Enter product name' name='name' value={data.name} onChange={handleChange} required className={inputStyle} />
                    </div>
                    <div>
                        <label htmlFor='description' className={labelStyle}>Description</label>
                        <textarea id='description' placeholder='Enter product description' name='description' value={data.description} onChange={handleChange} required rows={3} className={`${inputStyle} resize-none`} />
                    </div>
                </div>
            </div>

            {/* Images Section */}
            <div className={sectionCard}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Product Images</h3>
                    <label htmlFor='productImage' className='text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg hover:bg-emerald-100 cursor-pointer transition-colors flex items-center gap-2'>
                        {imageLoading ? <Loading /> : <><FaCloudUploadAlt /> Upload New</>}
                    </label>
                    <input type='file' id='productImage' className='hidden' accept='image/*' onChange={handleUploadImage} />
                </div>
                
                <div className='flex flex-wrap gap-4'>
                    {data.image.map((img, index) => (
                        <div key={img + index} className='h-24 w-24 bg-slate-50 border border-slate-200 rounded-xl relative group overflow-hidden shadow-sm flex items-center justify-center'>
                            <img src={img} alt='product' className='w-full h-full object-contain mix-blend-multiply p-2 cursor-pointer transition-transform group-hover:scale-105' onClick={() => setViewImageURL(img)} />
                            
                            {/* Premium Hover Delete Button */}
                            <div className='absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-start justify-end p-1'>
                                <button type="button" onClick={() => handleDeleteImage(index)} className='p-1.5 bg-rose-500 hover:bg-rose-600 rounded-lg text-white shadow-md transition-transform hover:scale-105'>
                                    <MdDelete size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {data.image.length === 0 && (
                        <p className="text-sm text-slate-400 font-medium">No images uploaded yet.</p>
                    )}
                </div>
            </div>

            {/* Categorization Section */}
            <div className={sectionCard}>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Categorization</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Category */}
                    <div>
                        <label className={labelStyle}>Category</label>
                        <select className={inputStyle} value={selectCategory} onChange={(e) => {
                            const val = e.target.value;
                            const cat = allCategory.find(el => el._id === val);
                            if(cat && !data.category.some(c => c._id === cat._id)) {
                                setData(prev => ({ ...prev, category: [...prev.category, cat] }));
                            }
                            setSelectCategory("");
                        }}>
                            <option value={""}>Select Category</option>
                            {allCategory.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                        <div className='flex flex-wrap gap-2 mt-3'>
                            {data.category.map((c, index) => (
                                <span key={c._id + index} className='text-xs font-semibold flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200'>
                                    {c.name}
                                    <IoClose className='hover:text-rose-500 cursor-pointer text-slate-400' size={16} onClick={() => handleRemoveCategory(index)} />
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Sub-Category */}
                    <div>
                        <label className={labelStyle}>Sub Category</label>
                        <select className={inputStyle} value={selectSubCategory} onChange={(e) => {
                            const val = e.target.value;
                            const subCat = allSubCategory.find(el => el._id === val);
                            if(subCat && !data.subCategory.some(c => c._id === subCat._id)){
                                setData(prev => ({ ...prev, subCategory: [...prev.subCategory, subCat] }));
                            }
                            setSelectSubCategory("");
                        }}>
                            <option value={""}>Select Sub Category</option>
                            {allSubCategory.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                        <div className='flex flex-wrap gap-2 mt-3'>
                            {data.subCategory.map((c, index) => (
                                <span key={c._id + index} className='text-xs font-semibold flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200'>
                                    {c.name}
                                    <IoClose className='hover:text-rose-500 cursor-pointer text-slate-400' size={16} onClick={() => handleRemoveSubCategory(index)} />
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Pricing & Inventory Section */}
            <div className={sectionCard}>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Pricing & Inventory</h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                    <div>
                        <label htmlFor='price' className={labelStyle}>Price (₹)</label>
                        <input id='price' type='number' name='price' value={data.price} onChange={handleChange} required className={inputStyle} />
                    </div>
                    <div>
                        <label htmlFor='discount' className={labelStyle}>Discount (%)</label>
                        <input id='discount' type='number' name='discount' value={data.discount} onChange={handleChange} required className={inputStyle} />
                    </div>
                    <div>
                        <label htmlFor='stock' className={labelStyle}>Stock Count</label>
                        <input id='stock' type='number' name='stock' value={data.stock} onChange={handleChange} required className={inputStyle} />
                    </div>
                    <div>
                        <label htmlFor='unit' className={labelStyle}>Unit (e.g. Strip, Bottle)</label>
                        <input id='unit' type='text' name='unit' value={data.unit} onChange={handleChange} required className={inputStyle} />
                    </div>
                </div>
            </div>

            {/* Additional Dynamic Fields */}
            <div className={sectionCard}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Additional Details</h3>
                    <button type="button" onClick={() => setOpenAddField(true)} className='text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-1.5'>
                        <FiPlus /> Add Field
                    </button>
                </div>
                
                {Object.keys(data?.more_details || {}).length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {Object.keys(data.more_details).map((k) => (
                            <div key={k}>
                                <label htmlFor={k} className={labelStyle}>{k}</label>
                                <input id={k} type='text' value={data.more_details[k]} onChange={(e) => {
                                    const val = e.target.value;
                                    setData(prev => ({ ...prev, more_details: { ...prev.more_details, [k]: val } }))
                                }} required className={inputStyle} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-slate-400 italic">No extra fields added.</p>
                )}
            </div>

          </form>
        </div>

        {/* 5. Sticky Footer (Submit Button) */}
        <div className='bg-white px-6 py-4 border-t border-slate-100 shrink-0'>
            <button form="edit-product-form" type="submit" className='w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.99]'>
                Save Changes
            </button>
        </div>

        {/* Modals */}
        {ViewImageURL && <ViewImage url={ViewImageURL} close={() => setViewImageURL("")} />}
        {openAddField && <AddFieldComponent value={fieldName} onChange={(e) => setFieldName(e.target.value)} submit={handleAddField} close={() => setOpenAddField(false)} />}
        
      </div>
    </section>
  )
}

export default EditProductAdmin