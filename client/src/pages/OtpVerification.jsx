import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiShield, FiArrowLeft } from "react-icons/fi"; // Premium shield icon for security

const OtpVerification = () => {
    const [data, setData] = useState(["", "", "", "", "", ""])
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const inputRef = useRef([])
    const location = useLocation()

    useEffect(() => {
        if (!location?.state?.email) {
            navigate("/forgot-password")
        }
    }, [location, navigate])

    const valideValue = data.every(el => el !== "")

    // Smart UX: Handle Paste for all 6 digits at once
    const handlePaste = (e) => {
        e.preventDefault()
        const pasteData = e.clipboardData.getData("text").slice(0, 6).split("")
        if (pasteData.length > 0) {
            const newData = [...data]
            pasteData.forEach((char, index) => {
                if (index < 6) newData[index] = char
            })
            setData(newData)
            
            // Auto-focus the last filled input
            const focusIndex = pasteData.length < 6 ? pasteData.length : 5
            inputRef.current[focusIndex].focus()
        }
    }

    // Smart UX: Handle Backspace to move to previous input
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !data[index] && index > 0) {
            inputRef.current[index - 1].focus()
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.forgot_password_otp_verification,
                data: {
                    otp: data.join(""),
                    email: location?.state?.email
                }
            })
            
            if (response.data.error) {
                toast.error(response.data.message)
            }

            if (response.data.success) {
                toast.success(response.data.message)
                setData(["", "", "", "", "", ""])
                navigate("/reset-password", {
                    state: {
                        data: response.data,
                        email: location?.state?.email
                    }
                })
            }
        } catch (error) {
            console.log('error', error)
            AxiosToastError(error)
        } finally {
            setLoading(false)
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
                        <FiShield size={26} />
                    </div>
                    <h1 className='text-2xl font-extrabold text-slate-800 tracking-tight'>
                        Enter Secure OTP
                    </h1>
                    <p className='text-sm text-slate-500 mt-2 leading-relaxed'>
                        We've sent a 6-digit verification code to <br/>
                        <span className="font-bold text-slate-700">{location?.state?.email}</span>
                    </p>
                </div>

                {/* 4. Form Section */}
                <form className='grid gap-6' onSubmit={handleSubmit}>
                    
                    {/* OTP Inputs Group */}
                    <div className='flex items-center justify-between gap-2 sm:gap-3'>
                        {data.map((element, index) => {
                            return (
                                <input
                                    key={"otp" + index}
                                    type='text'
                                    id={`otp-${index}`}
                                    ref={(ref) => {
                                        inputRef.current[index] = ref
                                        return ref
                                    }}
                                    value={data[index]}
                                    onChange={(e) => {
                                        const value = e.target.value
                                        
                                        // Only allow alphanumeric / numbers depending on your OTP type
                                        const newData = [...data]
                                        newData[index] = value.slice(-1) // ensure only 1 char
                                        setData(newData)

                                        if (value && index < 5) {
                                            inputRef.current[index + 1].focus()
                                        }
                                    }}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    onPaste={handlePaste}
                                    maxLength={1}
                                    disabled={loading}
                                    className='w-11 h-14 sm:w-12 sm:h-14 text-center text-xl font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all duration-200 disabled:opacity-50'
                                />
                            )
                        })}
                    </div>
             
                    {/* 5. Smart Verify Button */}
                    <button 
                        disabled={!valideValue || loading} 
                        className={`w-full py-3.5 rounded-xl font-bold shadow-sm transition-all duration-200 mt-2
                            ${valideValue && !loading 
                                ? "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md active:scale-[0.98]" 
                                : "bg-slate-100 text-slate-400 cursor-not-allowed" 
                            }`}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>

                {/* 6. Footer Navigation */}
                <div className='mt-8 flex justify-center'>
                    <Link 
                        to={"/forgot-password"} 
                        className='flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors'
                    >
                        <FiArrowLeft /> Back to Email Entry
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default OtpVerification