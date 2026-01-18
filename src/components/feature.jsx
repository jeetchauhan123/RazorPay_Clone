import React from 'react'
import dot1 from '../assets/dot.png'
import dot2 from '../assets/BSdot.jpg'
import img from '../assets/buisness-banking-f8dca509.png'
import pay from '../assets/payment.svg'

function feature() {
  return (
    <section className='relative overflow-hidden'>
      <img src={dot1} alt="" className='absolute top-[-0.3em] left-[8rem] opacity-4'/> {/* opacity-8 absolute translate-20 w-[233px] */}

      <img src={dot2} alt="" className='absolute top-[4rem] right-6 inline-block opacity-5'/> {/* opacity-10 absolute right-0 -translate-x-20 translate-y-50 h-[170px] w-[300px] */}

      <div className='relative w-11/12 max-w-[1080px] mx-auto pt-4'>
        {/* heading */}
        <h2 className='font-["Mulish",sans-serif] text-center text-2xl leading-[1.2] font-extrabold hidden md:block'>Accept Payment With Razorpay Payment Suite</h2>
        <h2 className='font-["Mulish",sans-serif] text-center text-2xl leading-[1.2] font-extrabold  md:hidden'>Explore Razorpay Payment Suite</h2>
        <div className='w-6 h-1 bg-[#61cea6] mx-auto mt-3 mb-6'></div>

        <div className=''>
          {/* content box */}
          <div className='w-full min-h-[520px] bg-white  rounded-md p-10 py-12 border-[1px] border-gray-200 relative hidden md:flex'>

            {/* left */}
            <div className='flex flex-col justify-between  w-full'>

              <h3 className='font-["Mulish",sans-serif] text-[28px] leading-10 font-bold max-w-[500px]'>
                Supercharge your Business with the all-powerful 
                <span className='text-[#2b84ea]'> Payment Gateway</span>
              </h3>
              <ul className='space-y-2 '>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;100+ Payment method</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Industry Leading Success Rate</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Superior Checkout Experience</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Easy to Integrate</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Instant Settlements from day 1</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;In-depth Reporting and Insights</span>
                </li>
              </ul>
              
              <div className='flex flex-col-reverse md:flex-row items-start md:items-center space-x-4 '>
                <button className='font-["Mulish",sans-serif] bg-[#2b84ea] w-full md:w-fit text-white font-bold py-[14px] px-[18px] rounded-md hover:bg-[#2b64ea] transition-all duration-200 cursor-pointer'>Sign Up Now &#10141;</button>
                <div className='flex items-center cursor-pointer group '>
                  <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] pb-4 md:pb-0 transition-all duration-200'>Know More &gt;</a>
                </div>
              </div>
            </div>
            <img src={img} alt="" className='lg:max-w-[600px] lg:block absolute right-0 bottom-0 hidden md:max-w-[400px] md:block'/>
          </div>

          <div className='md:hidden'>
            <div className='w-full min-h-[30rem] relative cursor-pointer'>
            <img src={pay} alt="" className=' absolute right-13 top-3 w-20 h-15 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-fit w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path transform="scaley(1.5)"
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 130
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute w-[85%] h-[55%] flex flex-col justify-between pl-5 pr-8 py-6'>
              <h3 className='font-["Mulish",sans-serif] text-[28px] leading-10 font-bold max-w-[500px]'>
                Supercharge your Business with the all-powerful 
                <span className='text-[#2b84ea]'> Payment Gateway</span>
              </h3>
              <ul className='space-y-2 '>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;100+ Payment method</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Industry Leading Success Rate</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Superior Checkout Experience</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Easy to Integrate</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;Instant Settlements from day 1</span>
                </li>
                <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600'>
                  <span>&nbsp;In-depth Reporting and Insights</span>
                </li>
              </ul>
              
              <div className='flex flex-col-reverse md:flex-row items-start md:items-center space-x-4 '>
                <button className='font-["Mulish",sans-serif] bg-[#2b84ea] w-full md:w-fit text-white font-bold py-[14px] px-[18px] rounded-md hover:bg-[#2b64ea] transition-all duration-200 cursor-pointer'>Sign Up Now &#10141;</button>
                <div className='flex items-center cursor-pointer group '>
                  <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] pb-4 md:pb-0 transition-all duration-200'>Know More &gt;</a>
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* card section */}
          <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-4'>

          {/* box 1 */}
          <div className='w-full min-h-[15rem] relative cursor-pointer'>
            <img src={pay} alt="" className=' absolute right-3 top-3 w-12 h-12 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path 
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 126
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
              <div>
                <h3 className='font-["Mulish",sans-serif] font-bold text-[#162f56] leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
              </div>

              <div className='flex items-center cursor-pointer group'>
                <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    
              </div>
            </div>
          </div>

          {/* box 2 */}
          <div className='w-full min-h-[15rem] relative cursor-pointer'>
            <img src={pay} alt="" className='absolute right-3 top-3 w-12 h-12 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path 
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 126
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
              <div>
                <h3 className='font-["Mulish",sans-serif] font-bold text-[#162f56] leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
              </div>

              <div className='flex items-center cursor-pointer group'>
                <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    
              </div>
            </div>
          </div>

          {/* box 3 */}
          <div className='w-full min-h-[15rem] relative cursor-pointer'>
            <img src={pay} alt="" className='absolute right-3 top-3 w-12 h-12 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path 
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 126
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
              <div>
                <h3 className='font-["Mulish",sans-serif] font-bold text-[#162f56] leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
              </div>

              <div className='flex items-center cursor-pointer group'>
                <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    
              </div>
            </div>
          </div>

          {/* box 4 */}
          <div className='w-full min-h-[15rem] relative cursor-pointer'>
            <img src={pay} alt="" className='absolute right-3 top-3 w-12 h-12 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path 
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 126
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
              <div>
                <h3 className='font-["Mulish",sans-serif] font-bold text-[#162f56] leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
              </div>

              <div className='flex items-center cursor-pointer group'>
                <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    
              </div>
            </div>
          </div>

          {/* box 5 */}
          <div className='w-full min-h-[15rem] relative cursor-pointer'>
            <img src={pay} alt="" className='absolute right-3 top-3 w-12 h-12 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path 
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 126
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
              <div>
                <h3 className='font-["Mulish",sans-serif] font-bold text-[#162f56] leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
              </div>

              <div className='flex items-center cursor-pointer group'>
                <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    
              </div>
            </div>
          </div>

          {/* box 6 */}
          <div className='w-full min-h-[15rem] relative cursor-pointer'>
            <img src={pay} alt="" className='absolute right-3 top-3 w-12 h-12 z-[8] transition-all duration-200'/>
            
            <svg viewBox='0 0 349.32501220703125 225'
            xmlns='http://www.w3.org/2000/svg'
            preserveAspectRatio='none'
            className='stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200'> featureCardSVG
            <path 
            d='m 0 6
            a 6 6 0 0 1 0 -6
            h 250.32501220703125
            a 16 16 0 0 1 11 5
            l 77 77
            a 16 16 0 0 1 5 11
            v 126
            a 6 6 0 0 1 -6 6
            h -337.32501220703125
            a 6 6 0 0 1 -6 -6
            z'
            fill='#fff'
            ></path></svg>

            <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
              <div>
                <h3 className='font-["Mulish",sans-serif] font-bold text-[#162f56] leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
              </div>

              <div className='flex items-center cursor-pointer group'>
                <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-[#344a6c] transition-all duration-200'>Know More &gt;</a>
                    
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default feature
