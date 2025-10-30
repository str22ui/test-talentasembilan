import { useState } from "react";
import { 
  Plus, 
  DollarSign, 
  TrendingUp,
  TrendingDown,
  Search, 
  Filter,
  Calendar,
  FileText,
  Building2,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import StatCard from '../components/StatCard'
import Header from "../components/Header"; 

const Finance = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const transactions = [
    { 
      id: 1, 
      type: 'Income',
      description: 'Payment from Tech Solutions Inc.',
      company: 'Tech Solutions Inc.',
      amount: '$12,450',
      status: 'Completed',
      date: '2024-10-28',
      category: 'Sales',
      invoice: 'INV-001',
      color: 'bg-green-500'
    },
    { 
      id: 2, 
      type: 'Expense',
      description: 'Office Supplies Purchase',
      company: 'Office Depot',
      amount: '$850',
      status: 'Completed',
      date: '2024-10-27',
      category: 'Operations',
      invoice: 'INV-002',
      color: 'bg-red-500'
    },
    { 
      id: 3, 
      type: 'Income',
      description: 'Service Payment',
      company: 'Digital Marketing Co.',
      amount: '$8,320',
      status: 'Pending',
      date: '2024-10-26',
      category: 'Consulting',
      invoice: 'INV-003',
      color: 'bg-green-500'
    },

  ];

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.invoice.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
     <Header pageTitle="Finance" />
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Finance</h1>
              <p className="text-gray-600">
                Track income, expenses, and manage your financial transactions.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 font-medium">
              <Plus className="w-4 h-4" />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Revenue" 
            value="$124,500" 
            icon={<TrendingUp className="w-8 h-8" />} 
            color="green"
            trend="up"
            trendValue="+12.5%"
          />
          <StatCard 
            title="Total Expenses" 
            value="$45,230" 
            icon={<TrendingDown className="w-8 h-8" />} 
            color="red"
            trend="down"
            trendValue="-5.2%"
          />
          <StatCard 
            title="Net Profit" 
            value="$79,270" 
            icon={<DollarSign className="w-8 h-8" />} 
            color="blue"
            trend="up"
            trendValue="+18.3%"
          />
          <StatCard 
            title="Pending Invoices" 
            value="23" 
            icon={<FileText className="w-8 h-8" />} 
            color="orange"
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Search Bar */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search transactions..."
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
                    Transaction
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${transaction.color} rounded-full flex items-center justify-center text-white`}>
                          {transaction.type === 'Income' ? (
                            <ArrowUpRight className="w-5 h-5" />
                          ) : (
                            <ArrowDownRight className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{transaction.description}</p>
                          <p className="text-sm text-gray-500">{transaction.invoice}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        {transaction.company}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {transaction.category}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-semibold ${
                        transaction.type === 'Income' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'Income' ? '+' : '-'}{transaction.amount}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                        transaction.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {transaction.date}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          View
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

export default Finance;