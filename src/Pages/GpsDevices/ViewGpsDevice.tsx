import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";

const ViewGpsDevice: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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
            <span>VIEW GPS DEVICE</span>
          </div>

          <div className="rp-section">
            <div className="rp-section-title">DEVICE INFORMATION</div>

            <div className="rp-section-body">
              <div className="rp-view-row">
                <div className="rp-view-label">DEVICE ID</div>
                <div className="rp-view-value">GPS-{id}</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">MODEL</div>
                <div className="rp-view-value">Teltonika FMB920</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">IMEI</div>
                <div className="rp-view-value">352094081234567</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">ORGANISATION</div>
                <div className="rp-view-value">TechCorp</div>
              </div>

              <div className="rp-view-row">
                <div className="rp-view-label">ASSIGNED TO</div>
                <div className="rp-view-value">Vehicle 1</div>
              </div>
            </div>
          </div>

          <div className="rp-form-footer">
            <button
              className="btn btn--outline"
              onClick={() => navigate("/masters/gps-devices")}
            >
              Back
            </button>

            <button
              className="btn rp-save-btn"
              onClick={() => navigate(`/masters/gps-devices/edit/${id}`)}
            >
              ✏️ EDIT DEVICE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewGpsDevice;
