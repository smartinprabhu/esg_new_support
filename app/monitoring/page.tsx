
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import { SimpleAreaChart, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export default function MonitoringPage() {
  const [activeTab, setActiveTab] = useState('summary');

  // Sample Data for different sections
  const summaryData = {
    overallScore: 73,
    environmentalScore: 78,
    socialScore: 69,
    governanceScore: 72,
    trends: [
      { month: 'Jan', Environmental: 72, Social: 65, Governance: 68, Overall: 68 },
      { month: 'Feb', Environmental: 74, Social: 66, Governance: 69, Overall: 70 },
      { month: 'Mar', Environmental: 76, Social: 67, Governance: 70, Overall: 71 },
      { month: 'Apr', Environmental: 77, Social: 68, Governance: 71, Overall: 72 },
      { month: 'May', Environmental: 78, Social: 69, Governance: 72, Overall: 73 },
      { month: 'Jun', Environmental: 78, Social: 69, Governance: 72, Overall: 73 }
    ]
  };

  const environmentalData = {
    carbonEmissions: { current: 2450, target: 2000, unit: 'tCO2e', change: -12 },
    energyEfficiency: { current: 87, target: 90, unit: '%', change: 5 },
    waterUsage: { current: 45600, target: 42000, unit: 'm³', change: -8 },
    wasteReduction: { current: 78, target: 80, unit: '%', change: 15 },
    trends: [
      { month: 'Jan', Carbon: 2650, Energy: 82, Water: 49500, Waste: 68 },
      { month: 'Feb', Carbon: 2580, Energy: 84, Water: 48200, Waste: 70 },
      { month: 'Mar', Carbon: 2520, Energy: 85, Water: 47100, Waste: 72 },
      { month: 'Apr', Carbon: 2480, Energy: 86, Water: 46800, Waste: 75 },
      { month: 'May', Carbon: 2460, Energy: 87, Water: 46200, Waste: 76 },
      { month: 'Jun', Carbon: 2450, Energy: 87, Water: 45600, Waste: 78 }
    ]
  };

  const socialData = {
    employeeSatisfaction: { current: 4.2, target: 4.5, unit: '/5', change: 8 },
    diversityInclusion: { current: 65, target: 70, unit: '%', change: 12 },
    trainingHours: { current: 42, target: 40, unit: 'hrs/employee', change: 18 },
    safetyIncidents: { current: 0.8, target: 0.5, unit: 'per 100k hours', change: -35 },
    trends: [
      { month: 'Jan', Satisfaction: 3.9, Diversity: 58, Training: 35, Safety: 1.2 },
      { month: 'Feb', Satisfaction: 4.0, Diversity: 60, Training: 37, Safety: 1.1 },
      { month: 'Mar', Satisfaction: 4.1, Diversity: 62, Training: 39, Safety: 1.0 },
      { month: 'Apr', Satisfaction: 4.1, Diversity: 63, Training: 40, Safety: 0.9 },
      { month: 'May', Satisfaction: 4.2, Diversity: 64, Training: 41, Safety: 0.8 },
      { month: 'Jun', Satisfaction: 4.2, Diversity: 65, Training: 42, Safety: 0.8 }
    ]
  };

  const governanceData = {
    boardDiversity: { current: 52, target: 50, unit: '%', change: 18 },
    ethicsTraining: { current: 98, target: 100, unit: '%', change: 3 },
    dataPrivacy: { current: 96, target: 95, unit: '%', change: 8 },
    supplierCompliance: { current: 89, target: 90, unit: '%', change: 5 },
    trends: [
      { month: 'Jan', Board: 45, Ethics: 92, Privacy: 88, Supplier: 82 },
      { month: 'Feb', Board: 47, Ethics: 94, Privacy: 90, Supplier: 84 },
      { month: 'Mar', Board: 48, Ethics: 95, Privacy: 92, Supplier: 86 },
      { month: 'Apr', Board: 50, Ethics: 96, Privacy: 94, Supplier: 87 },
      { month: 'May', Board: 51, Ethics: 97, Privacy: 95, Supplier: 88 },
      { month: 'Jun', Board: 52, Ethics: 98, Privacy: 96, Supplier: 89 }
    ]
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return 'ri-arrow-up-line text-green-600';
    if (change < 0) return 'ri-arrow-down-line text-red-600';
    return 'ri-subtract-line text-gray-600';
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600 bg-green-50 border-green-200';
    if (change < 0) return 'text-red-600 bg-red-50 border-red-200';
    return 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const renderSummaryDashboard = () => (
    <div className="space-y-6">
      {/* Overall KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-dashboard-3-line text-blue-600"></i>
              </div>
            </div>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">+5%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Overall ESG Score</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{summaryData.overallScore}<span className="text-sm text-gray-500">/100</span></p>
          <p className="text-xs text-gray-500 mt-1">Industry average: 65</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-leaf-line text-emerald-600"></i>
              </div>
            </div>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">+8%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Environmental</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{summaryData.environmentalScore}<span className="text-sm text-gray-500">/100</span></p>
          <p className="text-xs text-gray-500 mt-1">Carbon neutral by 2030</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-team-line text-purple-600"></i>
              </div>
            </div>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">+3%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Social</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{summaryData.socialScore}<span className="text-sm text-gray-500">/100</span></p>
          <p className="text-xs text-gray-500 mt-1">Focus on diversity & inclusion</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-shield-check-line text-orange-600"></i>
              </div>
            </div>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">+4%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Governance</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{summaryData.governanceScore}<span className="text-sm text-gray-500">/100</span></p>
          <p className="text-xs text-gray-500 mt-1">Strong ethical foundation</p>
        </div>
      </div>

      {/* Trends Chart */}
      <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-6">ESG Performance Trends</h2>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={summaryData.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[60, 85]} />
              <Tooltip />
              <Line type="monotone" dataKey="Overall" stroke="#3b82f6" strokeWidth={3} />
              <Line type="monotone" dataKey="Environmental" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="Social" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="Governance" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderEnvironmentalDashboard = () => (
    <div className="space-y-6">
      {/* Environmental KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-gas-station-line text-red-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(environmentalData.carbonEmissions.change)}`}>
              <i className={getChangeIcon(environmentalData.carbonEmissions.change)}></i>
              {Math.abs(environmentalData.carbonEmissions.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Carbon Emissions</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{environmentalData.carbonEmissions.current.toLocaleString()}<span className="text-sm text-gray-500"> {environmentalData.carbonEmissions.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {environmentalData.carbonEmissions.target.toLocaleString()} {environmentalData.carbonEmissions.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-flashlight-line text-yellow-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(environmentalData.energyEfficiency.change)}`}>
              <i className={getChangeIcon(environmentalData.energyEfficiency.change)}></i>
              {Math.abs(environmentalData.energyEfficiency.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Energy Efficiency</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{environmentalData.energyEfficiency.current}<span className="text-sm text-gray-500">{environmentalData.energyEfficiency.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {environmentalData.energyEfficiency.target}{environmentalData.energyEfficiency.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-drop-line text-blue-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(environmentalData.waterUsage.change)}`}>
              <i className={getChangeIcon(environmentalData.waterUsage.change)}></i>
              {Math.abs(environmentalData.waterUsage.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Water Usage</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{environmentalData.waterUsage.current.toLocaleString()}<span className="text-sm text-gray-500"> {environmentalData.waterUsage.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {environmentalData.waterUsage.target.toLocaleString()} {environmentalData.waterUsage.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-recycle-line text-green-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(environmentalData.wasteReduction.change)}`}>
              <i className={getChangeIcon(environmentalData.wasteReduction.change)}></i>
              {Math.abs(environmentalData.wasteReduction.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Waste Reduction</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{environmentalData.wasteReduction.current}<span className="text-sm text-gray-500">{environmentalData.wasteReduction.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {environmentalData.wasteReduction.target}{environmentalData.wasteReduction.unit}</p>
        </div>
      </div>

      {/* Environmental Trends */}
      <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-6">Environmental Performance Trends</h2>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={environmentalData.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="Carbon" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
              <Area type="monotone" dataKey="Energy" stackId="2" stroke="#eab308" fill="#eab308" fillOpacity={0.6} />
              <Area type="monotone" dataKey="Water" stackId="3" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Area type="monotone" dataKey="Waste" stackId="4" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderSocialDashboard = () => (
    <div className="space-y-6">
      {/* Social KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-emotion-happy-line text-green-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(socialData.employeeSatisfaction.change)}`}>
              <i className={getChangeIcon(socialData.employeeSatisfaction.change)}></i>
              {Math.abs(socialData.employeeSatisfaction.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Employee Satisfaction</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{socialData.employeeSatisfaction.current}<span className="text-sm text-gray-500">{socialData.employeeSatisfaction.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {socialData.employeeSatisfaction.target}{socialData.employeeSatisfaction.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-group-line text-purple-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(socialData.diversityInclusion.change)}`}>
              <i className={getChangeIcon(socialData.diversityInclusion.change)}></i>
              {Math.abs(socialData.diversityInclusion.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Diversity & Inclusion</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{socialData.diversityInclusion.current}<span className="text-sm text-gray-500">{socialData.diversityInclusion.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {socialData.diversityInclusion.target}{socialData.diversityInclusion.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-book-open-line text-blue-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(socialData.trainingHours.change)}`}>
              <i className={getChangeIcon(socialData.trainingHours.change)}></i>
              {Math.abs(socialData.trainingHours.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Training Hours</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{socialData.trainingHours.current}<span className="text-sm text-gray-500"> {socialData.trainingHours.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {socialData.trainingHours.target} {socialData.trainingHours.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-shield-cross-line text-red-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(socialData.safetyIncidents.change)}`}>
              <i className={getChangeIcon(socialData.safetyIncidents.change)}></i>
              {Math.abs(socialData.safetyIncidents.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Safety Incidents</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{socialData.safetyIncidents.current}<span className="text-sm text-gray-500"> {socialData.safetyIncidents.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {socialData.safetyIncidents.target} {socialData.safetyIncidents.unit}</p>
        </div>
      </div>

      {/* Social Trends */}
      <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-6">Social Performance Trends</h2>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={socialData.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Satisfaction" fill="#10b981" />
              <Bar dataKey="Diversity" fill="#8b5cf6" />
              <Bar dataKey="Training" fill="#3b82f6" />
              <Bar dataKey="Safety" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderGovernanceDashboard = () => (
    <div className="space-y-6">
      {/* Governance KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-team-fill text-orange-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(governanceData.boardDiversity.change)}`}>
              <i className={getChangeIcon(governanceData.boardDiversity.change)}></i>
              {Math.abs(governanceData.boardDiversity.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Board Diversity</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{governanceData.boardDiversity.current}<span className="text-sm text-gray-500">{governanceData.boardDiversity.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {governanceData.boardDiversity.target}{governanceData.boardDiversity.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-medal-line text-green-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(governanceData.ethicsTraining.change)}`}>
              <i className={getChangeIcon(governanceData.ethicsTraining.change)}></i>
              {Math.abs(governanceData.ethicsTraining.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Ethics Training</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{governanceData.ethicsTraining.current}<span className="text-sm text-gray-500">{governanceData.ethicsTraining.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {governanceData.ethicsTraining.target}{governanceData.ethicsTraining.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-lock-line text-blue-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(governanceData.dataPrivacy.change)}`}>
              <i className={getChangeIcon(governanceData.dataPrivacy.change)}></i>
              {Math.abs(governanceData.dataPrivacy.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Data Privacy</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{governanceData.dataPrivacy.current}<span className="text-sm text-gray-500">{governanceData.dataPrivacy.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {governanceData.dataPrivacy.target}{governanceData.dataPrivacy.unit}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className="ri-handshake-line text-purple-600"></i>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${getChangeColor(governanceData.supplierCompliance.change)}`}>
              <i className={getChangeIcon(governanceData.supplierCompliance.change)}></i>
              {Math.abs(governanceData.supplierCompliance.change)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 mb-1">Supplier Compliance</h3>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{governanceData.supplierCompliance.current}<span className="text-sm text-gray-500">{governanceData.supplierCompliance.unit}</span></p>
          <p className="text-xs text-gray-500 mt-1">Target: {governanceData.supplierCompliance.target}{governanceData.supplierCompliance.unit}</p>
        </div>
      </div>

      {/* Governance Trends */}
      <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-6">Governance Performance Trends</h2>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={governanceData.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="Board" stroke="#f59e0b" strokeWidth={2} />
              <Line type="monotone" dataKey="Ethics" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="Privacy" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="Supplier" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'summary', name: 'Summary', icon: 'ri-dashboard-3-line', color: 'blue' },
    { id: 'environment', name: 'Environment', icon: 'ri-leaf-line', color: 'emerald' },
    { id: 'social', name: 'Social', icon: 'ri-team-line', color: 'purple' },
    { id: 'governance', name: 'Governance', icon: 'ri-shield-check-line', color: 'orange' }
  ];

  const getTabStyles = (tabId: string, color: string) => {
    const isActive = activeTab === tabId;
    const colorMap = {
      blue: isActive ? 'bg-blue-600 text-white' : 'text-blue-600 hover:bg-blue-50',
      emerald: isActive ? 'bg-emerald-600 text-white' : 'text-emerald-600 hover:bg-emerald-50',
      purple: isActive ? 'bg-purple-600 text-white' : 'text-purple-600 hover:bg-purple-50',
      orange: isActive ? 'bg-orange-600 text-white' : 'text-orange-600 hover:bg-orange-50'
    };
    return `flex items-center space-x-2 px-4 py-3 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${colorMap[color as keyof typeof colorMap]}`;
  };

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
          <span className="text-emerald-600 font-medium">Monitoring</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Dashboard Section Tabs */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={getTabStyles(tab.id, tab.color)}
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className={tab.icon}></i>
                  </div>
                  <span className="text-sm font-medium">{tab.name}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap text-sm">
                <i className="ri-download-line"></i>
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap text-sm">
                <i className="ri-refresh-line"></i>
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="mb-6 sm:mb-8">
          {activeTab === 'summary' && renderSummaryDashboard()}
          {activeTab === 'environment' && renderEnvironmentalDashboard()}
          {activeTab === 'social' && renderSocialDashboard()}
          {activeTab === 'governance' && renderGovernanceDashboard()}
        </div>

        {/* Quick Access Links */}
        <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6 mb-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Quick Access</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/monitoring/environmental">
              <button className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-leaf-line text-emerald-600"></i>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">Environmental Details</p>
                  <p className="text-xs text-gray-500">Energy, Water, Waste</p>
                </div>
              </button>
            </Link>
            
            <button className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-team-line text-purple-600"></i>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-gray-900">Social Details</p>
                <p className="text-xs text-gray-500">HR, Safety, Community</p>
              </div>
            </button>
            
            <button className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-shield-check-line text-orange-600"></i>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-gray-900">Governance Details</p>
                <p className="text-xs text-gray-500">Ethics, Compliance</p>
              </div>
            </button>
            
            <Link href="/reporting">
              <button className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-file-chart-line text-blue-600"></i>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">Generate Reports</p>
                  <p className="text-xs text-gray-500">GRI, SASB, BRSR</p>
                </div>
              </button>
            </Link>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 sm:mt-8 pt-6 border-t space-y-4 sm:space-y-0">
          <div className="text-sm text-gray-600">
            <span className="text-emerald-600 font-medium">ESG Monitoring Dashboard</span>
            <br />
            <span>Comprehensive tracking across all ESG dimensions</span>
            <br />
            <span suppressHydrationWarning={true}>Last updated: {new Date().toLocaleString()}</span>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <Link href="/implementation">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
                <i className="ri-arrow-left-line"></i>
                <span>Back to Implementation</span>
              </button>
            </Link>
            <Link href="/reporting">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
                <span>Continue to Reporting</span>
                <i className="ri-arrow-right-line"></i>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
