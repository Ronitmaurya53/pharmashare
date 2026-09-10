import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaHeart } from "react-icons/fa6"; // Ensure you are using fa6

const Footer = () => {
    // Dynamic year generation
    const currentYear = new Date().getFullYear();

    return (
        <footer className='bg-white border-t border-slate-200 pt-8 pb-8 sm:pb-10 mt-auto'>
            <div className='container mx-auto px-4 lg:px-8'>
                
                <div className='flex flex-col lg:flex-row items-center justify-between gap-6'>
                    
                    {/* Brand & Copyright Info */}
                    <div className='flex flex-col items-center lg:items-start gap-1'>
                        <h2 className='text-xl font-extrabold text-emerald-600 tracking-tight'>
                            PharmaShare
                        </h2>
                        <p className='text-slate-500 text-sm font-medium'>
                            © {currentYear} All Rights Reserved.
                        </p>
                    </div>

                    {/* Premium Touch: "Made with love" text (Visible on Desktop) */}
                    <div className='hidden lg:flex items-center text-sm font-medium text-slate-400'>
                        Built with <FaHeart className="text-rose-500 mx-1.5 animate-pulse" /> for a healthier world
                    </div>

                    {/* Social Icons */}
                    <div className='flex items-center gap-4'>
                        
                        {/* Facebook */}
                        <a 
                            href='#' 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                            className='w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 hover:scale-110 transition-all duration-300 shadow-sm hover:shadow'
                        >
                            <FaFacebook size={18}/>
                        </a>
                        
                        {/* Instagram */}
                        <a 
                            href='https://www.instagram.com/ronit_maurya_?igsh=emhhdWxrYmJ4c3pn' 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className='w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-pink-50 hover:text-pink-600 hover:scale-110 transition-all duration-300 shadow-sm hover:shadow'
                        >
                            <FaInstagram size={18}/>
                        </a>
                        
                        {/* LinkedIn */}
                        <a 
                            href='https://www.linkedin.com/in/ronit-maurya-12b75727b' 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className='w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-sky-50 hover:text-sky-600 hover:scale-110 transition-all duration-300 shadow-sm hover:shadow'
                        >
                            <FaLinkedin size={18}/>
                        </a>

                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer