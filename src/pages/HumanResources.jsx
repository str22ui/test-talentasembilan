import  { useState } from "react";
import StatCard from "../components/StatCard";
import { 
  Users, 
  UserPlus, 
  Calendar,
  Award,
  Search, 
  Filter,
  MapPin,
  Briefcase,
  CalendarDays,
  DollarSign
} from "lucide-react";
import Header from "../components/Header"; 

const EmployeeCard = ({ employee }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 ${employee.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
            {employee.initials}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{employee.name}</h3>
            <p className="text-gray-600 text-sm">{employee.position}</p>
          </div>
        </div>
        <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
          {employee.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Briefcase className="w-4 h-4 text-gray-400" />
          {employee.department}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-gray-400" />
          {employee.location}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <CalendarDays className="w-4 h-4 text-gray-400" />
          Joined {employee.joinedDate}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-900 font-semibold">
          <DollarSign className="w-4 h-4 text-gray-400" />
          {employee.salary}
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
          View Profile
        </button>
        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
          Edit
        </button>
      </div>
    </div>
  );
};

const HumanResources = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const employees = [
    { 
      id: 1, 
      name: 'John Doe',
      initials: 'JD',
      position: 'Software Engineer',
      department: 'Engineering',
      location: 'New York, NY',
      joinedDate: '2023-01-15',
      salary: '$75,000',
      status: 'Active',
      avatarColor: 'bg-blue-500'
    },
    { 
      id: 2, 
      name: 'Jane Smith',
      initials: 'JS',
      position: 'Product Manager',
      department: 'Product',
      location: 'San Francisco, CA',
      joinedDate: '2022-08-20',
      salary: '$85,000',
      status: 'Active',
      avatarColor: 'bg-blue-500'
    },
    { 
      id: 3, 
      name: 'Mike Johnson',
      initials: 'MJ',
      position: 'Sales Representative',
      department: 'Sales',
      location: 'Chicago, IL',
      joinedDate: '2023-03-10',
      salary: '$60,000',
      status: 'Active',
      avatarColor: 'bg-blue-500'
    },
  ];

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
     <Header pageTitle="Human Resources" />
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Human Resources</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Employees" 
            value="156" 
            icon={<Users className="w-8 h-8" />} 
            color="blue" 
          />
          <StatCard 
            title="New Hires" 
            value="12" 
            icon={<UserPlus className="w-8 h-8" />} 
            color="green" 
          />
          <StatCard 
            title="On Leave" 
            value="8" 
            icon={<Calendar className="w-8 h-8" />} 
            color="orange" 
          />
          <StatCard 
            title="Avg Performance" 
            value="4.2" 
            icon={<Award className="w-8 h-8" />} 
            color="purple" 
          />
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium bg-white">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Employee Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HumanResources;