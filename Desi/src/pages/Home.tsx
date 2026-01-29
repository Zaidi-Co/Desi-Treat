import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Fire Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black"></div>
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-1000"></div>
            <div className="absolute bottom-1/4 left-1/2 w-[550px] h-[550px] bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000"></div>
          </div>
        </div>

        {/* Floating Fire Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-float-up"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: `-${Math.random() * 10}%`,
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
                background: i % 3 === 0 ? '#dc2626' : i % 3 === 1 ? '#ec4899' : '#fbbf24',
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
                opacity: 0.6,
              }}
            ></div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl">
          <div className="mb-8 inline-block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 blur-3xl opacity-50 animate-pulse-glow"></div>
              <h1 className="relative text-7xl md:text-9xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                  Desi Treat
                </span>
              </h1>
            </div>
          </div>
          
          <p className="text-3xl md:text-4xl text-gray-300 mb-6 font-light">
            Where Fire Meets Flavor
          </p>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the magic of traditional fire-baked cuisine. Each dish is crafted with passion, 
            baked to perfection in our authentic clay ovens, bringing you flavors that dance on your palate.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/menu"
              className="group relative px-10 py-4 rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 transition-transform group-hover:scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <span className="relative text-lg font-semibold text-white flex items-center space-x-2">
                <span>Explore Menu</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>

            <Link
              to="/contact"
              className="group px-10 py-4 rounded-full text-lg font-semibold border-2 border-red-500 hover:bg-red-500/10 transition-all flex items-center space-x-2"
            >
              <span>Book a Table</span>
              <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '20+', label: 'Years of Excellence', icon: '🏆' },
              { number: '100+', label: 'Authentic Recipes', icon: '📖' },
              { number: '50K+', label: 'Happy Customers', icon: '😊' },
              { number: '15+', label: 'Awards Won', icon: '⭐' },
            ].map((stat, i) => (
              <div key={i} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-red-900/30 group-hover:border-pink-600/50 transition-all text-center">
                  <div className="text-5xl mb-4">{stat.icon}</div>
                  <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-5xl md:text-6xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                    Our Story
                  </span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-pink-600 mb-6"></div>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed">
                Desi Treat was born from a passion for authentic flavors and traditional cooking methods. 
                Our journey began over two decades ago in a small kitchen with a big dream - to bring the 
                taste of home-cooked, fire-baked delicacies to food lovers everywhere.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                Every dish we serve is a testament to our commitment to quality and authenticity. Our chefs 
                use age-old recipes passed down through generations, combined with the finest ingredients and 
                traditional clay oven techniques that infuse each bite with unforgettable smoky flavors.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6">
                {[
                  { icon: '🔥', title: 'Fire-Baked', desc: 'Traditional clay oven cooking' },
                  { icon: '🌿', title: 'Fresh', desc: 'Locally sourced ingredients' },
                  { icon: '👨‍🍳', title: 'Expert', desc: 'Master chefs with years of experience' },
                ].map((feature, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl mb-2">{feature.icon}</div>
                    <div className="text-red-400 font-semibold text-sm mb-1">{feature.title}</div>
                    <div className="text-gray-500 text-xs">{feature.desc}</div>
                  </div>
                ))}
              </div>

              <Link
                to="/menu"
                className="inline-block mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 hover:shadow-xl hover:shadow-pink-900/50 transition-all font-semibold"
              >
                Discover Our Menu
              </Link>
            </div>

            {/* Image Grid */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative grid grid-cols-2 gap-4">
                {[
                  { emoji: '🍖', title: 'Tandoori', gradient: 'from-red-900/60 to-red-700/60' },
                  { emoji: '🫓', title: 'Breads', gradient: 'from-pink-900/60 to-pink-700/60' },
                  { emoji: '🍚', title: 'Biryani', gradient: 'from-purple-900/60 to-purple-700/60' },
                  { emoji: '🍮', title: 'Desserts', gradient: 'from-red-900/60 to-purple-700/60' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`aspect-square bg-gradient-to-br ${item.gradient} backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center border border-red-800/30 hover:scale-105 transition-transform cursor-pointer group`}
                  >
                    <div className="text-6xl mb-3 group-hover:scale-110 transition-transform">{item.emoji}</div>
                    <div className="text-white font-semibold text-lg">{item.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Why Choose Us
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-pink-600 mx-auto mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We don't just serve food; we create experiences that warm your heart and soul
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔥',
                title: 'Authentic Clay Oven',
                description: 'Our traditional tandoor ovens reach temperatures of 900°F, creating the perfect char and smoky flavor that defines authentic fire-baked cuisine.',
              },
              {
                icon: '🌶️',
                title: 'Secret Spice Blends',
                description: 'Carefully curated spice combinations passed down through generations. Each blend is crafted to enhance the natural flavors of our ingredients.',
              },
              {
                icon: '👨‍🍳',
                title: 'Master Chefs',
                description: 'Our culinary team brings decades of experience in traditional cooking methods, ensuring every dish meets the highest standards of quality.',
              },
              {
                icon: '🥬',
                title: 'Fresh Ingredients',
                description: 'We source the finest, freshest ingredients daily from local suppliers, ensuring every meal is made with the best quality produce.',
              },
              {
                icon: '💝',
                title: 'Made with Love',
                description: 'Every dish is prepared with care and passion, just like home cooking. We believe food tastes better when made with love.',
              },
              {
                icon: '⚡',
                title: 'Fast Service',
                description: 'Despite our traditional cooking methods, we pride ourselves on efficient service without compromising on quality or taste.',
              },
            ].map((item, i) => (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-pink-600/20 to-purple-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-red-900/30 group-hover:border-pink-600/50 transition-all h-full">
                  <div className="text-6xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3 bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Ready to Experience the Fire?
            </span>
          </h2>
          <p className="text-gray-300 text-xl mb-10 leading-relaxed">
            Join thousands of satisfied customers who have discovered the magic of authentic fire-baked cuisine. 
            Your table is waiting.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/menu"
              className="group relative px-10 py-4 rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 transition-transform group-hover:scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <span className="relative text-lg font-semibold text-white">View Full Menu</span>
            </Link>
            <Link
              to="/contact"
              className="px-10 py-4 rounded-full text-lg font-semibold border-2 border-red-500 hover:bg-red-500/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
