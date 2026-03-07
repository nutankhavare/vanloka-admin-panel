import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { initialTravelers } from "./Traveler.types";

const statusColors: Record<string, string> = {
  Active: "#10b981",
  Inactive: "#ef4444",
};

const ViewTraveler: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const traveler = initialTravelers.find((t) => t.id === Number(id));

  if (!traveler) {
    return (
      <div className="page-container">
        <p>Traveller not found</p>
        <button
          className="btn btn--outline"
          onClick={() => navigate("/travelers")}
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <button
          className="btn btn--outline btn--sm"
          onClick={() => navigate("/travelers")}
        >
          ← Back
        </button>

        <h1 className="page-title">Traveller Profile</h1>
      </div>

      <div
        className="card"
        style={{
          maxWidth: 700,
          margin: "0 auto",
          overflow: "hidden",
        }}
      >
        {/* Profile Header */}
        <div
          style={{
            background: "linear-gradient(135deg,#6366f1,#4f46e5)",
            padding: "2rem",
            textAlign: "center",
            color: "#fff",
          }}
        >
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
            {traveler.name.charAt(0)}
          </div>

          <h2>{traveler.name}</h2>
          <p>{traveler.email}</p>
        </div>

        {/* Details */}
        <div style={{ padding: "1.75rem" }}>
          <Info label="Phone" value={traveler.phone} />
          <Info label="Organisation" value={traveler.organisation} />
          <Info label="Total Trips" value={String(traveler.trips)} />
          <Info label="Last Trip" value={traveler.lastTrip} />
          <Info label="assigned Vehicle" value={traveler.vehicle} />
          <Info label="assigned beacon" value={traveler.beacon} />

          <div style={{ marginTop: "1rem" }}>
            <div className="form-label">Status</div>

            <span
              className="status-badge"
              style={{
                background: statusColors[traveler.status] + "20",
                color: statusColors[traveler.status],
                border: `1px solid ${statusColors[traveler.status]}40`,
              }}
            >
              {traveler.status}
            </span>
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
            onClick={() => navigate("/travelers")}
          >
            Back
          </button>

          <button
            className="btn btn--primary"
            onClick={() => navigate(`/travelers/edit/${traveler.id}`)}
          >
            Edit Traveller
          </button>
        </div>
      </div>
    </div>
  );
};

const Info: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ marginBottom: "1rem" }}>
    <div
      style={{
        fontSize: "0.8rem",
        color: "#6b7280",
        marginBottom: "4px",
      }}
    >
      {label}
    </div>
    <div style={{ fontWeight: 600 }}>{value}</div>
  </div>
);

export default ViewTraveler;
