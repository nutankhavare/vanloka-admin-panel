import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

const AddTraveler: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    organisation: "",
    emergencyContact: "",
    address: "",
    vehicle: "",
    beacon: "",
    status: "Active",
    notes: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      gender: "",
      organisation: "",
      emergencyContact: "",
      address: "",
      vehicle: "",
      beacon: "",
      status: "Active",
      notes: "",
    });
  };

  const handleSave = () => {
    if (!form.name || !form.phone) {
      setError("Name and Phone are required");
      return;
    }

    console.log("Traveler Added:", form);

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
            <span className="rp-form-icon">🧍</span>
            <span>ADD TRAVELLER</span>
          </div>

          {/* BASIC INFORMATION */}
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
                  placeholder="Traveller Name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">EMAIL</label>

                <input
                  className="form-input"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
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
                  placeholder="+91 9876543210"
                />
              </div>

              <div className="form-group">
                <label className="form-label">GENDER</label>

                <select
                  className="form-input"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">ORGANISATION</label>

                <input
                  className="form-input"
                  name="organisation"
                  value={form.organisation}
                  onChange={handleChange}
                  placeholder="Organisation Name"
                />
              </div>
            </div>
          </div>

          {/* EMERGENCY INFORMATION */}
          <div className="rp-section">
            <div className="rp-section-title">EMERGENCY INFORMATION</div>

            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">EMERGENCY CONTACT</label>

                <input
                  className="form-input"
                  name="emergencyContact"
                  value={form.emergencyContact}
                  onChange={handleChange}
                  placeholder="Emergency phone number"
                />
              </div>

              <div className="form-group">
                <label className="form-label">ADDRESS</label>

                <textarea
                  className="form-input"
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Home address"
                />
              </div>
            </div>
          </div>

          {/* ASSIGNMENTS */}
          <div className="rp-section">
            <div className="rp-section-title">DEVICE / VEHICLE ASSIGNMENT</div>

            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">ASSIGNED VEHICLE</label>

                <input
                  className="form-input"
                  name="vehicle"
                  value={form.vehicle}
                  onChange={handleChange}
                  placeholder="Vehicle ID"
                />
              </div>

              <div className="form-group">
                <label className="form-label">ASSIGNED BEACON</label>

                <input
                  className="form-input"
                  name="beacon"
                  value={form.beacon}
                  onChange={handleChange}
                  placeholder="Beacon ID"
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

          {/* NOTES */}
          <div className="rp-section">
            <div className="rp-section-title">NOTES</div>

            <div className="rp-section-body">
              <textarea
                className="form-input"
                name="notes"
                rows={3}
                value={form.notes}
                onChange={handleChange}
                placeholder="Additional notes..."
              />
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

            <button className="btn rp-save-btn" onClick={handleSave}>
              💾 SAVE TRAVELLER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTraveler;
