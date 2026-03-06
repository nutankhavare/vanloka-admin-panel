import React, { useState } from 'react';
import Table, { Column } from '../../Components/Table/Table';
import Pagination from '../../Components/Table/Pagination';

interface AppUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive' | 'Blocked';
  joinedDate: string;
  organisation: string;
}

const mockData: AppUser[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: ['Rahul Sharma', 'Priya Mehta', 'Amit Kumar', 'Sunita Patel', 'Vijay Singh'][i % 5],
  email: `user${i + 1}@example.com`,
  phone: `+91 ${9800000000 + i}`,
  status: (['Active', 'Active', 'Inactive', 'Active', 'Blocked'][i % 5]) as AppUser['status'],
  joinedDate: new Date(2024, i % 12, (i % 28) + 1).toLocaleDateString('en-IN'),
  organisation: ['TechCorp', 'InfoSys', 'Wipro', 'HCL', 'TCS'][i % 5],
}));

const statusColors = { Active: '#10b981', Inactive: '#f59e0b', Blocked: '#ef4444' };

const AppUsers: React.FC = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = mockData.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<AppUser>[] = [
    { key: 'id', label: '#', width: '60px' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'organisation', label: 'Organisation' },
    { key: 'joinedDate', label: 'Joined' },
    {
      key: 'status', label: 'Status',
      render: (val) => (
        <span className="status-badge" style={{ background: statusColors[val as AppUser['status']] + '20', color: statusColors[val as AppUser['status']], border: `1px solid ${statusColors[val as AppUser['status']]}40` }}>
          {String(val)}
        </span>
      )
    },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <div className="table-actions">
          <button className="action-btn action-btn--view">View</button>
          <button className="action-btn action-btn--edit">Edit</button>
          <button className="action-btn action-btn--delete">Delete</button>
        </div>
      )
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">App Users</h1>
          <p className="page-subtitle">{filtered.length} total users</p>
        </div>
        <button className="btn btn--primary">+ Add User</button>
      </div>
      <div className="card">
        <div className="table-toolbar">
          <input className="search-input" placeholder="Search users..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          <select className="filter-select"><option>All Status</option><option>Active</option><option>Inactive</option><option>Blocked</option></select>
        </div>
        <Table columns={columns} data={paginated} />
        <Pagination currentPage={page} totalPages={Math.ceil(filtered.length / perPage)} onPageChange={setPage} totalItems={filtered.length} itemsPerPage={perPage} />
      </div>
    </div>
  );
};

export default AppUsers;
