import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { initialUsers } from "./AppUser.types";

const statusColors: Record<string, string> = {
  Active: "#10b981",
  Inactive: "#f59e0b",
  Blocked: "#ef4444",
};

const ViewUser: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const user = initialUsers.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div className="page-container">
        <p>User not found</p>
        <button
          className="btn btn--outline"
          onClick={() => navigate("/app-users")}
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <button
          className="btn btn--outline btn--sm"
          onClick={() => navigate("/app-users")}
        >
          ← Back
        </button>

        <h1 className="page-title">User Profile</h1>
      </div>

      {/* Profile Card */}
      <div
        className="card"
        style={{
          maxWidth: 650,
          margin: "0 auto",
          overflow: "hidden",
        }}
      >
        {/* Top Banner */}
        <div
          style={{
            background: "linear-gradient(135deg,#6366f1,#4f46e5)",
            padding: "2rem",
            textAlign: "center",
            color: "#fff",
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "#fff",
              color: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              fontWeight: 700,
              margin: "0 auto 1rem",
            }}
          >
            {user.name.charAt(0)}
          </div>

          <h2 style={{ margin: 0 }}>{user.name}</h2>
          <div style={{ opacity: 0.9 }}>{user.email}</div>
        </div>

        {/* Details */}
        <div style={{ padding: "1.75rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem",
            }}
          >
            <Info label="Phone" value={user.phone} />
            <Info label="Organisation" value={user.organisation} />
            <Info label="Joined Date" value={user.joinedDate} />

            <div>
              <div className="form-label">Status</div>
              <span
                className="status-badge"
                style={{
                  background: statusColors[user.status] + "20",
                  color: statusColors[user.status],
                  border: `1px solid ${statusColors[user.status]}40`,
                }}
              >
                {user.status}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            borderTop: "1px solid #eee",
            padding: "1rem",
            display: "flex",
            justifyContent: "flex-end",
            gap: "0.5rem",
          }}
        >
          <button
            className="btn btn--outline"
            onClick={() => navigate("/app-users")}
          >
            Back
          </button>

          <button
            className="btn btn--primary"
            onClick={() => navigate(`/app-users/edit/${user.id}`)}
          >
            Edit User
          </button>
        </div>
      </div>
    </div>
  );
};

const Info: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <div
      style={{
        fontSize: "0.8rem",
        color: "#6b7280",
        marginBottom: "4px",
        fontWeight: 500,
      }}
    >
      {label}
    </div>
    <div style={{ fontWeight: 600 }}>{value}</div>
  </div>
);

export default ViewUser;
