import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

const EditGpsDevice: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    deviceId: `GPS-${id}`,
    imei: "352094081234567",
    model: "Teltonika FMB920",
    organisation: "TechCorp",
    assignedTo: "Vehicle 1",
    lat: "12.9716",
    lng: "77.5946",
    speed: "0",
    status: "Stationary",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log("Updated GPS Device:", form);
    navigate("/masters/gps-devices");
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
            <span className="rp-form-icon">✏️</span>
            <span>EDIT GPS DEVICE</span>
          </div>

          <div className="rp-section">
            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">DEVICE ID</label>
                <input
                  className="form-input"
                  name="deviceId"
                  value={form.deviceId}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">IMEI</label>
                <input
                  className="form-input"
                  name="imei"
                  value={form.imei}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">MODEL</label>
                <input
                  className="form-input"
                  name="model"
                  value={form.model}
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
                <label className="form-label">ASSIGNED TO</label>
                <input
                  className="form-input"
                  name="assignedTo"
                  value={form.assignedTo}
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
                  <option>Moving</option>
                  <option>Stationary</option>
                  <option>Offline</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rp-form-footer">
            <button
              className="btn btn--outline"
              onClick={() => navigate("/masters/gps-devices")}
            >
              Cancel
            </button>

            <button className="btn rp-save-btn" onClick={handleSave}>
              💾 SAVE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditGpsDevice;
