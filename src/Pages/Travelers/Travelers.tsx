import React, { useState } from 'react';
import Table, { Column } from '../../Components/Table/Table';
import Pagination from '../../Components/Table/Pagination';

interface Traveler {
  id: number;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  trips: number;
  status: 'Active' | 'Inactive';
  lastTrip: string;
}

const mockTravelers: Traveler[] = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  name: ['Anjali Shah', 'Dev Kapoor', 'Nisha Reddy', 'Rajan Shetty', 'Pooja Gupta'][i % 5] + ` ${i + 1}`,
  email: `traveler${i + 1}@mail.com`,
  phone: `+91 ${9500000000 + i}`,
  organisation: ['TechCorp', 'InfoSys', 'Wipro', 'HCL', 'TCS'][i % 5],
  trips: Math.floor(Math.random() * 50) + 1,
  status: (i % 5 === 0 ? 'Inactive' : 'Active') as Traveler['status'],
  lastTrip: new Date(2025, i % 12, (i % 28) + 1).toLocaleDateString('en-IN'),
}));

const Travelers: React.FC = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;
  const filtered = mockTravelers.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<Traveler>[] = [
    { key: 'id', label: '#', width: '60px' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'organisation', label: 'Organisation' },
    { key: 'trips', label: 'Trips' },
    { key: 'lastTrip', label: 'Last Trip' },
    { key: 'status', label: 'Status', render: (val) => <span className="status-badge" style={{ background: val === 'Active' ? '#10b98120' : '#ef444420', color: val === 'Active' ? '#10b981' : '#ef4444' }}>{String(val)}</span> },
    { key: 'actions', label: 'Actions', render: () => <div className="table-actions"><button className="action-btn action-btn--view">View</button><button className="action-btn action-btn--edit">Edit</button></div> },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div><h1 className="page-title">Travellers</h1><p className="page-subtitle">{filtered.length} registered travellers</p></div>
        <button className="btn btn--primary">+ Add Traveller</button>
      </div>
      <div className="card">
        <div className="table-toolbar">
          <input className="search-input" placeholder="Search travellers..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <Table columns={columns} data={paginated} />
        <Pagination currentPage={page} totalPages={Math.ceil(filtered.length / perPage)} onPageChange={setPage} totalItems={filtered.length} itemsPerPage={perPage} />
      </div>
    </div>
  );
};

export default Travelers;
