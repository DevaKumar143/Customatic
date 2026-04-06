import React from "react";

const stylists = [
  { name: "Sophia Blake", img: "/img1.jpg" },
  { name: "Liam Carter", img: "/img2.jpg" },
  { name: "Ava Thompson", img: "/img3.jpg" },
  { name: "Noah Wilson", img: "/img4.jpg" },
];

const About = () => {
  return (
    <section className="w-full px-6 md:px-16 py-16 bg-gradient-to-r from-pink-50 via-white to-yellow-50">
      
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
          Our Signature Looks
        </h1>

        <p className="mt-4 text-gray-600 text-sm md:text-lg leading-relaxed">
          Showcasing the creativity and skill of our talented stylists. Each
          look is crafted to highlight individuality and confidence.
        </p>
      </div>

      {/* IMAGE GRID */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {stylists.map((stylist, index) => (
          <div key={index} className="group">
            <img
              src={stylist.img}
              alt={stylist.name}
              className="w-full h-80 object-cover rounded-xl shadow-md hover:scale-105 transition duration-300"
            />
            <p className="mt-2 text-center text-gray-700 font-medium">
              {stylist.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;