
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../../components/Header';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

export default function EnvironmentalDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('2024');
  const [comparisonYear, setComparisonYear] = useState('2023');
  const [showYoYComparison, setShowYoYComparison] = useState(false);

  // Energy Data
  const energyData = [
    { month: 'Jan', '2024': 12500, '2023': 13200, renewable: 3500, nonRenewable: 9000 },
    { month: 'Feb', '2024': 11800, '2023': 12800, renewable: 3800, nonRenewable: 8000 },
    { month: 'Mar', '2024': 13200, '2023': 14100, renewable: 4200, nonRenewable: 9000 },
    { month: 'Apr', '2024': 12800, '2023': 13500, renewable: 4500, nonRenewable: 8300 },
    { month: 'May', '2024': 11200, '2023': 12200, renewable: 4800, nonRenewable: 6400 },
    { month: 'Jun', '2024': 10800, '2023': 11800, renewable: 5200, nonRenewable: 5600 }
  ];

  // Water Data
  const waterData = [
    { month: 'Jan', '2024': 8500, '2023': 9200, recycled: 2100, fresh: 6400 },
    { month: 'Feb', '2024': 7800, '2023': 8600, recycled: 2300, fresh: 5500 },
    { month: 'Mar', '2024': 8200, '2023': 9000, recycled: 2500, fresh: 5700 },
    { month: 'Apr', '2024': 7600, '2023': 8400, recycled: 2700, fresh: 4900 },
    { month: 'May', '2024': 7200, '2023': 8100, recycled: 2900, fresh: 4300 },
    { month: 'Jun', '2024': 6800, '2023': 7800, recycled: 3100, fresh: 3700 }
  ];

  // Waste Data
  const wasteData = [
    { month: 'Jan', '2024': 45, '2023': 52, recycled: 28, landfill: 17 },
    { month: 'Feb', '2024': 42, '2023': 48, recycled: 30, landfill: 12 },
    { month: 'Mar', '2024': 38, '2023': 45, recycled: 32, landfill: 6 },
    { month: 'Apr', '2024': 35, '2023': 42, recycled: 33, landfill: 2 },
    { month: 'May', '2024': 32, '2023': 40, recycled: 30, landfill: 2 },
    { month: 'Jun', '2024': 28, '2023': 38, recycled: 26, landfill: 2 }
  ];

  // KPI Summary Data
  const kpiData = {
    energy: {
      total2024: 72300,
      total2023: 77600,
      renewable2024: 26000,
      renewable2023: 18200,
      efficiency2024: 85,
      efficiency2023: 78
    },
    water: {
      total2024: 46100,
      total2023: 51400,
      recycled2024: 15600,
      recycled2023: 12100,
      efficiency2024: 92,
      efficiency2023: 85
    },
    waste: {
      total2024: 220,
      total2023: 265,
      recycled2024: 179,
      recycled2023: 185,
      diversion2024: 81,
      diversion2023: 70
    }
  };

  const calculateYoYChange = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const getChangeColor = (change: string, isReduction = false) => {
    const num = parseFloat(change);
    if (isReduction) {
      return num < 0 ? 'text-green-600' : 'text-red-600';
    }
    return num > 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Breadcrumb Navigation */}
      <div className="px-4 sm:px-6 pt-4 sm:pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4 overflow-x-auto">
          <Link href="/" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            Home
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <Link href="/monitoring" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            Monitoring
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <span className="text-emerald-600 font-medium whitespace-nowrap">Environmental Dashboard</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Environmental Dashboard</h1>
          <p className="text-sm sm:text-base text-gray-600">Monitor Energy, Water, and Waste management performance</p>
        </div>

        {/* Control Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Primary Year:</label>
                <select 
                  value={selectedTimeframe}
                  onChange={(e) => setSelectedTimeframe(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm pr-8 min-w-0"
                >
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={showYoYComparison}
                    onChange={(e) => setShowYoYComparison(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-gray-700 whitespace-nowrap">YoY Comparison</span>
                </label>
              </div>
              {showYoYComparison && (
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-gray-700">vs:</label>
                  <select 
                    value={comparisonYear}
                    onChange={(e) => setComparisonYear(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm pr-8 min-w-0"
                  >
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                  </select>
                </div>
              )}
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

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Energy KPIs */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-4 sm:p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                      <i className="ri-flashlight-line text-yellow-600"></i>
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Energy</h3>
                </div>
                {showYoYComparison && (
                  <span className={`text-xs px-2 py-1 rounded-full bg-green-100 ${getChangeColor(calculateYoYChange(kpiData.energy.total2024, kpiData.energy.total2023), true)}`}>
                    {calculateYoYChange(kpiData.energy.total2024, kpiData.energy.total2023)}%
                  </span>
                )}
              </div>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Consumption</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-gray-900">{kpiData.energy.total2024.toLocaleString()} kWh</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.energy.total2023.toLocaleString()} ({comparisonYear})</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Renewable Energy</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-green-600">{kpiData.energy.renewable2024.toLocaleString()} kWh</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.energy.renewable2023.toLocaleString()} ({comparisonYear})</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Energy Efficiency</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-blue-600">{kpiData.energy.efficiency2024}%</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.energy.efficiency2023}% ({comparisonYear})</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Water KPIs */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-4 sm:p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                      <i className="ri-drop-line text-blue-600"></i>
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Water</h3>
                </div>
                {showYoYComparison && (
                  <span className={`text-xs px-2 py-1 rounded-full bg-green-100 ${getChangeColor(calculateYoYChange(kpiData.water.total2024, kpiData.water.total2023), true)}`}>
                    {calculateYoYChange(kpiData.water.total2024, kpiData.water.total2023)}%
                  </span>
                )}
              </div>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Consumption</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-gray-900">{kpiData.water.total2024.toLocaleString()} m³</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.water.total2023.toLocaleString()} ({comparisonYear})</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Recycled Water</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-green-600">{kpiData.water.recycled2024.toLocaleString()} m³</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.water.recycled2023.toLocaleString()} ({comparisonYear})</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Water Efficiency</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-blue-600">{kpiData.water.efficiency2024}%</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.water.efficiency2023}% ({comparisonYear})</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Waste KPIs */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-4 sm:p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                      <i className="ri-recycle-line text-green-600"></i>
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Waste</h3>
                </div>
                {showYoYComparison && (
                  <span className={`text-xs px-2 py-1 rounded-full bg-green-100 ${getChangeColor(calculateYoYChange(kpiData.waste.total2024, kpiData.waste.total2023), true)}`}>
                    {calculateYoYChange(kpiData.waste.total2024, kpiData.waste.total2023)}%
                  </span>
                )}
              </div>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Generated</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-gray-900">{kpiData.waste.total2024} tons</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.waste.total2023} tons ({comparisonYear})</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Recycled</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-green-600">{kpiData.waste.recycled2024} tons</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.waste.recycled2023} tons ({comparisonYear})</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Diversion Rate</span>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold text-blue-600">{kpiData.waste.diversion2024}%</p>
                  {showYoYComparison && (
                    <p className="text-xs text-gray-500">vs {kpiData.waste.diversion2023}% ({comparisonYear})</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6 sm:mb-8">
          {/* Energy Consumption Chart */}
          <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-2 sm:space-y-0">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Energy Consumption Trends</h2>
              <div className="flex items-center space-x-2 text-xs">
                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                <span className="text-gray-600 whitespace-nowrap">Total Energy</span>
                {showYoYComparison && (
                  <>
                    <span className="w-3 h-3 bg-yellow-300 rounded-full ml-3"></span>
                    <span className="text-gray-600 whitespace-nowrap">Previous Year</span>
                  </>
                )}
              </div>
            </div>
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={energyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      `${Number(value).toLocaleString()} kWh`, 
                      name === '2024' ? 'Current Year' : name === '2023' ? 'Previous Year' : name
                    ]}
                  />
                  <Line type="monotone" dataKey="2024" stroke="#eab308" strokeWidth={3} />
                  {showYoYComparison && (
                    <Line type="monotone" dataKey="2023" stroke="#fde047" strokeWidth={2} strokeDasharray="5 5" />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Water Consumption Chart */}
          <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-2 sm:space-y-0">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Water Consumption Trends</h2>
              <div className="flex items-center space-x-2 text-xs">
                <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                <span className="text-gray-600 whitespace-nowrap">Total Water</span>
                {showYoYComparison && (
                  <>
                    <span className="w-3 h-3 bg-blue-300 rounded-full ml-3"></span>
                    <span className="text-gray-600 whitespace-nowrap">Previous Year</span>
                  </>
                )}
              </div>
            </div>
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={waterData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      `${Number(value).toLocaleString()} m³`, 
                      name === '2024' ? 'Current Year' : name === '2023' ? 'Previous Year' : name
                    ]}
                  />
                  <Line type="monotone" dataKey="2024" stroke="#3b82f6" strokeWidth={3} />
                  {showYoYComparison && (
                    <Line type="monotone" dataKey="2023" stroke="#93c5fd" strokeWidth={2} strokeDasharray="5 5" />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Detailed Analysis Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6 sm:mb-8">
          {/* Energy Mix Chart */}
          <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Energy Source Distribution</h2>
              <span className="text-xs text-gray-500">Current Year</span>
            </div>
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={energyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="renewable" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.8} />
                  <Area type="monotone" dataKey="nonRenewable" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.8} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                <span className="text-sm text-gray-600">Renewable</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
                <span className="text-sm text-gray-600">Non-Renewable</span>
              </div>
            </div>
          </div>

          {/* Waste Management Chart */}
          <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Waste Management Trends</h2>
              <div className="flex items-center space-x-2 text-xs">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="text-gray-600">Total Waste</span>
                {showYoYComparison && (
                  <>
                    <span className="w-3 h-3 bg-green-300 rounded-full ml-3"></span>
                    <span className="text-gray-600">Previous Year</span>
                  </>
                )}
              </div>
            </div>
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={wasteData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value} tons`, '']} />
                  <Bar dataKey="2024" fill="#10b981" />
                  {showYoYComparison && (
                    <Bar dataKey="2023" fill="#86efac" />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Summary Comparison Table */}
        {showYoYComparison && (
          <div className="bg-white rounded-lg shadow-sm border mb-6 sm:mb-8">
            <div className="p-4 sm:p-6 border-b">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Year-over-Year Comparison Summary</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Metric
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {selectedTimeframe}
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {comparisonYear}
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Change
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td rowSpan={3} className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 align-top">
                      Energy
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Total Consumption (kWh)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.energy.total2024.toLocaleString()}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.energy.total2023.toLocaleString()}</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.energy.total2024, kpiData.energy.total2023), true)}`}>
                      {calculateYoYChange(kpiData.energy.total2024, kpiData.energy.total2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Improved
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Renewable Energy (kWh)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.energy.renewable2024.toLocaleString()}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.energy.renewable2023.toLocaleString()}</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.energy.renewable2024, kpiData.energy.renewable2023))}`}>
                      +{calculateYoYChange(kpiData.energy.renewable2024, kpiData.energy.renewable2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Excellent
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Efficiency (%)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.energy.efficiency2024}%</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.energy.efficiency2023}%</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.energy.efficiency2024, kpiData.energy.efficiency2023))}`}>
                      +{calculateYoYChange(kpiData.energy.efficiency2024, kpiData.energy.efficiency2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Good
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td rowSpan={3} className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 align-top">
                      Water
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Total Consumption (m³)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.water.total2024.toLocaleString()}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.water.total2023.toLocaleString()}</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.water.total2024, kpiData.water.total2023), true)}`}>
                      {calculateYoYChange(kpiData.water.total2024, kpiData.water.total2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Improved
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Recycled Water (m³)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.water.recycled2024.toLocaleString()}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.water.recycled2023.toLocaleString()}</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.water.recycled2024, kpiData.water.recycled2023))}`}>
                      +{calculateYoYChange(kpiData.water.recycled2024, kpiData.water.recycled2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Excellent
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Efficiency (%)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.water.efficiency2024}%</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.water.efficiency2023}%</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.water.efficiency2024, kpiData.water.efficiency2023))}`}>
                      +{calculateYoYChange(kpiData.water.efficiency2024, kpiData.water.efficiency2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Good
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td rowSpan={3} className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 align-top">
                      Waste
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Total Generated (tons)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.waste.total2024}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.waste.total2023}</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.waste.total2024, kpiData.waste.total2023), true)}`}>
                      {calculateYoYChange(kpiData.waste.total2024, kpiData.waste.total2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Excellent
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Recycled (tons)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.waste.recycled2024}</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.waste.recycled2023}</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.waste.recycled2024, kpiData.waste.recycled2023), true)}`}>
                      {calculateYoYChange(kpiData.waste.recycled2024, kpiData.waste.recycled2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                        Stable
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">Diversion Rate (%)</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.waste.diversion2024}%</td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900">{kpiData.waste.diversion2023}%</td>
                    <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${getChangeColor(calculateYoYChange(kpiData.waste.diversion2024, kpiData.waste.diversion2023))}`}>
                      +{calculateYoYChange(kpiData.waste.diversion2024, kpiData.waste.diversion2023)}%
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Good
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 sm:mt-8 pt-6 border-t space-y-4 sm:space-y-0">
          <div className="text-sm text-gray-600">
            <span className="text-emerald-600 font-medium">Environmental Dashboard</span>
            <br />
            <span>Energy • Water • Waste Management</span>
            <br />
            <span suppressHydrationWarning={true}>Last updated: {new Date().toLocaleString()}</span>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <Link href="/monitoring">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
                <i className="ri-arrow-left-line"></i>
                <span>Back to Main Dashboard</span>
              </button>
            </Link>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
              <span>View Social Dashboard</span>
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
