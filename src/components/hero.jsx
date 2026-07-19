import React from "react";
import logo from "../assets/sharda-logo1.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-20">

      {/* Large Background Logo */}
      <img
        src={logo}
        alt="Sharda University"
        className="absolute inset-0 w-full h-full object-cover object-full object-[center_10] opacity-40 pointer-events-none select-none"
/>

<section className="relative h-[230px] overflow-hidden">
    {/* Hero Image */}
</section>

<section className="relative -mt- z-20">
    {/* Search Bar */}
</section>

      <div className="relative z-10 container mx-auto px-6 text-center">

        <h1 className="text-5xl font-bold mb-0 ">
          Welcome to Sharda CampusCircle
        </h1>

        <p className="text-xl mb-90">
          Borrow, Donate and Share Campus Essentials with Students.
        </p>

        <div className="flex justify-center gap-5 flex-wrap">

          

        </div>

      </div>

    </section>
  );
};

export default Hero;