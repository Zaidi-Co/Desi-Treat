import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl shadow-2xl shadow-red-900/20 border-b border-red-900/20'
          : 'bg-transparent backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 blur-xl opacity-70 group-hover:opacity-100 transition-opacity"></div>
              <svg
                className="w-12 h-12 relative"
                viewBox="0 0 24 24"
                fill="none"
                stroke="url(#flame-gradient)"
                strokeWidth="2"
              >
                <defs>
                  <linearGradient id="flame-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#dc2626" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                />
              </svg>
            </div>
            <div>
              <span className="text-3xl font-bold bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Desi Treat
              </span>
              <p className="text-xs text-gray-400 -mt-1">Fire-Baked Cuisine</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`relative py-2 transition-colors ${
                isActive('/') ? 'text-red-400' : 'text-gray-300 hover:text-red-400'
              }`}
            >
              Home
              {isActive('/') && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-pink-600"></div>
              )}
            </Link>
            <Link
              to="/menu"
              className={`relative py-2 transition-colors ${
                isActive('/menu') ? 'text-red-400' : 'text-gray-300 hover:text-red-400'
              }`}
            >
              Menu
              {isActive('/menu') && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-pink-600"></div>
              )}
            </Link>
            <Link
              to="/contact"
              className={`relative py-2 transition-colors ${
                isActive('/contact') ? 'text-red-400' : 'text-gray-300 hover:text-red-400'
              }`}
            >
              Contact
              {isActive('/contact') && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-pink-600"></div>
              )}
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/menu"
              className="relative group px-6 py-3 rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 transition-transform group-hover:scale-105"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <span className="relative font-semibold text-white">Order Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-red-400 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-red-900/20 pt-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 ${isActive('/') ? 'text-red-400' : 'text-gray-300'}`}
              >
                Home
              </Link>
              <Link
                to="/menu"
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 ${isActive('/menu') ? 'text-red-400' : 'text-gray-300'}`}
              >
                Menu
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 ${isActive('/contact') ? 'text-red-400' : 'text-gray-300'}`}
              >
                Contact
              </Link>
              <Link
                to="/menu"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 px-6 py-3 rounded-full text-center font-semibold"
              >
                Order Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
