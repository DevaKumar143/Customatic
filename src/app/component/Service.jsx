import React from "react";

const Service = () => {
  return (
    <section className="w-full px-6 md:px-20 py-16 bg-white">
      
      {/* HEADER */}
      <div className="text-center">
        <h3 className="text-sm tracking-[0.3em] text-gray-500 uppercase">
          Loyal to Our Brands
        </h3>

        <h2 className="mt-3 text-2xl md:text-4xl font-semibold">
          Trusted Products We Work With
        </h2>

        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm md:text-base">
          We partner with industry-leading brands to ensure every style,
          treatment, and finish meets the highest standards of quality and care.
        </p>
      </div>

      {/* BRAND LOGOS */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-70">
        
        <img
          src="/hair.webp"
          alt="brand"
          className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition duration-300"
        />

        <img
          src="/hair2.jpg"
          alt="brand"
          className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition duration-300"
        />

        <img
          src="/hair22.avif"
          alt="brand"
          className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition duration-300"
        />

        <img
          src="/ihair.jpg"
          alt="brand"
          className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition duration-300"
        />

        <img
          src="/hair.webp"
          alt="brand"
          className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition duration-300"
        />

      </div>
    </section>
  );
};

export default Service;