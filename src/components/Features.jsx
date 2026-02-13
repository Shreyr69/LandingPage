import React from 'react';

export default function Features() {
  const features = [
    {
      title: 'Fast Performance',
      description: 'Lightning-fast load times and optimized performance for the best user experience.',
      icon: '⚡'
    },
    {
      title: 'Modern Design',
      description: 'Clean, contemporary interfaces that look great on any device or screen size.',
      icon: '🎨'
    },
    {
      title: 'Easy to Use',
      description: 'Intuitive components and simple APIs make development a breeze.',
      icon: '✨'
    },
    {
      title: 'Secure & Reliable',
      description: 'Built with security best practices and rock-solid reliability.',
      icon: '🔒'
    },
    {
      title: 'Responsive',
      description: 'Fully responsive design that works perfectly on mobile, tablet, and desktop.',
      icon: '📱'
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock customer support to help you whenever you need it.',
      icon: '💬'
    }
  ];

  return (
    <section className="py-24 px-8 bg-slate-50" id="features">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-5xl font-extrabold text-slate-900 mb-4">Amazing Features</h2>
        <p className="text-center text-xl text-slate-500 mb-16">Everything you need to build modern web applications</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-10 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all">
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
