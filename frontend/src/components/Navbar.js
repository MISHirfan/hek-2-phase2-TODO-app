// frontend/src/components/Navbar.js

import { useState } from 'react';
import { useRouter } from 'next/router';
import authService from '../services/auth';

export default function Navbar({ user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-2.5 rounded-lg shadow">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="ml-3 text-xl font-bold text-gray-900 hidden sm:block">TaskFlow</span>
            </div>
            <nav className="ml-10 hidden md:flex space-x-1">
              <a
                href="/dashboard"
                className={`${
                  router.pathname === '/dashboard'
                    ? 'bg-blue-50 text-blue-700 inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg'
                }`}
              >
                <svg className="-ml-0.5 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Dashboard
              </a>
              <a
                href="/tasks"
                className={`${
                  router.pathname === '/tasks'
                    ? 'bg-blue-50 text-blue-700 inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg'
                }`}
              >
                <svg className="-ml-0.5 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                My Tasks
              </a>
              <a
                href="/features"
                className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg"
              >
                Features
              </a>
            </nav>
          </div>
          <div className="flex items-center">
            <div className="mr-4 hidden md:block">
              <div className="flex items-center">
                <div className="relative">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-semibold">
                    {user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{user?.name || user?.email || 'User'}</p>
                  <p className="text-xs text-gray-500">Member</p>
                </div>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-500 hover:text-gray-600"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
            
            <button
              onClick={handleLogout}
              className="hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-sm"
            >
              <svg className="-ml-0.5 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
              Logout
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a
                href="/dashboard"
                className={`${
                  router.pathname === '/dashboard'
                    ? 'bg-blue-50 text-blue-700 block px-3 py-2 rounded-md text-base font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium'
                }`}
              >
                Dashboard
              </a>
              <a
                href="/tasks"
                className={`${
                  router.pathname === '/tasks'
                    ? 'bg-blue-50 text-blue-700 block px-3 py-2 rounded-md text-base font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium'
                }`}
              >
                My Tasks
              </a>
              <a
                href="/features"
                className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                Features
              </a>
              <button
                onClick={handleLogout}
                className="w-full text-left text-red-600 hover:bg-red-50 hover:text-red-800 block px-3 py-2 rounded-md text-base font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}