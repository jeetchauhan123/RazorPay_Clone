import React from 'react'
import img from '../assets/instant-activation.svg'

function coreFeature() {
  return (
    <section className='w-full mt-20 relative mb-30'>
        <div className="w-[200%] md:w-[100%] h-[100%] bg-gradient-to-r from-[#0a0091] to-[#4073ff] absolute top-0 scale-[1.2]"
        style={{ clipPath: "polygon(0% 10%, 100% 0%, 100% 100%, 0% 90%)" }}></div>
        
        <div className='relative w-11/12 max-w-[1080px] mx-auto pt-4 pb-8 mb-8 '>
            <h2 className='font-["Mulish",sans-serif] font-bold text-2xl text-center text-white '>Features</h2>
            <div className='w-6 h-1 bg-[#61cea6] mx-auto mt-4 mb-6'></div>
            <p className='font-["Mulish",sans-serif] text-center max-w-[450px] text-white mx-auto'>Empower your business with all the right tools to accept online payments and provide the best customer experience</p>

            {/* grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2rem] mt-8'>
                {/* card 1 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>
                {/* card 2 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>

                {/* card 3 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>

                {/* card 4 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>

                {/* card 5 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>

                {/* card 6 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>

                {/* card 7 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>

                {/* card 8 */}
                <div>
                    <img src={img} alt="" />
                    <h3 className='font-["Mulish",sans-serif] text-white text-lg font-bold my-4'>Instant activation</h3>
                    <p className='font-["Mulish",sans-serif] text-white opacity-80'>Get activated and transact within 2 minutes.Completely online onboarding with minimum documentatiom.</p>
                </div>
            </div>

        </div>
    </section>
  )
}

export default coreFeature
