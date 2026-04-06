import React from "react";

const Testonomial = () => {
  return (
    <section className="w-full px-6 md:px-20 py-20 bg-gradient-to-r from-[#1a1a1a] via-[#2b2b2b] to-[#1a1a1a] text-white">
      
      <div className="max-w-7xl mx-auto">
        
        {/* TOP TEXT */}
        <h1 className="text-2xl md:text-5xl font-semibold leading-snug max-w-3xl">
          Hair is your loudest accessor. Let’s make sure it speaks fluent brilliance.
          <span className="block mt-2 text-gray-300 text-lg md:text-xl">
            Slide into the chair and watch ordinary vanish.
          </span>
        </h1>

        {/* SERVICES */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          
          {/* CARD */}
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:scale-105 transition">
            <h2 className="text-xl font-semibold">Hair Styling</h2>
            <p className="text-gray-300 mt-1">From $60</p>
            <p className="text-gray-400 mt-4 text-sm">
              Describe the service and how your customers can benefit from it.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:scale-105 transition">
            <h2 className="text-xl font-semibold">Color</h2>
            <p className="text-gray-300 mt-1">From $100</p>
            <p className="text-gray-400 mt-4 text-sm">
              Describe the service and how your customers can benefit from it.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:scale-105 transition">
            <h2 className="text-xl font-semibold">Highlights</h2>
            <p className="text-gray-300 mt-1">From $120</p>
            <p className="text-gray-400 mt-4 text-sm">
              Describe the service and how your customers can benefit from it.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:scale-105 transition">
            <h2 className="text-xl font-semibold">Treatments</h2>
            <p className="text-gray-300 mt-1">From $200</p>
            <p className="text-gray-400 mt-4 text-sm">
              Describe the service and how your customers can benefit from it.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testonomial;