import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import AddAddress from '../components/AddAddress'
import EditAddressDetails from '../components/EditAddressDetails';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';
import { useGlobalContext } from '../provider/GlobalProvider';

// Clean and professional icons
import { FiMapPin, FiPhone, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";

const Address = () => {
  const addressList = useSelector(state => state.addresses.addressList)
  const [openAddress, setOpenAddress] = useState(false)
  const [OpenEdit, setOpenEdit] = useState(false)
  const [editData, setEditData] = useState({})
  const { fetchAddress } = useGlobalContext()

  const handleDisableAddress = async (id) => {
    try {
      const response = await Axios({
        ...SummaryApi.disableAddress,
        data: { _id: id }
      })
      if (response.data.success) {
        toast.success("Address Removed Successfully")
        if (fetchAddress) {
          fetchAddress()
        }
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  return (
    <div className='bg-slate-50 min-h-full'>
        
        {/* 1. Premium Section Header */}
        <div className='bg-white shadow-sm px-5 py-4 flex justify-between items-center sticky top-0 z-10 border-b border-slate-100'>
            <div className='flex items-center gap-2'>
                <h2 className='text-lg font-bold text-slate-800 tracking-tight'>Saved Addresses</h2>
                <span className='bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-0.5 rounded-full'>
                    {addressList.filter(a => a.status).length}
                </span>
            </div>
            
            {/* Top Add Button for Quick Access */}
            <button 
                onClick={() => setOpenAddress(true)} 
                className='flex items-center gap-1.5 bg-emerald-50 text-emerald-700 font-semibold px-4 py-2 rounded-xl hover:bg-emerald-600 hover:text-white transition-colors duration-200 shadow-sm active:scale-95 text-sm'
            >
                <FiPlus size={18} />
                <span className='hidden sm:inline'>Add New</span>
            </button>
        </div>

        {/* 2. Responsive Grid for Address Cards */}
        <div className='p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5'>
            
            {/* 3. Render Addresses */}
            {addressList.map((address, index) => {
                // Skip rendering disabled addresses nicely
                if (!address.status) return null;

                return (
                    <div 
                        key={address._id || index} 
                        className='bg-white border border-slate-200 rounded-2xl p-5 flex flex-col shadow-sm hover:shadow-md transition-shadow duration-200 relative group'
                    >
                        {/* Address Details Area */}
                        <div className='flex items-start gap-4 flex-1'>
                            <div className='mt-1 bg-emerald-50 text-emerald-600 p-2.5 rounded-full shrink-0'>
                                <FiMapPin size={20} />
                            </div>
                            
                            <div className='space-y-1.5 w-full'>
                                <p className='text-sm font-semibold text-slate-800 capitalize leading-tight'>
                                    {address.address_line}
                                </p>
                                <p className='text-sm text-slate-500 capitalize'>
                                    {address.city}, {address.state}
                                </p>
                                <p className='text-sm text-slate-500 font-medium'>
                                    {address.country} <span className="text-slate-300 mx-1">•</span> {address.pincode}
                                </p>
                                
                                <div className='flex items-center gap-1.5 text-sm font-medium text-slate-600 mt-3 pt-3 border-t border-slate-50'>
                                    <FiPhone className='text-slate-400' size={14} />
                                    {address.mobile}
                                </div>
                            </div>
                        </div>

                        {/* 4. Sleek Action Buttons (Bottom Aligned) */}
                        <div className='flex items-center justify-end gap-3 mt-5'>
                            <button 
                                onClick={() => {
                                    setEditData(address)
                                    setOpenEdit(true)
                                }} 
                                className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors'
                            >
                                <FiEdit2 size={14} /> Edit
                            </button>
                            
                            <button 
                                onClick={() => handleDisableAddress(address._id)} 
                                className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 hover:text-rose-700 border border-rose-100 rounded-lg transition-colors'
                            >
                                <FiTrash2 size={14} /> Remove
                            </button>
                        </div>
                    </div>
                )
            })}

            {/* 5. Premium Add New Address Card (Dashed) */}
            <div 
                onClick={() => setOpenAddress(true)} 
                className='border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 min-h-[220px] group'
            >
                <div className='bg-white p-3 rounded-full shadow-sm text-slate-400 group-hover:text-emerald-500 group-hover:bg-emerald-100 transition-colors mb-3'>
                    <FiPlus size={24} />
                </div>
                <p className='font-semibold text-slate-600 group-hover:text-emerald-700 transition-colors'>
                    Add New Address
                </p>
                <p className='text-xs text-slate-400 mt-1 text-center max-w-[200px]'>
                    Add a new delivery location for your orders.
                </p>
            </div>

        </div>

        {/* Modals */}
        {openAddress && (
            <AddAddress close={() => setOpenAddress(false)} />
        )}

        {OpenEdit && (
            <EditAddressDetails data={editData} close={() => setOpenEdit(false)} />
        )}
    </div>
  )
}

export default Address