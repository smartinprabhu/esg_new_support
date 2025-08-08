
'use client';

import { useState } from 'react';
import Link from 'next/link';
import KPICards from './KPICards';
import PlanningSteps from './PlanningSteps';
import GoalsOverview from './GoalsOverview';
import RecentActivity from './RecentActivity';

interface EditDashboardHeaderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  onSave: (title: string, description: string) => void;
}

function EditDashboardHeaderDrawer({ isOpen, onClose, title, description, onSave }: EditDashboardHeaderDrawerProps) {
  const [formData, setFormData] = useState({
    title: title,
    description: description,
    displayMode: 'Standard',
    theme: 'Default',
    showMetrics: true,
    autoRefresh: true,
    refreshInterval: '5',
    dateFormat: 'MM/DD/YYYY',
    timezone: 'UTC',
    language: 'English',
    notifications: true,
    emailAlerts: false,
    exportFormat: 'PDF',
    chartType: 'Line',
    customCSS: '',
    welcomeMessage: ''
  });

  const displayModes = ['Standard', 'Compact', 'Detailed', 'Executive Summary'];
  const themes = ['Default', 'Dark Mode', 'High Contrast', 'Blue Theme', 'Green Theme'];
  const languages = ['English', 'Spanish', 'French', 'German', 'Chinese'];
  const timezones = ['UTC', 'EST', 'PST', 'CET', 'JST'];
  const exportFormats = ['PDF', 'Excel', 'CSV', 'PowerPoint'];
  const chartTypes = ['Line', 'Bar', 'Pie', 'Donut', 'Area'];

  const handleSave = () => {
    onSave(formData.title, formData.description);
    onClose();
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-[32rem] bg-white shadow-2xl transform transition-transform duration-300 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Edit Dashboard Header</h2>
              <p className="text-blue-100 text-sm">Customize dashboard title and display settings</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-blue-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-edit-line"></i>
              </div>
              <h3 className="font-semibold">Header Content</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Dashboard Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Enter dashboard title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                placeholder="Enter dashboard description"
                maxLength={500}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Welcome Message</label>
              <input
                type="text"
                value={formData.welcomeMessage}
                onChange={(e) => handleInputChange('welcomeMessage', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Optional welcome message"
              />
            </div>
          </div>

          {/* Display Settings */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-purple-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-settings-3-line"></i>
              </div>
              <h3 className="font-semibold">Display Settings</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Display Mode</label>
                <select
                  value={formData.displayMode}
                  onChange={(e) => handleInputChange('displayMode', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {displayModes.map(mode => (
                    <option key={mode} value={mode}>{mode}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                <select
                  value={formData.theme}
                  onChange={(e) => handleInputChange('theme', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {themes.map(theme => (
                    <option key={theme} value={theme}>{theme}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">Show Metrics Overview</label>
                <button
                  onClick={() => handleInputChange('showMetrics', !formData.showMetrics)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.showMetrics ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.showMetrics ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">Auto Refresh Data</label>
                <button
                  onClick={() => handleInputChange('autoRefresh', !formData.autoRefresh)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.autoRefresh ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.autoRefresh ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {formData.autoRefresh && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Refresh Interval (minutes)</label>
                <input
                  type="number"
                  value={formData.refreshInterval}
                  onChange={(e) => handleInputChange('refreshInterval', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  min="1"
                  max="60"
                />
              </div>
            )}
          </div>

          {/* Localization Settings */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-green-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-global-line"></i>
              </div>
              <h3 className="font-semibold">Localization</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                <select
                  value={formData.language}
                  onChange={(e) => handleInputChange('language', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                <select
                  value={formData.timezone}
                  onChange={(e) => handleInputChange('timezone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {timezones.map(tz => (
                    <option key={tz} value={tz}>{tz}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
              <input
                type="text"
                value={formData.dateFormat}
                onChange={(e) => handleInputChange('dateFormat', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g., MM/DD/YYYY, DD-MM-YYYY"
              />
            </div>
          </div>

          {/* Notification Settings */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-orange-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-notification-3-line"></i>
              </div>
              <h3 className="font-semibold">Notifications</h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">Dashboard Notifications</label>
                <button
                  onClick={() => handleInputChange('notifications', !formData.notifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.notifications ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">Email Alerts</label>
                <button
                  onClick={() => handleInputChange('emailAlerts', !formData.emailAlerts)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.emailAlerts ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.emailAlerts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Chart & Export Settings */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-red-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-bar-chart-line"></i>
              </div>
              <h3 className="font-semibold">Charts & Export</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Default Chart Type</label>
                <select
                  value={formData.chartType}
                  onChange={(e) => handleInputChange('chartType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {chartTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Export Format</label>
                <select
                  value={formData.exportFormat}
                  onChange={(e) => handleInputChange('exportFormat', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {exportFormats.map(format => (
                    <option key={format} value={format}>{format}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Custom CSS */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-code-line"></i>
              </div>
              <h3 className="font-semibold">Advanced</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Custom CSS</label>
              <textarea
                value={formData.customCSS}
                onChange={(e) => handleInputChange('customCSS', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none font-mono"
                placeholder="Enter custom CSS rules..."
                maxLength={1000}
              />
            </div>
          </div>

          {/* Extra padding for better scrolling */}
          <div className="pb-4"></div>
        </div>

        {/* Fixed Footer */}
        <div className="border-t p-6 bg-gray-50 flex-shrink-0">
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [editHeaderDrawerOpen, setEditHeaderDrawerOpen] = useState(false);
  const [dashboardTitle, setDashboardTitle] = useState('ESG Dashboard');
  const [dashboardDescription, setDashboardDescription] = useState('Monitor your Environmental, Social, and Governance metrics');

  const handleEditHeader = () => {
    setEditHeaderDrawerOpen(true);
  };

  const handleSaveHeader = (title: string, description: string) => {
    setDashboardTitle(title);
    setDashboardDescription(description);
    setEditHeaderDrawerOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
      {/* KPI Cards */}
      <KPICards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6 sm:mb-8">
        {/* Planning Steps */}
        <div className="xl:col-span-8">
          <PlanningSteps />
        </div>

        {/* Goals Overview */}
        <div className="xl:col-span-4">
          <GoalsOverview />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-6 sm:mb-8">
        <RecentActivity />
      </div>

      {/* Edit Dashboard Header Drawer */}
      <EditDashboardHeaderDrawer
        isOpen={editHeaderDrawerOpen}
        onClose={() => setEditHeaderDrawerOpen(false)}
        title={dashboardTitle}
        description={dashboardDescription}
        onSave={handleSaveHeader}
      />
    </div>
  );
}
