import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

const AddGpsDevice: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    deviceId: "",
    imei: "",
    model: "",
    organisation: "",
    assignedTo: "",
    lat: "",
    lng: "",
    speed: "",
    status: "Stationary",
  });

  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSave = () => {
    if (!form.deviceId || !form.imei || !form.model) {
      setError("Device ID, IMEI and Model are required");
      return;
    }

    console.log("GPS Device Added:", form);

    navigate("/masters/gps-devices");
  };

  const handleReset = () => {
    setForm({
      deviceId: "",
      imei: "",
      model: "",
      organisation: "",
      assignedTo: "",
      lat: "",
      lng: "",
      speed: "",
      status: "Stationary",
    });
    setError("");
  };

  return (
    <div className="page-container">

      <div className="rp-back-bar">
        <button
          className="rp-back-btn"
          onClick={() => navigate("/masters/gps-devices")}
        >
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">

          <div className="rp-form-header">
            <span className="rp-form-icon">📍</span>
            <span>ADD GPS DEVICE</span>
          </div>

          {/* DEVICE INFO */}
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
                  className="form-input"
                  name="deviceId"
                  value={form.deviceId}
                  onChange={handleChange}
                  placeholder="e.g. GPS-2001"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  IMEI <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  className="form-input"
                  name="imei"
                  value={form.imei}
                  onChange={handleChange}
                  placeholder="15 digit IMEI"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  MODEL <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  className="form-input"
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  placeholder="e.g. Teltonika FMB920"
                />
              </div>

            </div>
          </div>

          {/* GPS DETAILS */}
          <div className="rp-section">
            <div className="rp-section-title">
              <span className="rp-section-icon" style={{ color: "#f59e0b" }}>
                ⚙️
              </span>
              GPS DETAILS
            </div>

            <div className="rp-section-body">

              <div className="form-group">
                <label className="form-label">ORGANISATION</label>
                <input
                  className="form-input"
                  name="organisation"
                  value={form.organisation}
                  onChange={handleChange}
                  placeholder="Organisation name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">ASSIGNED TO</label>
                <input
                  className="form-input"
                  name="assignedTo"
                  value={form.assignedTo}
                  onChange={handleChange}
                  placeholder="Vehicle / Driver"
                />
              </div>

              <div className="form-group">
                <label className="form-label">LATITUDE</label>
                <input
                  className="form-input"
                  name="lat"
                  value={form.lat}
                  onChange={handleChange}
                  placeholder="12.9716"
                />
              </div>

              <div className="form-group">
                <label className="form-label">LONGITUDE</label>
                <input
                  className="form-input"
                  name="lng"
                  value={form.lng}
                  onChange={handleChange}
                  placeholder="77.5946"
                />
              </div>

              <div className="form-group">
                <label className="form-label">SPEED</label>
                <input
                  className="form-input"
                  name="speed"
                  value={form.speed}
                  onChange={handleChange}
                  placeholder="km/h"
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
                  <option>Moving</option>
                  <option>Stationary</option>
                  <option>Offline</option>
                </select>
              </div>

            </div>
          </div>

          {error && <div className="input-error-msg">{error}</div>}

          {/* FOOTER */}
          <div className="rp-form-footer">

            <button
              className="btn rp-cancel-btn"
              onClick={() => navigate("/masters/gps-devices")}
            >
              ❌ CANCEL
            </button>

            <button
              className="btn btn--outline"
              onClick={handleReset}
            >
              🔄 RESET
            </button>

            <button
              className="btn rp-save-btn"
              onClick={handleSave}
            >
              💾 SAVE DEVICE
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default AddGpsDevice;
