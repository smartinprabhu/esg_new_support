
'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Link from 'next/link';

interface Standard {
  id: string;
  name: string;
  description: string;
  type: 'Mandatory' | 'Voluntary';
  selected: boolean;
}

export default function StandardsSelection() {
  const [organizationName, setOrganizationName] = useState('');
  const [location, setLocation] = useState('');
  const [employeeCount, setEmployeeCount] = useState('');

  const [standards, setStandards] = useState<Standard[]>([
    {
      id: 'brsr',
      name: 'Business Responsibility and Sustainability Reporting (BRSR)',
      description: 'Mandatory ESG reporting framework for listed companies in India',
      type: 'Mandatory',
      selected: false
    },
    {
      id: 'gri',
      name: 'Global Reporting Initiative (GRI)',
      description: 'Global standard for sustainability reporting',
      type: 'Voluntary',
      selected: false
    },
    {
      id: 'ifrs',
      name: 'International Financial Reporting Standards (IFRS)',
      description: 'International accounting standards including sustainability disclosures',
      type: 'Voluntary',
      selected: false
    },
    {
      id: 'gresb',
      name: 'Global Real Estate Sustainability Benchmark (GRESB)',
      description: 'Global ESG benchmark for real estate and infrastructure investments',
      type: 'Voluntary',
      selected: false
    }
  ]);

  const handleStandardToggle = (id: string) => {
    setStandards(prev => prev.map(standard => 
      standard.id === id 
        ? { ...standard, selected: !standard.selected }
        : standard
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            Home
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <Link href="/planning" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            ESG Planning
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <span className="text-emerald-600 font-medium">Standards Selection</span>
        </nav>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Standards Selection</h1>
          <div className="flex space-x-3">
            <Link href="/planning">
              <button className="px-4 py-2 text-gray-600 hover:text-gray-800 cursor-pointer whitespace-nowrap">
                Back
              </button>
            </Link>
            <button className="px-6 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
              Save
            </button>
          </div>
        </div>

        {/* Organization Details */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Organization Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Organization Name
              </label>
              <input
                type="text"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="Enter organization name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <div className="relative">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 appearance-none pr-8"
                >
                  <option value="">Select country</option>
                  <option value="india">India</option>
                  <option value="usa">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="germany">Germany</option>
                  <option value="france">France</option>
                  <option value="canada">Canada</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-arrow-down-s-line text-gray-400"></i>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Employees
              </label>
              <input
                type="number"
                value={employeeCount}
                onChange={(e) => setEmployeeCount(e.target.value)}
                placeholder="Enter number of employees"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Standards Selection */}
        <div className="space-y-4">
          {standards.map((standard) => (
            <div
              key={standard.id}
              className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleStandardToggle(standard.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        standard.selected 
                          ? 'bg-emerald-600 border-emerald-600' 
                          : 'border-gray-300 hover:border-emerald-500'
                      }`}>
                        {standard.selected && (
                          <i className="ri-check-line text-white text-sm"></i>
                        )}
                      </div>
                      <h3 className="font-semibold text-gray-900">{standard.name}</h3>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      standard.type === 'Mandatory' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {standard.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{standard.description}</p>
                </div>
                
                <div className="ml-4">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-information-line text-gray-400 hover:text-gray-600"></i>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t">
          <Link href="/planning">
            <button className="px-6 py-2 text-gray-600 hover:text-gray-800 cursor-pointer whitespace-nowrap">
              Back
            </button>
          </Link>
          <Link href="/planning/parameters">
            <button className="px-6 py-3 bg-emerald-600 text-white rounded hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
              Next
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
