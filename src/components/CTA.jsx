import React from 'react';

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-800 to-blue-600 py-20 px-8 text-center">
      <div className="max-w-4xl mx-auto text-white">
        <h2 className="text-5xl font-extrabold mb-6">Ready to Get Started?</h2>
        <p className="text-xl md:text-2xl mb-10 opacity-95">
          Join thousands of developers building amazing web applications
        </p>
        <button className="bg-white text-blue-600 px-12 py-4 rounded-lg text-lg font-semibold hover:-translate-y-1 hover:shadow-2xl transition-all">Start Building Now</button>
      </div>
    </section>
  );
}
