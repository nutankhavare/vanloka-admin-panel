import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

const EditBeaconDevice: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    deviceId: `BCN-${id}`,
    name: `Beacon ${id}`,
    macAddress: "AA:BB:CC:DD:EE:FF",
    organisation: "TechCorp",
    battery: "80",
    status: "Online",
    description: "Beacon device used for indoor tracking",
  });

  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSave = (e: any) => {
    e.preventDefault();

    if (!form.deviceId || !form.name || !form.macAddress) {
      setError("Device ID, Name and MAC Address are required");
      return;
    }

    console.log("Beacon Device Updated:", form);

    navigate("/masters/beacon-devices");
  };

  const handleReset = () => {
    setForm({
      deviceId: "",
      name: "",
      macAddress: "",
      organisation: "",
      battery: "",
      status: "Online",
      description: "",
    });
    setError("");
  };

  return (
    <div className="page-container">

      <div className="rp-back-bar">
        <button
          type="button"
          className="rp-back-btn"
          onClick={() => navigate("/masters/beacon-devices")}
        >
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">

          <div className="rp-form-header">
            <span className="rp-form-icon">✏️</span>
            <span>EDIT BEACON DEVICE</span>
          </div>

          <form onSubmit={handleSave}>

          {/* DEVICE INFORMATION */}
          <div className="rp-section">
            <div className="rp-section-title">
              <span className="rp-section-icon" style={{ color: "#ef4444" }}>
                📋
              </span>
              DEVICE INFORMATION
            </div>

            <div className="rp-section-body">

              <div className="form-group">
                <label className="form-label">
                  DEVICE ID <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  className={`form-input ${error ? "input-error" : ""}`}
                  name="deviceId"
                  value={form.deviceId}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  DEVICE NAME <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  MAC ADDRESS <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  className="form-input"
                  name="macAddress"
                  value={form.macAddress}
                  onChange={handleChange}
                />
              </div>

            </div>
          </div>

          {/* DEVICE DETAILS */}
          <div className="rp-section">
            <div className="rp-section-title">
              <span className="rp-section-icon" style={{ color: "#f59e0b" }}>
                ⚙️
              </span>
              DEVICE DETAILS
            </div>

            <div className="rp-section-body">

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
                <label className="form-label">BATTERY LEVEL (%)</label>
                <input
                  className="form-input"
                  type="number"
                  name="battery"
                  value={form.battery}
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
                  <option>Online</option>
                  <option>Offline</option>
                  <option>Low Battery</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">DESCRIPTION</label>
                <textarea
                  className="form-input"
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

            </div>
          </div>

          {error && <div className="input-error-msg">{error}</div>}

          {/* FOOTER */}
          <div className="rp-form-footer">

            <button
              type="button"
              className="btn rp-cancel-btn"
              onClick={() => navigate("/masters/beacon-devices")}
            >
              ❌ CANCEL
            </button>

            <button
              type="button"
              className="btn btn--outline"
              onClick={handleReset}
            >
              🔄 RESET
            </button>

            <button
              type="submit"
              className="btn rp-save-btn"
            >
              💾 UPDATE DEVICE
            </button>

          </div>

          </form>

        </div>
      </div>
    </div>
  );
};

export default EditBeaconDevice;