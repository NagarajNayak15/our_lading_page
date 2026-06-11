import Navbar from "./assets/components/Navbar.jsx";
import Hero from "./assets/components/Hero.jsx";
import Brands from "./assets/components/Brands.jsx";
import Services from "./assets/components/Services.jsx";
import Work from "./assets/components/Work.jsx";
import CTA from "./assets/components/CTA.jsx";
import Footer from "./assets/components/Footer.jsx";
import Contact from "./assets/components/Contact.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <Hero />
      <Services />
      <Work />
      <CTA />
      <Contact/>
      <Footer />
    </div>
  );
}
