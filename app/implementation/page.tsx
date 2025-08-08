
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';

interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
  category: string;
  responsible: string;
  dueDate: string;
  tasks: Task[];
}

interface Task {
  id: string;
  title: string;
  completed: boolean;
  assignee: string;
  dueDate: string;
}

export default function ImplementationPage() {
  const [selectedGoal, setSelectedGoal] = useState<string>('goal1');
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const [goals, setGoals] = useState<Goal[]>([
    {
      id: 'goal1',
      title: 'Increase % of energy consumption from renewable sources',
      description: 'Comprehensive energy audit and analysis',
      progress: 67,
      status: 'In Progress',
      category: 'Environmental - Energy',
      responsible: 'John • Collaborators: Team A',
      dueDate: '2024-12-31',
      tasks: [
        {
          id: 'task1',
          title: 'Increase energy consumption from solar by 25% in 4 years',
          completed: false,
          assignee: 'John Smith',
          dueDate: '2024-06-15'
        },
        {
          id: 'task2',
          title: 'Tracking: Quarterly Report',
          completed: true,
          assignee: 'Sarah Johnson',
          dueDate: '2024-03-31'
        },
        {
          id: 'task3',
          title: 'Standards: ISO',
          completed: true,
          assignee: 'Mike Davis',
          dueDate: '2024-02-28'
        }
      ]
    },
    {
      id: 'goal2',
      title: 'Reduce carbon emissions by 30%',
      description: 'Carbon footprint reduction initiatives',
      progress: 45,
      status: 'In Progress',
      category: 'Environmental - Emissions',
      responsible: 'Sarah • Collaborators: Team B',
      dueDate: '2025-06-30',
      tasks: [
        {
          id: 'task4',
          title: 'Install energy-efficient lighting',
          completed: true,
          assignee: 'Tom Wilson',
          dueDate: '2024-01-15'
        },
        {
          id: 'task5',
          title: 'Implement waste reduction program',
          completed: false,
          assignee: 'Lisa Brown',
          dueDate: '2024-05-30'
        }
      ]
    },
    {
      id: 'goal3',
      title: 'Improve employee satisfaction by 20%',
      description: 'Employee engagement and wellness programs',
      progress: 80,
      status: 'In Progress',
      category: 'Social - Employee Welfare',
      responsible: 'Maria • Collaborators: HR Team',
      dueDate: '2024-08-31',
      tasks: [
        {
          id: 'task6',
          title: 'Conduct quarterly employee surveys',
          completed: true,
          assignee: 'HR Team',
          dueDate: '2024-03-31'
        },
        {
          id: 'task7',
          title: 'Launch wellness program',
          completed: false,
          assignee: 'Maria Garcia',
          dueDate: '2024-06-30'
        }
      ]
    }
  ]);

  const selectedGoalData = goals.find(g => g.id === selectedGoal);

  const toggleTask = (taskId: string) => {
    setGoals(goals.map(goal => ({
      ...goal,
      tasks: goal.tasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    })));
  };

  const addNewTask = () => {
    if (newTaskTitle.trim() && selectedGoalData) {
      const newTask: Task = {
        id: `task_${Date.now()}`,
        title: newTaskTitle,
        completed: false,
        assignee: 'Unassigned',
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };

      setGoals(goals.map(goal =>
        goal.id === selectedGoal
          ? { ...goal, tasks: [...goal.tasks, newTask] }
          : goal
      ));

      setNewTaskTitle('');
      setShowAddTask(false);
    }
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
          <span className="text-emerald-600 font-medium">Implementation</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Goals Overview */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 sm:p-6 border-b">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Goals Overview</h2>
                <div className="space-y-3">
                  {goals.map((goal) => (
                    <div
                      key={goal.id}
                      onClick={() => setSelectedGoal(goal.id)}
                      className={`p-3 sm:p-4 rounded-lg cursor-pointer border transition-all ${
                        selectedGoal === goal.id
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-900 text-sm leading-tight pr-2">
                          {goal.title}
                        </h3>
                        <i className="ri-arrow-down-s-line text-gray-400 flex-shrink-0"></i>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                        <span className="truncate pr-2">{goal.category}</span>
                        <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded whitespace-nowrap">
                          {goal.progress}%
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2 truncate">
                        {goal.responsible}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-emerald-500 h-2 rounded-full transition-all"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Goal Details */}
          <div className="lg:col-span-8">
            {selectedGoalData && (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 space-y-4 sm:space-y-0">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <i className="ri-arrow-down-s-line text-gray-400"></i>
                        <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                          {selectedGoalData.title}
                        </h2>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 mb-4">
                        {selectedGoalData.description}
                      </p>
                      <div className="text-sm text-gray-500 mb-4">
                        Responsible: {selectedGoalData.responsible}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-6">
                        <div className="bg-gray-100 px-3 py-1 rounded text-sm w-fit">
                          <span className="text-emerald-600 font-medium">
                            {selectedGoalData.progress}%
                          </span>
                        </div>
                        <span className="text-sm text-gray-600">
                          Click to expand and view initiatives
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                      <button
                        onClick={() => setShowAddTask(!showAddTask)}
                        className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap text-sm"
                      >
                        <i className="ri-add-line"></i>
                        <span>Add Target</span>
                      </button>
                      <button className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap text-sm">
                        <i className="ri-add-line"></i>
                        <span>Add Task</span>
                      </button>
                    </div>
                  </div>

                  {/* Add Task Form */}
                  {showAddTask && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                      <h3 className="font-medium text-gray-900 mb-3">Add New Task</h3>
                      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                        <input
                          type="text"
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          placeholder="Enter task title"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={addNewTask}
                            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap text-sm"
                          >
                            Add
                          </button>
                          <button
                            onClick={() => setShowAddTask(false)}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tasks List */}
                  <div className="space-y-3">
                    {selectedGoalData.tasks.map((task) => (
                      <div key={task.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={`w-5 h-5 flex items-center justify-center rounded border-2 cursor-pointer mt-0.5 flex-shrink-0 ${
                            task.completed
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-gray-300 hover:border-emerald-400'
                          }`}
                        >
                          {task.completed && <i className="ri-check-line text-xs"></i>}
                        </button>
                        <div className="flex-1 min-w-0">
                          <h4 className={`font-medium text-sm sm:text-base ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                            {task.title}
                          </h4>
                          <div className="text-xs text-gray-500 mt-1">
                            <span className="truncate block sm:inline">{task.assignee}</span>
                            <span className="hidden sm:inline"> • Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                            <span className="block sm:hidden">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400 flex-shrink-0">
                          <span className={`px-2 py-1 rounded text-xs ${
                            task.completed
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {task.completed ? 'Complete' : 'In Progress'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 sm:mt-8 pt-6 border-t space-y-4 sm:space-y-0">
          <div className="text-sm text-gray-600">
            <span className="text-emerald-600 font-medium">Environmental - Energy</span>
            <br />
            <span>1 of 3 in Environmental</span>
            <br />
            <span>Category 1 of 3</span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <Link href="/planning/goals">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
                <i className="ri-arrow-left-line"></i>
                <span>Back to Goal Setting</span>
              </button>
            </Link>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
              <i className="ri-arrow-left-line"></i>
              <span>Previous</span>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
              <span>Next</span>
              <i className="ri-arrow-right-line"></i>
            </button>
            <Link href="/monitoring">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
                <span>Continue to Monitoring</span>
                <i className="ri-arrow-right-line"></i>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
