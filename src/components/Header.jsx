import { Search, Bell, Settings } from "lucide-react";

const Header = ({ pageTitle = "Dashboard" }) => (
  <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
    {/* Page Title - Sebelah Kiri */}
    <h1 className="text-2xl font-bold text-gray-900">{pageTitle}</h1>

    {/* Right Side - Search, Notifications, Settings, User */}
    <div className="flex items-center gap-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Notification Bell */}
      <button className="relative p-2 hover:bg-gray-100 rounded-lg">
        <Bell className="w-5 h-5 text-gray-600" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      {/* Settings */}
      <button className="p-2 hover:bg-gray-100 rounded-lg">
        <Settings className="w-5 h-5 text-gray-600" />
      </button>

      {/* User Profile */}
      <div className="flex items-center gap-3 pl-4 border-l">
        <div className="text-right">
          <p className="font-medium text-sm">John Doe</p>
          <p className="text-xs text-gray-500">Administrator</p>
        </div>
        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
          JD
        </div>
      </div>
    </div>
  </div>
);

export default Header;