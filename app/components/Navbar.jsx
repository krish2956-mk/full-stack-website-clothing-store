"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LoginModal from './LoginModal';
import CartIcon from './CartIcon';
import { useAuth } from '../context/AuthContext.js';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout, loading } = useAuth();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between h-14 sm:h-16">
            <div className="flex items-center flex-shrink-0">
              <Link href="/" className="flex items-center space-x-1 pl-0">
                <span className="tracking-wider font-octagon text-base sm:text-lg lg:text-xl">GOLDEN</span>
                <span className="text-[#FFD700] font-melino text-base sm:text-lg lg:text-xl">THREAD</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-7 lg:space-x-8">
              <Link 
                href="/" 
                className={`relative group text-sm lg:text-base ${pathname === '/' ? 'text-[#FFD700]' : 'text-gray-700'} hover:text-gray-900`}
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-full"></span>
              </Link>
              <Link 
                href="/men" 
                className={`relative group text-sm lg:text-base ${pathname === '/men' ? 'text-[#FFD700]' : 'text-gray-700'} hover:text-gray-900`}
              >
                Men
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-full"></span>
              </Link>
              <Link 
                href="/women" 
                className={`relative group text-sm lg:text-base ${pathname === '/women' ? 'text-[#FFD700]' : 'text-gray-700'} hover:text-gray-900`}
              >
                Women
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-full"></span>
              </Link>
              <Link 
                href="/about" 
                className={`relative group text-sm lg:text-base ${pathname === '/about' ? 'text-[#FFD700]' : 'text-gray-700'} hover:text-gray-900`}
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-full"></span>
              </Link>
              <Link 
                href="/contact" 
                className={`relative group text-sm lg:text-base ${pathname === '/contact' ? 'text-[#FFD700]' : 'text-gray-700'} hover:text-gray-900`}
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-full"></span>
              </Link>
              <CartIcon />
              {loading ? (
                <div className="w-8 h-8 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin"></div>
              ) : user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center text-gray-900 font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium">{user.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        href="/orders"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="relative group px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base border-2 border-[#FFD700] text-[#FFD700] rounded-md hover:bg-[#FFD700] hover:text-white transition-all duration-300"
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2 sm:space-x-3">
              <CartIcon />
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center text-gray-900 font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <svg
                      className={`w-4 h-4 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        href="/orders"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-sm sm:text-base border-2 border-[#FFD700] text-[#FFD700] rounded-md hover:bg-[#FFD700] hover:text-white transition-all duration-300"
                >
                  Login
                </button>
              )}
              {loading ? (
                <div className="w-6 h-6 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin"></div>
              ) : user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-1 text-gray-700 hover:text-gray-900"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#FFD700] flex items-center justify-center text-gray-900 font-medium text-xs">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <svg
                      className={`w-3 h-3 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        href="/orders"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-sm sm:text-base border-2 border-[#FFD700] text-[#FFD700] rounded-md hover:bg-[#FFD700] hover:text-white transition-all duration-300"
                >
                  Login
                </button>
              )}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-1.5 sm:p-2 rounded-md text-gray-700 hover:text-gray-900 focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {!isMenuOpen ? (
                  <svg
                    className="block h-5 w-5 sm:h-6 sm:w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                ) : (
                  <svg
                    className="block h-5 w-5 sm:h-6 sm:w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className={`relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium ${
                  pathname === '/' ? 'text-[#FFD700] bg-gray-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">Home</span>
                <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
              </Link>
              <Link
                href="/men"
                className={`relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium ${
                  pathname === '/men' ? 'text-[#FFD700] bg-gray-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">Men</span>
                <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
              </Link>
              <Link
                href="/women"
                className={`relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium ${
                  pathname === '/women' ? 'text-[#FFD700] bg-gray-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">Women</span>
                <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
              </Link>
              <Link
                href="/about"
                className={`relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium ${
                  pathname === '/about' ? 'text-[#FFD700] bg-gray-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">About</span>
                <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
              </Link>
              <Link
                href="/contact"
                className={`relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium ${
                  pathname === '/contact' ? 'text-[#FFD700] bg-gray-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">Contact</span>
                <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
              </Link>
              {user && (
                <>
                  <Link
                    href="/profile"
                    className="relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="relative z-10">Profile</span>
                    <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
                  </Link>
                  <Link
                    href="/orders"
                    className="relative group block px-3 py-2 rounded-md text-sm sm:text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="relative z-10">Orders</span>
                    <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="relative group block w-full text-left px-3 py-2 rounded-md text-sm sm:text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  >
                    <span className="relative z-10">Logout</span>
                    <span className="absolute bottom-2 left-3 w-0 h-0.5 bg-[#FFD700] transition-all group-hover:w-[calc(100%-24px)]"></span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};

export default Navbar; 