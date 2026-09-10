import React from 'react'
import UserMenu from '../components/UserMenu'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Dashboard = () => {
  const user = useSelector(state => state.user)

  return (
   
    <section className='bg-slate-50 min-h-screen py-8 text-slate-800'>
       
        <div className='container mx-auto px-4 lg:px-8 grid lg:grid-cols-[280px,1fr] gap-6 lg:gap-8'>
            
            
            <aside className='sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto hidden lg:block bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-5'>
                <UserMenu />
            </aside>

            {/* RIGHT CONTENT */}
            {/* 4. Content area ko bhi soft shadow aur rounded corners ke saath premium banaya */}
            <main className='bg-white min-h-[75vh] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6 lg:p-10'>
                <Outlet />
            </main>
            
        </div>
    </section>
  )
}

export default Dashboard