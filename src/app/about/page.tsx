import React from "react";

const About: React.FC = () => (
  <main className="max-w-5xl mx-auto px-6 py-20">
    <h1 className="text-4xl font-bold text-indigo-600 mb-6">About Us</h1>
    <p className="text-lg text-gray-700 mb-8">
      EdgeWorks is dedicated to creating meaningful digital solutions that  
      empower individuals and businesses. Our mission is to simplify complexity  
      with clarity, creativity, and innovation.
    </p>

    <section className="grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
        <p className="text-gray-600">
          To redefine digital experiences by making them intuitive, powerful,  
          and accessible to everyone.
        </p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-4">Our Approach</h2>
        <p className="text-gray-600">
          We blend design thinking, modern technology, and user-first principles  
          to deliver outstanding results for our clients.
        </p>
      </div>
    </section>
  </main>
);

export default About;
