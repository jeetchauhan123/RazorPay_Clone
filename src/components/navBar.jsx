import React from 'react'
import ytb from '../assets/raz.png'
import icon from '../assets/india-flag-icon.svg'
import menu from '../assets/menu.svg'


const navBar = () => {
  return (
    <nav className='bg-[#030634]'>
        <div className='w-10/12 relative max-w-[1080px] mx-auto flex justify-between items-center px-2'>

            <a href="/" className='cursor-pointer py-6 pr-7 '>
                <img 
                src={ytb} 
                alt='YouTube' 
                className='h-[30px] w-[125px] rounded-md' />
            </a>

            <ul className=' items-center space-x-6 hidden lg:flex'>
                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Payments</a>
                    <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div>
                </li>

                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Banking</a>
                    <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div>
                </li>

                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Corporate Card</a>
                    {/* <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div> */}
                </li>

                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Payroll</a>
                    {/* <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div> */}
                </li>

                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Resources</a>
                    <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div>
                </li>

                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Support</a>
                    <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div>
                </li>

                <li className='text-white font-["Mulish",sans-serif] py-7 hover:text-[#2b84ea] cursor-pointer transition-all duration-200 relative group'>
                    <a href="#">Pricing</a>
                    <div className='absolute bottom-0 w-full h-1 bg-[#2b84ea] opacity-0 group-hover:opacity-100 transition-all duration-200'></div>
                </li>
            </ul>

            <div className='flex items-center space-x-2'>
                <img src={icon} alt="India" width={'28px'} height={'20px'} className='hidden lg:block'/>
                <button className='py-3 px-5 font-["Mulish",sans-serif] text-white border-[#2b84ea] border rounded-sm text-sm font-bold cursor-pointer'>Log in</button>

                <button className='py-3 px-4 font-["Mulish",sans-serif] rounded-sm text-sm font-bold bg-white text-[#2b84eab9]  transition-all duration-200 hover:text-[#2b84ea] cursor-pointer hidden lg:block'>Sign Up &#x2212;&gt;</button>

                <a href="">
                    <img src={menu} alt="" width={'20px'} className='block lg:hidden'/>
                </a>

            </div>
            
        </div>
    </nav>
    
  )
}

export default navBar
