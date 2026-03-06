import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | OrgType>("ALL");

  const filtered = organisations.filter((org) => {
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
        <button
          className="org-onboard-btn"
          onClick={() => navigate("/organisations/create")}
        >
          ONBOARD
        </button>
      </div>

      {/* Search & Filter */}
      <div className="org-filter-card">
        <div className="org-filter-header">
          <div className="org-filter-icon">🔍</div>
          SEARCH &amp; FILTER
        </div>
        <div className="org-filter-grid">
          <div>
            <label className="org-filter-label">Search Organisations</label>
            <div className="org-input-wrap">
              <span className="org-input-icon">🔍</span>
              <input
                className="org-search-input"
                placeholder="Name, Domain, Reg No..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="org-filter-label">Filter By Type</label>
            <div className="org-input-wrap">
              <span className="org-input-icon">▼</span>
              <select
                className="org-select"
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as "ALL" | OrgType)
                }
              >
                <option value="ALL">ALL</option>
                {ORG_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {ORG_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="org-table-card">
        <table className="org-table">
          <thead>
            <tr>
              <th>S.NO</th>
              <th>TYPE</th>
              <th>ORGANIZATION NAME</th>
              <th>DOMAIN</th>
              <th>REG. NUMBER</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: "2.5rem",
                    color: "var(--text-secondary)",
                  }}
                >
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
                    <div className="org-action-btns">
                      <button
                        className="org-action-btn org-action-view"
                        title="View"
                        onClick={() =>
                          navigate(`/organisations/view/${org.id}`)
                        }
                      >
                        👁️
                      </button>
                      <button
                        className="org-action-btn org-action-edit"
                        title="Edit"
                        onClick={() =>
                          navigate(`/organisations/edit/${org.id}`)
                        }
                      >
                        ✏️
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
