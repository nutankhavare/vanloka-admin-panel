import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";
import { initialUsers } from "./AppUser.types";

const EditUser: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const user = initialUsers.find((u) => u.id === Number(id));

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    organisation: user?.organisation || "",
    status: user?.status || "Active",
  });

  const [error, setError] = useState("");

  if (!user) {
    return (
      <div className="page-container">
        <p>
          User not found{" "}
          <button
            className="rp-back-btn"
            onClick={() => navigate("/app-users")}
          >
            ← Back
          </button>
        </p>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleReset = () => {
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      organisation: user.organisation,
      status: user.status,
    });
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and Email are required");
      return;
    }

    console.log("Updated user:", form);

    navigate("/app-users");
  };

  return (
    <div className="page-container">
      {/* Back Button */}
      <div className="rp-back-bar">
        <button className="rp-back-btn" onClick={() => navigate("/app-users")}>
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">
          <div className="rp-form-header">
            <span className="rp-form-icon">✏️</span>
            <span>EDIT APP USER</span>
          </div>

          {/* User Information */}
          <div className="rp-section">
            <div className="rp-section-title">USER INFORMATION</div>

            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">
                  NAME <span style={{ color: "#ef4444" }}>*</span>
                </label>

                <input
                  className={`form-input ${error ? "input-error" : ""}`}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  EMAIL <span style={{ color: "#ef4444" }}>*</span>
                </label>

                <input
                  className="form-input"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">PHONE</label>

                <input
                  className="form-input"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">ORGANISATION</label>

                <input
                  className="form-input"
                  name="organisation"
                  value={form.organisation}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">STATUS</label>

                <select
                  className="form-input"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Blocked</option>
                </select>
              </div>
            </div>
          </div>

          {error && <div className="input-error-msg">{error}</div>}

          {/* Footer Buttons */}
          <div className="rp-form-footer">
            <button
              className="btn rp-cancel-btn"
              onClick={() => navigate("/app-users")}
            >
              ❌ CANCEL
            </button>

            <button className="btn btn--outline" onClick={handleReset}>
              🔄 RESET
            </button>

            <button className="btn rp-save-btn" onClick={handleSave}>
              💾 UPDATE USER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUser;
