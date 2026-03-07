import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Organisation.css";
import {
  initialOrganisations,
  ORG_TYPE_LABELS,
  ORG_TYPES,
  Organisation,
  OrgType,
} from "./Organisation.types";

const OrgIndexPage: React.FC = () => {
  const navigate = useNavigate();

  const [organisations, setOrganisations] =
    useState<Organisation[]>(initialOrganisations);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | OrgType>("ALL");

  const filtered = organisations.filter((org) => {
    const searchText = search.toLowerCase();

    const matchSearch =
      org.name.toLowerCase().includes(searchText) ||
      org.domain.toLowerCase().includes(searchText) ||
      org.regNumber.toLowerCase().includes(searchText);

    const matchType = typeFilter === "ALL" || org.type === typeFilter;

    return matchSearch && matchType;
  });

  const deleteOrganisation = (id: number) => {
    if (window.confirm("Delete this organisation?")) {
      setOrganisations((prev) => prev.filter((org) => org.id !== id));
    }
  };

  return (
    <div className="page-container">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Organisation Management</h1>
          <p className="page-subtitle">
            Manage organisations and their details
          </p>
        </div>

        <button
          className="btn btn--primary"
          onClick={() => navigate("/organisations/create")}
        >
          ONBOARD
        </button>
      </div>

      {/* SEARCH + FILTER */}
      <div className="card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search name, domain or reg number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="filter-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "ALL" | OrgType)}
          >
            <option value="ALL">All Types</option>

            {ORG_TYPES.map((t) => (
              <option key={t} value={t}>
                {ORG_TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </div>

        {/* TABLE */}

        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Type</th>
              <th>Organisation</th>
              <th>Domain</th>
              <th>Reg Number</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="table-empty">
                  No organisations found
                </td>
              </tr>
            ) : (
              filtered.map((org, index) => (
                <tr key={org.id}>
                  <td>{index + 1}</td>

                  <td>
                    <span className="org-type-badge">
                      🏢 {org.type.replace(/_/g, " ")}
                    </span>
                  </td>

                  <td>
                    <div className="org-name-cell">{org.name}</div>
                    <div className="org-location-cell">
                      {org.city}, {org.state}
                    </div>
                  </td>

                  <td>
                    <span className="org-domain-tag">{org.domain}</span>
                  </td>

                  <td>
                    <span className="org-reg-text">{org.regNumber}</span>
                  </td>

                  <td>
                    <span
                      className="status-badge"
                      style={{
                        background:
                          org.status === "Active" ? "#10b98120" : "#ef444420",
                        color: org.status === "Active" ? "#10b981" : "#ef4444",
                      }}
                    >
                      {org.status}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        className="action-btn action-btn--view"
                        onClick={() =>
                          navigate(`/organisations/view/${org.id}`)
                        }
                      >
                        View
                      </button>

                      <button
                        className="action-btn action-btn--edit"
                        onClick={() =>
                          navigate(`/organisations/edit/${org.id}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="action-btn action-btn--delete"
                        onClick={() => deleteOrganisation(org.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrgIndexPage;
