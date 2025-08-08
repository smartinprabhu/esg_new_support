
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '../../components/Header';

export default function PlanningPage() {
  const [activeTab, setActiveTab] = useState('standards');
  const router = useRouter();

  const tabs = [
    {
      id: 'standards',
      name: 'Standards Selection',
      path: '/planning/standards',
      status: 'pending',
      step: 1,
      description: 'Select ESG reporting standards and frameworks',
      icon: 'ri-shield-check-line',
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100'
    },
    {
      id: 'parameters',
      name: 'Parameter Selection', 
      path: '/planning/parameters',
      status: 'pending',
      step: 2,
      description: 'Define key performance indicators and metrics',
      icon: 'ri-settings-3-line',
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100'
    },
    {
      id: 'baseline',
      name: 'Baseline Data Entry',
      path: '/planning/baseline', 
      status: 'pending',
      step: 3,
      description: 'Input current performance baseline data',
      icon: 'ri-database-2-line',
      color: 'text-emerald-600',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100'
    },
    {
      id: 'goals',
      name: 'Goal Setting',
      path: '/planning/goals',
      status: 'pending', 
      step: 4,
      description: 'Establish targets and milestones',
      icon: 'ri-target-line',
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Breadcrumb Navigation */}
      <div className="px-4 sm:px-6 pt-4 sm:pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <Link href="/" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            Home
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <span className="text-emerald-600 font-medium">ESG Planning</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Main Content - Updated Design */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6 sm:mb-8">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-8 text-white">
            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-white/20 backdrop-blur rounded-full mx-auto mb-6">
                <i className="ri-roadmap-line text-3xl text-white"></i>
              </div>
              <h2 className="text-3xl font-bold mb-3">ESG Planning Process</h2>
              <p className="text-emerald-100 text-lg max-w-3xl mx-auto leading-relaxed">
                Follow our structured approach to establish your comprehensive ESG framework. Complete each step in order to build a robust ESG strategy for your organization.
              </p>
            </div>
          </div>

          {/* Steps Grid */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tabs.map((tab, index) => (
                <div key={tab.id} className="relative">
                  <Link href={tab.path}>
                    <div className={`${tab.bgColor} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group transform hover:-translate-y-2`}>
                      {/* Step Number Badge */}
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-sm">{tab.step}</span>
                      </div>

                      {/* Icon */}
                      <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                        <i className={`${tab.icon} text-2xl ${tab.color}`}></i>
                      </div>

                      {/* Content */}
                      <div className="text-center">
                        <h3 className="font-bold text-gray-900 mb-2 text-lg">{tab.name}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">{tab.description}</p>
                        
                        {/* Status Badge */}
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/80 text-gray-700 border border-gray-200">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                          {tab.status.charAt(0).toUpperCase() + tab.status.slice(1)}
                        </div>
                      </div>

                      {/* Hover Arrow */}
                      <div className="absolute bottom-4 right-4 w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <i className="ri-arrow-right-line text-gray-600"></i>
                      </div>
                    </div>
                  </Link>

                  {/* Connection Line (except for last item) */}
                  {index < tabs.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-emerald-300 to-blue-300 transform -translate-y-1/2 z-10">
                      <div className="absolute right-0 top-1/2 w-2 h-2 bg-blue-400 rounded-full transform translate-x-1 -translate-y-1/2"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mt-8 bg-gray-200 rounded-full h-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-400 w-0 h-full rounded-full transition-all duration-1000 ease-out"></div>
            </div>

            {/* CTA Section */}
            <div className="mt-8 text-center bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Begin?</h3>
              <p className="text-gray-600 mb-4">Start your ESG journey with our guided planning process</p>
              <Link href="/planning/standards">
                <button className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-3 px-8 rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer whitespace-nowrap font-semibold group">
                  <span className="flex items-center space-x-2">
                    <span>Start Planning Process</span>
                    <div className="w-4 h-4 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300">
                      <i className="ri-arrow-right-line"></i>
                    </div>
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0">
          <button className="px-4 sm:px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
            Save as Draft
          </button>
          <button className="px-6 sm:px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
            View Progress Report
          </button>
        </div>
      </div>
    </div>
  );
}
