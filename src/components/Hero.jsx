import React from 'react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-800 via-blue-600 to-blue-400 min-h-[85vh] flex items-center justify-center text-center px-8 py-16" id="home">
      <div className="max-w-4xl text-white">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">Build Modern Web Apps Faster</h1>
        <p className="text-xl md:text-2xl mb-10 opacity-95 leading-relaxed">
          Create stunning web apps with clean design, powerful components, and modern architecture.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg text-lg font-semibold hover:-translate-y-1 hover:shadow-2xl transition-all">Get Started</button>
          <button className="bg-transparent text-white border-2 border-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition-colors">Learn More</button>
        </div>
      </div>
    </section>
  );
}
