import React from 'react'

// className as a prop add kiya hai taaki zaroorat padne par iski margin change ki ja sake
const Divider = ({ className = "" }) => {
  return (
    <div 
      className={`h-[1px] w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent my-4 sm:my-6 ${className}`}
      aria-hidden="true" 
    ></div>
  )
}

export default Divider