import React, { useState } from 'react'
import { FaRegUserCircle } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import AxiosToastError from '../utils/AxiosToastError'
import { updatedAvatar } from '../store/userSlice'
import { IoClose } from "react-icons/io5";
import { FiCamera } from "react-icons/fi"; // Professional camera icon
import toast from 'react-hot-toast'

const UserProfileAvatarEdit = ({ close }) => {
    const user = useSelector(state => state.user)
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    const handleUploadAvatarImage = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('avatar', file); // Must match backend `upload.single('avatar')`

        try {
            setLoading(true);

            const response = await Axios({
                ...SummaryApi.uploadAvatar, 
                data: formData
            });

            const avatarUrl = response?.data?.data?.avatar || ""; 

            if (avatarUrl) {
                dispatch(updatedAvatar(avatarUrl)); // Redux update
                toast.success("Profile picture updated successfully!");
                if (close) close(); // Auto close modal on successful upload
            } else {
                console.warn("Avatar URL missing in response:", response);
            }

        } catch (error) {
            AxiosToastError(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        // 1. Premium Backdrop Blur (Matches all other modals)
        <section className='fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4'>
            
            {/* 2. Compact & Sleek Container */}
            <div className='bg-white w-full max-w-sm rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden animate-fade-in-up p-6 relative'>
                
                {/* Close Button */}
                <button 
                    onClick={close} 
                    className='absolute top-4 right-4 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors duration-200'
                >
                    <IoClose size={22}/>
                </button>

                <h2 className='text-lg font-bold text-slate-800 text-center mb-6'>
                    Profile Picture
                </h2>

                <div className="flex flex-col items-center justify-center">
                    {/* 3. Luxury Avatar Preview Circle */}
                    <div className='w-28 h-28 bg-slate-100 border-4 border-slate-50 flex items-center justify-center rounded-full overflow-hidden shadow-inner relative group mb-6'>
                        {user.avatar ? (
                            <img 
                                alt={user.name || "User Avatar"}
                                src={user.avatar}
                                className='w-full h-full object-cover'
                            />
                        ) : (
                            <FaRegUserCircle size={80} className="text-slate-300" />
                        )}

                        {/* Camera Hover Overlay Effect */}
                        <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <FiCamera size={24} className="text-white" />
                        </div>
                    </div>

                    {/* 4. Action Form */}
                    <form onSubmit={handleSubmit} className="w-full">
                        <label htmlFor='uploadProfile' className='block w-full'>
                            <div className='w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-xl cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]'>
                                {loading ? "Uploading..." : "Upload New Photo"}
                            </div>
                            <input 
                                onChange={handleUploadAvatarImage} 
                                type='file' 
                                id='uploadProfile' 
                                className='hidden' 
                                accept="image/*"
                            />
                        </label>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default UserProfileAvatarEdit