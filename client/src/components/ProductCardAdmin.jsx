import React, { useState } from 'react'
import EditProductAdmin from './EditProductAdmin'
import CofirmBox from './CofirmBox' // Reusable confirm box use karenge ab
import SummaryApi from '../common/SummaryApi'
import Axios from '../utils/Axios'
import AxiosToastError from '../utils/AxiosToastError'
import toast from 'react-hot-toast'
import { MdEdit, MdDeleteOutline } from "react-icons/md"; // Icons for premium look

const ProductCardAdmin = ({ data, fetchProductData }) => {
  const [editOpen, setEditOpen] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)

  const handleDeleteCancel = () => {
      setOpenDelete(false)
  }

  const handleDelete = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.deleteProduct,
        data: {
          _id: data._id
        }
      })

      const { data: responseData } = response

      if (responseData.success) {
          toast.success(responseData.message)
          if (fetchProductData) {
            fetchProductData()
          }
          setOpenDelete(false)
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  return (
    // 1. Premium Card Container with Hover Float Effect
    <div className='bg-white flex flex-col rounded-2xl p-3 sm:p-4 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 w-full min-w-[150px] max-w-[220px]'>
        
        {/* 2. Image Section with Background Blend */}
        <div className='w-full h-32 bg-slate-50 rounded-xl overflow-hidden p-2 flex items-center justify-center mb-3 relative group'>
            <img
               src={data?.image[0]}  
               alt={data?.name}
               className='w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300'
            />
        </div>
        
        {/* 3. Product Info (Flex-grow keeps buttons aligned at bottom) */}
        <div className='flex-1 flex flex-col'>
            <p className='text-sm font-semibold text-slate-800 line-clamp-2 leading-snug'>
                {data?.name}
            </p>
            <p className='text-xs font-medium text-slate-400 mt-1'>
                {data?.unit}
            </p>
        </div>
        
        {/* 4. Action Buttons (Modern Soft Badges Style) */}
        <div className='grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-50'>
          
          <button 
            onClick={() => setEditOpen(true)} 
            className='flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white py-1.5 rounded-lg text-xs font-bold transition-colors duration-200'
          >
            <MdEdit size={14} />
            Edit
          </button>
          
          <button 
            onClick={() => setOpenDelete(true)} 
            className='flex items-center justify-center gap-1.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white py-1.5 rounded-lg text-xs font-bold transition-colors duration-200'
          >
            <MdDeleteOutline size={14} />
            Delete
          </button>

        </div>

        {/* Modals */}
        {editOpen && (
            <EditProductAdmin 
                fetchProductData={fetchProductData} 
                data={data} 
                close={() => setEditOpen(false)}
            />
        )}

        {/* 5. Cleaned up Delete Modal (Using your reusable CofirmBox) */}
        {openDelete && (
            <CofirmBox 
                cancel={handleDeleteCancel} 
                confirm={handleDelete} 
                close={() => setOpenDelete(false)} 
            />
        )}
    </div>
  )
}

export default ProductCardAdmin