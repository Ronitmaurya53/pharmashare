import React from 'react'
import { IoClose } from 'react-icons/io5'
import { Link, useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../provider/GlobalProvider'
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import { FaCaretRight, FaBasketShopping } from "react-icons/fa6";
import { useSelector } from 'react-redux'
import AddToCartButton from './AddToCartButton'
import { pricewithDiscount } from '../utils/PriceWithDiscount'
import imageEmpty from '../assets/empty_cart.webp'
import toast from 'react-hot-toast'

const DisplayCartItem = ({ close }) => {
    const { notDiscountTotalPrice, totalPrice, totalQty } = useGlobalContext()
    const cartItem = useSelector(state => state.cartItem.cart)
    const user = useSelector(state => state.user)
    const navigate = useNavigate()

    const redirectToCheckoutPage = () => {
        if (user?._id) {
            navigate("/checkout")
            if (close) {
                close()
            }
            return
        }
        toast.error("Please Login to proceed")
    }

    return (
        // 1. Smooth Overlay (Backdrop Blur)
        <section className='fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-sm flex justify-end transition-all duration-300'>
            
            {/* 2. Premium Sidebar Drawer */}
            <div className='bg-slate-50 w-full max-w-md h-[100dvh] flex flex-col shadow-2xl animate-fade-in-up md:animate-none'>
                
                {/* 3. Sleek Header */}
                <div className='bg-white px-5 py-4 flex items-center justify-between border-b border-slate-100 shrink-0'>
                    <div className='flex items-center gap-2'>
                        <h2 className='text-lg font-bold text-slate-800'>My Cart</h2>
                        {totalQty > 0 && (
                            <span className='bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full'>
                                {totalQty} Item{totalQty > 1 ? 's' : ''}
                            </span>
                        )}
                    </div>
                    <button 
                        onClick={close} 
                        className='p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-full transition-colors'
                    >
                        <IoClose size={24} />
                    </button>
                </div>

                {/* 4. Scrollable Content Area */}
                <div className='flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200'>
                    {cartItem[0] ? (
                        <div className='p-4 space-y-4'>
                            
                            {/* Premium Savings Banner */}
                            {notDiscountTotalPrice - totalPrice > 0 && (
                                <div className='flex items-center justify-between px-4 py-3 bg-emerald-50 border border-emerald-100 rounded-xl shadow-sm'>
                                    <p className='text-emerald-700 font-semibold text-sm flex items-center gap-2'>
                                        ✨ Total Savings
                                    </p>
                                    <p className='text-emerald-700 font-bold'>
                                        {DisplayPriceInRupees(notDiscountTotalPrice - totalPrice)}
                                    </p>
                                </div>
                            )}

                            {/* Cart Items List */}
                            <div className='space-y-3'>
                                {cartItem.map((item, index) => (
                                    <div 
                                        key={item?._id + "cartItemDisplay"} 
                                        className='flex gap-4 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]'
                                    >
                                        {/* Image Container with blend mode */}
                                        <div className='w-16 h-16 sm:w-20 sm:h-20 bg-slate-50 rounded-xl p-1 shrink-0 flex items-center justify-center border border-slate-100'>
                                            <img
                                                src={item?.productId?.image[0]}
                                                alt={item?.productId?.name}
                                                className='w-full h-full object-contain mix-blend-multiply'
                                            />
                                        </div>
                                        
                                        {/* Item Details */}
                                        <div className='flex flex-col justify-between flex-1 py-0.5'>
                                            <div>
                                                <p className='text-sm sm:text-base font-semibold text-slate-800 line-clamp-2 leading-tight'>
                                                    {item?.productId?.name}
                                                </p>
                                                <p className='text-xs text-slate-500 mt-1'>
                                                    {item?.productId?.unit}
                                                </p>
                                            </div>
                                            
                                            <div className='flex items-end justify-between mt-2'>
                                                <div className='flex flex-col'>
                                                    <p className='font-bold text-slate-900'>
                                                        {DisplayPriceInRupees(pricewithDiscount(item?.productId?.price, item?.productId?.discount))}
                                                    </p>
                                                    {Boolean(item?.productId?.discount) && (
                                                        <p className='text-[10px] sm:text-xs text-slate-400 line-through'>
                                                            {DisplayPriceInRupees(item?.productId?.price)}
                                                        </p>
                                                    )}
                                                </div>
                                                {/* Re-using your newly upgraded Pill-shaped AddToCartButton */}
                                                <div className='w-[85px]'>
                                                    <AddToCartButton data={item?.productId} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* 5. Premium Receipt / Bill Summary */}
                            <div className='bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] mt-6'>
                                <h3 className='font-bold text-slate-800 mb-4'>Bill Summary</h3>
                                
                                <div className='space-y-3 text-sm text-slate-600'>
                                    <div className='flex justify-between'>
                                        <p>Item Total</p>
                                        <p className='flex gap-2 items-center'>
                                            {notDiscountTotalPrice !== totalPrice && (
                                                <span className='line-through text-slate-400 text-xs'>
                                                    {DisplayPriceInRupees(notDiscountTotalPrice)}
                                                </span>
                                            )}
                                            <span className='font-medium text-slate-700'>
                                                {DisplayPriceInRupees(totalPrice)}
                                            </span>
                                        </p>
                                    </div>
                                    
                                    <div className='flex justify-between'>
                                        <p>Delivery Charge</p>
                                        <p className='text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded'>Free</p>
                                    </div>
                                </div>

                                {/* Dashed Line for Receipt Effect */}
                                <div className='border-t border-dashed border-slate-200 my-4'></div>
                                
                                <div className='flex items-center justify-between font-bold text-lg text-slate-900'>
                                    <p>Grand Total</p>
                                    <p>{DisplayPriceInRupees(totalPrice)}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        // 6. Premium Empty Cart State
                        <div className='flex flex-col justify-center items-center h-full p-8 text-center'>
                            <div className='w-48 h-48 mb-6 opacity-80'>
                                <img
                                    src={imageEmpty}
                                    alt="Empty Cart"
                                    className='w-full h-full object-contain'
                                />
                            </div>
                            <h3 className='text-lg font-bold text-slate-800 mb-2'>Your cart is empty</h3>
                            <p className='text-slate-500 text-sm mb-6'>Looks like you haven't added any medicines to your cart yet.</p>
                            <button 
                                onClick={close} 
                                className='bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3 rounded-xl transition-all shadow-sm active:scale-95'
                            >
                                Browse Medicines
                            </button>
                        </div>
                    )}
                </div>

                {/* 7. Sticky Checkout Footer */}
                {cartItem[0] && (
                    <div className='bg-white p-4 border-t border-slate-100 shrink-0 pb-safe'>
                        <button 
                            onClick={redirectToCheckoutPage} 
                            className='w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-between'
                        >
                            <div className='flex flex-col text-left'>
                                <span className='text-xs text-emerald-100 font-medium'>To Pay</span>
                                <span>{DisplayPriceInRupees(totalPrice)}</span>
                            </div>
                            <div className='flex items-center gap-1'>
                                Proceed to Checkout
                                <FaCaretRight size={18} />
                            </div>
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}

export default DisplayCartItem