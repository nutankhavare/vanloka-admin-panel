import React from "react";
import { useAuth } from "../Context/AuthContext";

const stats = [
  {
    label: "Total Users",
    value: "12,847",
    change: "+12%",
    icon: "👥",
    color: "#7c3aed",
  },
  {
    label: "Active Plans",
    value: "3,291",
    change: "+8%",
    icon: "💳",
    color: "#0ea5e9",
  },
  {
    label: "Organisations",
    value: "489",
    change: "+5%",
    icon: "🏢",
    color: "#10b981",
  },
  {
    label: "Travellers",
    value: "8,923",
    change: "+18%",
    icon: "✈️",
    color: "#f59e0b",
  },
];

const recentActivity = [
  {
    id: 1,
    user: "Rahul Sharma",
    action: "Registered as traveller",
    time: "2 mins ago",
    type: "user",
  },
  {
    id: 2,
    user: "TechCorp Ltd",
    action: "Subscribed to Pro Plan",
    time: "15 mins ago",
    type: "org",
  },
  {
    id: 3,
    user: "Priya Mehta",
    action: "Submitted feedback",
    time: "32 mins ago",
    type: "feedback",
  },
  {
    id: 4,
    user: "GPS-Device-047",
    action: "Connected to network",
    time: "1 hr ago",
    type: "device",
  },
  {
    id: 5,
    user: "Admin Ravi",
    action: "Updated roles & permissions",
    time: "2 hrs ago",
    type: "admin",
  },
];

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Welcome back, {user?.name || "Admin"}! Here's what's happening.
          </p>
        </div>
        <div className="page-date">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div
              className="stat-icon"
              style={{ background: stat.color + "20", color: stat.color }}
            >
              {stat.icon}
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-change positive">
                {stat.change} this month
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Activity</h3>
            <button className="card-action">View All</button>
          </div>
          <div className="activity-list">
            {recentActivity.map((item) => (
              <div key={item.id} className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <div className="activity-user">{item.user}</div>
                  <div className="activity-action">{item.action}</div>
                </div>
                <div className="activity-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
          </div>
          <div className="quick-actions">
            {[
              { label: "Add Organisation", icon: "🏢", path: "/organisations" },
              { label: "Manage Plans", icon: "💳", path: "/plans" },
              { label: "View Reports", icon: "📊", path: "/reports" },
              { label: "Staff Management", icon: "👥", path: "/staffs" },
              { label: "App Users", icon: "📱", path: "/app-users" },
              { label: "Settings", icon: "⚙️", path: "/settings" },
            ].map((action) => (
              <a
                key={action.label}
                href={action.path}
                className="quick-action-btn"
              >
                <span>{action.icon}</span>
                <span>{action.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
