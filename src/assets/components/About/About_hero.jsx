import React from "react";
import About_Card from "./About_Card";
import Nagaraj from "../../../assets/Img/Nagaraj.png"

const developers = [
  {
    number: "01",
    name: "Raunak Saw",
    role: "Full Stack Developer",
    image:Nagaraj ,
  },
  {
    number: "02",
    name: "Nagaraj Nayak",
    role: "UI/UX Designer",
    image:Nagaraj,
    
  },
];

const About_hero = () => {
  return (
    <section className="min-h-screen flex flex-col items-center w-screen bg-red-500 ">
      <div className="text-center max-w-4xl px--6 ">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-400 mb-3">
          ABOUT US
        </p>

        <h1 className="text-5xl xl:text-6xl font-black text-gray-900 leading-[1.04] tracking-tight mb-4">
          Two Developers.
          <br />
          One Vision.
        </h1>

        <p className="text-[15px] text-gray-500 leading-relaxed max-w-[500px] mx-auto ">
          We build modern, scalable and high-performance
          <br />
          digital solutions that help businesses grow.
        </p>
      </div>

      <div className="w-full flex flex-row alits   ">
        {developers.map((dev) => (
          <About_Card
            key={dev.number}
            number={dev.number}
            name={dev.name}
            role={dev.role}
            image={dev.image}
          />
        ))}
      </div>
    </section>
  );
};

export default About_hero;