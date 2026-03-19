import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext';


const Navbar = () => {

   
    const {navigate, token} = useAppContext();

  return (
    <div className='flex justify-between items-center py-5 px-6 sm:px-12 xl:px-24 max-w-7xl mx-auto'>
  <div onClick={() => navigate('/')} className='cursor-pointer text-2xl sm:text-3xl font-bold tracking-tight'>
    <span className='text-white'>Nexus</span><span className='text-primary'>Blog</span>
  </div>

  <button
    onClick={() => navigate('/admin')}
    className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-6 py-2.5'
  >
    {token ? 'Dashboard' : 'Login'}
    <img src={assets.arrow} className='w-3' alt="arrow" />
  </button>
</div>

  )
}

export default Navbar
