import { LayoutDashboard, Package, Users, DollarSign, UserCircle, FolderKanban, BarChart3, ChevronLeft } from "lucide-react";

const Sidebar = ({ activeModule, setActiveModule, sidebarCollapsed, setSidebarCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
    { id: 'inventory', icon: <Package className="w-5 h-5" />, label: 'Inventory' },
    { id: 'customer', icon: <Users className="w-5 h-5" />, label: 'CRM' },
    { id: 'finance', icon: <DollarSign className="w-5 h-5" />, label: 'Finance' },
    { id: 'human', icon: <UserCircle className="w-5 h-5" />, label: 'Human Resources' },
    { id: 'projects', icon: <FolderKanban className="w-5 h-5" />, label: 'Projects' },
    { id: 'reports', icon: <BarChart3 className="w-5 h-5" />, label: 'Reports' },
  ];

  return (
    <div className={`bg-white border-r h-screen transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-4 border-b flex items-center justify-between">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <Package className="w-8 h-8 text-blue-600" />
            <span className="font-bold text-xl">ERP System</span>
          </div>
        )}
        <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-2 hover:bg-gray-100 rounded-lg">
          <ChevronLeft className={`w-5 h-5 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeModule === item.id
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            {item.icon}
            {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
