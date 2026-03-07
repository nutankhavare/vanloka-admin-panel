import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";
import { ORG_TYPES, ORG_TYPE_LABELS } from "./Organisation.types";

const OrgEditPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "VANLOKA TECHNOLOGIES",
    type: "OFFICE",
    domain: "vanloka.localhost",
    regNumber: "UDYAM-73736637",
    city: "Belagavi",
    state: "Karnataka",
    email: "admin@vanloka.com",
    phone: "+91 9876543210",
    address: "123 Tech Park, Belagavi",
    status: "Active",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setForm({
      name: "VANLOKA TECHNOLOGIES",
      type: "OFFICE",
      domain: "vanloka.localhost",
      regNumber: "UDYAM-73736637",
      city: "Belagavi",
      state: "Karnataka",
      email: "admin@vanloka.com",
      phone: "+91 9876543210",
      address: "123 Tech Park, Belagavi",
      status: "Active",
    });
  };

  const handleUpdate = () => {
    console.log("Organisation Updated:", form);
    navigate("/organisations");
  };

  return (
    <div className="page-container">
      {/* Back */}
      <div className="rp-back-bar">
        <button
          className="rp-back-btn"
          onClick={() => navigate("/organisations")}
        >
          ← BACK
        </button>
      </div>

      <div className="rp-form-wrapper">
        <div className="rp-form-card">
          <div className="rp-form-header">
            <span className="rp-form-icon">✏️</span>
            <span>EDIT ORGANISATION</span>
          </div>

          <div className="rp-section">
            <div className="rp-section-title">ORGANISATION INFORMATION</div>

            <div className="rp-section-body">
              <div className="form-group">
                <label className="form-label">ORGANISATION NAME *</label>
                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">TYPE</label>
                <select
                  className="form-input"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  {ORG_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {ORG_TYPE_LABELS[t]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">DOMAIN</label>
                <input
                  className="form-input"
                  name="domain"
                  value={form.domain}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">REGISTRATION NUMBER</label>
                <input
                  className="form-input"
                  name="regNumber"
                  value={form.regNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">CITY</label>
                <input
                  className="form-input"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">STATE</label>
                <input
                  className="form-input"
                  name="state"
                  value={form.state}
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
                <label className="form-label">PHONE</label>
                <input
                  className="form-input"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">ADDRESS</label>
                <textarea
                  className="form-input"
                  rows={3}
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="rp-form-footer">
            <button
              className="btn rp-cancel-btn"
              onClick={() => navigate("/organisations")}
            >
              Cancel
            </button>

            <button className="btn btn--outline" onClick={handleReset}>
              Reset
            </button>

            <button className="btn rp-save-btn" onClick={handleUpdate}>
              Update Organisation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgEditPage;
