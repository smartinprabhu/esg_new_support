
'use client';

import { useState } from 'react';
import Link from 'next/link';

interface PlanningStep {
  id: number;
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
  description?: string;
  href?: string;
  icon: string;
  color: string;
  bgColor: string;
}

export default function PlanningSteps() {
  const [steps] = useState<PlanningStep[]>([
    {
      id: 1,
      title: 'Standards Selection',
      status: 'pending',
      description: 'Select ESG reporting standards and frameworks',
      href: '/planning/standards',
      icon: 'ri-shield-check-line',
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100'
    },
    {
      id: 2,
      title: 'Parameter Selection',
      status: 'pending',
      description: 'Define key performance indicators and metrics',
      href: '/planning/parameters',
      icon: 'ri-settings-3-line',
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100'
    },
    {
      id: 3,
      title: 'Baseline Data Entry',
      status: 'pending',
      description: 'Input current performance baseline data',
      href: '/planning/baseline',
      icon: 'ri-database-2-line',
      color: 'text-emerald-600',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100'
    },
    {
      id: 4,
      title: 'Goal Setting',
      status: 'pending',
      description: 'Establish targets and milestones',
      href: '/planning/goals',
      icon: 'ri-target-line',
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100'
    }
  ]);

  const getStepIcon = (step: PlanningStep) => {
    switch (step.status) {
      case 'completed':
        return 'ri-checkbox-circle-fill text-emerald-600';
      case 'in-progress':
        return 'ri-play-circle-fill text-blue-600';
      default:
        return 'ri-circle-line text-gray-400';
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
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
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              {step.href ? (
                <Link href={step.href}>
                  <div className={`${step.bgColor} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group transform hover:-translate-y-2`}>
                    {/* Step Number Badge */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">{step.id}</span>
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <i className={`${step.icon} text-2xl ${step.color}`}></i>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-bold text-gray-900 mb-2 text-lg">{step.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">{step.description}</p>
                      
                      {/* Status Badge */}
                      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/80 text-gray-700 border border-gray-200">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                        {step.status.charAt(0).toUpperCase() + step.status.slice(1)}
                      </div>
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute bottom-4 right-4 w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <i className="ri-arrow-right-line text-gray-600"></i>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className={`${step.bgColor} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group transform hover:-translate-y-2`}>
                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">{step.id}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <i className={`${step.icon} text-2xl ${step.color}`}></i>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="font-bold text-gray-900 mb-2 text-lg">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{step.description}</p>
                    
                    {/* Status Badge */}
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/80 text-gray-700 border border-gray-200">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                      {step.status.charAt(0).toUpperCase() + step.status.slice(1)}
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute bottom-4 right-4 w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <i className="ri-arrow-right-line text-gray-600"></i>
                  </div>
                </div>
              )}

              {/* Connection Line (except for last item) */}
              {index < steps.length - 1 && (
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
  );
}
