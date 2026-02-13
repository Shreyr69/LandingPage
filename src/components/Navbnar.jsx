import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
        <div className="text-3xl font-bold text-blue-600">MyBrand</div>
        <ul className="hidden md:flex gap-10 items-center">
          <li><a href="#home" className="text-slate-500 font-medium hover:text-blue-600 transition-colors">Home</a></li>
          <li><a href="#features" className="text-slate-500 font-medium hover:text-blue-600 transition-colors">Features</a></li>
          <li><a href="#pricing" className="text-slate-500 font-medium hover:text-blue-600 transition-colors">Pricing</a></li>
          <li><a href="#contact" className="text-slate-500 font-medium hover:text-blue-600 transition-colors">Contact</a></li>
        </ul>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Get Started</button>
      </div>
    </nav>
  );
}
