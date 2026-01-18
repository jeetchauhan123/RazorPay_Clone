import React from 'react'
import dot from '../assets/BSdot.jpg'
import avtar from '../assets/img_avatar.png'
import quotes from '../assets/quotes.svg'
import logo from '../assets/company-logo.png'


function testimonial() {
  return (
    <section className='relative'>    
        <div className='w-11/12 max-w-[1300px] mx-auto relative py-20'>
            <img src={dot} alt="" className='absolute w-[200px] top-[8rem] left-[2rem] -z-10 opacity-10'/>
            <h2 className='font-["Mulish",sans-serif] font-bold text-2xl text-[#162f56] text-center'>An Experience <br />People Love To Talk About</h2>
            <div className='w-6 h-1 bg-[#61cea6] mt-3 mb-6 mx-auto'></div>

            {/* left button */}
            <button className='w-[100px] h-[100px] bg-[#f4f8ff] rounded-full absolute left-0 top-1/2 flex justify-center items-center'>
                <div className='w-[65%] h-[65%] bg-[#f4f8ff] rounded-full flex justify-center items-center mix-blend-multiply'>
                &#x276E;
                </div>
            </button>

            {/* right button */}
            <button className='w-[100px] h-[100px] bg-[#f4f8ff] rounded-full absolute right-0 top-1/2 flex justify-center items-center'>
                <div className='w-[65%] h-[65%] bg-[#f4f8ff] rounded-full flex justify-center items-center mix-blend-multiply'>
                &#x276F;
                </div>
            </button>

            {/* main content */}
            <div className='flex flex-col xl:flex-row max-w-[960px] items-center mx-auto my-20 space-x-[10rem]'>
                <img src={avtar} alt="" height={'320px'} width={'320px'} loading='lazy' className='rounded-xl'/>

                {/* right part */}
                <div className='max-w-[400px] flex flex-col'>
                    <img src={quotes} alt="" width={'35px'} height={'40px'} className='-mb-2 xl:order-1'/>
                    <p className='font-["Mulish",sans-serif] text-3xl font-extralight xl:order-1'>Readymade Closed Wallet Solution For Quick Refunds</p>
                    <a href="" className='text-[#818597] italic underline xl:order-1'>Learn More</a>
                    <h3 className='font-["Mulish",sans-serif] font-extrabold text-2xl -order-1 xl:order-1'>Lorem Ipsum.</h3>
                    <p className='font-["Mulish",sans-serif] font-medium xl:order-1'>CEO, XYZ Engineering Company</p>
                    <img src={logo} alt="" width={'80px'} height={'40px'} className='order-1'/>
                </div>
            </div>

            {/* 6 dot div */}
            <div className='w-full flex flex-row mx-auto space-x-2 justify-center'>
                <div className='h-[10px] w-[10px] bg-gray-300 rounded-full'></div>
                
                <div className='h-[10px] w-[10px] bg-[#4b94ed] rounded-full'></div>
                
                <div className='h-[10px] w-[10px] bg-gray-300 rounded-full'></div>
                
                <div className='h-[10px] w-[10px] bg-gray-300 rounded-full'></div>
                
                <div className='h-[10px] w-[10px] bg-gray-300 rounded-full'></div>
                
                <div className='h-[10px] w-[10px] bg-gray-300 rounded-full'></div>
                
            </div>

        </div>
    </section>
  )
}

export default testimonial
