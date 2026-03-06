import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ALL_PERMISSIONS, Role } from "./types";

interface AddRoleProps {
  onAdd: (role: Omit<Role, "id" | "createdAt">) => void;
}

const AddRole: React.FC<AddRoleProps> = ({ onAdd }) => {
  const navigate = useNavigate();
  const [roleName, setRoleName] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");

  const togglePermission = (perm: string) => {
    setSelected((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm],
    );
  };

  const selectAll = () => {
    setSelected(
      selected.length === ALL_PERMISSIONS.length ? [] : [...ALL_PERMISSIONS],
    );
  };

  const handleSave = () => {
    if (!roleName.trim()) {
      setError("Role name is required");
      return;
    }
    onAdd({ name: roleName.trim().toUpperCase(), permissions: selected });
    navigate("/roles-permissions");
  };

  return (
    <div className="page-container">
      <div className="rp-back-bar">
        <button
          className="rp-back-btn"
          onClick={() => navigate("/roles-permissions")}
        >
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">
          <div className="rp-form-header">
            <span className="rp-form-icon">👤</span>
            <span>ADD NEW ROLE</span>
          </div>

          <div className="rp-section">
            <div className="rp-section-title">
              <span className="rp-section-icon" style={{ color: "#ef4444" }}>
                🛡️
              </span>
              ROLE INFORMATION
            </div>
            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">
                  ROLE NAME <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  className={`form-input ${error ? "input-error" : ""}`}
                  placeholder="e.g. Content Manager"
                  value={roleName}
                  onChange={(e) => {
                    setRoleName(e.target.value);
                    setError("");
                  }}
                />
                {error && <div className="input-error-msg">{error}</div>}
                <div className="input-hint">
                  Use a descriptive name. This will be displayed in user
                  profiles.
                </div>
              </div>
            </div>
          </div>

          <div className="rp-section">
            <div
              className="rp-section-title"
              style={{ justifyContent: "space-between" }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <span className="rp-section-icon" style={{ color: "#f59e0b" }}>
                  🔑
                </span>
                PERMISSIONS
              </div>
              <button className="rp-select-all-btn" onClick={selectAll}>
                {selected.length === ALL_PERMISSIONS.length
                  ? "DESELECT ALL"
                  : "SELECT ALL"}
              </button>
            </div>
            <div className="rp-section-body">
              <div className="rp-perms-grid">
                {ALL_PERMISSIONS.map((perm) => (
                  <label key={perm} className="rp-perm-checkbox">
                    <input
                      type="checkbox"
                      checked={selected.includes(perm)}
                      onChange={() => togglePermission(perm)}
                    />
                    <span className="rp-perm-label">
                      {perm.replace(/_/g, " ")}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="rp-form-footer">
            <button className="btn rp-save-btn" onClick={handleSave}>
              💾 SAVE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRole;
