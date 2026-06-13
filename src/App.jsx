import { Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react';
import Skeleton from './assets/components/Skeleton.jsx';
import Navbar from "./assets/components/Navbar.jsx";
const Footer = lazy(() => import("./assets/components/Footer.jsx"));
import Home from './assets/Pages/Home.jsx';
const About = lazy(() => import("./assets/Pages/About.jsx"));

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">

      {/* <Navbar />

      <Routes>

        <Route path="/about" element={<About />} ></Route>
      </Routes>


      <Hero />
      <Services />
      <Work />
      <CTA />
      <Contact/>
      <Footer /> */}


      <Navbar />
        <Suspense fallback={<Skeleton height="100vh" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
      <Suspense fallback={<Skeleton height="250px" />}>
        <Footer />
      </Suspense> 

    </div>
  );
}
