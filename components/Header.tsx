
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const pathname = usePathname();
  
  // Check if user is on auth pages
  const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname === '/forgot-password';

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Planning', href: '/planning' },
    { name: 'Implementation', href: '/implementation' },
    { name: 'Monitoring', href: '/monitoring' },
    { name: 'Reporting', href: '/reporting' },
  ];

  const isCurrentPage = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="bg-gradient-to-r from-white via-teal-50 to-cyan-50 border-b border-teal-100/50 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            {/* ESG Manager Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <img 
                  src="https://static.readdy.ai/image/d7df5767cf01582770960e5dd5287860/7e5f9b191589c4ca661e6f9fe43faf47.png" 
                  alt="ESG Manager Logo" 
                  className="w-12 h-12 object-contain group-hover:scale-105 transition-all duration-300"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-800">ESG Manager</span>
                <div className="text-xs text-gray-500 -mt-1">ESG Excellence Platform</div>
              </div>
            </Link>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-emerald-600 cursor-pointer whitespace-nowrap">
                Home
              </Link>
              <Link href="/planning" className="text-gray-700 hover:text-emerald-600 cursor-pointer whitespace-nowrap">
                Planning
              </Link>
              <Link href="/implementation" className="text-gray-700 hover:text-emerald-600 cursor-pointer whitespace-nowrap">
                Implementation
              </Link>
              <Link href="/monitoring" className="text-gray-700 hover:text-emerald-600 cursor-pointer whitespace-nowrap">
                Monitoring
              </Link>
              <Link href="/reporting" className="text-gray-700 hover:text-emerald-600 cursor-pointer whitespace-nowrap">
                Reporting
              </Link>
            </nav>
          </div>

          {/* Enhanced Right Side Icons */}
          <div className="flex items-center space-x-3">
            {isAuthPage ? (
              // Auth buttons for login/signup pages
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    pathname === '/login'
                      ? 'bg-emerald-600 text-white'
                      : 'text-emerald-600 hover:text-emerald-700 border border-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    pathname === '/signup'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              // Regular dashboard header
              <>
                {/* Enhanced Alerts Button */}
                <div className="relative">
                  <button className="relative p-3 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-300 group">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className="ri-notification-line group-hover:animate-pulse"></i>
                    </div>
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">3</span>
                    </span>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-400 rounded-full animate-ping opacity-50"></div>
                  </button>
                </div>

                {/* Enhanced Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center space-x-3 p-3 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-300 group"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-md">
                      <i className="ri-user-line text-white text-sm"></i>
                    </div>
                    <div className="hidden lg:block text-left">
                      <div className="text-sm font-medium text-gray-900">John Doe</div>
                      <div className="text-xs text-gray-500">ESG Manager</div>
                    </div>
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className={`ri-arrow-down-s-line text-sm transition-transform duration-300 ${isProfileDropdownOpen ? 'rotate-180' : ''}`}></i>
                    </div>
                  </button>

                  {/* Enhanced Profile Dropdown Menu */}
                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl py-2 z-50 border border-gray-100 backdrop-blur-sm">
                      {/* User Info Header */}
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center">
                            <i className="ri-user-line text-white"></i>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">John Doe</div>
                            <div className="text-xs text-gray-500">john.doe@company.com</div>
                          </div>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div className="py-1">
                        <Link
                          href="/profile"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 hover:text-teal-600 transition-all duration-200"
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                            <i className="ri-user-line text-teal-600"></i>
                          </div>
                          <div>
                            <div className="font-medium">My Profile</div>
                            <div className="text-xs text-gray-500">View and edit profile</div>
                          </div>
                        </Link>

                        <Link
                          href="/settings"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 hover:text-teal-600 transition-all duration-200"
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center">
                            <i className="ri-settings-line text-cyan-600"></i>
                          </div>
                          <div>
                            <div className="font-medium">Settings</div>
                            <div className="text-xs text-gray-500">Preferences & config</div>
                          </div>
                        </Link>

                        <Link
                          href="/help"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 hover:text-teal-600 transition-all duration-200"
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <i className="ri-question-line text-blue-600"></i>
                          </div>
                          <div>
                            <div className="font-medium">Help Center</div>
                            <div className="text-xs text-gray-500">Support & documentation</div>
                          </div>
                        </Link>
                      </div>

                      <hr className="my-2" />

                      <Link
                        href="/login"
                        className="flex items-center space-x-3 w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                        onClick={() => setIsProfileDropdownOpen(false)}
                      >
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <i className="ri-logout-circle-line text-red-600"></i>
                        </div>
                        <div>
                          <div className="font-medium">Sign Out</div>
                          <div className="text-xs text-gray-500">Logout from account</div>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Enhanced Mobile menu button */}
                <div className="md:hidden">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="bg-teal-50 p-3 rounded-xl text-gray-600 hover:text-teal-600 hover:bg-teal-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500 transition-all duration-300"
                  >
                    <span className="sr-only">Open main menu</span>
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line transition-transform duration-300`}></i>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Enhanced Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-6 space-y-1 border-t border-teal-100 mt-4 bg-white/80 backdrop-blur-sm rounded-b-2xl">
              {isAuthPage ? (
                // Auth navigation for mobile
                <div className="space-y-2">
                  <Link
                    href="/login"
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                      pathname === '/login'
                        ? 'bg-emerald-600 text-white'
                        : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                      pathname === '/signup'
                        ? 'bg-emerald-600 text-white'
                        : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              ) : (
                // Regular dashboard navigation
                <>
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                        isCurrentPage(item.href)
                          ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                          : 'text-gray-600 hover:text-teal-600 hover:bg-teal-50'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}

                  {/* Mobile Profile Section */}
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex items-center space-x-3 px-4 py-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-white"></i>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">John Doe</div>
                        <div className="text-sm text-gray-500">ESG Manager</div>
                      </div>
                    </div>

                    <Link
                      href="/profile"
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:text-teal-600 hover:bg-teal-50 transition-all duration-300"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-teal-600"></i>
                      </div>
                      <span>My Profile</span>
                    </Link>

                    <Link
                      href="/settings"
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:text-teal-600 hover:bg-teal-50 transition-all duration-300"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center">
                        <i className="ri-settings-line text-cyan-600"></i>
                      </div>
                      <span>Settings</span>
                    </Link>

                    <Link
                      href="/login"
                      className="flex items-center space-x-3 w-full text-left px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-300"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <i className="ri-logout-circle-line text-red-600"></i>
                      </div>
                      <span>Sign Out</span>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
