'use client';

import Link from 'next/link';

export default function KPICards() {
  const kpis = [
    { 
      title: 'Active Goals', 
      value: '10', 
      icon: 'ri-target-line',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600',
      href: '/planning/goals'
    },
    { 
      title: 'Completed Initiatives', 
      value: '7', 
      icon: 'ri-checkbox-circle-line',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600'
    },
    { 
      title: 'Overdue Tasks', 
      value: '3', 
      icon: 'ri-time-line',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      iconColor: 'text-orange-600'
    },
    { 
      title: 'Data Quality Score', 
      value: '85%', 
      icon: 'ri-shield-check-line',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
      {kpis.map((kpi) => {
        const CardContent = () => (
          <div className={`${kpi.bgColor} ${kpi.borderColor} border rounded-lg p-4 sm:p-6 text-center hover:shadow-md transition-all duration-300 cursor-pointer group ${kpi.href ? 'hover:scale-105' : ''}`}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                <i className={`${kpi.icon} ${kpi.iconColor}`}></i>
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-2">{kpi.title}</h3>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">{kpi.value}</p>
            {kpi.href && (
              <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="inline-flex items-center text-sm text-emerald-600 font-medium">
                  <span>View Details</span>
                  <div className="w-4 h-4 ml-1 flex items-center justify-center">
                    <i className="ri-arrow-right-line"></i>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

        return kpi.href ? (
          <Link key={kpi.title} href={kpi.href}>
            <CardContent />
          </Link>
        ) : (
          <div key={kpi.title}>
            <CardContent />
          </div>
        );
      })}
    </div>
  );
}