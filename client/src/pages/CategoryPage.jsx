import React, { useEffect, useState } from 'react'
import UploadCategoryModel from '../components/UploadCategoryModel'
import Loading from '../components/Loading'
import NoData from '../components/NoData'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import EditCategory from '../components/EditCategory'
import CofirmBox from '../components/CofirmBox'
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError'
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi"; // Premium Icons

const CategoryPage = () => {
    const [openUploadCategory, setOpenUploadCategory] = useState(false)
    const [loading, setLoading] = useState(false)
    const [categoryData, setCategoryData] = useState([])
    const [openEdit, setOpenEdit] = useState(false)
    const [editData, setEditData] = useState({
        name: "",
        image: "",
    })
    const [openConfimBoxDelete, setOpenConfirmBoxDelete] = useState(false)
    const [deleteCategory, setDeleteCategory] = useState({
        _id: ""
    })

    const fetchCategory = async () => {
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.getCategory
            })
            const { data: responseData } = response

            if (responseData.success) {
                setCategoryData(responseData.data)
            }
        } catch (error) {
            console.error("Fetch Category Error:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCategory()
    }, [])

    const handleDeleteCategory = async () => {
        try {
            const response = await Axios({
                ...SummaryApi.deleteCategory,
                data: deleteCategory
            })

            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                fetchCategory()
                setOpenConfirmBoxDelete(false)
            }
        } catch (error) {
            AxiosToastError(error)
        }
    }

    return (
        <section className='bg-slate-50 min-h-[calc(100vh-80px)] pb-8'>
            
            {/* 1. Premium Sticky Header */}
            <div className='bg-white shadow-sm px-5 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100'>
                <div className='flex items-center gap-2'>
                    <h2 className='text-lg font-bold text-slate-800 tracking-tight'>Categories</h2>
                    {!loading && categoryData.length > 0 && (
                        <span className='bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-0.5 rounded-full'>
                            {categoryData.length} Total
                        </span>
                    )}
                </div>
                
                {/* Add Category Button */}
                <button 
                    onClick={() => setOpenUploadCategory(true)} 
                    className='flex items-center gap-1.5 bg-emerald-600 text-white font-semibold px-4 py-2 rounded-xl hover:bg-emerald-700 transition-all duration-200 shadow-sm active:scale-95 text-sm'
                >
                    <FiPlus size={18} />
                    <span className='hidden sm:inline'>Add Category</span>
                </button>
            </div>

            {/* 2. State Management (Loading & Empty States) */}
            {loading && !categoryData.length && (
                <div className='flex items-center justify-center min-h-[50vh]'>
                    <Loading className="w-10 h-10 border-[3px]" />
                </div>
            )}
            
            {!categoryData[0] && !loading && (
                <NoData 
                    title="No Categories Found" 
                    description="You haven't added any categories yet. Click the 'Add Category' button to get started." 
                />
            )}

            {/* 3. Responsive Premium Grid */}
            <div className='p-4 sm:p-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5'>
                {categoryData.map((category) => (
                    <div 
                        className='bg-white rounded-2xl p-3 sm:p-4 border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col' 
                        key={category._id}
                    >
                        {/* Image Box */}
                        <div className='w-full aspect-square bg-slate-50 rounded-xl overflow-hidden p-3 flex items-center justify-center relative group'>
                            <img
                                alt={category.name}
                                src={category.image}
                                className='w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500'
                            />
                        </div>
                        
                        {/* Crucial Fix: Added Category Name */}
                        <h3 className='font-bold text-slate-800 text-sm mt-3 text-center truncate px-1'>
                            {category.name}
                        </h3>

                        {/* Action Buttons */}
                        <div className='grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-50'>
                            <button 
                                onClick={() => {
                                    setEditData(category)
                                    setOpenEdit(true)
                                }} 
                                className='flex items-center justify-center gap-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white py-1.5 rounded-lg text-xs font-bold transition-colors duration-200'
                            >
                                <FiEdit2 size={12} /> Edit
                            </button>
                            
                            <button 
                                onClick={() => {
                                    setDeleteCategory(category)
                                    setOpenConfirmBoxDelete(true)
                                }} 
                                className='flex items-center justify-center gap-1 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white py-1.5 rounded-lg text-xs font-bold transition-colors duration-200'
                            >
                                <FiTrash2 size={12} /> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Sub-Components (Modals) */}
            {openUploadCategory && (
                <UploadCategoryModel fetchData={fetchCategory} close={() => setOpenUploadCategory(false)} />
            )}

            {openEdit && (
                <EditCategory data={editData} close={() => setOpenEdit(false)} fetchData={fetchCategory} />
            )}

            {openConfimBoxDelete && (
                <CofirmBox 
                    close={() => setOpenConfirmBoxDelete(false)} 
                    cancel={() => setOpenConfirmBoxDelete(false)} 
                    confirm={handleDeleteCategory} 
                />
            )}
        </section>
    )
}

export default CategoryPage