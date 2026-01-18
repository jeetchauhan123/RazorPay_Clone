import React from 'react'
import ctaImg from '../assets/ctaImg.svg'

function cta() {
  return (
    <section className='w-full h-full relative mb-20 z-30'>
        <div 
        className='w-[100%] h-[120%] absolute bg-gradient-to-r from-[#1456b3] to-[#70b7f1] clip-triangle" -top-10' 
        style={{ clipPath: "polygon(0% 0%, 110% 50%, 0% 100%)" }}></div>
        <div
        className="absolute w-[15%] h-[30%] bg-[#70b7f1] right-0 top-60 -z-10"
        style={{ clipPath: "polygon(100% 0%, 0% 30%, 100% 100%)" }}
        ></div>
        <div
        className="absolute w-[1000px] h-[200px] bg-[#2b84ea22] -right-100 top-10 -z-10"
        style={{ clipPath: "polygon(50% 0%, 80% 100%, 0% 40%)" }}
        ></div>

        <div className='w-11/12 max-w-[1080px] relative flex flex-row items-center justify-evenly space-x-20 mx-auto py-16'>
            {/* left pare */}
            <div className='flex flex-col gap-5 mt-12 max-w-[600px]'>
                <h2 className='font-["Mulish",sans-serif] font-bold text-2xl  text-white'>Supercharge your business with Razorpay</h2>
                <div className='w-6 h-1 bg-[#61cea6]'></div>
                <p className='font-["Mulish",sans-serif] text-white'>Sign up now to experience the future of payments and offer <br />
                your customers the best checkout experience.</p>

                <ul className='flex flex-wrap flex-row gap-x-11 gap-y-3 text-white'>
                    <li className='font-["Mulish",sans-serif] flex items-center before:content-["✓"] before:font-bold before:text-green-300 before:text-xl text-white'>
                        <span>&nbsp;&nbsp;Quick Onboarding</span>
                    </li>
                    
                    <li className='font-["Mulish",sans-serif] flex items-center before:content-["✓"] before:font-bold before:text-green-300 before:text-xl text-white'>
                        <span>&nbsp;&nbsp;Access to entire product suite</span>
                    </li>
                    
                    <li className='font-["Mulish",sans-serif] flex items-center before:content-["✓"] before:font-bold before:text-green-300 before:text-xl text-white'>
                        <span>&nbsp;&nbsp;API access</span>
                    </li>
                    
                    <li className='font-["Mulish",sans-serif] flex items-center before:content-["✓"] before:font-bold before:text-green-300 before:text-xl text-white'>
                        <span>&nbsp;&nbsp;24x7 support</span>
                    </li>
                    
                    
                </ul>

                <button className='min-w-[32px] font-["Mulish",sans-serif] text-sm font-bold bg-white text-[#4b94ed] border flex rounded-sm items-center hover:text-[#0b72e7] transition-all duration-200 py-3 px-4 place-self-start cursor-pointer'>
                    Sign Up &#x279C;
                </button>

                
            </div>

            {/* right part */}
            <img src={ctaImg} alt="" width={'240px'} height={'282px'} className='mt-16 pt-3 hidden lg:block'/>
        </div>
    </section>
  )
}

export default cta
