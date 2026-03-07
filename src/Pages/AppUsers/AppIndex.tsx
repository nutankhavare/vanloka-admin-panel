import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "../../Components/Table/Pagination";
import Table, { Column } from "../../Components/Table/Table";

interface AppUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  status: "Active" | "Inactive" | "Blocked";
  joinedDate: string;
  lastActive: string;
  device: "Android" | "iOS";
}

const mockData: AppUser[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: [
    "Rahul Sharma",
    "Priya Mehta",
    "Amit Kumar",
    "Sunita Patel",
    "Vijay Singh",
  ][i % 5],
  email: `user${i + 1}@example.com`,
  phone: `+91 ${9800000000 + i}`,
  organisation: ["TechCorp", "InfoSys", "Wipro", "HCL", "TCS"][i % 5],
  joinedDate: new Date(2024, i % 12, (i % 28) + 1).toLocaleDateString("en-IN"),
  lastActive: `${Math.floor(Math.random() * 60)} min ago`,
  device: i % 2 === 0 ? "Android" : "iOS",
  status: ["Active", "Active", "Inactive", "Active", "Blocked"][
    i % 5
  ] as AppUser["status"],
}));

const statusColors = {
  Active: "#10b981",
  Inactive: "#f59e0b",
  Blocked: "#ef4444",
};

const AppIndex: React.FC = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState(mockData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);

  const perPage = 10;

  const deleteUser = (id: number) => {
    if (window.confirm("Delete this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const filtered = users
    .filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((u) => (statusFilter === "All" ? true : u.status === statusFilter));

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<AppUser>[] = [
    { key: "id", label: "#", width: "50px" },

    {
      key: "name",
      label: "User",
      render: (_, row) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#6366f1",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.8rem",
              fontWeight: 600,
            }}
          >
            {row.name.charAt(0)}
          </div>

          <div>
            <div style={{ fontWeight: 600 }}>{row.name}</div>
            <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>
              {row.email}
            </div>
          </div>
        </div>
      ),
    },

    { key: "phone", label: "Phone" },

    { key: "organisation", label: "Organisation" },

    {
      key: "device",
      label: "Device",
      render: (val) => (
        <span>{val === "Android" ? "🤖 Android" : "🍎 iOS"}</span>
      ),
    },

    { key: "lastActive", label: "Last Active" },

    {
      key: "status",
      label: "Status",
      render: (val) => (
        <span
          className="status-badge"
          style={{
            background: statusColors[val as AppUser["status"]] + "20",
            color: statusColors[val as AppUser["status"]],
            border: `1px solid ${statusColors[val as AppUser["status"]]}40`,
          }}
        >
          {String(val)}
        </span>
      ),
    },

    {
      key: "actions",
      label: "Actions",
      render: (_, row) => (
        <div className="table-actions">
          <button
            className="action-btn action-btn--view"
            onClick={() => navigate(`/app-users/view/${row.id}`)}
          >
            View
          </button>

          <button
            className="action-btn action-btn--edit"
            onClick={() => navigate(`/app-users/edit/${row.id}`)}
          >
            Edit
          </button>

          <button
            className="action-btn action-btn--delete"
            onClick={() => deleteUser(row.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">App Users</h1>
          <p className="page-subtitle">
            {filtered.length} users registered through the mobile app
          </p>
        </div>
      </div>

      <div className="card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search users..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Blocked">Blocked</option>
          </select>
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
    </div>
  );
};

export default AppIndex;
