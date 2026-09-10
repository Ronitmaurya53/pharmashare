import React, { useEffect, useState, useRef } from 'react'
import logo from '../assets/logo.png'
import Search from './Search'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaRegCircleUser, FaUser, FaHeart, FaChevronDown } from "react-icons/fa6";
import useMobile from '../hooks/useMobile';
import { BsCart4 } from "react-icons/bs";
import { useSelector } from 'react-redux';
import UserMenu from './UserMenu';
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees';
import { useGlobalContext } from '../provider/GlobalProvider';
import DisplayCartItem from './DisplayCartItem';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isMobile] = useMobile()
    const location = useLocation()
    const isSearchPage = location.pathname === "/search"
    const navigate = useNavigate()
    const user = useSelector((state) => state?.user)
    const [openUserMenu, setOpenUserMenu] = useState(false)
    const cartItem = useSelector(state => state.cartItem.cart)
    const { totalPrice, totalQty } = useGlobalContext()
    const [openCartSection, setOpenCartSection] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const userMenuRef = useRef(null)

    // Handle scroll effect for header
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close user menu on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setOpenUserMenu(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const redirectToLoginPage = () => {
        navigate("/login")
        setOpenUserMenu(false)
    }

    const handleCloseUserMenu = () => {
        setOpenUserMenu(false)
    }

    const handleMobileUser = () => {
        if (!user._id) {
            navigate("/login")
            return
        }
        navigate("/user")
    }

    const handleCartClick = () => {
        setOpenCartSection(true)
    }

    return (
        <motion.header 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`sticky top-0 z-40 transition-all duration-500 ${
                isScrolled 
                    ? 'bg-white/90 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-slate-200/50' 
                    : 'bg-white backdrop-blur-md border-b border-transparent'
            }`}
        >
            {/* Premium Announcement Bar */}
            <div className="bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-900 text-purple-50 text-[10px] md:text-sm py-2 px-2 text-center tracking-wide font-medium shadow-inner">
                <p>
                    ✨ Free shipping on orders above ₹500 <span className="mx-1 md:mx-2 opacity-50">|</span> Use code <span className="font-bold text-white tracking-wider">PHARMA10</span>
                </p>
            </div>
            
            {!(isSearchPage && isMobile) && (
                <div className='container mx-auto px-3 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-2 lg:gap-10'>
                    
                    {/* Fixed & Luxurious Logo Section */}
                    <motion.div 
                        className='h-full flex-shrink-0 flex items-center'
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link to={"/"} className='flex items-center gap-1.5 md:gap-2.5'>
                            <div className="bg-white p-1 md:p-1.5 rounded-lg md:rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
                                {/* <img
                                    src={logo}
                                    alt='PharmaShare Logo'
                                    className='h-6 sm:h-7 md:h-9 w-auto object-contain drop-shadow-sm'
                                /> */}
                            </div>
                            {/* YAHAN FIX KIYA HAI: hidden class hata di aur text-lg add kiya mobile ke liye */}
                            <span className="text-lg sm:text-xl md:text-2xl font-extrabold bg-gradient-to-r from-purple-800 to-indigo-600 bg-clip-text text-transparent tracking-tight">
                                PharmaShare
                            </span>
                        </Link>
                    </motion.div>

                    {/* Search Bar (Desktop) */}
                    <div className='hidden lg:block flex-1 max-w-2xl mx-auto'>
                        <Search />
                    </div>

                    {/* Action Buttons Section */}
                    <div className='flex items-center gap-2 md:gap-5'>
                        
                        {/* Wishlist Button */}
                        <button 
                            className='hidden md:flex items-center justify-center w-11 h-11 text-slate-500 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all duration-300 hover:shadow-sm border border-transparent hover:border-rose-100'
                            onClick={() => navigate('/wishlist')}
                            title="Wishlist"
                        >
                            <FaHeart size={20} className="transition-transform hover:scale-110" />
                        </button>
                        
                        {/* Mobile User Icon */}
                        <button 
                            className='text-slate-600 hover:text-purple-600 hover:bg-purple-50 p-2 rounded-full transition-all duration-300 lg:hidden border border-transparent hover:border-purple-100' 
                            onClick={handleMobileUser}
                        >
                            <FaRegCircleUser size={20} />
                        </button>

                        {/* Desktop Actions */}
                        <div className='hidden lg:flex items-center gap-4'>
                            {user?._id ? (
                                <div className='relative' ref={userMenuRef}>
                                    <motion.button 
                                        whileHover={{ y: -1 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => setOpenUserMenu(prev => !prev)} 
                                        className={`flex select-none items-center gap-3 cursor-pointer font-medium px-4 py-2 rounded-full transition-all duration-300 border ${openUserMenu ? 'bg-purple-50 border-purple-200 text-purple-700' : 'bg-white border-slate-200 text-slate-700 hover:border-purple-300 hover:shadow-sm'}`}
                                    >
                                        <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-full flex items-center justify-center shadow-inner">
                                            <FaUser size={12} className="text-white" />
                                        </div>
                                        <span className="text-sm font-semibold">{user?.name?.split(' ')[0] || 'Account'}</span>
                                        <motion.span
                                            animate={{ rotate: openUserMenu ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <FaChevronDown size={12} className="opacity-70" />
                                        </motion.span>
                                    </motion.button>

                                    {/* Premium User Menu Dropdown */}
                                    <AnimatePresence>
                                        {openUserMenu && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.2 }}
                                                className='absolute right-0 top-14 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100/80 p-2 origin-top-right z-50'
                                            >
                                                <div className="px-4 py-3 border-b border-slate-100 mb-2 bg-slate-50/50 rounded-t-xl">
                                                    <p className="font-bold text-slate-900 text-sm">{user?.name || 'User'}</p>
                                                    <p className="text-xs text-slate-500 truncate mt-0.5">{user?.email || 'user@example.com'}</p>
                                                </div>
                                                <UserMenu close={handleCloseUserMenu} />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <motion.button 
                                    whileHover={{ y: -1 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={redirectToLoginPage} 
                                    className='text-sm font-bold text-slate-700 hover:text-white px-6 py-2.5 rounded-full border border-slate-300 hover:border-purple-600 hover:bg-purple-600 transition-all duration-300 shadow-sm'
                                >
                                    Sign In
                                </motion.button>
                            )}

                            {/* Premium Cart Button */}
                            <motion.button 
                                whileHover={{ y: -2, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleCartClick} 
                                className='group relative flex items-center gap-3 bg-slate-900 hover:bg-black text-white px-5 py-2.5 rounded-full shadow-lg shadow-slate-900/20 transition-all duration-300 border border-slate-800'
                            >
                                <div className='relative flex items-center justify-center bg-white/10 p-1.5 rounded-full'>
                                    <BsCart4 size={18} className="transition-transform group-hover:scale-110" />
                                    {/* Animated Badge */}
                                    <AnimatePresence>
                                        {totalQty > 0 && (
                                            <motion.span 
                                                initial={{ scale: 1 }}
                                                animate={{ scale: 1 }}
                                                exit={{ scale: 0 }}
                                                className="absolute -top-1.5 -right-1.5 bg-purple-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-md ring-2 ring-slate-900"
                                            >
                                                {totalQty}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>
                                
                                <div className='font-semibold text-sm text-left leading-tight pr-1'>
                                    {cartItem[0] ? (
                                        <div className="flex flex-col">
                                            <span className='text-[9px] text-slate-300 uppercase tracking-wider font-bold'>
                                                {totalQty} Item{totalQty > 1 ? 's' : ''}
                                            </span>
                                            <span className="font-bold tracking-tight">{DisplayPriceInRupees(totalPrice)}</span>
                                        </div>
                                    ) : (
                                        <span className="tracking-wide">Cart</span>
                                    )}
                                </div>
                            </motion.button>
                        </div>

                        {/* Mobile Cart Button */}
                        <motion.button 
                            whileTap={{ scale: 0.95 }}
                            onClick={handleCartClick} 
                            className='relative lg:hidden flex items-center justify-center w-10 h-10 bg-slate-900 text-white rounded-full shadow-md'
                        >
                            <BsCart4 size={18} />
                            {totalQty > 0 && (
                                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center ring-2 ring-white">
                                    {totalQty}
                                </span>
                            )}
                        </motion.button>
                    </div>
                </div>
            )}

            {/* Mobile Search Bar Section */}
            <div className='container mx-auto px-4 py-3 lg:hidden bg-white/90 backdrop-blur-xl border-t border-slate-100'>
                <Search />
            </div>

            {/* Cart Sidebar Render */}
            <AnimatePresence>
                {openCartSection && (
                    <DisplayCartItem close={() => setOpenCartSection(false)} />
                )}
            </AnimatePresence>
        </motion.header>
    )
}

export default Header