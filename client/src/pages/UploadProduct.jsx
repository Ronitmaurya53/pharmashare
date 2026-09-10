import React, { useState } from 'react';
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from '../utils/UploadImage';
import Loading from '../components/Loading';
import ViewImage from '../components/ViewImage';
import { MdDelete } from "react-icons/md";
import { useSelector } from 'react-redux';
import { IoClose } from "react-icons/io5";
import AddFieldComponent from '../components/AddFieldComponent';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import successAlert from '../utils/SuccessAlert';

const UploadProduct = () => {
  const [data, setData] = useState({
    name: "",
    image: [],
    category: [],
    subCategory: [],
    unit: "",
    stock: "",
    price: "",
    discount: "",
    description: "",
    more_details: {},
  });
  
  const [imageLoading, setImageLoading] = useState(false);
  const [ViewImageURL, setViewImageURL] = useState("");
  const allCategory = useSelector(state => state.product.allCategory);
  const allSubCategory = useSelector(state => state.product.allSubCategory);
  const [selectCategory, setSelectCategory] = useState("");
  const [selectSubCategory, setSelectSubCategory] = useState("");
  const [openAddField, setOpenAddField] = useState(false);
  const [fieldName, setFieldName] = useState("");

  const handleChange = e => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleUploadImage = async e => {
    const file = e.target.files[0];
    if (!file) return;
    setImageLoading(true);
    try {
      const response = await uploadImage(file);
      const imageUrl = response.data.data.url;
      setData(prev => ({ ...prev, image: [...prev.image, imageUrl] }));
    } catch (err) {
      console.error(err);
    } finally {
      setImageLoading(false);
    }
  };

  const handleDeleteImage = index => {
    setData(prev => ({ ...prev, image: prev.image.filter((_, i) => i !== index) }));
  };

  const handleRemoveCategory = index => {
    setData(prev => ({ ...prev, category: prev.category.filter((_, i) => i !== index) }));
  };

  const handleRemoveSubCategory = index => {
    setData(prev => ({ ...prev, subCategory: prev.subCategory.filter((_, i) => i !== index) }));
  };

  const handleAddField = () => {
    if (!fieldName) return;
    setData(prev => ({
      ...prev,
      more_details: { ...prev.more_details, [fieldName]: "" }
    }));
    setFieldName("");
    setOpenAddField(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await Axios({ ...SummaryApi.createProduct, data });
      const success = response.data?.data?.success || response.data?.success;
      const message = response.data?.data?.message || response.data?.message;
      if (success) {
        successAlert(message);
        setData({
          name: "", image: [], category: [], subCategory: [], unit: "",
          stock: "", price: "", discount: "", description: "", more_details: {},
        });
      }
    } catch (err) {
      AxiosToastError(err);
    }
  };

  const handleSelect = (value, all, key) => {
    if (!value) return;
    const selectedItem = all.find(el => el._id === value);
    if (selectedItem) {
      setData(prev => ({
        ...prev,
        [key]: prev[key].some(item => item._id === selectedItem._id)
          ? prev[key]
          : [...prev[key], selectedItem]
      }));
    }
  };

  // FIXED: Added placeholder:text-slate-500, placeholder:font-normal, and placeholder:opacity-100 for clear visibility
  const inputStyle = "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium placeholder:text-slate-500 placeholder:font-normal placeholder:opacity-100 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 outline-none";
  const labelStyle = "text-sm font-semibold text-slate-700 mb-1.5 ml-1 tracking-wide";

  return (
    <section className='min-h-screen bg-slate-50/50 p-4 md:p-8 lg:px-12'>
      
      {/* Header Section */}
      <div className='flex items-center justify-between mb-8 pb-4 border-b border-slate-200'>
        <div>
          <h2 className='text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight'>
            Add New Product
          </h2><p className="mt-1 text-sm font-medium text-black">
  Upload and manage product details in your inventory.
</p>
        </div>
      </div>

      {/* Main Form Container */}
      <form 
        className='bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6 md:p-10 mx-auto max-w-6xl' 
        onSubmit={handleSubmit}
      >
        <div className="grid gap-8">
          
          {/* Name & Description */}
          <div className='grid lg:grid-cols-2 gap-6'>
            <div className='flex flex-col'>
              <label className={labelStyle}>Product Name</label>
              <input 
                type='text' name='name' value={data.name} onChange={handleChange}
                placeholder='e.g., Paracetamol 500mg'
                className={inputStyle}
                required
              />
            </div>
            <div className='flex flex-col'>
              <label className={labelStyle}>Description</label>
              <textarea 
                name='description' value={data.description} onChange={handleChange}
                placeholder='Brief description about the product...' rows={2}
                className={`${inputStyle} resize-none`}
                required
              />
            </div>
          </div>

          {/* Image Upload Dropzone */}
          <div className='flex flex-col'>
            <label className={labelStyle}>Product Images</label>
            <label htmlFor='productImage' className='group flex flex-col items-center justify-center w-full min-h-[160px] border-2 border-dashed border-indigo-200 rounded-2xl bg-indigo-50/30 hover:bg-indigo-50/80 hover:border-indigo-400 cursor-pointer transition-all duration-300 relative overflow-hidden'>
              {imageLoading ? (
                <Loading />
              ) : (
                <div className="flex flex-col items-center p-6 text-center">
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <FaCloudUploadAlt size={28} className='text-indigo-500' />
                  </div>
                  <p className='text-indigo-900 font-semibold mb-1'>Click to upload images</p>
                  <p className="text-xs text-indigo-400">JPG, PNG, WEBP (Max 5MB)</p>
                </div>
              )}
              <input type='file' id='productImage' className='hidden' accept='image/*' onChange={handleUploadImage} />
            </label>
            
            {/* Image Preview List */}
            {data.image.length > 0 && (
              <div className='flex flex-wrap gap-4 mt-4'>
                {data.image.map((img, index) => (
                  <div key={index} className='relative w-24 h-24 rounded-xl overflow-hidden shadow-sm border border-slate-200 group'>
                    <img src={img} alt='product' className='w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform duration-500' onClick={() => setViewImageURL(img)} />
                    <button type='button' onClick={() => handleDeleteImage(index)}
                      className='absolute top-1.5 right-1.5 p-1.5 bg-white/90 backdrop-blur text-rose-600 rounded-full shadow-sm opacity-0 group-hover:opacity-100 hover:bg-rose-600 hover:text-white transition-all duration-300'>
                      <MdDelete size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Category & SubCategory */}
          <div className='grid lg:grid-cols-2 gap-6 p-6 bg-slate-50/50 rounded-2xl border border-slate-100'>
            {[
              { label: "Category", select: selectCategory, setSelect: setSelectCategory, all: allCategory, list: data.category, remove: handleRemoveCategory, key: "category" },
              { label: "Sub Category", select: selectSubCategory, setSelect: setSelectSubCategory, all: allSubCategory, list: data.subCategory, remove: handleRemoveSubCategory, key: "subCategory" }
            ].map(({ label, select, setSelect, all, list, remove, key }, i) => (
              <div key={i} className='flex flex-col'>
                <label className={labelStyle}>{label}</label>
                <select
                  value={select}
                  onChange={e => { handleSelect(e.target.value, all, key); setSelect(""); }}
                  className={inputStyle}
                >
                  <option value="" className="text-slate-500 font-normal">Select {label}</option>
                  {all.map(c => <option key={c._id} value={c._id} className="text-slate-700">{c.name}</option>)}
                </select>
                
                {/* Selected Tags */}
                {list.length > 0 && (
                  <div className='flex flex-wrap gap-2 mt-3'>
                    {list.map((c, index) => (
                      <div key={index} className='flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm'>
                        {c.name} 
                        <IoClose size={16} className='cursor-pointer text-indigo-400 hover:text-rose-500 transition-colors' onClick={() => remove(index)} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Unit, Stock, Price, Discount */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6'>
            {[
              { field: "unit", type: "text", placeholder: "e.g., 10 Tablets" },
              { field: "stock", type: "number", placeholder: "0" },
              { field: "price", type: "number", placeholder: "₹ 0.00" },
              { field: "discount", type: "number", placeholder: "% 0" }
            ].map(({ field, type, placeholder }, i) => (
              <div key={i} className='flex flex-col'>
                <label className={labelStyle}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                <input 
                  type={type} 
                  name={field} 
                  value={data[field]} 
                  onChange={handleChange}
                  placeholder={placeholder} 
                  className={inputStyle}
                  required
                />
              </div>
            ))}
          </div>

          {/* More Details (Dynamic Fields) */}
          {Object.keys(data.more_details).length > 0 && (
            <div className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">Additional Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.keys(data.more_details).map((k, i) => (
                  <div key={i} className='flex flex-col'>
                    <label className={labelStyle}>{k}</label>
                    <input 
                      type='text' 
                      value={data.more_details[k]} 
                      onChange={e => {
                        const val = e.target.value;
                        setData(prev => ({ ...prev, more_details: { ...prev.more_details, [k]: val } }));
                      }} 
                      placeholder={`Enter ${k}`}
                      className={inputStyle} 
                      required 
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-6 border-t border-slate-100">
            <button 
              type="button"
              onClick={() => setOpenAddField(true)} 
              className='w-full sm:w-auto px-6 py-3 text-center bg-white border-2 border-indigo-100 hover:border-indigo-500 hover:bg-indigo-50 text-indigo-700 font-bold rounded-xl transition-all duration-300 shadow-sm'
            >
              + Add Custom Field
            </button>

            <button 
              type='submit' 
              className='w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all duration-300'
            >
              Submit Product
            </button>
          </div>

        </div>
      </form>

      {/* Modals */}
      {ViewImageURL && <ViewImage url={ViewImageURL} close={() => setViewImageURL("")} />}
      {openAddField && <AddFieldComponent value={fieldName} onChange={(e) => setFieldName(e.target.value)} submit={handleAddField} close={() => setOpenAddField(false)} />}
    </section>
  )
}

export default UploadProduct;