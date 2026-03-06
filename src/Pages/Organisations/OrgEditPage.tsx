import React from "react";
import { useNavigate } from "react-router-dom";
import "./Organisation.css";

// Form fields will be added later — placeholder for now
const OrgEditPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <div className="org-back-bar">
        <button
          className="org-back-btn"
          onClick={() => navigate("/organisations")}
        >
          ← BACK
        </button>
      </div>
      <div
        style={{
          textAlign: "center",
          padding: "4rem",
          color: "var(--text-secondary)",
        }}
      >
        <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✏️</div>
        <div style={{ fontWeight: 600 }}>
          Edit Organisation — Form coming soon
        </div>
      </div>
    </div>
  );
};

export default OrgEditPage;
