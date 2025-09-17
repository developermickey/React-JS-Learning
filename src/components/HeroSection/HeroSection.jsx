import React from "react";


const HeroSection = () => {
  return (
    <div
      className="w-full min-h-screen bg-cover bg-center flex flex-col items-center justify-center text-center p-4"
  
    >
      {/* Hero section content can go here */}
      <h1 className="text-5xl font-bold text-white">Welcome to Our Website</h1>
      <p className="mt-4 text-lg text-white">Your journey starts here.</p>
      <button className="mt-8 bg-emerald-500 text-white px-6 py-3 rounded">
        Get Started
      </button>
    </div>
  );
};

export default HeroSection;
