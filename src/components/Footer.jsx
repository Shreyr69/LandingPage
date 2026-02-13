import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-blue-500 mb-6">MyBrand</h3>
            <p className="text-slate-400 leading-relaxed">Building the future of web development</p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Product</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#features" className="text-slate-400 hover:text-blue-500 transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-slate-400 hover:text-blue-500 transition-colors">Pricing</a></li>
              <li><a href="#docs" className="text-slate-400 hover:text-blue-500 transition-colors">Documentation</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Company</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#about" className="text-slate-400 hover:text-blue-500 transition-colors">About</a></li>
              <li><a href="#blog" className="text-slate-400 hover:text-blue-500 transition-colors">Blog</a></li>
              <li><a href="#careers" className="text-slate-400 hover:text-blue-500 transition-colors">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Support</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#contact" className="text-slate-400 hover:text-blue-500 transition-colors">Contact</a></li>
              <li><a href="#help" className="text-slate-400 hover:text-blue-500 transition-colors">Help Center</a></li>
              <li><a href="#status" className="text-slate-400 hover:text-blue-500 transition-colors">Status</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
          <p>&copy; 2026 MyBrand. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
