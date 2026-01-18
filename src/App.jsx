import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/navBar'
import Hero from './components/hero'
import Feature from './components/feature'
import Feature2 from './components/featureTwo'
import Feature3 from './components/newFeature'
import Core from './components/coreFeature'
import Join from './components/joinRazorpay'
import Testimonial from './components/testimonial'
import CTA from './components/cta'
import Footer from './components/footer'



function App() {
  

  return (
    <div className='overflow-x-hidden'>
      <NavBar />
      <Hero />

      <Feature />
      <Feature2 />

      <Feature3 />
      <Core />
      
      <Join />
      <Testimonial />
      
      <CTA />
      <Footer />
    </div>
  )
}

export default App
