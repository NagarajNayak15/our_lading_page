import React from 'react'
import { Link } from 'react-router-dom'
import heroBg from "../Img/hero.png";
import About_hero from "../components/About/About_hero.jsx";
import About_Card from '../components/About/About_Card.jsx';



const About = () => {
  return (
    <div className="w-full mx-auto px-6 lg:px-0 grid grid-cols-1 lg:grid-cols-2 min-h-[92vh] h-full items-center"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>

      <About_hero />
      {/* <About_Card /> */}
    </div>
  )
}

export default About
