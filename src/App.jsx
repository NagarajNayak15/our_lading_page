import { Route, Routes } from 'react-router-dom'
import Navbar from "./assets/components/Navbar.jsx";
import Hero from "./assets/components/Hero.jsx";
import Brands from "./assets/components/Brands.jsx";
import Services from "./assets/components/Services.jsx";
import Work from "./assets/components/Work.jsx";
import CTA from "./assets/components/CTA.jsx";
import Footer from "./assets/components/Footer.jsx";
import Contact from "./assets/components/Contact.jsx";
import About from './assets/Pages/About.jsx';
import Home from './assets/Pages/Home.jsx';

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
      <Routes>

        <Route path="/" element={<Home />} ></Route>
        <Route path="/about" element={<About />} ></Route>
      </Routes>
      <Footer /> 

    </div>
  );
}
