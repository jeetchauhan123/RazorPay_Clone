import React from 'react'
import comp from '../assets/companies.png'
import './joinRazorpay.css'

function joinRazorpay() {
  return (
    <section className='bg-[#f5f8fe] relative pt-40 pb-12 -mt-[200px] -z-10'>    
        <div className='w-11/12 max-w-[1080px] mx-auto relative flex flex-col md:flex-row gap-5'>
            {/* left part */}
            <div className='flex flex-col justify-center w-full md:max-w-[calc(100%-500px)] '>
                <h2 className='font-bold text-2xl text-[#162f56]'>Join the 50,00,000+ business using Razorpay</h2>
                <div className='w-6 h-1 bg-[#61cea6] mt-3 mb-6'></div>
                <p className='font-["Mulish",sans-serif] opacity-80'>We make it easier for you to focus on building great products while we work on simplifying your payments. Become one of us by joining thousands of our happy users and simplify the online payment experience for your customers.</p>
                <p className='font-["Mulish",sans-serif] opacity-80 mt-6'>focus on your business while we handle the complexities of payments for you</p>
            </div>

            {/* right part */}
            <div className='h-[500px] w-[500px] relative mx-auto overflow-y-hidden'>
                <div className='absolute w-full h-[150px] top-0 bl1 z-30000'></div>

                <img src={comp} alt="" width={'500px'} className='absolute h-auto object-cover moveImg'/>
                
                <div className='absolute w-full h-[150px] bottom-0 bl2 z-40'></div>
            </div>
        </div>
    </section>
  )
}

export default joinRazorpay
