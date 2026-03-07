import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "../../Components/Table/Pagination";
import Table, { Column } from "../../Components/Table/Table";
import { Traveler, initialTravelers } from "./Traveler.types";

const TravelersIndex: React.FC = () => {
  const navigate = useNavigate();

  const [travelers, setTravelers] = useState<Traveler[]>(initialTravelers);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 10;

  const deleteTraveler = (id: number) => {
    if (window.confirm("Delete this traveller?")) {
      setTravelers((prev) => prev.filter((t) => t.id !== id));
      setPage(1);
    }
  };

  const filtered = travelers.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase()) ||
      t.phone.includes(search),
  );

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<Traveler>[] = [
    { key: "id", label: "#", width: "60px" },

    { key: "name", label: "Name" },

    { key: "email", label: "Email" },

    { key: "phone", label: "Phone" },

    { key: "organisation", label: "Organisation" },

    { key: "trips", label: "Trips" },

    { key: "lastTrip", label: "Last Trip" },

    {
      key: "status",
      label: "Status",
      render: (val) => (
        <span
          className="status-badge"
          style={{
            background: val === "Active" ? "#10b98120" : "#ef444420",
            color: val === "Active" ? "#10b981" : "#ef4444",
          }}
        >
          {String(val)}
        </span>
      ),
    },

    {
      key: "actions",
      label: "Actions",
      render: (_, row) => (
        <div className="table-actions">
          <button
            className="action-btn action-btn--view"
            onClick={() => navigate(`/travelers/view/${row.id}`)}
          >
            View
          </button>

          <button
            className="action-btn action-btn--edit"
            onClick={() => navigate(`/travelers/edit/${row.id}`)}
          >
            Edit
          </button>

          <button
            className="action-btn action-btn--delete"
            onClick={() => deleteTraveler(row.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Travellers</h1>
          <p className="page-subtitle">
            {filtered.length} registered travellers
          </p>
        </div>

        <button
          className="btn btn--primary"
          onClick={() => navigate("/travelers/add")}
        >
          + Add Traveller
        </button>
      </div>

      <div className="card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="Search travellers..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <Table columns={columns} data={paginated} />

        <Pagination
          currentPage={page}
          totalPages={Math.ceil(filtered.length / perPage)}
          onPageChange={setPage}
          totalItems={filtered.length}
          itemsPerPage={perPage}
        />
      </div>
    </div>
  );
};

export default TravelersIndex;
