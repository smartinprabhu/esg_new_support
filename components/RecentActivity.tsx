'use client';

export default function RecentActivity() {
  const activities = [
    {
      title: 'Solar panel installation project started',
      description: 'Phase 1 of renewable energy transition initiative',
      time: '2 hours ago',
      icon: 'ri-sun-line',
      iconColor: 'text-orange-600',
      iconBg: 'bg-gradient-to-r from-orange-400 to-yellow-500',
      priority: 'high',
      type: 'Environmental'
    },
    {
      title: 'Water recycling target updated',
      description: 'Revised water consumption reduction goals',
      time: '1 day ago',
      icon: 'ri-drop-line',
      iconColor: 'text-blue-600',
      iconBg: 'bg-gradient-to-r from-blue-400 to-cyan-500',
      priority: 'medium',
      type: 'Environmental'
    },
    {
      title: 'Human rights training completed',
      description: '250+ employees completed mandatory training',
      time: '3 days ago',
      icon: 'ri-graduation-cap-line',
      iconColor: 'text-purple-600',
      iconBg: 'bg-gradient-to-r from-purple-400 to-pink-500',
      priority: 'high',
      type: 'Social'
    },
    {
      title: 'Diversity hiring initiative launched',
      description: 'New inclusive recruitment program active',
      time: '5 days ago',
      icon: 'ri-team-line',
      iconColor: 'text-green-600',
      iconBg: 'bg-gradient-to-r from-green-400 to-emerald-500',
      priority: 'high',
      type: 'Social'
    },
    {
      title: 'Board composition review scheduled',
      description: 'Q2 governance assessment planning',
      time: '1 week ago',
      icon: 'ri-organization-chart',
      iconColor: 'text-indigo-600',
      iconBg: 'bg-gradient-to-r from-indigo-400 to-blue-500',
      priority: 'medium',
      type: 'Governance'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Environmental': return 'text-emerald-600 bg-emerald-50';
      case 'Social': return 'text-blue-600 bg-blue-50';
      case 'Governance': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 text-white flex items-center justify-center">
              <i className="ri-time-line"></i>
            </div>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Recent Activity</h2>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 whitespace-nowrap">
          <span>View All</span>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-line"></i>
          </div>
        </button>
      </div>
      
      <div className="space-y-3 sm:space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={index} 
            className="group relative border border-gray-100 rounded-xl p-3 sm:p-4 hover:shadow-md hover:border-gray-200 transition-all duration-200 cursor-pointer bg-gradient-to-r from-white to-gray-50/30"
          >
            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 ${activity.iconBg} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform`}>
                <div className="w-4 h-4 sm:w-5 sm:h-5 text-white flex items-center justify-center">
                  <i className={activity.icon}></i>
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-gray-700 transition-colors mb-1 sm:mb-0 leading-tight">
                    {activity.title}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-md ${getTypeColor(activity.type)} whitespace-nowrap`}>
                      {activity.type}
                    </span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-600 mb-2 sm:mb-3 leading-relaxed">
                  {activity.description}
                </p>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-xs text-gray-500 flex items-center space-x-1">
                    <div className="w-3 h-3 flex items-center justify-center">
                      <i className="ri-time-line"></i>
                    </div>
                    <span>{activity.time}</span>
                  </span>
                  
                  <span className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(activity.priority)} whitespace-nowrap w-fit`}>
                    {activity.priority === 'high' ? '🔥 High' : activity.priority === 'medium' ? '📊 Medium' : '📝 Low'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-6 h-6 text-gray-400 hover:text-gray-600 flex items-center justify-center cursor-pointer">
                <i className="ri-more-2-line"></i>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-100">
        <button className="w-full text-center text-sm text-gray-600 hover:text-gray-800 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium whitespace-nowrap">
          Load More Activities
        </button>
      </div>
    </div>
  );
}