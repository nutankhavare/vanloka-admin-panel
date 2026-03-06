import {
  Building,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  Users,
} from "lucide-react";

import SidebarItem from "./SidebarItem";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r flex flex-col justify-between">
      {/* Top */}
      <div>
        {/* Logo */}
        <div className="p-5 font-bold text-purple-600">
          VANLOKA <span className="text-gray-700 text-sm">ADMIN PANEL</span>
        </div>

        {/* Menu */}
        <div className="mt-4 flex flex-col gap-2">
          <SidebarItem
            icon={<LayoutDashboard size={18} />}
            label="Dashboard"
            active
          />

          <SidebarItem icon={<Users size={18} />} label="Roles & Permissions" />

          <SidebarItem icon={<FileText size={18} />} label="Masters" />

          <SidebarItem
            icon={<Building size={18} />}
            label="Organisation Mgmt"
          />

          <SidebarItem icon={<User size={18} />} label="Staff Management" />

          <SidebarItem icon={<Users size={18} />} label="Vendor Management" />

          <SidebarItem icon={<Users size={18} />} label="App Users" />

          <SidebarItem icon={<Users size={18} />} label="Travellers" />

          <SidebarItem icon={<FileText size={18} />} label="Feedbacks" />

          <SidebarItem icon={<FileText size={18} />} label="Reports" />

          <SidebarItem icon={<Settings size={18} />} label="Settings" />
        </div>
      </div>

      {/* Logout */}
      <div className="p-4 border-t">
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-500">
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
