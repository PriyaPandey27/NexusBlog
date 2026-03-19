import React from 'react'
import { assets, footer_data  } from '../assets/assets'


const Footer = () => {
 return (
 <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/3'>
  <div className='flex flex-col md:flex-row items-start justify-between gap-10
  py-10 border-b border-gray-700/50 text-gray-400'>

    <div>
      <div className='text-2xl sm:text-3xl font-bold tracking-tight'>
        <span className='text-white'>Nexus</span><span className='text-primary'>Blog</span>
      </div>
      <p className='max-w-[410px] mt-6'>Lorem ipsum dolor sit amet
      consectetur, adipisicing elit. Rerum unde quaerat eveniet cumque
      accusamus atque qui error quo enim fugiat?</p>
    </div>

    <div className='flex flex-wrap justify-between w-full md:w-[45%] gap-5'>
  {footer_data.map((section, index)=> (
    <div key={index}>
      <h3 className='font-semibold text-base text-white md:mb-5
      mb-2'>{section.title}</h3>
      <ul className='text-sm space-y-1'>
        {section.links.map((link, i)=> (
          <li key={i}>
            <a href="#" className='hover:underline transition hover:text-white'>
              {link}</a>
          </li>
        ))}
      </ul>
    </div>
  ))}
</div>

</div>
    <p className='py-4 text-center text-sm md:text-base text-gray-500/
    80'>Copyright 2025 © NexusBlog - All Right Reserved.</p>
  </div>
)
}

export default Footer
