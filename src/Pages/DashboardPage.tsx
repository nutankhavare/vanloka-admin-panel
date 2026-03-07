import React from "react";
import { useAuth } from "../Context/AuthContext";
import "./dashboard.css";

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
      <div className="dashboard-header">
        <h1 className="page-title">DASHBOARD</h1>
      </div>
      <div className="dashboard-top-row">
        <div className="dashboard-card dashboard-card-vehicles">
          <div className="dashboard-card-label">TOTAL VEHICLES</div>
          <div className="dashboard-card-value">0</div>
        </div>
        <div className="dashboard-card dashboard-card-status">
          <div className="dashboard-card-label">SYSTEM STATUS</div>
          <div
            className="dashboard-card-value"
            style={{ color: "#22c55e", fontWeight: 700 }}
          >
            ONLINE
          </div>
        </div>
        <button className="dashboard-refresh-btn">REFRESH</button>
      </div>
      <div className="dashboard-main-row">
        <div className="dashboard-map-panel">
          <div className="dashboard-map">
            {/* Map background placeholder */}
            <div className="dashboard-map-bg">
              <img
                src="https://maps.googleapis.com/maps/api/staticmap?center=Chicago,IL&zoom=12&size=600x400&maptype=roadmap&key=YOUR_API_KEY"
                alt="Map"
                style={{ width: "100%", height: "100%", opacity: 0.2 }}
              />
            </div>
            <div className="dashboard-map-overlay">
              <div className="dashboard-map-no-vehicles">
                <div className="dashboard-map-no-vehicles-title">
                  NO VEHICLES ACTIVE
                </div>
                <div className="dashboard-map-no-vehicles-desc">
                  Your fleet seems to be offline or empty.
                  <br />
                  Connect a device to start tracking.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="dashboard-side-panel">
          <div className="dashboard-select-vehicle">
            <div className="dashboard-select-vehicle-icon">⚙️</div>
            <div className="dashboard-select-vehicle-title">
              SELECT A VEHICLE
            </div>
            <div className="dashboard-select-vehicle-desc">
              Click on a vehicle on the map to view real-time location and
              status details.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
