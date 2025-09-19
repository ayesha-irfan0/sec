import Image from "next/image";
import React from "react";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
    {/* Left: Text */}
    <div>
      <h1 className="text-5xl font-bold text-indigo-600 mb-6">
        Shaping the Future
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        At EdgeWorks, we deliver solutions that combine innovation,  
        design, and technology to build smarter experiences.
      </p>
      <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
        Learn More
      </button>
    </div>

    {/* Right: Image */}
    <div className="rounded-xl overflow-hidden shadow-lg">
      <Image
        src="/edge-hero.jpg"
        alt="Innovation workspace"
        width={600}
        height={400}
        className="object-cover"
        priority
      />
    </div>
  </main>
);

export default Home;
