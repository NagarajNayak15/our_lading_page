import React from 'react'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Work from '../components/Work'
import CTA from '../components/CTA'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Services />
      <Work />
      <CTA />
      <Contact/>
      
    </div>
  )
}

export default Home
