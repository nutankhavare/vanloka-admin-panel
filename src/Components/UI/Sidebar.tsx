import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

interface NavItem {
  label: string;
  path: string;
  icon: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/dashboard", icon: "▦" },
  { label: "Organisation Mgmt", path: "/organisations", icon: "🏢" },
  { label: "Roles & Permissions", path: "/roles-permissions", icon: "🔐" },
  {
    label: "Masters",
    path: "/masters",
    icon: "📋",
    children: [
      { label: "Beacon Devices", path: "/masters/beacon-devices", icon: "📡" },
      { label: "GPS Devices", path: "/masters/gps-devices", icon: "📍" },
    ],
  },
  { label: "Plan Management", path: "/plans", icon: "💳" },

  { label: "Staff Management", path: "/staffs", icon: "👥" },
  { label: "Suppliar Management", path: "/vendors", icon: "🤝" },
  { label: "App Users", path: "/app-users", icon: "📱" },
  { label: "Travellers", path: "/travelers", icon: "✈️" },
  { label: "Feedbacks", path: "/feedbacks", icon: "💬" },
  { label: "Reports", path: "/reports", icon: "📊" },
  { label: "Settings", path: "/settings", icon: "⚙️" },
];

const Sidebar: React.FC = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label],
    );
  };

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-name">VANLOKA</span>
        <span className="brand-sub">ADMIN PANEL</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div key={item.label}>
            {item.children ? (
              <>
                <button
                  className={`nav-item nav-item--expandable ${isActive(item.path) ? "active" : ""}`}
                  onClick={() => toggleExpand(item.label)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  <span
                    className={`nav-chevron ${expandedItems.includes(item.label) ? "rotated" : ""}`}
                  >
                    ›
                  </span>
                </button>
                {expandedItems.includes(item.label) && (
                  <div className="nav-children">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        to={child.path}
                        className={({ isActive }) =>
                          `nav-item nav-item--child ${isActive ? "active" : ""}`
                        }
                      >
                        <span className="nav-icon">{child.icon}</span>
                        <span className="nav-label">{child.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{user?.name?.charAt(0) || "A"}</div>
          <div className="user-details">
            <div className="user-name">{user?.name || "Admin"}</div>
            <div className="user-role">{user?.role || "Super Admin"}</div>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <span>⎋</span> LOG OUT
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
