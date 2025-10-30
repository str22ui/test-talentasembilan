import { useState } from "react";
import { 
  Plus, 
  FolderKanban,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search, 
  Filter,
  Calendar,
  Users,
  MoreVertical
} from "lucide-react";
import Header from "../components/Header"; 
import StatCard from "../components/StatCard";


const ProjectCard = ({ project }) => {
  const statusColors = {
    'In Progress': 'bg-blue-100 text-blue-700',
    'Completed': 'bg-green-100 text-green-700',
    'On Hold': 'bg-orange-100 text-orange-700',
    'Planning': 'bg-purple-100 text-purple-700'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${project.color} rounded-lg flex items-center justify-center text-white`}>
            <FolderKanban className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{project.name}</h3>
            <p className="text-gray-600 text-sm">{project.client}</p>
          </div>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreVertical className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-4">{project.description}</p>

     

      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>{project.deadline}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-4 h-4 text-gray-400" />
          <span>{project.team} members</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${statusColors[project.status]}`}>
          {project.status}
        </span>
        <div className="flex gap-2">
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const projects = [
    { 
      id: 1, 
      name: 'Website Redesign',
      client: 'Tech Solutions Inc.',
      description: 'Complete redesign of corporate website with modern UI/UX',
      progress: 75,
      status: 'In Progress',
      deadline: 'Dec 15, 2024',
      team: 5,
      color: 'bg-blue-500'
    },
    { 
      id: 2, 
      name: 'Mobile App Development',
      client: 'StartUp Ventures',
      description: 'Native iOS and Android app for e-commerce platform',
      progress: 45,
      status: 'In Progress',
      deadline: 'Jan 30, 2025',
      team: 8,
      color: 'bg-green-500'
    },
    { 
      id: 3, 
      name: 'CRM System Integration',
      client: 'Digital Marketing Co.',
      description: 'Integration of Salesforce CRM with existing systems',
      progress: 100,
      status: 'Completed',
      deadline: 'Oct 20, 2024',
      team: 4,
      color: 'bg-purple-500'
    },
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
   <div className="min-h-screen bg-gray-50">
     <Header pageTitle="Project" />
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Projects</h1>
              <p className="text-gray-600">
                Manage your projects, track progress, and collaborate with teams.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 font-medium">
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Projects" 
            value="48" 
            icon={<FolderKanban className="w-8 h-8" />} 
            color="blue"
          />
          <StatCard 
            title="In Progress" 
            value="23" 
            icon={<Clock className="w-8 h-8" />} 
            color="orange"
          />
          <StatCard 
            title="Completed" 
            value="18" 
            icon={<CheckCircle2 className="w-8 h-8" />} 
            color="green"
          />
          <StatCard 
            title="Overdue" 
            value="7" 
            icon={<AlertCircle className="w-8 h-8" />} 
            color="red"
          />
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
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

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;