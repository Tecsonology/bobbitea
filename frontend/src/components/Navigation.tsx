import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    {name: "Home", path: "/"},
    { name: 'Menu', path: '/menu' },
    { name: 'Contact Us', path: '/contacts' },
    //{ name: 'FAQ', path: '/faq' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-green-900 backdrop-blur-md shadow-md transition-all">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Brand Logo & Title */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <img
              src={logo}
              alt="Bobbi Tea Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-full bg-white/10 p-1 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-xl text-white tracking-tight leading-tight">
                Bobbi Tea
              </span>
              <span className="text-[11px] sm:text-xs text-emerald-200 font-medium tracking-wider uppercase">
                MilkTea House
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-7 text-sm font-semibold uppercase tracking-wider">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `transition-colors duration-200 pb-1 ${
                        isActive
                          ? 'text-amber-300 border-b-2 border-amber-300'
                          : 'text-white/90 hover:text-amber-200'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Highlighted CTA Button for Delivery */}
            <Link
              to="/delivery"
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm uppercase tracking-wider px-5 py-2.5 rounded-full shadow-sm transition-all duration-200 hover:shadow-md active:scale-95"
            >
              Order Delivery
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              className="text-white hover:text-amber-300 focus:outline-none p-2 rounded-lg hover:bg-emerald-700/60 transition-colors"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-700/60 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <ul className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-emerald-800 text-amber-300'
                        : 'text-white hover:bg-emerald-800/70 hover:text-amber-200'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Link
              to="/delivery"
              onClick={closeMenu}
              className="block w-full text-center bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm uppercase tracking-wider px-5 py-3 rounded-full shadow-sm transition-colors"
            >
              Order Delivery
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navigation;