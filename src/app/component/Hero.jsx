


import React from "react";

const Hero = () => {
  return (
    <section className="w-full min-h-screen flex items-center px-6 md:px-16 bg-gradient-to-r from-pink-50 via-white to-yellow-50 relative overflow-hidden">
      
      {/* Decorative Circles */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full gap-10 relative z-10">
        
        {/* LEFT CONTENT */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900 font-playwrite">
            Erella <br /> Hair Studio
          </h1>

          <h3 className="mt-4 text-lg md:text-xl text-gray-700 leading-relaxed">
            Bespoke craftsmanship, <br />
            Unapologetic confidence
          </h3>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-black text-white px-6 py-3 rounded-full shadow-lg hover:bg-gray-800 transition transform hover:scale-105">
              Book My Session
            </button>

            <button className="border border-black px-6 py-3 rounded-full shadow-lg hover:bg-black hover:text-white transition transform hover:scale-105">
              Explore Service
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="hero.jpg"
            alt="Hair Studio"
            className="w-full max-w-md md:max-w-lg object-cover rounded-xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;