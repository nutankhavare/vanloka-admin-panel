import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

const ViewBeaconDevice: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const device = {
    deviceId: `BCN-${id}`,
    name: `Beacon ${id}`,
    macAddress: "AA:BB:CC:DD:EE:FF",
    organisation: "TechCorp",
    battery: "80%",
    status: "Online",
    description: "Beacon device used for indoor tracking",
  };

  return (
    <div className="page-container">

      <div className="rp-back-bar">
        <button
          className="rp-back-btn"
          onClick={() => navigate("/masters/beacon-devices")}
        >
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">

          <div className="rp-form-header">
            <span className="rp-form-icon">📡</span>
            <span>BEACON DEVICE DETAILS</span>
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

              <div className="rp-view-row">
                <div className="rp-view-label">DEVICE ID</div>
                <div className="rp-view-value">{device.deviceId}</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">DEVICE NAME</div>
                <div className="rp-view-value">{device.name}</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">MAC ADDRESS</div>
                <div className="rp-view-value">{device.macAddress}</div>
              </div>

            </div>
          </div>

          {/* DEVICE STATUS */}
          <div className="rp-section">
            <div className="rp-section-title">
              <span className="rp-section-icon" style={{ color: "#f59e0b" }}>
                ⚙️
              </span>
              DEVICE STATUS
            </div>

            <div className="rp-section-body">

              <div className="rp-view-row">
                <div className="rp-view-label">ORGANISATION</div>
                <div className="rp-view-value">{device.organisation}</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">BATTERY</div>
                <div className="rp-view-value">{device.battery}</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">STATUS</div>
                <div className="rp-view-value">
                  <span className="rp-role-chip">{device.status}</span>
                </div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">DESCRIPTION</div>
                <div className="rp-view-value">{device.description}</div>
              </div>

            </div>
          </div>

          {/* FOOTER */}
          <div className="rp-form-footer">

            <button
              className="btn btn--outline"
              onClick={() => navigate("/masters/beacon-devices")}
            >
              BACK
            </button>

            <button
              className="btn btn--primary"
              onClick={() => navigate(`/masters/beacon-devices/edit/${id}`)}
            >
              ✏️ EDIT DEVICE
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewBeaconDevice;