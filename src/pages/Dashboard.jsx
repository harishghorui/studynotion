import React, { useState } from 'react'
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/core/Dashboard/Sidebar';
import { useSelector } from 'react-redux';

function Dashboard() {

    const {loading: authLoading} = useSelector((state) => state.auth);
    const {loading: profileLoading} = useSelector((state) => state.auth);

    if(authLoading || profileLoading) {
        return (
            <div className='spinner'></div>
        )
    }
    
  return (
    <div className='relative flex min-h-[calc(100vh-3.5rem)] bg-richblack-400'>

        <Sidebar/>

        <div className='min-h-[calc(100vh-3.5rem)] overflow-x-hidden w-full bg-richblack-900 text-white'>
            <div className='mx-auto w-11/12 max-w-[1000px] py-10'>
                <Outlet />
            </div>
        </div>

    </div>
  )
}

export default Dashboard