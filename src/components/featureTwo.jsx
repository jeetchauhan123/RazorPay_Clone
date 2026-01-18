import React from 'react'
import circuit from '../assets/circuit.png'
import razor from '../assets/raz.png'
import img from '../assets/buisness-banking-f8dca509.png'
import img1 from '../assets/x-flame-1.png'
import img2 from '../assets/x-flame-2.png'
import pay from '../assets/payment.svg'


function featureTwo() {
  return (
    <section className='mt-[16rem] pb-[0px] bg-[#02042a] mb-90'>
        <div className='relative w-[100%] h-10'>
            <div className='bg-[#02042a] w-full h-100 absolute -translate-y-20 -z-10 rotate-6 scale-[1.3]'></div>
        </div>
        <div className='w-10/12 max-w-[1080px] mx-auto relative '>
            <h2 className='font-["Mulish",sans-serif] text-center text-2xl lead-[1.2] font-bold text-white'>Explore Razorpay Business Banking</h2>
            <div className='w-6 h-1 bg-[#61cea6] mx-auto mt-4 mb-6'></div>

            {/* feature box */}
            <div className='w-full min-h-[440px] flex relative flex-col border-[1px] border-slate-700'>
                <img src={img1} alt="" width={"300px"} loading='lazy' className='absolute -top-[142px] -left-[140px] w-[200px] '/>
                <img src={img2} alt="" width={"300px"} loading='lazy' className='absolute top-[150px] -right-[180px] w-[200px]'/>

                {/* content box */}
                <div className='w-full min-h-[440px] flex relative'>
                <div className='w-full min-h-[440px] flex rounded-md p-10 py-6  bg-[#02042a] z-10 relative'>
                
                    {/* left */}
                    <div className='flex flex-col justify-evenly  w-full text-white relative z-10'>

                        <h3 className='font-["Mulish",sans-serif] text-[28px] leading-10 font-bold max-w-[500px]'>
                        Manage your conmpany's finances with &nbsp;
                        <img src={razor} alt="" loading='lazy' width={"160px"} height={"32px"} className='inline'/>
                        <span className='text-[#61cea6]'> Business Banking</span>
                        </h3>
                        <ul className='space-y-2 text-md font-["Mulish",sans-serif] leading-7'>
                        <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600 before:text-xl'>
                            <span>&nbsp;&nbsp;Open a fully digital current account</span>
                        </li>
                        <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600 before:text-xl'>
                            <span>&nbsp;&nbsp;Automate payables & compliment payments</span>
                        </li>
                        <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600 before:text-xl'>
                            <span>&nbsp;&nbsp;Simplify and track spends with Corporate cards</span>
                        </li>
                        <li className='font-["Mulish",sans-serif] flex items-center space-x-2 before:content-["✓"] before:font-bold before:text-green-600 before:text-xl'>
                            <span>&nbsp;&nbsp;View financial insights at a glance</span>
                        </li>
                        
                        </ul>
                        
                        <div className='flex flex-col-reverse md:flex-row items-start md:items-center space-x-4 '>
                            <button className='font-["Mulish",sans-serif] bg-[#2b84ea] w-full md:w-fit text-white font-bold py-[14px] px-[18px] rounded-md hover:bg-[#0b72e7] transition-all duration-200 relative md:pr-[90px] cursor-pointer'>Sign Up
                                <div className='w-12 h-[60px] bg-[#61cea6] absolute right-6 skew-x-[20deg] flex justify-center items-center -top-1'>
                                    <div className='-skew-x-[20deg]'>&#10141;</div>
                                </div>
                            </button>
                            <div className='flex items-center cursor-pointer group'>
                            <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-white transition-all duration-200'>Know More &gt;</a>
                            
                            </div>
                        </div>
                    </div>
                    <img src={img} alt="" className='lg:max-w-[600px] lg:block max-w-[600px] absolute right-0 bottom-0 hidden md:max-w-[400px] md:block'/>
                </div>
                </div>

                
            </div>

            {/* card box */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-8 my-14 '>
                {/* box1 */}
                <div className='w-full min-h-[15rem] relative cursor-pointer'>
                    <img src={pay} alt="" className='bg-[#02042a] absolute right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200'/>
                    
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
                    fill='#02042a'
                    ></path></svg>

                    <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
                        <div>
                        <h3 className='font-["Mulish",sans-serif] font-bold text-white leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                        <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
                        </div>

                        <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-white transition-all duration-200'>Know More &gt;</a>
                            
                        </div>
                    </div>
                    </div>

                {/* box2 */}
                <div className='w-full min-h-[15rem] relative cursor-pointer'>
                    <img src={pay} alt="" className='bg-[#02042a] absolute right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200'/>
                    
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
                    fill='#02042a'
                    ></path></svg>

                    <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
                        <div>
                        <h3 className='font-["Mulish",sans-serif] font-bold text-white leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                        <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
                        </div>

                        <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-white transition-all duration-200'>Know More &gt;</a>
                            
                        </div>
                    </div>
                    </div>

                {/* box3 */}
                <div className='w-full min-h-[15rem] relative cursor-pointer'>
                    <img src={pay} alt="" className='bg-[#02042a] absolute right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200'/>
                    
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
                    fill='#02042a'
                    ></path></svg>

                    <div className='z-[100] absolute h-full flex flex-col justify-between pl-5 pr-8 py-6'>
                        <div>
                        <h3 className='font-["Mulish",sans-serif] font-bold text-white leading-[1.2] text-[1.375rem]'>Payment Links</h3>
                        <p className='font-["Mulish",sans-serif] text-[#818597] mt-6'>Share payment link via an email, sms, messenger, chatbot etc. and get paid immediately</p>
                        </div>

                        <div className='flex items-center cursor-pointer group'>
                        <a href="" className='font-["Mulish",sans-serif] font-bold text-[#0b72e7] group-hover:text-white transition-all duration-200'>Know More &gt;</a>
                            
                        </div>
                    </div>
                    </div>
            </div>
            

            {/* demo box */}
            <div className='w-full hidden md:flex flex-col lg:flex-row  items-center justify-evenly border border-slate-700 mb-24 gap-y-6 p-8 relative rounded-md'>
                <p className='font-["Mulish",sans-serif] text-white text-xl'>
                    Check out the live demo to learn how RazorpayX work.
                    <span className='font-bold'> No sign-up required!</span>
                </p>

                <button className='font-["Mulish",sans-serif] bg-[#2b84ea] w-fit text-white font-bold py-[14px] px-[18px] rounded-md hover:bg-[#0b72e7] transition-all duration-200 relative md:pr-[90px] cursor-pointer'>Check out the demo
                    <div className='w-12 h-[60px] bg-[#61cea6] absolute right-6 skew-x-[20deg] flex justify-center items-center -top-1'>
                        <div className='-skew-x-[20deg]'>&#10141;</div>
                    </div>
                </button>
            </div>
        </div>

        <div className='relative w-[100%] h-10 bg-[#02042a]'>
            
            <div className='absolute w-100 h-200 bg-[#02042a] -rotate-x-[81.5deg] -rotate-y-5 rotate-z-34 right-22 -bottom-98 scale-[1.6] -z-10'></div>

            <div className='absolute w-40 h-40 bg-[#02042a] rotate-x-76 -rotate-y-20 rotate-z-30 left-50 -bottom-51 scale-[4.8] -z-10'></div>

            <div className='absolute w-40 h-40 bg-[#02042a] 
            scale-[4] bottom-10 left-0 -z-10'></div>

            <div className='absolute w-180 h-20 bg-[#2b84ea22] -rotate-z-[9deg] scale-[4] left-165 bottom-2 -z-20'></div>
        </div>
    </section>
  )
}

export default featureTwo
