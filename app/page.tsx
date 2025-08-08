
'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Dashboard from '@/components/Dashboard';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Breadcrumb Navigation */}
      <div className="px-4 sm:px-6 pt-4 sm:pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <span className="text-emerald-600 font-medium">Home</span>
        </nav>
      </div>
      
      <Dashboard />
      <Footer />
    </div>
  );
}
