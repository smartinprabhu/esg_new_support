'use client';

export default function GoalsOverview() {
  const goals = [
    {
      title: 'Increase % of energy consumption from renewable sources',
      progress: 65,
      category: 'Environmental',
      subcategory: 'Energy',
      categoryColor: 'emerald',
      icon: 'ri-leaf-line',
      target: '100%',
      deadline: 'Dec 2024'
    },
    {
      title: 'Reduce water discharged/consumed',
      progress: 45,
      category: 'Environmental',
      subcategory: 'Water',
      categoryColor: 'emerald',
      icon: 'ri-drop-line',
      target: '30% reduction',
      deadline: 'Jun 2024'
    },
    {
      title: 'Expand access and areas of training for employees',
      progress: 85,
      category: 'Social',
      subcategory: 'Training and Education',
      categoryColor: 'blue',
      icon: 'ri-graduation-cap-line',
      target: '95%',
      deadline: 'Mar 2024'
    },
    {
      title: 'Increase diversity in hiring',
      progress: 55,
      category: 'Social',
      subcategory: 'Diversity and Inclusion',
      categoryColor: 'blue',
      icon: 'ri-team-line',
      target: '40%',
      deadline: 'Sep 2024'
    },
    {
      title: 'Encourage more women into leadership positions',
      progress: 35,
      category: 'Governance',
      subcategory: 'Board Composition',
      categoryColor: 'purple',
      icon: 'ri-user-star-line',
      target: '50%',
      deadline: 'Dec 2024'
    }
  ];

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-emerald-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getProgressBg = (progress: number) => {
    if (progress >= 80) return 'bg-emerald-50';
    if (progress >= 60) return 'bg-blue-50';
    if (progress >= 40) return 'bg-yellow-50';
    return 'bg-red-50';
  };

  const getCategoryStyles = (categoryColor: string) => {
    switch (categoryColor) {
      case 'emerald':
        return {
          iconBg: 'bg-emerald-100',
          iconText: 'text-emerald-600',
          badge: 'bg-emerald-100 text-emerald-800'
        };
      case 'blue':
        return {
          iconBg: 'bg-blue-100',
          iconText: 'text-blue-600',
          badge: 'bg-blue-100 text-blue-800'
        };
      case 'purple':
        return {
          iconBg: 'bg-purple-100',
          iconText: 'text-purple-600',
          badge: 'bg-purple-100 text-purple-800'
        };
      default:
        return {
          iconBg: 'bg-gray-100',
          iconText: 'text-gray-600',
          badge: 'bg-gray-100 text-gray-800'
        };
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 text-white flex items-center justify-center">
              <i className="ri-target-line"></i>
            </div>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Goals Overview</h2>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 whitespace-nowrap">
          <span>View All</span>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-line"></i>
          </div>
        </button>
      </div>
      
      <div className="space-y-4 sm:space-y-5">
        {goals.map((goal, index) => {
          const categoryStyles = getCategoryStyles(goal.categoryColor);
          
          return (
            <div 
              key={index} 
              className={`border border-gray-100 rounded-xl p-4 sm:p-5 hover:shadow-md transition-all duration-200 cursor-pointer group ${getProgressBg(goal.progress)}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div className={`w-10 h-10 ${categoryStyles.iconBg} rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <div className={`w-5 h-5 ${categoryStyles.iconText} flex items-center justify-center`}>
                      <i className={goal.icon}></i>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors leading-tight">
                      {goal.title}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${categoryStyles.badge} whitespace-nowrap w-fit`}>
                        {goal.category}
                      </span>
                      <span className="px-2 py-1 text-xs text-gray-600 bg-white rounded-md border border-gray-200 whitespace-nowrap w-fit">
                        {goal.subcategory}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4 sm:ml-6">
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                    {goal.progress}%
                  </div>
                  <div className="text-xs text-gray-500 whitespace-nowrap">
                    Target: {goal.target}
                  </div>
                  <div className="text-xs text-gray-400 mt-1 whitespace-nowrap">
                    {goal.deadline}
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(goal.progress)} relative overflow-hidden`}
                    style={{ width: `${goal.progress}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white opacity-20"></div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 text-xs font-medium text-gray-700 -mt-5">
                  {goal.progress >= 80 ? '🎯' : goal.progress >= 60 ? '📈' : goal.progress >= 40 ? '⚡' : '🔄'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}