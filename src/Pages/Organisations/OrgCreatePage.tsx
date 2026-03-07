import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../RolesPermissions/RolesPermissions.css";
import { ORG_TYPES, ORG_TYPE_LABELS } from "./Organisation.types";

const OrgCreatePage: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    type: "OFFICE",
    domain: "",
    regNumber: "",
    city: "",
    state: "",
    email: "",
    phone: "",
    address: "",
    status: "Active",
  });

  const [error, setError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSave = () => {
    if (!form.name || !form.domain || !form.regNumber) {
      setError("Name, Domain and Registration Number are required");
      return;
    }

    console.log("Organisation Created:", form);

    navigate("/organisations");
  };

  const handleReset = () => {
    setForm({
      name: "",
      type: "OFFICE",
      domain: "",
      regNumber: "",
      city: "",
      state: "",
      email: "",
      phone: "",
      address: "",
      status: "Active",
    });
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
            <span className="rp-form-icon">🏢</span>
            <span>CREATE ORGANISATION</span>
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
                  placeholder="Organisation Name"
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
                <label className="form-label">DOMAIN *</label>
                <input
                  className="form-input"
                  name="domain"
                  value={form.domain}
                  onChange={handleChange}
                  placeholder="organisation.localhost"
                />
              </div>

              <div className="form-group">
                <label className="form-label">REGISTRATION NUMBER *</label>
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

          {error && <div className="input-error-msg">{error}</div>}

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

            <button className="btn rp-save-btn" onClick={handleSave}>
              Save Organisation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgCreatePage;
