import React from 'react'
import { useForm } from "react-hook-form"
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError'
import { IoClose } from "react-icons/io5";
import { useGlobalContext } from '../provider/GlobalProvider'

const EditAddressDetails = ({ close, data }) => {
    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            _id: data._id,
            userId: data.userId,
            address_line: data.address_line,
            city: data.city,
            state: data.state,
            country: data.country,
            pincode: data.pincode,
            mobile: data.mobile
        }
    })
    const { fetchAddress } = useGlobalContext()

    const onSubmit = async (submitData) => {
        try {
            const response = await Axios({
                ...SummaryApi.updateAddress,
                data: {
                    ...submitData,
                    address_line: submitData.address_line,
                    city: submitData.city,
                    state: submitData.state,
                    country: submitData.country,
                    pincode: submitData.pincode,
                    mobile: submitData.mobile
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

    // Premium Input Styles (Reusable for clean code)
    const inputStyle = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400";
    const labelStyle = "block text-sm font-medium text-slate-600 mb-1.5";

    return (
        // 1. Premium Backdrop & Proper Centering
        <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto'>
            
            {/* 2. Floating White Card */}
            <div className='bg-white w-full max-w-xl rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden animate-fade-in-up'>
                
                {/* Header Section */}
                <div className='flex justify-between items-center px-6 py-5 border-b border-slate-100 bg-white'>
                    <h2 className='text-xl font-bold text-slate-800'>Edit Address</h2>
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
                                className={inputStyle}
                                {...register("address_line", { required: true })}
                            />
                        </div>

                        {/* City & State - 2 Columns on Tablet/Desktop */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                            <div>
                                <label htmlFor='city' className={labelStyle}>City</label>
                                <input
                                    type='text'
                                    id='city' 
                                    className={inputStyle}
                                    {...register("city", { required: true })}
                                />
                            </div>
                            <div>
                                <label htmlFor='state' className={labelStyle}>State</label>
                                <input
                                    type='text'
                                    id='state' 
                                    className={inputStyle}
                                    {...register("state", { required: true })}
                                />
                            </div>
                        </div>

                        {/* Pincode & Country - 2 Columns */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                            <div>
                                <label htmlFor='pincode' className={labelStyle}>Pincode</label>
                                <input
                                    type='text'
                                    id='pincode' 
                                    className={inputStyle}
                                    {...register("pincode", { required: true })}
                                />
                            </div>
                            <div>
                                <label htmlFor='country' className={labelStyle}>Country</label>
                                <input
                                    type='text'
                                    id='country' 
                                    className={inputStyle}
                                    {...register("country", { required: true })}
                                />
                            </div>
                        </div>

                        {/* Mobile - Full Width */}
                        <div>
                            <label htmlFor='mobile' className={labelStyle}>Mobile Number</label>
                            <input
                                type='text'
                                id='mobile' 
                                className={inputStyle}
                                {...register("mobile", { required: true })}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className='mt-8'>
                        <button 
                            type='submit' 
                            className='w-full bg-emerald-600 text-white py-3.5 rounded-xl font-semibold hover:bg-emerald-700 active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md'
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default EditAddressDetails