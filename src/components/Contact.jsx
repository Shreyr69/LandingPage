import React, { useState } from 'react';

export default function Contact() {

    const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    console.log('Form data updated:', formData.name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We\'ll get back to you soon.');
    setFormData({ name: '', email: '' });
  };

  return (
    <section className="py-20 px-8 bg-slate-50" id="contact">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-center text-5xl font-extrabold text-slate-900 mb-4">Get In Touch</h2>
        <p className="text-center text-xl text-slate-500 mb-12">
          Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="name" className="block text-slate-700 font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                placeholder="Your full name"
              />
            </div>

            <div className="mb-8">
              <label htmlFor="email" className="block text-slate-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                placeholder="your.email@example.com"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 hover:-translate-y-1 hover:shadow-xl transition-all"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}