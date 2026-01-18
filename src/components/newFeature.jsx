import React from 'react'
import dot1 from '../assets/BSdot.jpg'
import xicon from '../assets/xicon.svg'


function newFeature() {
  return (
    <section className='bg-white relative pb-10 mb-10'>
        <div className='relative w-11/12 max-w-[1080px] mx-auto pt-4'>
            <img src={dot1} alt="" loading='lazy'
            className='absolute w-[233px] left-[0px] md:left-[200px] lg:left-[300px] -top-[6rem] -z-[20] opacity-10'/>

            <img src={dot1} alt="" loading='lazy'
            className='absolute w-[233px] -right-[3.5rem] -top-[6rem] -z-[10] opacity-10'/>

            <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-4 relative z-[10]'>
                {/* item1 */}
                <div className='relative flex items-center'>
                    <h2 className='text-[#162f56] font-["Mulish",sans-serif] font-extrabold text-4xl leading-[3.375rem]'>
                        New in the
                        <span className='text-[#0b72e7]'> Razorpay </span>
                        Produce Suite
                    </h2>
                </div>
                {/* card1 */}
                <div className='px-5 py-10 bg-[url(./instant-settlement.svg)] w-full cursor-pointer bg-no-repeat hover:scale-105 transition-all duration-200 hover:bg-[url(./instant-settlement-bghover.svg)] '>
                    <img src={xicon} alt="" 
                    className='w-10 h-10'/>
                    <h3 className='font-["Mulish",sans-serif] text-lg font-bold pt-4'>Corpotate Cards</h3>
                    <p className='font-["Mulish",sans-serif] py-3 text-[#818597] leading-normal'>Simplify your recurring. International ans team exprnses with savings on every spend. Save upto 10 lacs every month.</p>
                    <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    </div>
                </div>

                {/* card2 */}
                <div className='px-5 py-10 bg-[url(./instant-settlement.svg)] w-full cursor-pointer bg-no-repeat hover:scale-105 transition-all duration-200 hover:bg-[url(./instant-settlement-bghover.svg)]'>
                    <img src={xicon} alt="" 
                    className='w-10 h-10'/>
                    <h3 className='font-["Mulish",sans-serif] text-lg font-bold pt-4'>Corpotate Cards</h3>
                    <p className='font-["Mulish",sans-serif] py-3 text-[#818597] leading-normal'>Simplify your recurring. International ans team exprnses with savings on every spend. Save upto 10 lacs every month.</p>
                    <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    </div>
                </div>

                {/* card3 */}
                <div className='px-5 py-10 bg-[url(./instant-settlement.svg)] w-full cursor-pointer bg-no-repeat hover:scale-105 transition-all duration-200 hover:bg-[url(./instant-settlement-bghover.svg)]'>
                    <img src={xicon} alt="" 
                    className='w-10 h-10'/>
                    <h3 className='font-["Mulish",sans-serif] text-lg font-bold pt-4'>Corpotate Cards</h3>
                    <p className='font-["Mulish",sans-serif] py-3 text-[#818597] leading-normal'>Simplify your recurring. International ans team exprnses with savings on every spend. Save upto 10 lacs every month.</p>
                    <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    </div>
                </div>

                {/* card4 */}
                <div className='px-5 py-10 bg-[url(./instant-settlement.svg)] w-full cursor-pointer bg-no-repeat hover:scale-105 transition-all duration-200 hover:bg-[url(./instant-settlement-bghover.svg)]'>
                    <img src={xicon} alt="" 
                    className='w-10 h-10'/>
                    <h3 className='font-["Mulish",sans-serif] text-lg font-bold pt-4'>Corpotate Cards</h3>
                    <p className='font-["Mulish",sans-serif] py-3 text-[#818597] leading-normal'>Simplify your recurring. International ans team exprnses with savings on every spend. Save upto 10 lacs every month.</p>
                    <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    </div>
                </div>

                {/* card5 */}
                <div className='p-10 bg-[url(./instant-settlement.svg)] w-full cursor-pointer bg-no-repeat hover:scale-105 transition-all duration-200 hover:bg-[url(./instant-settlement-bghover.svg)]'>
                    <img src={xicon} alt="" 
                    className='w-10 h-10'/>
                    <h3 className='font-["Mulish",sans-serif] text-lg font-bold pt-4'>Corpotate Cards</h3>
                    <p className='font-["Mulish",sans-serif] py-3 text-[#818597] leading-normal'>Simplify your recurring. International ans team exprnses with savings on every spend. Save upto 10 lacs every month.</p>
                    <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    </div>
                </div>

            </div>
        </div>
    </section>
  )
}

export default newFeature
