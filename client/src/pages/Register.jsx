import React, { useState } from 'react'
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa6";
import { FaUserPlus, FaEnvelope, FaLock, FaUser, FaShieldAlt } from "react-icons/fa";
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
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

    const handleSubmit = async(e)=>{
        e.preventDefault()

        if(data.password !== data.confirmPassword){
            toast.error("Password and confirm password must be same", {
                style: {
                    background: '#1e1e2f',
                    color: '#fff',
                    border: '1px solid #e53e3e',
                },
            })
            return
        }

        setIsLoading(true)
        try {
            const response = await Axios({
                ...SummaryApi.register,
                data : data
            })
            
            if(response.data.error){
                toast.error(response.data.message, {
                    style: {
                        background: '#1e1e2f',
                        color: '#fff',
                        border: '1px solid #e53e3e',
                    },
                })
            }

            if(response.data.success){
                toast.success(response.data.message, {
                    style: {
                        background: '#1e1e2f',
                        color: '#fff',
                        border: '1px solid #48bb78',
                    },
                })
                setData({
                    name : "",
                    email : "",
                    password : "",
                    confirmPassword : ""
                })
                navigate("/login")
            }

        } catch (error) {
            AxiosToastError(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section className='min-h-screen w-full flex items-center justify-center px-4 py-10 relative overflow-hidden'
                 style={{
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 }}>
            
            {/* Decorative Elements */}
            <div className='absolute top-20 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl'></div>
            <div className='absolute bottom-20 right-10 w-96 h-96 bg-purple-300 opacity-10 rounded-full blur-3xl'></div>
            <div className='absolute top-1/3 right-1/4 w-48 h-48 bg-pink-300 opacity-5 rounded-full blur-2xl'></div>
            
            {/* Animated Grid Pattern */}
            <div className='absolute inset-0 opacity-10'>
                <div className='w-full h-full' style={{
                    backgroundImage: 'linear-gradient(90deg, white 1px, transparent 1px), linear-gradient(white 1px, transparent 1px)',
                    backgroundSize: '50px 50px',
                }}></div>
            </div>
            
            <div className='w-full max-w-md relative z-10'>
                {/* Main Card */}
                <div className='bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-10 transform transition-all duration-300 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)]'>
                    
                    {/* Logo/Icon Section */}
                    <div className='text-center mb-8'>
                        <div className='inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-4 transform rotate-3 hover:rotate-0 transition-transform duration-300'>
                            <FaUserPlus className='w-10 h-10 text-white' />
                        </div>
                        <h1 className='text-3xl font-bold text-gray-900 mb-2'>Create Account</h1>
                        <p className='text-gray-600'>Join PharmaShare today</p>
                    </div>

                    <form className='space-y-5' onSubmit={handleSubmit}>
                        {/* Name Field */}
                        <div className='relative'>
                            <label htmlFor='name' className='block text-sm font-medium text-gray-700 mb-2'>
                                Full Name
                            </label>
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                    <FaUser className='h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors' />
                                </div>
                                <input
                                    type='text'
                                    id='name'
                                    autoFocus
                                    className='w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-400 hover:border-gray-300'
                                    name='name'
                                    value={data.name}
                                    onChange={handleChange}
                                    placeholder='Enter your full name'
                                />
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className='relative'>
                            <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-2'>
                                Email Address
                            </label>
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                    <FaEnvelope className='h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors' />
                                </div>
                                <input
                                    type='email'
                                    id='email'
                                    className='w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-400 hover:border-gray-300'
                                    name='email'
                                    value={data.email}
                                    onChange={handleChange}
                                    placeholder='Enter your email'
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className='relative'>
                            <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-2'>
                                Password
                            </label>
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                    <FaLock className='h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors' />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id='password'
                                    className='w-full pl-12 pr-12 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-400 hover:border-gray-300'
                                    name='password'
                                    value={data.password}
                                    onChange={handleChange}
                                    placeholder='Create a strong password'
                                />
                                <div 
                                    onClick={() => setShowPassword(preve => !preve)} 
                                    className='absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer'
                                >
                                    {showPassword ? (
                                        <FaRegEye className='h-5 w-5 text-gray-400 hover:text-indigo-500 transition-colors' />
                                    ) : (
                                        <FaRegEyeSlash className='h-5 w-5 text-gray-400 hover:text-indigo-500 transition-colors' />
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Confirm Password Field */}
                        <div className='relative'>
                            <label htmlFor='confirmPassword' className='block text-sm font-medium text-gray-700 mb-2'>
                                Confirm Password
                            </label>
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                    <FaShieldAlt className='h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors' />
                                </div>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id='confirmPassword'
                                    className='w-full pl-12 pr-12 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-400 hover:border-gray-300'
                                    name='confirmPassword'
                                    value={data.confirmPassword}
                                    onChange={handleChange}
                                    placeholder='Confirm your password'
                                />
                                <div 
                                    onClick={() => setShowConfirmPassword(preve => !preve)} 
                                    className='absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer'
                                >
                                    {showConfirmPassword ? (
                                        <FaRegEye className='h-5 w-5 text-gray-400 hover:text-indigo-500 transition-colors' />
                                    ) : (
                                        <FaRegEyeSlash className='h-5 w-5 text-gray-400 hover:text-indigo-500 transition-colors' />
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button 
                            disabled={!valideValue || isLoading} 
                            className={`w-full py-4 rounded-xl font-semibold text-white text-lg tracking-wide transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                                valideValue && !isLoading 
                                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg hover:shadow-xl" 
                                    : "bg-gray-300 cursor-not-allowed"
                            }`}
                        >
                            {isLoading ? (
                                <div className='flex items-center justify-center'>
                                    <div className='w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin'></div>
                                    <span className='ml-3'>Creating Account...</span>
                                </div>
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className='relative my-6'>
                        <div className='absolute inset-0 flex items-center'>
                            <div className='w-full border-t border-gray-300'></div>
                        </div>
                        <div className='relative flex justify-center text-sm'>
                            <span className='px-4 bg-white text-gray-500'>OR</span>
                        </div>
                    </div>

                    {/* Login Link */}
                    <div className='text-center'>
                        <p className='text-gray-600'>
                            Already have an account?{' '}
                            <Link 
                                to="/login" 
                                className='font-bold text-indigo-600 hover:text-purple-600 transition-colors duration-300 relative group'
                            >
                                Sign In
                                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300'></span>
                            </Link>
                        </p>
                    </div>
                </div>
                
                {/* Trust Badge */}
                <div className='text-center mt-6'>
                    <p className='text-white/80 text-sm flex items-center justify-center'>
                        <FaShieldAlt className='w-4 h-4 mr-2' />
                        Secure & Trusted Platform
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Register