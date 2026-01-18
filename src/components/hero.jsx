import React from 'react'
import img from '../assets/tech_electronic-payment_v1.png'
import './hero.css'

function hero() {
  return (
    <section className='relative bg-[#030634]'>
      <div className='w-10/12 max-w-[1080px] flex flex-col lg:flex-row justify-between items-center mx-auto z-1'>

          {/* left part */}
          <div className='space-y-8 z-10'>
              <h1 className='font-["Mulish",sans-serif] font-bold text-[40px] leading-[1.2] text-white'>Power Your finance, grow your business</h1>
              <div className='w-6 h-1 bg-[#61cea6]'></div>
              <p className='font-["Mulish",sans-serif] text-[18px] leading-7 text-white opacity-70'>
                  Accept payments from customers. Automate payouts to vendors & employees. Never run out of working capital.
              </p>
              <button className='bg-[#2b84ea] text-white rounded-md font-["Mulish",sans-serif] font-bold hover:bg-[#2b64ea] transition-all duration-200 py-[14px] px-[18px] cursor-pointer'>Sign Up Now</button>
          </div>

          {/* right(image) part */}
          <div className='relative image-container mt-2'>
              <img src={img} alt="payment" className='w-full max-w-[780px] h-[420px] z-[-1]'/>
          </div>
      </div>

      <div className='w-full h-[170px] pt-1 bg-white relative'> {/* overflow-hidden*/}
        <div className='h-full w-full bg-[#030634] absolute -top-30 right-20 lg:right-140 shape '></div>
        
      </div>
    </section>
    
  ) 
}

export default hero
