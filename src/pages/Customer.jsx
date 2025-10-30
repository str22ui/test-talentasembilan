import  { useState } from "react";
import StatCard from '../components/StatCard'

import { 
  Plus, 
  Users, 
  UserCheck, 
  TrendingUp, 
  Search, 
  Filter,
  Mail,
  Phone,
  Building2
} from "lucide-react";
import Header from "../components/Header"; 

const Customer = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const customers = [
    { 
      id: 1, 
      name: 'Alice Johnson', 
      initial: 'A',
      email: 'alice@example.com',
      phone: '+1 (555) 123-4567',
      company: 'Tech Solutions Inc.',
      value: '$12,450', 
      status: 'Active',
      lastContact: '2 days ago',
      color: 'bg-blue-500'
    },
    { 
      id: 2, 
      name: 'Bob Smith', 
      initial: 'B',
      email: 'bob@example.com',
      phone: '+1 (555) 234-5678',
      company: 'Digital Marketing Co.',
      value: '$8,320', 
      status: 'Active',
      lastContact: '1 week ago',
      color: 'bg-blue-500'
    },
  ];

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
     <Header pageTitle="Customer Relationship Management" />
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Customer Relationship Management</h1>
              <p className="text-gray-600">
                Manage customer relationships and track interactions.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 font-medium">
              <Plus className="w-4 h-4" />
              Add Customer
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Customers" 
            value="1,247" 
            icon={<Users className="w-8 h-8" />} 
            color="blue" 
          />
          <StatCard 
            title="Active Customers" 
            value="892" 
            icon={<UserCheck className="w-8 h-8" />} 
            color="green" 
          />
          <StatCard 
            title="New This Month" 
            value="45" 
            icon={<Plus className="w-8 h-8" />} 
            color="purple" 
          />
          <StatCard 
            title="Customer Value" 
            value="$187,450" 
            icon={<TrendingUp className="w-8 h-8" />} 
            color="green" 
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Search */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Last Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${customer.color} rounded-full flex items-center justify-center text-white font-semibold text-lg`}>
                          {customer.initial}
                        </div>
                        <span className="font-medium text-gray-900">{customer.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-4 h-4 text-gray-400" />
                          {customer.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4 text-gray-400" />
                          {customer.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        {customer.company}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">{customer.value}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {customer.lastContact}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          Contact
                        </button>
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customer;