import React, { useState } from 'react'
import { useGlobalContext } from '../provider/GlobalProvider'
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import AddAddress from '../components/AddAddress'
import { useSelector } from 'react-redux'
import AxiosToastError from '../utils/AxiosToastError'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js'

// Premium Icons for Checkout
import { FiMapPin, FiPlus, FiCreditCard, FiTruck, FiShield, FiCheckCircle } from "react-icons/fi";

const CheckoutPage = () => {
    const { notDiscountTotalPrice, totalPrice, totalQty, fetchCartItem, fetchOrder } = useGlobalContext()
    const [openAddress, setOpenAddress] = useState(false)
    const addressList = useSelector(state => state.addresses.addressList)
    const [selectAddress, setSelectAddress] = useState(0)
    const cartItemsList = useSelector(state => state.cartItem.cart)
    const navigate = useNavigate()

    const handleCashOnDelivery = async () => {
        try {
            toast.loading("Processing Order...", { id: "cod" })
            const response = await Axios({
                ...SummaryApi.CashOnDeliveryOrder,
                data: {
                    list_items: cartItemsList,
                    addressId: addressList[selectAddress]?._id,
                    subTotalAmt: totalPrice,
                    totalAmt: totalPrice,
                }
            })

            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message, { id: "cod" })
                if (fetchCartItem) fetchCartItem()
                if (fetchOrder) fetchOrder()
                navigate('/success', {
                    state: { text: "Order" }
                })
            }
        } catch (error) {
            AxiosToastError(error)
            toast.dismiss("cod")
        }
    }

    const handleOnlinePayment = async () => {
        try {
            toast.loading("Redirecting to Secure Payment...", { id: "stripe" })
            const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY
            const stripePromise = await loadStripe(stripePublicKey)

            const response = await Axios({
                ...SummaryApi.payment_url,
                data: {
                    list_items: cartItemsList,
                    addressId: addressList[selectAddress]?._id,
                    subTotalAmt: totalPrice,
                    totalAmt: totalPrice,
                }
            })

            const { data: responseData } = response

            stripePromise.redirectToCheckout({ sessionId: responseData.id })

            if (fetchCartItem) fetchCartItem()
            if (fetchOrder) fetchOrder()
            
            toast.dismiss("stripe")
        } catch (error) {
            AxiosToastError(error)
            toast.dismiss("stripe")
        }
    }

    return (
        <section className='bg-slate-50 min-h-[calc(100vh-80px)] py-8'>
            <div className='container mx-auto px-4 lg:px-8 max-w-6xl flex flex-col lg:flex-row gap-8 items-start'>
                
                {/* 1. Left Side: Address Selection */}
                <div className='w-full lg:w-2/3'>
                    <div className='flex items-center gap-2 mb-6'>
                        <h2 className='text-2xl font-extrabold text-slate-800 tracking-tight'>Checkout</h2>
                        <div className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                            <FiShield size={14} /> Secure
                        </div>
                    </div>

                    <h3 className='text-lg font-semibold text-slate-700 mb-4 flex items-center gap-2'>
                        <FiMapPin className="text-emerald-600" /> Select Delivery Address
                    </h3>
                    
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        {/* Address Cards */}
                        {addressList.map((address, index) => {
                            const isSelected = Number(selectAddress) === index;
                            
                            return (
                                <label 
                                    key={index} 
                                    htmlFor={"address" + index} 
                                    className={`
                                        ${!address.status ? "hidden" : "flex"} 
                                        cursor-pointer flex-col p-5 rounded-2xl border-2 transition-all duration-200 relative
                                        ${isSelected 
                                            ? "border-emerald-500 bg-emerald-50/50 shadow-md scale-[1.01]" 
                                            : "border-slate-200 bg-white hover:border-emerald-300 hover:shadow-sm"
                                        }
                                    `}
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex items-center gap-3">
                                            {/* Custom Radio Button */}
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? "border-emerald-500 bg-emerald-500" : "border-slate-300 bg-white"}`}>
                                                {isSelected && <FiCheckCircle size={14} className="text-white" />}
                                            </div>
                                            <span className="font-bold text-slate-800">Address {index + 1}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="pl-8 space-y-1 mt-1 text-sm text-slate-600 leading-relaxed">
                                        <p className="font-medium text-slate-800 line-clamp-1">{address.address_line}</p>
                                        <p>{address.city}, {address.state}</p>
                                        <p>{address.country} - <span className="font-semibold text-slate-700">{address.pincode}</span></p>
                                        <p className="mt-2 pt-2 border-t border-slate-200/60 font-medium">📞 {address.mobile}</p>
                                    </div>

                                    {/* Hidden actual radio input */}
                                    <input 
                                        id={"address" + index} 
                                        type='radio' 
                                        value={index} 
                                        checked={isSelected}
                                        onChange={(e) => setSelectAddress(e.target.value)} 
                                        name='address' 
                                        className="hidden"
                                    />
                                </label>
                            )
                        })}

                        {/* Add New Address Card */}
                        <div 
                            onClick={() => setOpenAddress(true)} 
                            className='border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-400 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 min-h-[200px] group'
                        >
                            <div className='bg-white p-3 rounded-full shadow-sm text-slate-400 group-hover:text-emerald-600 group-hover:bg-emerald-100 transition-colors mb-3'>
                                <FiPlus size={24} />
                            </div>
                            <p className='font-bold text-slate-600 group-hover:text-emerald-700'>
                                Add New Address
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. Right Side: Sticky Order Summary */}
                <div className='w-full lg:w-1/3 lg:sticky lg:top-24'>
                    <div className='bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden'>
                        
                        {/* Summary Header */}
                        <div className='bg-slate-50 px-6 py-4 border-b border-slate-100'>
                            <h3 className='text-lg font-bold text-slate-800'>Order Summary</h3>
                        </div>
                        
                        {/* Bill Details */}
                        <div className='p-6 space-y-4 text-sm text-slate-600'>
                            <div className='flex justify-between items-center'>
                                <p>Items Total ({totalQty})</p>
                                <p className='flex gap-2 items-center font-medium'>
                                    {notDiscountTotalPrice !== totalPrice && (
                                        <span className='line-through text-slate-400 text-xs'>
                                            {DisplayPriceInRupees(notDiscountTotalPrice)}
                                        </span>
                                    )}
                                    <span className="text-slate-800">{DisplayPriceInRupees(totalPrice)}</span>
                                </p>
                            </div>
                            
                            <div className='flex justify-between items-center'>
                                <p>Delivery Charge</p>
                                <p className='text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded'>Free</p>
                            </div>

                            {/* Divider */}
                            <hr className='border-dashed border-slate-200 my-2' />

                            {/* Grand Total */}
                            <div className='flex justify-between items-center text-lg font-extrabold text-slate-900'>
                                <p>Grand Total</p>
                                <p>{DisplayPriceInRupees(totalPrice)}</p>
                            </div>
                            
                            {/* Savings Tag */}
                            {notDiscountTotalPrice - totalPrice > 0 && (
                                <div className="text-center w-full mt-2">
                                    <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                                        You saved {DisplayPriceInRupees(notDiscountTotalPrice - totalPrice)} on this order! 🎉
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* 3. Action Buttons */}
                        <div className='p-6 pt-0 space-y-3'>
                            <button 
                                onClick={handleOnlinePayment}
                                className='w-full bg-emerald-600 text-white rounded-xl py-3.5 font-bold shadow-sm hover:bg-emerald-700 hover:shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2'
                            >
                                <FiCreditCard size={20} />
                                Pay Online Securely
                            </button>

                            <button 
                                onClick={handleCashOnDelivery}
                                className='w-full bg-white border-2 border-slate-200 text-slate-700 rounded-xl py-3.5 font-bold hover:border-slate-300 hover:bg-slate-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2'
                            >
                                <FiTruck size={20} />
                                Cash on Delivery
                            </button>
                        </div>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-4 flex items-center justify-center gap-4 text-slate-400 text-xs font-medium">
                        <span className="flex items-center gap-1"><FiShield /> 256-bit SSL</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><FiCheckCircle /> Authentic Meds</span>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {openAddress && (
                <AddAddress close={() => setOpenAddress(false)} />
            )}
        </section>
    )
}

export default CheckoutPage