import React from "react";

const Faq = () => {
  return (
    <section className="w-full px-6 md:px-20 py-20 bg-[#111111] text-white">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h3 className="text-sm tracking-[0.3em] text-gray-400 uppercase">
            Visit Us
          </h3>

          <h2 className="mt-4 text-3xl md:text-5xl font-semibold leading-tight">
            Step Into Style & Confidence
          </h2>

          <p className="mt-6 text-gray-400 max-w-md">
            Experience personalized hair artistry in a space designed for comfort,
            luxury, and transformation. Your perfect look starts here.
          </p>

          <div className="mt-8 space-y-4 text-gray-300">
            <p>📍 500 Terry Francine St. San Francisco, CA 94158</p>
            <p>📞 123-456-7890</p>
            <p>🕒 Mon - Fri: 9:00 am – 5:00 pm</p>
            <p>🕒 Saturday: 9:00 am – 2:00 pm</p>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
          
          <h3 className="text-xl font-semibold">Book Your Appointment</h3>

          <p className="mt-2 text-gray-400 text-sm">
            Ready for a transformation? Schedule your session with our expert stylists.
          </p>

          <button className="mt-6 w-full bg-white text-black py-3 rounded-full font-medium hover:bg-gray-200 transition">
            Book Now
          </button>

          <button className="mt-4 w-full border border-white py-3 rounded-full hover:bg-white hover:text-black transition">
            Contact Us
          </button>

        </div>

      </div>
    </section>
  );
};

export default Faq;