import React from 'react'
import { useSelector } from 'react-redux'
import isAdmin from '../utils/isAdmin'

const AdminPermision = ({children}) => {
    const user = useSelector(state => state.user)

    return (
        <>
            {isAdmin(user?.role) ? (
                children
            ) : (
                // Luxury Centered Error Card
                <div className="flex items-center justify-center min-h-[60vh] bg-slate-50 px-4">
                    <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-8 max-w-md w-full text-center">
                        
                        {/* Red Lock Icon */}
                        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
                            <svg 
                                className="w-8 h-8 text-red-500" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth="2" 
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                />
                            </svg>
                        </div>
                        
                        {/* Text Content */}
                        <h2 className="text-xl font-bold text-slate-800 mb-2">
                            Access Restricted
                        </h2>
                        <p className="text-slate-500 text-sm mb-6">
                            Aapke paas is page ko dekhne ki admin permissions nahi hain. Kripya wapas pichle page par jayein.
                        </p>
                        
                        {/* Action Button */}
                        <button 
                            onClick={() => window.history.back()} 
                            className="w-full bg-slate-900 text-white px-6 py-2.5 rounded-lg hover:bg-slate-800 transition-colors duration-200 font-medium"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}

export default AdminPermision