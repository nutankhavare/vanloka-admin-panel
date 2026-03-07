import React, { useState } from "react";
import Pagination from "../../Components/Table/Pagination";
import Table, { Column } from "../../Components/Table/Table";
import "./GpsDevices.css";
interface GpsDevice {
  id: number;
  deviceId: string;
  imei: string;
  model: string;
  organisation: string;
  assignedTo: string;
  battery: number;
  signal: number;
  status: "Moving" | "Stationary" | "Offline";
  lastUpdate: string;
}

const mockGps: GpsDevice[] = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  deviceId: `VN-${9900 + i}`,
  imei: `8642210${100 + i}`,
  model: ["Teltonika FMB920", "Queclink GL300"][i % 2],
  organisation: ["Logistics Pro", "Urban Fleet"][i % 2],
  assignedTo:
    i % 4 === 0
      ? "Unassigned"
      : ["Robert Fox", "Sarah Jenkins", "David Chen"][i % 3],
  battery: Math.floor(Math.random() * 100),
  signal: Math.floor(Math.random() * 4),
  status: i % 5 === 0 ? "Offline" : i % 3 === 0 ? "Stationary" : "Moving",
  lastUpdate: "2 mins ago",
}));

const statusColors: Record<string, string> = {
  Moving: "#10b981",
  Stationary: "#f59e0b",
  Offline: "#ef4444",
};

const GpsDevices: React.FC = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = mockGps.filter(
    (g) =>
      g.deviceId.toLowerCase().includes(search.toLowerCase()) ||
      g.assignedTo.toLowerCase().includes(search.toLowerCase()),
  );

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<GpsDevice>[] = [
    { key: "deviceId", label: "DEVICE ID" },
    { key: "assignedTo", label: "ASSIGNED TO" },

    {
      key: "battery",
      label: "BATTERY",
      render: (val) => (
        <div className="battery-bar">
          <div className="battery-fill" style={{ width: `${val}%` }} />
          <span>{val}%</span>
        </div>
      ),
    },

    {
      key: "status",
      label: "STATUS",
      render: (val) => (
        <span
          className="status-badge"
          style={{
            background: statusColors[val] + "20",
            color: statusColors[val],
          }}
        >
          {val}
        </span>
      ),
    },

    { key: "lastUpdate", label: "LAST UPDATE" },
  ];

  return (
    <div className="gps-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>GPS Devices</h1>
          <p>Manage GPS trackers across your fleet in real time.</p>
        </div>

        <div className="header-actions">
          <button className="btn">Import</button>
          <button className="btn btn-primary">+ Add GPS Device</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <p>Total GPS Devices</p>
          <h2>1,240</h2>
        </div>

        <div className="stat-card">
          <p>Active Devices</p>
          <h2>1,180</h2>
        </div>

        <div className="stat-card">
          <p>Assigned Devices</p>
          <h2>950</h2>
        </div>

        <div className="stat-card">
          <p>Offline Devices</p>
          <h2>45</h2>
        </div>

        <div className="stat-card critical">
          <p>Low Battery</p>
          <h2>12</h2>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <input
          placeholder="Search Device ID, IMEI, or Traveller..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select>
          <option>Organisation: All</option>
        </select>

        <select>
          <option>Status: All</option>
          <option>Moving</option>
          <option>Stationary</option>
          <option>Offline</option>
        </select>

        <select>
          <option>Assignment: All</option>
        </select>
      </div>

      {/* MAIN GRID */}
      <div className="gps-layout">
        {/* TABLE */}
        <div className="table-card">
          <div className="table-actions-bar">
            <span>3 Selected</span>

            <button>Assign</button>
            <button>Disable</button>
            <button>Export</button>
          </div>

          <Table columns={columns} data={paginated} />

          <Pagination
            currentPage={page}
            totalPages={Math.ceil(filtered.length / perPage)}
            onPageChange={setPage}
            totalItems={filtered.length}
            itemsPerPage={perPage}
          />
        </div>

        {/* RIGHT PANEL */}
        <div className="side-panel">
          {/* MAP */}
          <div className="card">
            <h3>Device Location Map</h3>

            <div className="map-placeholder">Map View</div>
          </div>

          {/* QUICK DETAILS */}
          <div className="card">
            <h3>Quick Details</h3>

            <p>
              <strong>Model</strong>
            </p>
            <p>Teltonika FMB920</p>

            <p>
              <strong>Last Sync</strong>
            </p>
            <p>2 mins ago</p>

            <p>
              <strong>Uptime</strong>
            </p>
            <p>14d 06h</p>

            <button className="btn btn-primary">View Full Analytics</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GpsDevices;
