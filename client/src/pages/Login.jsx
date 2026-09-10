import React, { useState } from 'react'
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa6";
import { FaEnvelope, FaLock, FaSignInAlt, FaShieldAlt, FaHeartbeat, FaUserCircle } from "react-icons/fa";
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';
import fetchUserDetails from '../utils/fetchUserDetails';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';

const Login = () => {
    const [data, setData] = useState({
        email: "",
        password: "",
    })
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()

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
        setIsLoading(true)

        try {
            const response = await Axios({
                ...SummaryApi.login,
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
                
                if(rememberMe) {
                    localStorage.setItem('accesstoken', response.data.data.accesstoken)
                    localStorage.setItem('refreshToken', response.data.data.refreshToken)
                } else {
                    sessionStorage.setItem('accesstoken', response.data.data.accesstoken)
                    sessionStorage.setItem('refreshToken', response.data.data.refreshToken)
                }

                const userDetails = await fetchUserDetails()
                dispatch(setUserDetails(userDetails.data))

                setData({
                    email : "",
                    password : "",
                })
                navigate("/")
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
                            <FaHeartbeat className='w-10 h-10 text-white' />
                        </div>
                        <h1 className='text-3xl font-bold text-gray-900 mb-2'>Welcome Back</h1>
                        <p className='text-gray-600'>Sign in to your PharmaShare account</p>
                    </div>

                    <form className='space-y-5' onSubmit={handleSubmit}>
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
                                    autoFocus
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
                                    placeholder='Enter your password'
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

                        {/* Remember Me & Forgot Password */}
                        <div className='flex items-center justify-between'>
                            <label className='flex items-center cursor-pointer group'>
                                <input
                                    type='checkbox'
                                    checked={rememberMe}
                                    onChange={() => setRememberMe(!rememberMe)}
                                    className='w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer'
                                />
                                <span className='ml-2 text-sm text-gray-600 group-hover:text-gray-900 transition-colors'>
                                    Remember me
                                </span>
                            </label>
                            <Link 
                                to="/forgot-password" 
                                className='text-sm font-medium text-indigo-600 hover:text-purple-600 transition-colors duration-300 relative group'
                            >
                                Forgot password?
                                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300'></span>
                            </Link>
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
                                    <span className='ml-3'>Signing In...</span>
                                </div>
                            ) : (
                                <span className='flex items-center justify-center'>
                                    <FaSignInAlt className='w-5 h-5 mr-2' />
                                    Sign In
                                </span>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className='relative my-6'>
                        <div className='absolute inset-0 flex items-center'>
                            <div className='w-full border-t border-gray-300'></div>
                        </div>
                        <div className='relative flex justify-center text-sm'>
                            <span className='px-4 bg-white text-gray-500'>New to PharmaShare?</span>
                        </div>
                    </div>

                    {/* Register Link */}
                    <div className='text-center'>
                        <Link 
                            to="/register" 
                            className='inline-flex items-center justify-center w-full py-3 px-4 rounded-xl border-2 border-indigo-500 text-indigo-600 font-semibold hover:bg-indigo-50 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] group'
                        >
                            <FaUserCircle className='w-5 h-5 mr-2 group-hover:scale-110 transition-transform' />
                            Create New Account
                        </Link>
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

export default Login