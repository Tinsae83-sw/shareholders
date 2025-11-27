import { Button } from "~/components/ui/button";
import { Plus } from "lucide-react";
import type { Route } from "./+types/root";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - Dreamers Share Management" },
    {
      name: "description",
      content: "Dashboard for Dreamers Share Management System",
    },
  ];
}

export default function Dashboard() {
  // Mock data for demonstration
  const stats = [
    { 
      label: "Total Shareholders", 
      value: "1,542", 
      change: "+5.2%", 
      color: "blue",
      icon: "👥"
    },
    { 
      label: "Total Shares", 
      value: "1.2M", 
      change: "+3.8%", 
      color: "green",
      icon: "📈"
    },
    { 
      label: "Dividends Paid (Q3)", 
      value: "$245,789", 
      change: "+12.1%", 
      color: "purple",
      icon: "💰"
    },
    { 
      label: "New This Month", 
      value: "42", 
      change: "+8%", 
      color: "orange",
      icon: "🆕"
    },
  ];

  const recentActivities = [
    { id: 1, action: "New shareholder registered: John Doe", time: "15 min ago", type: "shareholder" },
    { id: 2, action: "Share transfer completed: #TRX-1002", time: "1 hour ago", type: "transaction" },
    { id: 3, action: "Quarterly report generated", time: "2 hours ago", type: "report" },
    { id: 4, action: "Dividend payment processed", time: "1 day ago", type: "payment" },
  ];
  
  const quickActions = [
    { 
      title: "Add Shareholder", 
      icon: <Plus className="w-5 h-5" />, 
      link: "/shareholders/new",
      variant: "default" as const
    },
    { 
      title: "View All Shareholders", 
      icon: "👥", 
      link: "/shareholders",
      variant: "outline" as const
    },
    { 
      title: "Generate Reports", 
      icon: "📊", 
      link: "/reports",
      variant: "outline" as const
    },
    { 
      title: "Process Dividends", 
      icon: "💰", 
      link: "/dividends/process",
      variant: "outline" as const
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Shareholder Management</h1>
            <p className="text-gray-600 mt-1">Overview of your shareholder activities and statistics</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" asChild>
              <Link to="/">Back to Home</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/shareholders/new" className="flex items-center gap-1">
                <Plus className="w-4 h-4" />
                <span>Add Shareholder</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start">
              <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-blue-50 text-blue-600 text-lg">
                {stat.icon}
              </div>
              <div className="ml-4 w-0 flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">{stat.label}</p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-semibold text-gray-900">
                    {stat.value}
                  </p>
                  <span 
                    className={`ml-2 text-sm font-medium ${
                      stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Activities
            </h2>
            <p className="text-sm text-gray-500 mt-1">Latest shareholder activities</p>
          </div>
          <div className="divide-y divide-gray-100">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="flex items-start">
                  <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                    activity.type === 'shareholder' ? 'bg-blue-50 text-blue-600' :
                    activity.type === 'transaction' ? 'bg-green-50 text-green-600' :
                    activity.type === 'report' ? 'bg-purple-50 text-purple-600' :
                    'bg-amber-50 text-amber-600'
                  }`}>
                    {activity.type === 'shareholder' ? '👥' :
                     activity.type === 'transaction' ? '🔄' :
                     activity.type === 'report' ? '📄' : '💰'}
                  </div>
                  <div className="ml-4 flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <button className="ml-4 text-gray-400 hover:text-gray-500">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 bg-gray-50 text-right">
            <a href="/activities" className="text-sm font-medium text-blue-600 hover:text-blue-500">
              View all activities
            </a>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              Quick Actions
            </h2>
            <p className="text-sm text-gray-500 mt-1">Frequently used actions</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
            {quickActions.map((action, index) => (
              <Button 
                key={index} 
                variant={action.variant}
                className="h-16 flex flex-col items-center justify-center p-4 transition-all duration-200 hover:shadow-md"
                asChild
              >
                <Link to={action.link} className="flex flex-col items-center">
                  <span className="text-xl mb-1">{action.icon}</span>
                  <span className="text-sm font-medium">{action.title}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-lg border border-gray-200 px-4 py-2">
        <div className="flex items-center space-x-1">
          <Link
            to="/dashboard"
            className="px-4 py-2 text-sm font-medium text-blue-600 rounded-full bg-blue-50 flex items-center space-x-2"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <Link
            to="/shareholders"
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-full flex items-center space-x-2"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="hidden sm:inline">Shareholders</span>
          </Link>
          <Link
            to="/transactions"
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-full flex items-center space-x-2"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
            <span className="hidden sm:inline">Transactions</span>
          </Link>
          <Link
            to="/reports"
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-full flex items-center space-x-2"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="hidden sm:inline">Reports</span>
          </Link>
        </div>
      </div>
    </div>
  );
}