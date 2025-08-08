
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../../components/Header';

interface Task {
  id: string;
  title: string;
  progress: number;
  target: string;
  owner: string;
  startDate: string;
  endDate: string;
  status: string;
}

interface SubGoal {
  id: string;
  title: string;
  progress: number;
  expanded: boolean;
  description?: string;
  category?: string;
  owner?: string;
  startDate?: string;
  endDate?: string;
  priority?: string;
  status?: string;
  tasks: Task[];
}

interface Goal {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  progress: number;
  expanded: boolean;
  subGoals: SubGoal[];
}

interface EditGoalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  goal: Goal | null;
  onSave: (updatedGoal: Goal) => void;
}

interface EditSubGoalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  subGoal: SubGoal | null;
  goalId: string;
  onSave: (goalId: string, updatedSubGoal: SubGoal) => void;
}

function EditSubGoalDrawer({ isOpen, onClose, subGoal, goalId, onSave }: EditSubGoalDrawerProps) {
  const [formData, setFormData] = useState({
    title: subGoal?.title || '',
    description: subGoal?.description || '',
    category: subGoal?.category || 'Environmental',
    startDate: subGoal?.startDate || '',
    endDate: subGoal?.endDate || '',
    owner: subGoal?.owner || 'OS',
    priority: subGoal?.priority || 'Medium',
    status: subGoal?.status || 'On Track',
    targetValue: '',
    targetUnit: '%',
    budget: '',
    tags: '',
    notes: ''
  });

  const categories = ['Environmental', 'Social', 'Governance'];
  const owners = ['OS', 'John Smith', 'Sarah Johnson', 'Mike Davis', 'Lisa Brown', 'Environmental Team', 'HR Team', 'Facilities Team'];
  const priorities = ['High', 'Medium', 'Low'];
  const statuses = ['On Track', 'At Risk', 'Completed', 'Delayed'];

  const handleSave = () => {
    if (subGoal) {
      const updatedSubGoal = {
        ...subGoal,
        title: formData.title,
        description: formData.description,
        category: formData.category,
        owner: formData.owner,
        startDate: formData.startDate,
        endDate: formData.endDate,
        priority: formData.priority,
        status: formData.status
      };
      onSave(goalId, updatedSubGoal);
    }
    onClose();
  };

  const handleInputChange = (field: string, value: string) => {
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
              <h2 className="text-xl font-bold">Edit Sub-Goal</h2>
              <p className="text-blue-100 text-sm">Modify sub-goal details and settings</p>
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
                <i className="ri-target-line"></i>
              </div>
              <h3 className="font-semibold">Basic Information</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sub-Goal Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Enter sub-goal title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                placeholder="Enter sub-goal description"
                maxLength={500}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Timeline & Assignment */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-purple-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-calendar-line"></i>
              </div>
              <h3 className="font-semibold">Timeline & Assignment</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Owner</label>
                <select
                  value={formData.owner}
                  onChange={(e) => handleInputChange('owner', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {owners.map(owner => (
                    <option key={owner} value={owner}>{owner}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Status & Performance */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-orange-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-bar-chart-line"></i>
              </div>
              <h3 className="font-semibold">Status & Performance</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm pr-8"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Value</label>
                <input
                  type="text"
                  value={formData.targetValue}
                  onChange={(e) => handleInputChange('targetValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="Enter target value"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
                <input
                  type="text"
                  value={formData.targetUnit}
                  onChange={(e) => handleInputChange('targetUnit', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="Enter unit"
                />
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-green-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-settings-3-line"></i>
              </div>
              <h3 className="font-semibold">Additional Details</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Budget Allocation</label>
              <input
                type="text"
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Enter budget amount"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Enter tags separated by commas"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                placeholder="Enter additional notes"
                maxLength={500}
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

function EditGoalDrawer({ isOpen, onClose, goal, onSave }: EditGoalDrawerProps) {
  const [formData, setFormData] = useState({
    title: goal?.title || '',
    category: goal?.category || '',
    subcategory: goal?.subcategory || '',
    description: '',
    startDate: '',
    endDate: '',
    owner: 'OS',
    priority: 'Medium',
    targetValue: '',
    targetUnit: '%',
    status: 'On Track',
    budget: '',
    tags: '',
    notes: ''
  });

  const categories = ['Environmental', 'Social', 'Governance'];
  const subcategories = {
    Environmental: ['Energy', 'Water', 'Waste', 'Emissions', 'Biodiversity'],
    Social: ['Health & Safety', 'Training', 'Diversity', 'Community'],
    Governance: ['Board Composition', 'Ethics', 'Risk Management', 'Compliance']
  };
  const owners = ['OS', 'John Smith', 'Sarah Johnson', 'Mike Davis', 'Lisa Brown'];
  const priorities = ['High', 'Medium', 'Low'];
  const statuses = ['On Track', 'At Risk', 'Completed', 'Delayed'];

  const handleSave = () => {
    if (goal) {
      const updatedGoal = {
        ...goal,
        title: formData.title,
        category: formData.category,
        subcategory: formData.subcategory
      };
      onSave(updatedGoal);
    }
    onClose();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-[32rem] bg-white shadow-2xl transform transition-transform duration-300 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-6 text-white flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Edit Goal</h2>
              <p className="text-emerald-100 text-sm">Modify goal details and settings</p>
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
            <div className="flex items-center space-x-2 text-emerald-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-information-line"></i>
              </div>
              <h3 className="font-semibold">Basic Information</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Goal Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Enter goal title"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm pr-8"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subcategory</label>
                <select
                  value={formData.subcategory}
                  onChange={(e) => handleInputChange('subcategory', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm pr-8"
                >
                  {subcategories[formData.category as keyof typeof subcategories]?.map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm resize-none"
                placeholder="Enter goal description"
                maxLength={500}
              />
            </div>
          </div>

          {/* Timeline & Assignment */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-blue-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-calendar-line"></i>
              </div>
              <h3 className="font-semibold">Timeline & Assignment</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Owner</label>
                <select
                  value={formData.owner}
                  onChange={(e) => handleInputChange('owner', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm pr-8"
                >
                  {owners.map(owner => (
                    <option key={owner} value={owner}>{owner}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm pr-8"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Target & Performance */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-purple-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-target-line"></i>
              </div>
              <h3 className="font-semibold">Target & Performance</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Value</label>
                <input
                  type="text"
                  value={formData.targetValue}
                  onChange={(e) => handleInputChange('targetValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                  placeholder="Enter target value"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
                <input
                  type="text"
                  value={formData.targetUnit}
                  onChange={(e) => handleInputChange('targetUnit', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                  placeholder="Enter unit"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm pr-8"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-orange-600">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-settings-3-line"></i>
              </div>
              <h3 className="font-semibold">Additional Details</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Budget Allocation</label>
              <input
                type="text"
                value={formData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Enter budget amount"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Enter tags separated by commas"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm resize-none"
                placeholder="Enter additional notes"
                maxLength={500}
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
              className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GoalsPage() {
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [editSubGoalDrawerOpen, setEditSubGoalDrawerOpen] = useState(false);
  const [editingSubGoal, setEditingSubGoal] = useState<SubGoal | null>(null);
  const [editingSubGoalParentId, setEditingSubGoalParentId] = useState<string>('');
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '2025',
      title: 'ESG Sustainability Goals 2025',
      category: 'Environmental',
      subcategory: 'Energy',
      progress: 45,
      expanded: true,
      subGoals: [
        {
          id: 'enhance-data',
          title: 'Enhance renewable energy management',
          progress: 39.4,
          expanded: true,
          tasks: [
            {
              id: 'solar-coverage',
              title: 'Improve solar energy coverage by 20%',
              progress: 37,
              target: '20%',
              owner: 'OS',
              startDate: '20 May, 25',
              endDate: '21 May, 25',
              status: 'On Track'
            },
            {
              id: 'wind-energy',
              title: 'Automate wind energy creation for 100 facilities',
              progress: 31,
              target: '100%',
              owner: 'OS',
              startDate: '20 May, 25',
              endDate: '21 May, 25',
              status: 'At Risk'
            },
            {
              id: 'energy-efficiency',
              title: 'Achieve 95% efficiency in energy management setup',
              progress: 80,
              target: '95%',
              owner: 'OS',
              startDate: '20 May, 25',
              endDate: '21 May, 25',
              status: 'On Track'
            },
            {
              id: 'reduce-consumption',
              title: 'Reduce energy consumption time by 30%',
              progress: 40,
              target: '30%',
              owner: 'OS',
              startDate: '20 May, 25',
              endDate: '21 May, 25',
              status: 'On Track'
            },
            {
              id: 'energy-workshops',
              title: 'Conduct 3 energy management workshops',
              progress: 9,
              target: 'Reach 3',
              owner: 'OS',
              startDate: '20 May, 25',
              endDate: '21 May, 25',
              status: 'At Risk'
            },
            {
              id: 'battery-storage',
              title: 'Install battery energy storage systems for 50 locations',
              progress: 25,
              target: '50 units',
              owner: 'OS',
              startDate: '15 Jun, 25',
              endDate: '15 Dec, 25',
              status: 'On Track'
            }
          ]
        },
        {
          id: 'carbon-reduction',
          title: 'Comprehensive carbon footprint reduction',
          progress: 58.2,
          expanded: false,
          tasks: [
            {
              id: 'carbon-audit',
              title: 'Complete carbon footprint assessment across all operations',
              progress: 75,
              target: '100%',
              owner: 'Sarah Johnson',
              startDate: '01 Jun, 25',
              endDate: '30 Aug, 25',
              status: 'On Track'
            },
            {
              id: 'emission-targets',
              title: 'Set science-based emission reduction targets',
              progress: 90,
              target: '30% reduction',
              owner: 'Mike Davis',
              startDate: '01 May, 25',
              endDate: '31 Jul, 25',
              status: 'On Track'
            },
            {
              id: 'carbon-offset',
              title: 'Implement carbon offset program for unavoidable emissions',
              progress: 45,
              target: '100%',
              owner: 'Lisa Brown',
              startDate: '01 Aug, 25',
              endDate: '31 Dec, 25',
              status: 'On Track'
            },
            {
              id: 'green-transport',
              title: 'Transition 70% of company fleet to electric vehicles',
              progress: 25,
              target: '70%',
              owner: 'Tom Wilson',
              startDate: '01 Sep, 25',
              endDate: '31 Dec, 26',
              status: 'At Risk'
            },
            {
              id: 'employee-commute',
              title: 'Launch employee green commuting incentive program',
              progress: 60,
              target: '50% participation',
              owner: 'HR Team',
              startDate: '15 Jul, 25',
              endDate: '15 Nov, 25',
              status: 'On Track'
            }
          ]
        },
        {
          id: 'waste-management',
          title: 'Zero waste to landfill initiative',
          progress: 32.8,
          expanded: false,
          tasks: [
            {
              id: 'waste-audit',
              title: 'Conduct comprehensive waste stream analysis',
              progress: 85,
              target: '100%',
              owner: 'Environmental Team',
              startDate: '01 May, 25',
              endDate: '30 Jun, 25',
              status: 'On Track'
            },
            {
              id: 'recycling-program',
              title: 'Implement advanced recycling and composting program',
              progress: 45,
              target: '90% diversion rate',
              owner: 'Facilities Team',
              startDate: '01 Jul, 25',
              endDate: '31 Oct, 25',
              status: 'On Track'
            },
            {
              id: 'packaging-reduction',
              title: 'Reduce packaging materials by 40%',
              progress: 20,
              target: '40%',
              owner: 'Supply Chain Team',
              startDate: '01 Aug, 25',
              endDate: '31 Mar, 26',
              status: 'At Risk'
            },
            {
              id: 'circular-economy',
              title: 'Establish partnerships for circular economy initiatives',
              progress: 15,
              target: '5 partnerships',
              owner: 'Sustainability Team',
              startDate: '01 Sep, 25',
              endDate: '30 Apr, 26',
              status: 'On Track'
            }
          ]
        },
        {
          id: 'water-conservation',
          title: 'Water stewardship and conservation program',
          progress: 41.5,
          expanded: false,
          tasks: [
            {
              id: 'water-usage-audit',
              title: 'Assess water usage patterns across all facilities',
              progress: 70,
              target: '100%',
              owner: 'Environmental Team',
              startDate: '01 Jun, 25',
              endDate: '31 Aug, 25',
              status: 'On Track'
            },
            {
              id: 'water-efficiency',
              title: 'Install water-efficient fixtures and systems',
              progress: 35,
              target: '25% reduction',
              owner: 'Facilities Team',
              startDate: '01 Sep, 25',
              endDate: '31 Jan, 26',
              status: 'On Track'
            },
            {
              id: 'rainwater-harvesting',
              title: 'Implement rainwater harvesting systems',
              progress: 20,
              target: '10 systems',
              owner: 'Engineering Team',
              startDate: '01 Oct, 25',
              endDate: '30 Jun, 26',
              status: 'At Risk'
            },
            {
              id: 'wastewater-treatment',
              title: 'Upgrade wastewater treatment capabilities',
              progress: 40,
              target: '100%',
              owner: 'Operations Team',
              startDate: '15 Aug, 25',
              endDate: '15 Feb, 26',
              status: 'On Track'
            }
          ]
        },
        {
          id: 'biodiversity-protection',
          title: 'Biodiversity conservation and habitat restoration',
          progress: 28.7,
          expanded: false,
          tasks: [
            {
              id: 'biodiversity-assessment',
              title: 'Conduct biodiversity impact assessment',
              progress: 60,
              target: '100%',
              owner: 'Environmental Consultants',
              startDate: '01 Jul, 25',
              endDate: '30 Sep, 25',
              status: 'On Track'
            },
            {
              id: 'habitat-restoration',
              title: 'Restore 50 hectares of native habitat',
              progress: 15,
              target: '50 hectares',
              owner: 'Conservation Team',
              startDate: '01 Oct, 25',
              endDate: '30 Sep, 26',
              status: 'On Track'
            },
            {
              id: 'pollinator-gardens',
              title: 'Create pollinator-friendly gardens at all facilities',
              progress: 25,
              target: '20 gardens',
              owner: 'Facilities Team',
              startDate: '01 Aug, 25',
              endDate: '30 Apr, 26',
              status: 'On Track'
            },
            {
              id: 'sustainable-sourcing',
              title: 'Implement sustainable sourcing policy to protect ecosystems',
              progress: 35,
              target: '100%',
              owner: 'Procurement Team',
              startDate: '01 Jun, 25',
              endDate: '31 Dec, 25',
              status: 'At Risk'
            }
          ]
        }
      ]
    },
    {
      id: 'social-2025',
      title: 'Social Responsibility Framework 2025',
      category: 'Social',
      subcategory: 'Employee Welfare',
      progress: 62,
      expanded: false,
      subGoals: [
        {
          id: 'employee-wellbeing',
          title: 'Comprehensive employee health and wellbeing program',
          progress: 68.4,
          expanded: false,
          tasks: [
            {
              id: 'mental-health',
              title: 'Launch mental health support program',
              progress: 80,
              target: '100% coverage',
              owner: 'HR Team',
              startDate: '01 May, 25',
              endDate: '31 Aug, 25',
              status: 'On Track'
            },
            {
              id: 'wellness-facilities',
              title: 'Establish wellness facilities at all major locations',
              progress: 45,
              target: '15 facilities',
              owner: 'Facilities Team',
              startDate: '01 Jul, 25',
              endDate: '31 Mar, 26',
              status: 'On Track'
            },
            {
              id: 'health-screenings',
              title: 'Provide annual comprehensive health screenings',
              progress: 90,
              target: '100% participation',
              owner: 'Health Team',
              startDate: '01 Jun, 25',
              endDate: '30 Nov, 25',
              status: 'On Track'
            }
          ]
        },
        {
          id: 'diversity-inclusion',
          title: 'Diversity, equity and inclusion advancement',
          progress: 55.2,
          expanded: false,
          tasks: [
            {
              id: 'leadership-diversity',
              title: 'Achieve 40% gender diversity in leadership roles',
              progress: 65,
              target: '40%',
              owner: 'Leadership Team',
              startDate: '01 Jun, 25',
              endDate: '31 Dec, 25',
              status: 'On Track'
            },
            {
              id: 'inclusive-training',
              title: 'Implement unconscious bias training for all employees',
              progress: 70,
              target: '100%',
              owner: 'Training Team',
              startDate: '01 May, 25',
              endDate: '30 Sep, 25',
              status: 'On Track'
            },
            {
              id: 'supplier-diversity',
              title: 'Increase spend with diverse suppliers by 25%',
              progress: 30,
              target: '25%',
              owner: 'Procurement Team',
              startDate: '01 Jul, 25',
              endDate: '31 Dec, 25',
              status: 'At Risk'
            }
          ]
        }
      ]
    },
    {
      id: 'governance-2025',
      title: 'Corporate Governance Excellence 2025',
      category: 'Governance',
      subcategory: 'Ethics & Compliance',
      progress: 71,
      expanded: false,
      subGoals: [
        {
          id: 'ethics-program',
          title: 'Strengthen corporate ethics and compliance framework',
          progress: 78.6,
          expanded: false,
          tasks: [
            {
              id: 'code-of-conduct',
              title: 'Update and implement comprehensive code of conduct',
              progress: 95,
              target: '100%',
              owner: 'Legal Team',
              startDate: '01 May, 25',
              endDate: '30 Jun, 25',
              status: 'On Track'
            },
            {
              id: 'ethics-training',
              title: 'Deliver ethics training to all employees',
              progress: 85,
              target: '100%',
              owner: 'Compliance Team',
              startDate: '01 Jul, 25',
              endDate: '30 Sep, 25',
              status: 'On Track'
            },
            {
              id: 'whistleblower-system',
              title: 'Implement anonymous whistleblower reporting system',
              progress: 60,
              target: '100%',
              owner: 'IT Security Team',
              startDate: '01 Aug, 25',
              endDate: '31 Oct, 25',
              status: 'On Track'
            }
          ]
        },
        {
          id: 'risk-management',
          title: 'Enhanced enterprise risk management',
          progress: 64.8,
          expanded: false,
          tasks: [
            {
              id: 'risk-assessment',
              title: 'Conduct comprehensive ESG risk assessment',
              progress: 70,
              target: '100%',
              owner: 'Risk Team',
              startDate: '01 Jun, 25',
              endDate: '31 Aug, 25',
              status: 'On Track'
            },
            {
              id: 'crisis-management',
              title: 'Develop crisis management and business continuity plans',
              progress: 55,
              target: '100%',
              owner: 'Operations Team',
              startDate: '01 Jul, 25',
              endDate: '30 Nov, 25',
              status: 'On Track'
            },
            {
              id: 'cybersecurity',
              title: 'Strengthen cybersecurity and data protection measures',
              progress: 70,
              target: '100%',
              owner: 'IT Security Team',
              startDate: '01 May, 25',
              endDate: '31 Oct, 25',
              status: 'On Track'
            }
          ]
        }
      ]
    }
  ]);

  const toggleGoalExpansion = (goalId: string) => {
    setGoals(goals.map(goal =>
      goal.id === goalId ? { ...goal, expanded: !goal.expanded } : goal
    ));
  };

  const toggleSubGoalExpansion = (goalId: string, subGoalId: string) => {
    setGoals(goals.map(goal =>
      goal.id === goalId
        ? {
          ...goal,
          subGoals: goal.subGoals.map(subGoal =>
            subGoal.id === subGoalId
              ? { ...subGoal, expanded: !subGoal.expanded }
              : subGoal
          )
        }
        : goal
    ));
  };

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setEditDrawerOpen(true);
  };

  const handleEditSubGoal = (subGoal: SubGoal, goalId: string) => {
    setEditingSubGoal(subGoal);
    setEditingSubGoalParentId(goalId);
    setEditSubGoalDrawerOpen(true);
  };

  const handleSaveGoal = (updatedGoal: Goal) => {
    setGoals(goals.map(goal =>
      goal.id === updatedGoal.id ? updatedGoal : goal
    ));
    setEditDrawerOpen(false);
    setEditingGoal(null);
  };

  const handleSaveSubGoal = (goalId: string, updatedSubGoal: SubGoal) => {
    setGoals(goals.map(goal =>
      goal.id === goalId
        ? {
          ...goal,
          subGoals: goal.subGoals.map(subGoal =>
            subGoal.id === updatedSubGoal.id ? updatedSubGoal : subGoal
          )
        }
        : goal
    ));
    setEditSubGoalDrawerOpen(false);
    setEditingSubGoal(null);
    setEditingSubGoalParentId('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Breadcrumb Navigation */}
      <div className="px-6 pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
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
          <span className="text-emerald-600 font-medium">Goal Setting</span>
        </nav>
      </div>

      <div className="p-6 pt-0 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap flex items-center space-x-2">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-add-line"></i>
            </div>
            <span>Add Goal</span>
          </button>
        </div>

        {/* Goals List */}
        <div className="space-y-6">
          {/* Hierarchy Legend */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
              <div className="w-5 h-5 flex items-center justify-center mr-2">
                <i className="ri-information-line"></i>
              </div>
              Hierarchy Structure
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 flex items-center justify-center bg-emerald-100 rounded text-emerald-700">
                  <i className="ri-flag-line text-xs"></i>
                </div>
                <span className="font-medium text-blue-900">GOAL:</span>
                <span className="text-blue-700">High-level strategic objective (e.g., ESG Sustainability Goals 2025)</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 flex items-center justify-center bg-blue-100 rounded text-blue-700">
                  <i className="ri-target-line text-xs"></i>
                </div>
                <span className="font-medium text-blue-900">SUB-GOAL:</span>
                <span className="text-blue-700">Focused initiative within a goal (e.g., Enhance renewable energy management)</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 flex items-center justify-center bg-orange-100 rounded text-orange-700">
                  <i className="ri-task-line text-xs"></i>
                </div>
                <span className="font-medium text-blue-900">TASK:</span>
                <span className="text-blue-700">Specific actionable item (e.g., Improve solar energy coverage by 20%)</span>
              </div>
            </div>
          </div>

          {goals.map((goal) => (
            <div key={goal.id} className="bg-white rounded-lg border shadow-sm">
              {/* Goal Header */}
              <div className="p-6 border-b bg-gradient-to-r from-emerald-50 to-blue-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 flex items-center justify-center bg-emerald-100 rounded-full text-emerald-700">
                      <i className="ri-flag-line"></i>
                    </div>
                    <button
                      onClick={() => toggleGoalExpansion(goal.id)}
                      className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      <i className={`ri-arrow-${goal.expanded ? 'down' : 'right'}-s-line`}></i>
                    </button>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full font-medium">
                          GOAL
                        </span>
                        <h2 className="text-lg font-semibold text-gray-900">{goal.title}</h2>
                      </div>
                      <p className="text-sm text-gray-500">{goal.category} • {goal.subcategory}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{goal.progress}%</div>
                      <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className="bg-emerald-500 h-2 rounded-full"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditGoal(goal)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                      >
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className="ri-edit-line"></i>
                        </div>
                      </button>
                      <button className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className="ri-more-line"></i>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {goal.expanded && (
                <div className="p-6">
                  {goal.subGoals.map((subGoal, subGoalIndex) => (
                    <div key={subGoal.id} className="mb-6 last:mb-0">
                      {/* SubGoal Header */}
                      <div className="flex items-center justify-between mb-4 bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-7 h-7 flex items-center justify-center bg-blue-100 rounded-full text-blue-700">
                            <i className="ri-target-line text-sm"></i>
                          </div>
                          <button
                            onClick={() => toggleSubGoalExpansion(goal.id, subGoal.id)}
                            className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                          >
                            <i className={`ri-arrow-${subGoal.expanded ? 'down' : 'right'}-s-line`}></i>
                          </button>
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                                SUB-GOAL {subGoalIndex + 1}
                              </span>
                              <h3 className="font-medium text-gray-900">{subGoal.title}</h3>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="text-sm font-medium text-gray-600">{subGoal.progress}%</div>
                          <button
                            onClick={() => handleEditSubGoal(subGoal, goal.id)}
                            className="text-blue-600 hover:text-blue-800 cursor-pointer"
                          >
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-edit-line"></i>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Tasks */}
                      {subGoal.expanded && (
                        <div className="ml-8 space-y-3">
                          {subGoal.tasks.map((task, taskIndex) => (
                            <div key={task.id} className="bg-orange-50 rounded-lg p-4 border border-orange-100">
                              <div className="flex items-center justify-between">
                                <div className="flex items-start space-x-3 flex-1">
                                  <div className="w-6 h-6 flex items-center justify-center bg-orange-100 rounded text-orange-700 mt-0.5">
                                    <i className="ri-task-line text-xs"></i>
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-medium">
                                        TASK {taskIndex + 1}
                                      </span>
                                      <h4 className="font-medium text-gray-900">{task.title}</h4>
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      <span>Target: {task.target}</span>
                                      <span className="mx-2">•</span>
                                      <span>Owner: {task.owner}</span>
                                      <span className="mx-2">•</span>
                                      <span>{task.startDate} - {task.endDate}</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${task.status === 'On Track' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                                    {task.status}
                                  </span>
                                  <div className="text-sm font-medium text-gray-600">{task.progress}%</div>
                                  <div className="flex items-center space-x-1">
                                    <button className="text-blue-600 hover:text-blue-800 cursor-pointer">
                                      <div className="w-4 h-4 flex items-center justify-center">
                                        <i className="ri-edit-line"></i>
                                      </div>
                                    </button>
                                    <button className="text-gray-400 hover:text-gray-600 cursor-pointer">
                                      <div className="w-4 h-4 flex items-center justify-center">
                                        <i className="ri-more-line"></i>
                                      </div>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Link href="/planning/baseline">
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors whitespace-nowrap cursor-pointer">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-left-line"></i>
                </div>
                <span>Back to Baseline</span>
              </button>
            </Link>

            <div className="flex items-center space-x-3">
              <button className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors whitespace-nowrap">
                Previous
              </button>
              <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap">
                Next
              </button>
              <Link href="/implementation">
                <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap cursor-pointer">
                  Continue to Implementation
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Edit Goal Drawer */}
        <EditGoalDrawer
          isOpen={editDrawerOpen}
          onClose={() => setEditDrawerOpen(false)}
          goal={editingGoal}
          onSave={handleSaveGoal}
        />

        {/* Edit Sub-Goal Drawer */}
        <EditSubGoalDrawer
          isOpen={editSubGoalDrawerOpen}
          onClose={() => setEditSubGoalDrawerOpen(false)}
          subGoal={editingSubGoal}
          goalId={editingSubGoalParentId}
          onSave={handleSaveSubGoal}
        />
      </div>
    </div>
  );
}
