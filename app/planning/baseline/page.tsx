
'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Link from 'next/link';

interface Parameter {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  unit: string;
  scope?: string;
  required: boolean;
}

export default function BaselineDataEntryPage() {
  const [selectedYear, setSelectedYear] = useState('');
  const [parameterValues, setParameterValues] = useState<Record<string, string>>({});
  const [selectedCategory, setSelectedCategory] = useState('Environmental');

  const parameters: Parameter[] = [
    // Environmental - Energy
    { id: 'electricity_grid', name: 'Electricity Consumption from Grid', category: 'Environmental', subcategory: 'Energy', unit: 'kWh', scope: 'Scope 1', required: true },
    { id: 'total_energy', name: 'Total Energy Consumption', category: 'Environmental', subcategory: 'Energy', unit: 'kWh', scope: 'Scope 1', required: true },

    // Environmental - Water
    { id: 'water_consumption', name: 'Water Consumption from All Sources', category: 'Environmental', subcategory: 'Water', unit: 'Cubic Meters', scope: 'Scope 1', required: true },

    // Environmental - Emissions
    { id: 'total_ghg', name: 'Total GHG Emissions', category: 'Environmental', subcategory: 'Emissions', unit: 'tCO2e', scope: 'Scope 1', required: true },
    { id: 'ghg_intensity', name: 'Total GHG Emissions Intensity', category: 'Environmental', subcategory: 'Emissions', unit: 'tCO2e/₹ Cr', scope: 'Scope 1', required: true },

    // Social - Training and Education
    { id: 'training_hours', name: 'Total training hours per employee', category: 'Social', subcategory: 'Training and Education', unit: 'hours', scope: 'Not Applicable', required: true },
    { id: 'human_rights_training', name: 'Training on human rights', category: 'Social', subcategory: 'Training and Education', unit: '%', scope: 'Not Applicable', required: true },

    // Social - Employee Welfare
    { id: 'employee_satisfaction', name: 'Employee Satisfaction Score', category: 'Social', subcategory: 'Employee Welfare', unit: '%', scope: 'Not Applicable', required: false },
    { id: 'workplace_incidents', name: 'Workplace Safety Incidents', category: 'Social', subcategory: 'Employee Welfare', unit: 'Number', scope: 'Not Applicable', required: true },

    // Governance - Board Composition
    { id: 'board_independence', name: 'Independent Board Members', category: 'Governance', subcategory: 'Board Composition', unit: '%', scope: 'Not Applicable', required: true },
    { id: 'board_diversity', name: 'Board Gender Diversity', category: 'Governance', subcategory: 'Board Composition', unit: '%', scope: 'Not Applicable', required: true },

    // Governance - Ethics and Compliance
    { id: 'ethics_training', name: 'Ethics Training Completion', category: 'Governance', subcategory: 'Ethics and Compliance', unit: '%', scope: 'Not Applicable', required: true },
    { id: 'compliance_violations', name: 'Compliance Violations', category: 'Governance', subcategory: 'Ethics and Compliance', unit: 'Number', scope: 'Not Applicable', required: false },
  ];

  const categories = ['Environmental', 'Social', 'Governance'];

  const getSubcategories = (category: string) => {
    const subcats = [...new Set(parameters.filter(p => p.category === category).map(p => p.subcategory))];
    return subcats;
  };

  const getParametersBySubcategory = (category: string, subcategory: string) => {
    return parameters.filter(p => p.category === category && p.subcategory === subcategory);
  };

  const handleValueChange = (parameterId: string, value: string) => {
    setParameterValues(prev => ({ ...prev, [parameterId]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Breadcrumb Navigation */}
      <div className="p-6 pb-0 max-w-7xl mx-auto">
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
          <span className="text-emerald-600 font-medium">Baseline Data Entry</span>
        </nav>
      </div>

      <div className="p-6 pt-0 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Baseline Data Entry</h1>
            <p className="text-gray-600 mt-1">Enter current performance baseline data</p>
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap flex items-center space-x-2">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-upload-2-line"></i>
            </div>
            <span>Upload Data</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Baseline Year</label>
                <select 
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 pr-8"
                >
                  <option value="">Select baseline year</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex">
            {/* Category Sidebar */}
            <div className="w-64 border-r bg-gray-50">
              <div className="p-4">
                <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        selectedCategory === category
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Parameters Content */}
            <div className="flex-1 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">{selectedCategory} Parameters</h2>

              <div className="space-y-8">
                {getSubcategories(selectedCategory).map((subcategory) => (
                  <div key={subcategory}>
                    <h3 className="text-md font-medium text-gray-800 mb-4 pb-2 border-b">{subcategory}</h3>
                    <div className="space-y-4">
                      {getParametersBySubcategory(selectedCategory, subcategory).map((parameter) => (
                        <div key={parameter.id} className="bg-gray-50 p-4 rounded-lg">
                          <div className="grid grid-cols-12 gap-4 items-center">
                            <div className="col-span-4">
                              <h4 className="font-medium text-gray-900">{parameter.name}</h4>
                              <p className="text-sm text-gray-500 mt-1">{parameter.category} • {parameter.subcategory}</p>
                            </div>

                            <div className="col-span-2 text-center">
                              <span className="text-sm font-medium text-gray-700">Unit</span>
                              <p className="text-sm text-gray-600 mt-1">{parameter.unit}</p>
                            </div>

                            <div className="col-span-2 text-center">
                              <span className="text-sm font-medium text-gray-700">Scope</span>
                              <p className="text-sm text-gray-600 mt-1">{parameter.scope}</p>
                            </div>

                            <div className="col-span-4">
                              <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
                              <input
                                type="text"
                                value={parameterValues[parameter.id] || ''}
                                onChange={(e) => handleValueChange(parameter.id, e.target.value)}
                                placeholder="Enter value"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t bg-gray-50">
            <div className="flex justify-between">
              <Link href="/planning/parameters">
                <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                  Previous
                </button>
              </Link>
              <div className="flex space-x-3">
                <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                  Save as Draft
                </button>
                <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap">
                  Save & Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
