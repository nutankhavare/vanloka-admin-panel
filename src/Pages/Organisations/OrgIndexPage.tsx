import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import InstitutionCreateForm from "./Forms/InstitutionCreateForm";
import MotorDrivingSchoolCreateForm from "./Forms/MotorDrivingSchoolCreateForm";
import OfficeCreateForm from "./Forms/OfficeCreateForm";
import VendorCreateForm from "./Forms/VendorCreateForm";
import "./Organisation.css";
import {
  ORG_TYPE_LABELS,
  ORG_TYPES,
  Organisation,
  OrgType,
} from "./Organisation.types";

interface OrgIndexPageProps {
  organisations: Organisation[];
}

const OrgIndexPage: React.FC<OrgIndexPageProps> = ({ organisations }) => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | OrgType>("ALL");
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("");

  const methods = useForm();
  const navigate = useNavigate();

  const handleOnboardClick = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedType("");
    methods.reset();
  };

  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedType(event.target.value);
    methods.reset();
  };

  const renderForm = () => {
    if (!selectedType) return null;

    return (
      <FormProvider {...methods}>
        {(() => {
          switch (selectedType) {
            case "office":
              return <OfficeCreateForm />;
            case "institute":
              return <InstitutionCreateForm />;
            case "motor driving":
              return <MotorDrivingSchoolCreateForm />;
            case "vendor":
              return <VendorCreateForm />;
            default:
              return null;
          }
        })()}
      </FormProvider>
    );
  };

  const filtered = organisations.filter((org: Organisation) => {
    const matchSearch =
      org.name.toLowerCase().includes(search.toLowerCase()) ||
      org.domain.toLowerCase().includes(search.toLowerCase()) ||
      org.regNumber.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "ALL" || org.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="page-container">
      <div className="org-top-bar">
        <h1 className="org-title">ORGANISATION MANAGEMENT</h1>
        <button className="org-onboard-btn" onClick={handleOnboardClick}>
          ONBOARD
        </button>
      </div>

      {/* Search & Filter */}
      <div className="org-filter-card">
        <div className="org-filter-header">
          <div className="org-filter-icon">🔍</div>
          SEARCH & FILTER
        </div>
        <div className="org-filter-grid">
          <div>
            <label className="org-filter-label">Search Organisations</label>
            <div className="org-input-wrap">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, domain, or reg number"
              />
            </div>
          </div>
          <div>
            <label className="org-filter-label">Filter by Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as "ALL" | OrgType)}
            >
              <option value="ALL">All</option>
              {ORG_TYPES.map((type) => (
                <option key={type} value={type}>
                  {ORG_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Organisation Table */}
      <div className="org-table-card">
        <table className="org-table">
          <thead>
            <tr>
              <th>Organisation Name</th>
              <th>Type</th>
              <th>Domain</th>
              <th>Registration Number</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((org) => (
              <tr key={org.id}>
                <td>
                  <div className="org-name-cell">{org.name}</div>
                  <div className="org-location-cell">
                    {org.city}, {org.state}
                  </div>
                </td>
                <td>
                  <span className="org-type-badge">
                    🏢 {org.type.replace(/_/g, " ")}
                  </span>
                </td>
                <td>
                  <span className="org-domain-tag">{org.domain}</span>
                </td>
                <td className="org-reg-text">{org.regNumber}</td>
                <td>
                  <span
                    className={`org-status-badge ${
                      org.status === "Active"
                        ? "org-status-active"
                        : "org-status-inactive"
                    }`}
                  >
                    {org.status}
                  </span>
                </td>
                <td>
                  <div className="org-action-btns">
                    <button
                      className="org-action-view"
                      onClick={() => navigate(`/organisations/${org.id}`)}
                      title="View Details"
                    >
                      👁
                    </button>
                    <button
                      className="org-action-edit"
                      onClick={() => navigate(`/organisations/edit/${org.id}`)}
                      title="Edit Organisation"
                    >
                      ✏
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="org-empty-tab">
            <div className="org-empty-tab-icon">🏢</div>
            <div style={{ fontWeight: 600, marginBottom: "0.375rem" }}>
              No organisations found
            </div>
            <div style={{ fontSize: "0.8rem" }}>
              Try adjusting your search or filter criteria.
            </div>
          </div>
        )}
      </div>

      {/* Onboarding Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div
            className="modal-content"
            style={{
              maxWidth: "800px",
              width: "95%",
              maxHeight: "90vh",
              overflow: "auto",
            }}
          >
            <div className="modal-header">
              <h3>Onboard New Organisation</h3>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Select Organisation Type</label>
                <select
                  value={selectedType}
                  onChange={handleTypeChange}
                  className="form-input"
                >
                  <option value="">Select Type</option>
                  <option value="office">Office</option>
                  <option value="institute">Institute</option>
                  <option value="motor driving">Motor Driving School</option>
                  <option value="vendor">Vendor</option>
                </select>
              </div>
              {selectedType && <div className="mt-6">{renderForm()}</div>}
            </div>
            <div className="modal-footer">
              <button className="modal-cancel-btn" onClick={handleCloseModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrgIndexPage;
