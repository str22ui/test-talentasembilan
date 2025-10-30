import React, { useState } from "react";
import { 
  Download,
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  ShoppingCart,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Line, PieChart as RechartsPieChart, Pie, Cell } from "recharts";

import Header from "../components/Header"; 
import StatCard from "../components/StatCard";


const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  
  // Data bar chart
  const salesData = [
    { month: 'Jan', sales: 45000, expenses: 28000 },
    { month: 'Feb', sales: 52000, expenses: 31000 },
    { month: 'Mar', sales: 48000, expenses: 29000 },
    { month: 'Apr', sales: 61000, expenses: 35000 },
    { month: 'May', sales: 55000, expenses: 32000 },
    { month: 'Jun', sales: 67000, expenses: 38000 },
  ];

  // Data line chart
  const customerData = [
    { month: 'Jan', customers: 1100 },
    { month: 'Feb', customers: 1150 },
    { month: 'Mar', customers: 1180 },
    { month: 'Apr', customers: 1210 },
    { month: 'May', customers: 1230 },
    { month: 'Jun', customers: 1247 },
  ];

  // Data pie chart
  const categoryData = [
    { name: 'Electronics', value: 35, color: '#3B82F6' },
    { name: 'Wearables', value: 25, color: '#10B981' },
    { name: 'Accessories', value: 20, color: '#F59E0B' },
    { name: 'Software', value: 15, color: '#8B5CF6' },
    { name: 'Others', value: 5, color: '#6B7280' },
  ];

  const recentReports = [
    {
      id: 1,
      name: 'Q3 Financial Report',
      type: 'Financial',
      date: '2024-10-25',
      size: '2.4 MB',
      status: 'Ready'
    },
    {
      id: 2,
      name: 'Sales Performance October',
      type: 'Sales',
      date: '2024-10-28',
      size: '1.8 MB',
      status: 'Ready'
    },
    {
      id: 3,
      name: 'Customer Satisfaction Survey',
      type: 'Analytics',
      date: '2024-10-20',
      size: '3.2 MB',
      status: 'Ready'
    },
    {
      id: 4,
      name: 'Inventory Stock Report',
      type: 'Inventory',
      date: '2024-10-15',
      size: '1.5 MB',
      status: 'Ready'
    },
  ];

  return (
     <div className="min-h-screen bg-gray-50">
     <Header pageTitle="Reports" />
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
              <p className="text-gray-600">
                View analytics, generate reports, and track business performance.
              </p>
            </div>
            <div className="flex gap-3">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 font-medium">
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Revenue" 
            value="$328,000" 
            icon={<DollarSign className="w-6 h-6" />} 
            color="green"
            change="12.5%"
            changeType="up"
          />
          <StatCard 
            title="Total Orders" 
            value="1,547" 
            icon={<ShoppingCart className="w-6 h-6" />} 
            color="blue"
            change="8.2%"
            changeType="up"
          />
          <StatCard 
            title="Active Customers" 
            value="892" 
            icon={<Users className="w-6 h-6" />} 
            color="purple"
            change="5.7%"
            changeType="up"
          />
          <StatCard 
            title="Conversion Rate" 
            value="3.24%" 
            icon={<TrendingUp className="w-6 h-6" />} 
            color="orange"
            change="0.5%"
            changeType="down"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Sales Overview Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Sales Overview</h3>
                <p className="text-sm text-gray-500">Sales vs Expenses comparison</p>
              </div>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="sales" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expenses" fill="#F59E0B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Customer Growth Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Customer Growth</h3>
                <p className="text-sm text-gray-500">Total customers over time</p>
              </div>
              <LineChart className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={customerData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Line type="monotone" dataKey="customers" stroke="#10B981" strokeWidth={3} dot={{ fill: '#10B981', r: 5 }} />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Revenue by Category */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Revenue by Category</h3>
                <p className="text-sm text-gray-500">Distribution breakdown</p>
              </div>
              <PieChart className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <RechartsPieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reports */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
                <p className="text-sm text-gray-500">Generated reports ready for download</p>
              </div>
              <FileText className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {recentReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{report.name}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>{report.date}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;