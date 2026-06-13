import React from "react";

const About_Card = ({ number, name, role, image }) => {
  return (
    <div className="w-full border-t border-neutral-200  px-20 bg-pink-500 ">
      <div className="grid lg:grid-cols-2 gap-12 items-center bg-green-500  ">

        <div className=" rounded-l-[32px]">
          <p className="text-sm text-neutral-400 mb-6">
            {number}
          </p>

          <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-neutral-900 mb-4">
            {name}
          </h2>

          <p className="text-lg text-neutral-500 mb-8">
            {role}
          </p>

          <p className="max-w-md text-neutral-500 leading-relaxed">
            Passionate about creating modern digital experiences,
            scalable applications and intuitive interfaces that
            solve real-world problems.
          </p>
        </div>

        <div className="relative h-full bg-blue-500">
          <div className="aspect-[4/5] overflow-hidden rounded-r-[32px] bg-green-600 h-full">
            <img
              src={image} 
              alt={name}
              className="h-full w-full object-cover hover:grayscale-0 transition-all duration-700"
            />
          </div>

          <div className="absolute inset-0 rounded-[32px] ring-1 ring-black/5 pointer-events-none" />
        </div>

      </div>
    </div>
  );
};

export default About_Card;