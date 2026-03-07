import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";
import { initialTravelers } from "./Traveler.types";

const EditTraveler: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const traveler = initialTravelers.find((t) => t.id === Number(id));

  const [form, setForm] = useState({
    name: traveler?.name || "",
    email: traveler?.email || "",
    phone: traveler?.phone || "",
    organisation: traveler?.organisation || "",
    emergencyContact: "",
    address: "",
    vehicle: "",
    beacon: "",
    status: traveler?.status || "Active",
    notes: "",
  });

  const [error, setError] = useState("");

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

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleReset = () => {
    setForm({
      name: traveler.name,
      email: traveler.email,
      phone: traveler.phone,
      organisation: traveler.organisation,
      emergencyContact: "",
      address: "",
      vehicle: "",
      beacon: "",
      status: traveler.status,
      notes: "",
    });
  };

  const handleUpdate = () => {
    if (!form.name || !form.phone) {
      setError("Name and Phone are required");
      return;
    }

    console.log("Traveler Updated:", form);

    navigate("/travelers");
  };

  return (
    <div className="page-container">
      <div className="rp-back-bar">
        <button className="rp-back-btn" onClick={() => navigate("/travelers")}>
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">
          <div className="rp-form-header">
            <span className="rp-form-icon">✏️</span>
            <span>EDIT TRAVELLER</span>
          </div>

          {/* BASIC INFO */}
          <div className="rp-section">
            <div className="rp-section-title">BASIC INFORMATION</div>

            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">
                  NAME <span style={{ color: "#ef4444" }}>*</span>
                </label>

                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">EMAIL</label>

                <input
                  className="form-input"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  PHONE <span style={{ color: "#ef4444" }}>*</span>
                </label>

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
            </div>
          </div>

          {/* ASSIGNMENTS */}
          <div className="rp-section">
            <div className="rp-section-title">VEHICLE / DEVICE ASSIGNMENT</div>

            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">ASSIGNED VEHICLE</label>

                <input
                  className="form-input"
                  name="vehicle"
                  value={form.vehicle}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">ASSIGNED BEACON</label>

                <input
                  className="form-input"
                  name="beacon"
                  value={form.beacon}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* STATUS */}
          <div className="rp-section">
            <div className="rp-section-title">ACCOUNT STATUS</div>

            <div className="rp-section-body">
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
                </select>
              </div>
            </div>
          </div>

          {error && <div className="input-error-msg">{error}</div>}

          {/* FOOTER */}
          <div className="rp-form-footer">
            <button
              className="btn rp-cancel-btn"
              onClick={() => navigate("/travelers")}
            >
              ❌ CANCEL
            </button>

            <button className="btn btn--outline" onClick={handleReset}>
              🔄 RESET
            </button>

            <button className="btn rp-save-btn" onClick={handleUpdate}>
              💾 UPDATE TRAVELLER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTraveler;
