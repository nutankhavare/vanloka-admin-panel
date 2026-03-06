import React, { useState } from 'react';
import Table, { Column } from '../../Components/Table/Table';
import Pagination from '../../Components/Table/Pagination';

interface GpsDevice {
  id: number;
  deviceId: string;
  imei: string;
  model: string;
  organisation: string;
  assignedTo: string;
  lat: string;
  lng: string;
  speed: number;
  status: 'Moving' | 'Stationary' | 'Offline';
  lastUpdate: string;
}

const mockGps: GpsDevice[] = Array.from({ length: 14 }, (_, i) => ({
  id: i + 1,
  deviceId: `GPS-${String(i + 2001).padStart(4, '0')}`,
  imei: `35${String(i + 100000000000000).slice(1)}`,
  model: ['Teltonika FMB920', 'Queclink GL300', 'Concox AT4', 'Ruptela FM-Eco4'][i % 4],
  organisation: ['TechCorp', 'InfoSys', 'Wipro', 'HCL'][i % 4],
  assignedTo: `Vehicle ${i + 1}`,
  lat: (12.9716 + i * 0.01).toFixed(4),
  lng: (77.5946 + i * 0.01).toFixed(4),
  speed: i % 3 === 0 ? 0 : Math.floor(Math.random() * 80) + 20,
  status: (i % 5 === 0 ? 'Offline' : i % 3 === 0 ? 'Stationary' : 'Moving') as GpsDevice['status'],
  lastUpdate: new Date(Date.now() - i * 1800000).toLocaleString('en-IN'),
}));

const statusColors: Record<string, string> = { Moving: '#10b981', Stationary: '#f59e0b', Offline: '#ef4444' };

const GpsDevices: React.FC = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;
  const filtered = mockGps.filter(g => g.deviceId.toLowerCase().includes(search.toLowerCase()) || g.model.toLowerCase().includes(search.toLowerCase()));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<GpsDevice>[] = [
    { key: 'deviceId', label: 'Device ID' },
    { key: 'model', label: 'Model' },
    { key: 'imei', label: 'IMEI' },
    { key: 'organisation', label: 'Organisation' },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'speed', label: 'Speed', render: (val) => `${val} km/h` },
    { key: 'status', label: 'Status', render: (val) => <span className="status-badge" style={{ background: statusColors[String(val)] + '20', color: statusColors[String(val)] }}>{String(val)}</span> },
    { key: 'lastUpdate', label: 'Last Update' },
    { key: 'actions', label: 'Actions', render: () => <div className="table-actions"><button className="action-btn action-btn--view">Track</button><button className="action-btn action-btn--edit">Edit</button></div> },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div><h1 className="page-title">GPS Devices</h1><p className="page-subtitle">{filtered.length} GPS devices</p></div>
        <button className="btn btn--primary">+ Add GPS Device</button>
      </div>
      <div className="card">
        <div className="table-toolbar">
          <input className="search-input" placeholder="Search GPS devices..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          <select className="filter-select"><option>All Status</option><option>Moving</option><option>Stationary</option><option>Offline</option></select>
        </div>
        <Table columns={columns} data={paginated} />
        <Pagination currentPage={page} totalPages={Math.ceil(filtered.length / perPage)} onPageChange={setPage} totalItems={filtered.length} itemsPerPage={perPage} />
      </div>
    </div>
  );
};

export default GpsDevices;
