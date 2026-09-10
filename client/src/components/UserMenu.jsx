import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Divider from './Divider'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import { logout } from '../store/userSlice'
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError'
import isAdmin from '../utils/isAdmin'

// Importing beautiful icons for the menu
import { 
  HiOutlineExternalLink, 
  HiOutlineViewGrid, 
  HiOutlineViewList, 
  HiOutlineUpload, 
  HiOutlineCube, 
  HiOutlineShoppingBag, 
  HiOutlineLocationMarker, 
  HiOutlineLogout 
} from "react-icons/hi";

const UserMenu = ({ close }) => {
   const user = useSelector((state) => state.user)
   const dispatch = useDispatch()
   const navigate = useNavigate()

   const handleLogout = async () => {
        try {
          const response = await Axios({
             ...SummaryApi.logout
          })
          if (response.data.success) {
            if (close) close();
            dispatch(logout())
            localStorage.clear()
            toast.success(response.data.message)
            navigate("/")
          }
        } catch (error) {
          console.log(error)
          AxiosToastError(error)
        }
   }

   const handleClose = () => {
      if (close) close();
   }

   // Premium styling classes for consistent clean code
   const linkStyle = "flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-slate-600 rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 active:scale-[0.98]";
   const iconClass = "text-slate-400 group-hover:text-emerald-600 transition-colors";

  return (
    // 1. Clean Container (Shadows are handled by the parent Header now)
    <div className="bg-white min-w-[260px] flex flex-col">
        
        {/* 2. Premium Profile Section */}
        <div className="mb-2 px-3 pt-2">
            <div className='text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-2'>
                My Account
            </div>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                    <span className='text-base font-bold text-slate-800 max-w-[140px] truncate'>
                        {user.name || user.mobile} 
                    </span>
                    {user.role === "ADMIN" && (
                        <span className='text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-200 shadow-sm'>
                            Admin
                        </span>
                    )}
                </div>
                
                {/* External Link Button */}
                <Link 
                    onClick={handleClose} 
                    to={"/dashboard/profile"} 
                    className='p-1.5 bg-slate-50 text-slate-400 rounded-full hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200'
                    title="Go to Profile"
                >
                    <HiOutlineExternalLink size={18} />
                </Link>
            </div>
        </div>

        <Divider className="my-2" />

        {/* 3. Menu Items Section */}
        <div className='grid gap-1 px-1 pb-1'>
            {isAdmin(user.role) && (
                <>
                    <Link onClick={handleClose} to={"/dashboard/category"} className={`group ${linkStyle}`}>
                        <HiOutlineViewGrid size={20} className={iconClass} />
                        Category
                    </Link>

                    <Link onClick={handleClose} to={"/dashboard/subcategory"} className={`group ${linkStyle}`}>
                        <HiOutlineViewList size={20} className={iconClass} />
                        Sub Category
                    </Link>

                    <Link onClick={handleClose} to={"/dashboard/upload-product"} className={`group ${linkStyle}`}>
                        <HiOutlineUpload size={20} className={iconClass} />
                        Upload Product
                    </Link>

                    <Link onClick={handleClose} to={"/dashboard/product"} className={`group ${linkStyle}`}>
                        <HiOutlineCube size={20} className={iconClass} />
                        Product
                    </Link>
                </>
            )}

            <Link onClick={handleClose} to={"/dashboard/myorders"} className={`group ${linkStyle}`}>
                <HiOutlineShoppingBag size={20} className={iconClass} />
                My Orders
            </Link>

            <Link onClick={handleClose} to={"/dashboard/address"} className={`group ${linkStyle}`}>
                <HiOutlineLocationMarker size={20} className={iconClass} />
                Save Address
            </Link>

            {/* 4. Logout Button (Destructive / Rose Theme) */}
            <button 
                onClick={handleLogout} 
                className="group flex items-center gap-3 px-3 py-2.5 mt-1 text-sm font-semibold text-rose-600 rounded-xl hover:bg-rose-50 transition-all duration-200 text-left w-full active:scale-[0.98]"
            >
                <HiOutlineLogout size={20} className="text-rose-400 group-hover:text-rose-600 transition-colors" />
                Log Out
            </button>
        </div>
    </div>
  )
}

export default UserMenu