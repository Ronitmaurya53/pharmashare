import React, { useEffect, useState } from 'react'
import { useGlobalContext } from '../provider/GlobalProvider'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError'
import Loading from './Loading'
import { useSelector } from 'react-redux'
import { FaMinus, FaPlus } from "react-icons/fa6";

const AddToCartButton = ({ data }) => {
    const { fetchCartItem, updateCartItem, deleteCartItem } = useGlobalContext()
    const [loading, setLoading] = useState(false)
    const cartItem = useSelector(state => state.cartItem.cart)
    const [isAvailableCart, setIsAvailableCart] = useState(false)
    const [qty, setQty] = useState(0)
    const [cartItemDetails, setCartItemsDetails] = useState()

    const handleADDTocart = async (e) => {
        e.preventDefault()
        e.stopPropagation()

        try {
            setLoading(true)

            const response = await Axios({
                ...SummaryApi.addTocart,
                data: {
                    productId: data?._id
                }
            })

            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                if (fetchCartItem) {
                    fetchCartItem()
                }
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    //checking this item in cart or not
    useEffect(() => {
        const checkingitem = cartItem.some(item => item.productId._id === data._id)
        setIsAvailableCart(checkingitem)

        const product = cartItem.find(item => item.productId._id === data._id)
        setQty(product?.quantity)
        setCartItemsDetails(product)
    }, [data, cartItem])


    const increaseQty = async (e) => {
        e.preventDefault()
        e.stopPropagation()
    
        const response = await updateCartItem(cartItemDetails?._id, qty + 1)
        
        if (response.success) {
            toast.success("Item added")
        }
    }

    const decreaseQty = async (e) => {
        e.preventDefault()
        e.stopPropagation()

        if (qty === 1) {
            deleteCartItem(cartItemDetails?._id)
        } else {
            const response = await updateCartItem(cartItemDetails?._id, qty - 1)

            if (response.success) {
                toast.success("Item removed")
            }
        }
    }

    return (
        // Wrapper ko ek fixed height (h-9) di hai taaki Add se Qty mein badalte waqt layout jump na kare
        <div className='w-full max-w-[120px] h-9 sm:h-10'>
            {
                isAvailableCart ? (
                    // Premium Pill-Shaped Quantity Selector
                    <div className='flex items-center justify-between w-full h-full bg-emerald-50 border border-emerald-200 rounded-full overflow-hidden shadow-sm transition-all duration-300'>
                        
                        <button 
                            onClick={decreaseQty} 
                            className='flex items-center justify-center h-full w-1/3 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 active:bg-emerald-200 transition-colors'
                        >
                            <FaMinus size={12} />
                        </button>

                        <p className='flex-1 w-full font-bold text-sm text-emerald-800 text-center flex items-center justify-center select-none'>
                            {qty}
                        </p>

                        <button 
                            onClick={increaseQty} 
                            className='flex items-center justify-center h-full w-1/3 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 active:bg-emerald-200 transition-colors'
                        >
                            <FaPlus size={12} />
                        </button>
                        
                    </div>
                ) : (
                    // Premium "Add" Button
                    <button 
                        onClick={handleADDTocart} 
                        className='w-full h-full bg-emerald-600 text-white font-medium text-sm sm:text-base rounded-full shadow-sm hover:bg-emerald-700 hover:shadow-md active:scale-95 transition-all duration-200 flex items-center justify-center'
                    >
                        {loading ? <Loading /> : "Add"}
                    </button>
                )
            }
        </div>
    )
}

export default AddToCartButton