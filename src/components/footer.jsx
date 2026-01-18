import React from 'react'
import razor from '../assets/razorpay-logo.svg'
import facebook from '../assets/facebook-color.svg'
import twitter from '../assets/twitter-color.svg'
import instagram from '../assets/instagram-color.svg'
import git from '../assets/github-black.svg'
import linkedin from '../assets/linkedin-color.svg'
import cer1 from '../assets/certificate1.png'
import cer2 from '../assets/certificate2.jpg'

function footer() {
  return (
    <section className='w-full bg-gradient-to-r from-[#eef9fe] to-[#edf7ff]  relative pt-65 pb-12 -mt-[250px] '>
        <div className='w-10/12 max-w-[1080px] mx-auto relative flex flex-row justify-between space-y-0 space-x-4'>
            {/* col 1 */}
            <div className='min-w-[260px] w-[260px] flex flex-col'>
                <img src={razor} alt="" width={'120px'} className='h-[24px]'/>
                <p className=' text-[#818597] text-sm my-3'>
                    Razorpay is the only payments solution in India that allows businesses to accept, process and disburse payments with its product suite. It gives you access to all payment modes including credit card, debit card, netbanking, UPI and popular wallets including JioMoney, Mobikwik, Airtel Money, FreeCharge, Ola Money and PayZapp.
                </p>

                <p className=' text-[#818597] text-sm my-3'>
                    RazorpayX supercharges your business banking experience, bringing effectiveness, efficiency, and excellence to all financial processes. With RazorpayX, businesses can get access to fully-functional current accounts, supercharge their payouts and automate payroll compliance.
                </p>

                <p className=' text-[#818597] text-sm my-3'>
                    Manage your marketplace, automate bank transfers, collect recurring payments, share invoices with customers and avail working capital loans - all from a single platform. Fast forward your business with Razorpay.
                </p>

                <p className=' text-[#818597] text-[0.625rem] my-3'>
                    Disclaimer: The RazorpayX powered Current Account and VISA corporate credit card are provided by RBI licensed banks. Your RazorpayX powered account is provided by our partner bank, in accordance with RBI regulations. RazorpayX itself is not a bank and doesn't hold or claim to hold a banking license.
                </p>
                <h3 className=' text-[#525a76] font-bold uppercase '>
                    Subscribe to our newsletter
                </h3>
                <form className='relative mt-2 mb-4'>
                    <input type="text" name="" id=""
                    placeholder='Your email address'
                    className='w-full bg-white p-2 px-4 text-sm border border-gray-300'/>
                    <button className='h-[90%] bg-white absolute top-1/2 -translate-y-1/2 right-[5px] text-sm font-bold  text-[#4b94ed] flex items-center rounded-sm hover:text-[#0b72e7] transition-all duration-200 cursor-pointer'>Subscribe &#x279C;</button>
                </form>
                <div className='flex items-start space-x-4'>
                    <img src={cer1} alt="" width={'92px'} height={'40px'}/>
                    <img src={cer2} alt="" width={'122px'} height={'80px'}/>
                </div>
            </div>


            <div className='w-fit flex flex-row space-y-4 justify-between'>

                {/* col 2 */}
                <div className='w-[15rem] space-y-2'>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>BANKING PLUS</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>RazorpayX</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Current Accounts</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Payouts</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Payout Links</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Corporate Credit Card</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p className='inline-block'>View Live Demo&nbsp;</p>
                                    <span className='inline-block bg-green-500 text-white text-xs p-1 font-bold rounded-sm'> NEW</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>LENDING</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                <p>Razorpay Capital</p>
                            </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                <p>Instant Settlements</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                <p>Working Capital Loans</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                <p>Marketplace Instant Settlements</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>RISK & FRAUD</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                <p>Thirdwatch</p>
                            </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p className='inline-block'>PrePay CoD&nbsp;</p>
                                    <span className='inline-block bg-green-500 text-white text-xs p-1 font-bold rounded-sm'>NEW</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>BECOME A PARTNER</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                <p>Refer and Earn</p>
                            </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Onboarding APIs</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>MORE</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Route</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Invoices</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Freelancer Payments</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>International</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Flash Checkout</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p className='inline-block'>UPI&nbsp;</p>
                                    <span className='inline-block bg-green-500 text-white text-xs p-1 font-bold rounded-sm'>NEW</span>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>ePOS</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Checkout Demo</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>RazorpayX Payroll</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* COL 3 */}
                <div className='w-fit space-y-2'>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>ACCEPT PAYMENTS</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Payment Gateway</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Payment Pages</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Payment Links</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>QR Codes</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Subscriptions</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Smart Collect</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>DEVELOPERS</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Docs</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Integrations</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>API Reference</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>RESOURCES</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Blog</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Customer Stories</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Events</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Chargeback Guide</p>
                                </a>
                            </li>
                            
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Settlement Guide</p>
                                </a>
                            </li>
                            
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>SOLUTIONS</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Education</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>E-commerce</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Saas</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>BFSI</p>
                                </a>
                            </li>
                            
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>FREE TOOLS</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>GST Calculator</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Online TDS Payment</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p className='inline-block'>GST Number Search&nbsp;</p>
                                    <span className='inline-block bg-green-500 text-white text-xs p-1 font-bold rounded-sm'>NEW</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* COL 4 */}
                <div className='w-[13.5rem] space-y-2'>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>COMPANY</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>About Us</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p className='inline-block'>Careers&nbsp;</p>
                                    <span className='inline-block bg-green-500 text-white text-xs p-1 font-bold rounded-sm'>We're hiring!</span>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Terms of Use</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Privacy Policy</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Grievance Redressal</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Responsible Disclosure</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Partners</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>White Papers</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Corporate Information</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1'>HELP & SUPPORT</h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Support</p>
                                </a>
                            </li>
                            <li>
                                <a href="" className=' font-medium text-[#0b72e7] hover:text-[#344a6c] transition-all duration-200'>
                                    <p>Knowledge base</p>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1 mt-6'>FIND US ONLINE</h3>
                        <ul className='flex flex-row space-x-4 items-center mt-4'>
                        {/* facebook */}
                            <li className='cursor-pointer'>
                                <a href="">
                                    <img src={facebook} alt="" height={'24px'} width={'24px'}/>
                                </a>
                            </li>
                            {/* twitter */}
                            <li className='cursor-pointer'>
                                <a href="">
                                    <img src={twitter} alt="" height={'24px'} width={'24px'} />
                                </a>
                            </li>
                            {/* instagram */}
                            <li className='cursor-pointer'>
                                <a href="">
                                    <img src={instagram} alt="" height={'24px'} width={'24px'} />
                                </a>
                            </li>
                            {/* git hub */}
                            <li className='cursor-pointer'>
                                <a href="">
                                    <img src={git} alt="" height={'24px'} width={'24px'} />
                                </a>
                            </li>
                            {/* linkedin */}
                            <li className='cursor-pointer'>
                                <a href="">
                                    <img src={linkedin} alt="" height={'30px'} width={'30px'} />
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=' uppercase font-bold text-[#525a76] mb-1 mt-6'>REGD. OFFICE ADDRESS</h3>
                        <p className=' text-sm mt-4'>
                            Razorpay Software Private Limited,
                            1st Floor, SJR Cyber,
                            22 Laskar Hosur Road, Adugodi,
                            Bengaluru, 560030,
                            Karnataka, India
                            CIN: U72200KA2013PTC097389
                        </p>
                        <div className=' mt-6 text-sm'>
                            <p>© Razorpay 2022</p>
                            <p>All Rights Reserved</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </section>
  )
}

export default footer
