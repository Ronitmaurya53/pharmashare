import React, { useState } from 'react'
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';
import { FiKey } from "react-icons/fi"; // Added a premium key icon

const ForgotPassword = () => {
    const [data, setData] = useState({
        email: "",
    })
    const [loading, setLoading] = useState(false) // Added loading state
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setData((preve) => {
            return {
                ...preve,
                [name]: value
            }
        })
    }

    const valideValue = Object.values(data).every(el => el)

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true) // Start loading
            const response = await Axios({
                ...SummaryApi.forgot_password,
                data: data
            })
            
            if (response.data.error) {
                toast.error(response.data.message)
            }

            if (response.data.success) {
                toast.success(response.data.message)
                navigate("/verification-otp", {
                    state: data
                })
                setData({
                    email: "",
                })
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false) // Stop loading
        }
    }

    return (
        // 1. Full Screen Centered Layout
        <section className='min-h-[80vh] flex items-center justify-center bg-slate-50 px-4'>
            
            {/* 2. Premium White Card */}
            <div className='bg-white w-full max-w-md p-8 rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.05)] border border-slate-100 animate-fade-in-up'>
                
                {/* 3. Sleek Icon Header */}
                <div className='flex flex-col items-center text-center mb-8'>
                    <div className='w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-inner'>
                        <FiKey size={26} />
                    </div>
                    <h1 className='text-2xl font-extrabold text-slate-800 tracking-tight'>
                        Forgot Password?
                    </h1>
                    <p className='text-sm text-slate-500 mt-2 leading-relaxed'>
                        No worries! Enter your registered email address and we'll send you an OTP to reset your password.
                    </p>
                </div>

                {/* 4. Form Section */}
                <form className='grid gap-5' onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor='email' className='block text-sm font-semibold text-slate-700 mb-1.5'>
                            Email Address
                        </label>
                        <input
                            type='email'
                            id='email'
                            name='email'
                            value={data.email}
                            onChange={handleChange}
                            placeholder='e.g. john@example.com'
                            disabled={loading}
                            className='w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200 placeholder:text-slate-400 disabled:opacity-50'
                        />
                    </div>
             
                    {/* 5. Smart Submit Button */}
                    <button 
                        disabled={!valideValue || loading} 
                        className={`w-full py-3.5 rounded-xl font-bold shadow-sm transition-all duration-200 mt-2
                            ${valideValue && !loading 
                                ? "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md active:scale-[0.98]" 
                                : "bg-slate-100 text-slate-400 cursor-not-allowed" 
                            }`}
                    >
                        {loading ? "Sending OTP..." : "Send OTP"}
                    </button>
                </form>

                {/* 6. Footer Link */}
                <div className='mt-8 text-center'>
                    <p className='text-sm text-slate-500'>
                        Remember your password?{' '}
                        <Link 
                            to={"/login"} 
                            className='font-bold text-emerald-600 hover:text-emerald-700 transition-colors'
                        >
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default ForgotPassword