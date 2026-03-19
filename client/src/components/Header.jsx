
import React from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import { useRef } from 'react'

const Header = () => {

  const {setInput, input} = useAppContext()
  const inputRef = useRef()

  const onSubmitHandler = async (e)=>{
    e.preventDefault();
    setInput(inputRef.current.value)
}

const onClear = () => {
  setInput('')
  inputRef.current.value = ''
}

  return (
    <div className='px-6 sm:px-12 xl:px-24 relative max-w-7xl mx-auto'>
  <div className='text-center mt-14 mb-10'>

    <div className='inline-flex items-center justify-center gap-3 px-5 py-1.5 mb-5 border border-primary/40 bg-primary/10 rounded-full text-sm'>
      <p>New: AI feature integrated</p>
      <img src={assets.star_icon} className='w-2.5' alt="" />
    </div>

    <h1 className='text-3xl sm:text-5xl font-semibold leading-tight text-gray-700'>
      Welcome to <span className='text-primary'>NexusBlog</span>
    </h1>

    <p className='my-6 max-w-2xl mx-auto text-sm sm:text-base text-gray-500'>
      Discover thoughtful Perspectives
    </p>

    <form onSubmit={onSubmitHandler} className='flex max-w-lg mx-auto border border-gray-700 bg-gray-900 rounded overflow-hidden'>
      <input ref={inputRef}
        type="text"
        placeholder='Search for blogs'
        required
        className='w-full px-4 py-2 outline-none text-sm'
      />
      <button
        type="submit"
        className='bg-primary text-white px-6 py-2 m-1 rounded text-sm hover:scale-105 transition'
      >
        Search
      </button>
    </form>
  </div>

  <div className='text-center'>
  {
    input && <button onClick={onClear} className='border font-light text-xs
    py-1 px-3 rounded-sm shadow-custom-sm cursor-pointer'>Clear Search</button>
  }
</div>

  <img
    src={assets.gradientBackground}
    alt=""
    className='absolute top-0 left-0 w-full opacity-40 -z-10'
  />
</div>

  )
}

export default Header
