import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        message: '',
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Success Notification */}
      {submitted && (
        <div className="fixed top-24 right-6 z-50 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl shadow-green-900/50 animate-slide-in-right border border-green-400/30">
          <div className="flex items-center space-x-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <div>
              <div className="font-semibold">Reservation Request Received!</div>
              <div className="text-sm text-green-100">We'll contact you shortly to confirm.</div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-gray-950 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-pink-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-xl leading-relaxed">
            We'd love to hear from you. Book a table or reach out with any questions
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Visit Our Restaurant
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  Come experience the warmth of our hospitality and the fire of our flavors. 
                  We look forward to serving you!
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {[
                  {
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    ),
                    title: 'Address',
                    content: '123 Spice Street, Flavor Town, FT 12345',
                    action: 'Get Directions',
                    link: 'https://maps.google.com',
                  },
                  {
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    ),
                    title: 'Phone',
                    content: '+1 (555) 123-4567',
                    action: 'Call Now',
                    link: 'tel:+15551234567',
                  },
                  {
                    icon: (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    ),
                    title: 'Email',
                    content: 'info@desitreat.com',
                    action: 'Send Email',
                    link: 'mailto:info@desitreat.com',
                  },
                ].map((item, i) => (
                  <div key={i} className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-purple-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-red-900/30 group-hover:border-pink-600/50 transition-all">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-pink-600 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              {item.icon}
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-red-400 font-semibold mb-1">{item.title}</h3>
                          <p className="text-gray-300 mb-3">{item.content}</p>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-2 text-pink-400 hover:text-pink-300 transition-colors text-sm font-semibold"
                          >
                            <span>{item.action}</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Opening Hours */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-purple-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-red-900/30 group-hover:border-pink-600/50 transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-pink-600 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
                      Opening Hours
                    </h3>
                  </div>
                  <div className="space-y-2 text-gray-300">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-semibold">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday - Sunday</span>
                      <span className="font-semibold">10:00 AM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between text-red-400">
                      <span>Happy Hour</span>
                      <span className="font-semibold">4:00 PM - 6:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reservation Form */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-pink-600/20 to-purple-600/20 rounded-3xl blur-2xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl border border-red-900/30 group-hover:border-pink-600/50 transition-all">
                <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Book a Table
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Time *</label>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Guests *</label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                        <option value="9+">9+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Special Requests</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-gray-800/50 border border-red-900/30 rounded-xl px-4 py-3 text-white focus:border-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600/20 transition-all resize-none"
                      placeholder="Any dietary restrictions or special occasions?"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full group/btn relative py-4 rounded-xl overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 transition-transform group-hover/btn:scale-105"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity"></div>
                    <span className="relative text-white font-semibold text-lg flex items-center justify-center space-x-2">
                      <span>Reserve Table</span>
                      <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </button>
                </form>

                <p className="text-gray-500 text-sm mt-4 text-center">
                  * For parties of 9 or more, please call us directly at +1 (555) 123-4567
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-20 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-8x1 mx-20">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-purple-600/20 rounded-3xl blur-2xl opacity-50"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-4 rounded-3xl border border-red-900/30 group-hover:border-pink-600/50 transition-all overflow-hidden">
              <div className="aspect-video bg-gray-800 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-20 h-20 text-red-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-gray-400 text-lg mb-2">Interactive Map Coming Soon</p>
                  <p className="text-gray-500 text-sm">123 Spice Street, Flavor Town, FT 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
