import React from 'react'
import { lazy, Suspense } from 'react'
import Hero from '../components/Hero'
import Skeleton from '../components/Skeleton';
const Services = lazy(() => import("../components/Services"));
const Work = lazy(() => import("../components/Work"));
const CTA = lazy(() => import("../components/CTA"));
const Contact = lazy(() => import("../components/Contact"));
const Footer = lazy(() => import("../components/Footer"));



const Home = () => {
  return (

        <div>
        <Hero />
     
      <Suspense fallback={<Skeleton height="500px" />}>
        <Services />
      </Suspense>

      
      <Suspense fallback={<Skeleton height="700px" />}>
        <Work />
      </Suspense>

      
      <Suspense fallback={<Skeleton height="350px" />}>
        <CTA />
      </Suspense>

      <Suspense fallback={<Skeleton height="600px" />}>
        <Contact />
      </Suspense>
    </div>
  )
}

export default Home
