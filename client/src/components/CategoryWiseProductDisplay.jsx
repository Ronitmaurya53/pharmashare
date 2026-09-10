import React, { useEffect, useRef, useState } from 'react'
import { Link, } from 'react-router-dom'
import AxiosToastError from '../utils/AxiosToastError'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import CardLoading from './CardLoading'
import CardProduct from './CardProduct'
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { useSelector } from 'react-redux'
import { valideURLConvert } from '../utils/valideURLConvert'

const CategoryWiseProductDisplay = ({ id, name }) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const containerRef = useRef()
    const subCategoryData = useSelector(state => state.product.allSubCategory)
    const loadingCardNumber = new Array(6).fill(null)

    const fetchCategoryWiseProduct = async () => {
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.getProductByCategory,
                data: {
                    id: id
                }
            })

            const { data: responseData } = response

            if (responseData.success) {
                setData(responseData.data)
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCategoryWiseProduct()
    }, [id])

    const handleScrollRight = () => {
        containerRef.current.scrollLeft += 300 
    }

    const handleScrollLeft = () => {
        containerRef.current.scrollLeft -= 300
    }

    const handleRedirectProductListpage = () => {
        const subcategory = subCategoryData.find(sub => {
            const filterData = sub.category.some(c => {
                return c._id === id
            })
            return filterData ? true : null
        })
        const url = `/${valideURLConvert(name)}-${id}/${valideURLConvert(subcategory?.name)}-${subcategory?._id}`
        return url
    }

    const redirectURL = handleRedirectProductListpage()

    return (
        <div className="mb-8">
            
            {/* 1. Premium Section Header */}
            <div className='container mx-auto px-4 lg:px-8 mb-4 flex items-center justify-between gap-4'>
                {/* FIX: text-slate-800 ki jagah text-white lagaya taaki dark background pe chamke */}
                <h3 className='font-extrabold text-white text-lg md:text-2xl capitalize tracking-tight'>
                    {name}
                </h3>
                {/* FIX: 'See All' ko text-emerald-400 kiya taaki wo bhi clear dikhe */}
                <Link 
                    to={redirectURL} 
                    className='group flex items-center gap-1 text-sm md:text-base font-semibold text-emerald-400 hover:text-emerald-300 transition-colors'
                >
                    See All 
                    <FaAngleRight className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
            </div>
            
            {/* 2. Scrollable Container Wrapper */}
            <div className='relative flex items-center container mx-auto px-4 lg:px-8 group/slider'>
                
                {/* Product List */}
                <div 
                    className='flex gap-4 md:gap-6 lg:gap-8 overflow-x-auto scrollbar-none scroll-smooth py-4 px-1 w-full' 
                    ref={containerRef}
                >
                    {loading ? (
                        loadingCardNumber.map((_, index) => (
                            <CardLoading key={"CategorywiseProductDisplay123" + index} />
                        ))
                    ) : (
                        data.map((p, index) => (
                            <CardProduct
                                data={p}
                                key={p._id + "CategorywiseProductDisplay" + index}
                            />
                        ))
                    )}
                </div>

                {/* 3. Premium Glassmorphism Navigation Arrows (Desktop Only) */}
                <div className='absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full hidden lg:flex justify-between px-2 pointer-events-none'>
                    
                    {/* Left Arrow */}
                    <button 
                        onClick={handleScrollLeft} 
                        className='pointer-events-auto opacity-0 group-hover/slider:opacity-100 z-10 -ml-4 bg-white/90 backdrop-blur-md border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.12)] text-slate-600 hover:text-emerald-600 hover:scale-110 text-xl p-3.5 rounded-full transition-all duration-300'
                    >
                        <FaAngleLeft />
                    </button>
                    
                    {/* Right Arrow */}
                    <button 
                        onClick={handleScrollRight} 
                        className='pointer-events-auto opacity-0 group-hover/slider:opacity-100 z-10 -mr-4 bg-white/90 backdrop-blur-md border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.12)] text-slate-600 hover:text-emerald-600 hover:scale-110 text-xl p-3.5 rounded-full transition-all duration-300'
                    >
                        <FaAngleRight />
                    </button>
                    
                </div>
            </div>
        </div>
    )
}

export default CategoryWiseProductDisplay