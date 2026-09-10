import React from 'react'
import { useForm } from "react-hook-form"
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError'
import { IoClose } from "react-icons/io5";
import { useGlobalContext } from '../provider/GlobalProvider'

const AddAddress = ({ close }) => {
    const { register, handleSubmit, reset } = useForm()
    const { fetchAddress } = useGlobalContext()

    const onSubmit = async (data) => {
        try {
            const response = await Axios({
                ...SummaryApi.createAddress,
                data: {
                    address_line: data.addressline,
                    city: data.city,
                    state: data.state,
                    country: data.country,
                    pincode: data.pincode,
                    mobile: data.mobile
                }
            })

            const { data: responseData } = response
            
            if (responseData.success) {
                toast.success(responseData.message)
                if (close) {
                    close()
                    reset()
                    fetchAddress()
                }
            }
        } catch (error) {
            AxiosToastError(error)
        }
    }

    // Premium Input Class (Reusable to keep code clean)
    const inputStyle = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400";
    const labelStyle = "block text-sm font-medium text-slate-600 mb-1.5";

    return (
        // 1. Backdrop Blur & Soft Overlay
        <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto'>
            
            {/* 2. Premium White Modal Card */}
            <div className='bg-white w-full max-w-xl rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden animate-fade-in-up'>
                
                {/* 3. Header Section with Bottom Border */}
                <div className='flex justify-between items-center px-6 py-5 border-b border-slate-100'>
                    <h2 className='text-xl font-bold text-slate-800'>Add New Address</h2>
                    <button 
                        onClick={close} 
                        className='p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200'
                    >
                        <IoClose size={24} />
                    </button>
                </div>

                {/* Form Section */}
                <form className='p-6' onSubmit={handleSubmit(onSubmit)}>
                    <div className='grid gap-5'>
                        
                        {/* Address Line - Full Width */}
                        <div>
                            <label htmlFor='addressline' className={labelStyle}>Address Line</label>
                            <input
                                type='text'
                                id='addressline' 
                                placeholder="House No, Building, Street, Area"
                                className={inputStyle}
                                {...register("addressline", { required: true })}
                            />
                        </div>

                        {/* City & State - 2 Columns on Desktop */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                            <div>
                                <label htmlFor='city' className={labelStyle}>City</label>
                                <input
                                    type='text'
                                    id='city' 
                                    placeholder="Enter City"
                                    className={inputStyle}
                                    {...register("city", { required: true })}
                                />
                            </div>
                            <div>
                                <label htmlFor='state' className={labelStyle}>State</label>
                                <input
                                    type='text'
                                    id='state' 
                                    placeholder="Enter State"
                                    className={inputStyle}
                                    {...register("state", { required: true })}
                                />
                            </div>
                        </div>

                        {/* Pincode & Country - 2 Columns on Desktop */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                            <div>
                                <label htmlFor='pincode' className={labelStyle}>Pincode</label>
                                <input
                                    type='text'
                                    id='pincode' 
                                    placeholder="e.g. 110001"
                                    className={inputStyle}
                                    {...register("pincode", { required: true })}
                                />
                            </div>
                            <div>
                                <label htmlFor='country' className={labelStyle}>Country</label>
                                <input
                                    type='text'
                                    id='country' 
                                    placeholder="Enter Country"
                                    defaultValue="India"
                                    className={inputStyle}
                                    {...register("country", { required: true })}
                                />
                            </div>
                        </div>

                        {/* Mobile - Full Width */}
                        <div>
                            <label htmlFor='mobile' className={labelStyle}>Mobile Number</label>
                            <input
                                type='tel'
                                id='mobile' 
                                placeholder="10-digit mobile number"
                                className={inputStyle}
                                {...register("mobile", { required: true, pattern: /^[0-9]{10}$/ })}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className='mt-8'>
                        <button 
                            type='submit' 
                            className='w-full bg-emerald-600 text-white py-3.5 rounded-xl font-semibold hover:bg-emerald-700 active:transform active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md'
                        >
                            Save Address
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default AddAddress