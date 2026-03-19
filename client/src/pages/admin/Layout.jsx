import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {



  const {axios, setToken, navigate} = useAppContext()

const logout = () =>{
    localStorage.removeItem('token');
    axios.defaults.headers.common['Authorization'] = null;
    setToken(null)
    navigate('/')
}

  return (
    <>

<div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12
  border-b border-gray-800'>
  <div onClick={() => navigate('/')} className='cursor-pointer text-2xl sm:text-3xl font-bold tracking-tight'>
    <span className='text-white'>Nexus</span><span className='text-primary'>Blog</span>
  </div>
  <button onClick={logout} className='text-sm px-8 py-2 bg-primary text-white
  rounded-full cursor-pointer'>Logout</button>
</div>

<div className='flex h-[calc(100vh-70px)]'>
  <Sidebar/>
  <Outlet/>
</div>

    </>
  )
}

export default Layout
